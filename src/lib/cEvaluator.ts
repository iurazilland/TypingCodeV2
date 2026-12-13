import type { PracticeQuestion } from './practiceTypes';

export interface CExecOptions {
  pauseOnMissingInput?: boolean;
  providedLines?: string[];
}

export interface CExecResult {
  success: boolean;
  stdout: string;
  displayStdout?: string;
  stderr: string;
  errorTitle?: string;
  errorMessage?: string;
  scope?: Record<string, unknown>;
  waitingForInput?: boolean;
  inputLineIndex?: number;
}

export interface CGradeResult {
  passed: boolean;
  stdout: string;
  stderr: string;
  errorTitle?: string;
  errorMessage?: string;
  scope?: Record<string, unknown>;
}

// ============================================================================
// Types & Memory Model
// ============================================================================

export interface CStructField {
  name: string;
  type: CType;
  offset: number; // slot offset within flattened struct
}

export interface CStructDef {
  tag?: string;
  fields: CStructField[];
  slotCount: number;
  byteSize: number;
  align?: number;
}

export interface CType {
  base: 'void' | 'char' | 'short' | 'int' | 'long' | 'float' | 'double' | 'bool' | 'size_t' | 'struct';
  unsigned?: boolean;
  isConst?: boolean;
  pointeeConst?: boolean;
  ptrDepth: number;
  arraySize?: number; // fixed array slots when declared as T a[N]
  arrayCols?: number; // second dimension columns when declared as T a[R][C]
  structDef?: CStructDef;
}

interface MemRegion {
  baseAddr: number;
  slotCount: number;
  elemType: CType; // for array/heap, type of one element; for struct instance, struct type
  elemSlotCount: number;
  readOnly: boolean;
  isHeap: boolean;
  freed: boolean;
}

interface CVal {
  type: CType;
  num: number;
  lvalueAddr?: number; // if addressable
  isArrayDecay?: boolean;
}

interface CParam {
  name: string;
  type: CType;
}

interface CFuncDef {
  name: string;
  returnType: CType;
  params: CParam[];
  variadic?: boolean;
  body?: CStmt[];
  isPrototypeOnly: boolean;
}

// ============================================================================
// AST Nodes
// ============================================================================

type CExpr =
  | { kind: 'num'; val: number; isFloat: boolean; isFloat32?: boolean; raw: string }
  | { kind: 'char'; val: number }
  | { kind: 'str'; text: string }
  | { kind: 'ident'; name: string }
  | { kind: 'unary'; op: string; expr: CExpr }
  | { kind: 'postfix'; op: '++' | '--'; expr: CExpr }
  | { kind: 'cast'; targetType: CType; expr: CExpr }
  | { kind: 'sizeof_expr'; expr: CExpr }
  | { kind: 'sizeof_type'; targetType: CType }
  | { kind: 'binary'; op: string; left: CExpr; right: CExpr }
  | { kind: 'ternary'; cond: CExpr; thenExpr: CExpr; elseExpr: CExpr }
  | { kind: 'assign'; op: string; left: CExpr; right: CExpr }
  | { kind: 'call'; callee: string; args: CExpr[] }
  | { kind: 'index'; target: CExpr; index: CExpr }
  | { kind: 'member'; target: CExpr; field: string; viaPtr: boolean }
  | { kind: 'init_list'; items: CExpr[] };

type CStmt =
  | { kind: 'block'; stmts: CStmt[] }
  | { kind: 'empty' }
  | { kind: 'expr'; expr: CExpr }
  | { kind: 'var_decl'; decls: Array<{ name: string; type: CType; sizeExpr?: CExpr; init?: CExpr }> }
  | { kind: 'if'; cond: CExpr; thenBranch: CStmt; elseBranch?: CStmt }
  | { kind: 'while'; cond: CExpr; body: CStmt }
  | { kind: 'do_while'; body: CStmt; cond: CExpr }
  | { kind: 'for'; init?: CStmt | CExpr; cond?: CExpr; step?: CExpr; body: CStmt }
  | { kind: 'switch'; expr: CExpr; cases: Array<{ value: number | null; stmts: CStmt[] }> }
  | { kind: 'break' }
  | { kind: 'continue' }
  | { kind: 'return'; expr?: CExpr };

class CCompileError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CCompileError';
  }
}

class CRuntimeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CRuntimeError';
  }
}

class InputPauseSignal extends Error {
  lineIndex: number;
  constructor(lineIndex: number) {
    super('WAITING_FOR_INPUT');
    this.lineIndex = lineIndex;
  }
}

class ControlFlowSignal {
  constructor(public kind: 'break' | 'continue' | 'return', public value?: CVal) {}
}

// ============================================================================
// Lexer & Preprocessor
// ============================================================================

interface Tok {
  kind: 'ident' | 'num' | 'str' | 'char' | 'op' | 'punct';
  val: string;
  line: number;
}

const C_KEYWORDS = new Set([
  'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do',
  'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if',
  'inline', 'int', 'long', 'register', 'restrict', 'return', 'short', 'signed',
  'sizeof', 'static', 'struct', 'switch', 'typedef', 'union', 'unsigned',
  'void', 'volatile', 'while', '_Bool', 'bool', 'size_t',
]);

function decodeEscapes(raw: string): { ok: boolean; text: string; err?: string } {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== '\\') {
      out += ch;
      continue;
    }
    i++;
    if (i >= raw.length) return { ok: false, text: '', err: '문자열 또는 문자의 이스케이프가 닫히지 않았습니다.' };
    const esc = raw[i];
    if (esc === 'n') out += '\n';
    else if (esc === 't') out += '\t';
    else if (esc === 'r') out += '\r';
    else if (esc === '\\') out += '\\';
    else if (esc === '"') out += '"';
    else if (esc === "'") out += "'";
    else if (esc === '0') out += '\0';
    else return { ok: false, text: '', err: `지원되지 않는 이스케이프 시퀀스 \\${esc}` };
  }
  return { ok: true, text: out };
}

function preprocessAndLex(rawCode: string): {
  tokens: Tok[];
  headers: Set<string>;
  defines: Map<string, string>;
} {
  const norm = (rawCode || '').replace(/\r\n/g, '\n');

  // 1. Strip /* ... */ and // ... comments while preserving string/char literals & newlines
  let stripped = '';
  let lineNum = 1;
  let i = 0;
  while (i < norm.length) {
    const ch = norm[i];
    if (ch === '"' || ch === "'") {
      const q = ch;
      stripped += ch;
      i++;
      while (i < norm.length) {
        const c = norm[i];
        stripped += c;
        if (c === '\n') lineNum++;
        if (c === '\\') {
          i++;
          if (i < norm.length) {
            stripped += norm[i];
            i++;
          }
          continue;
        }
        i++;
        if (c === q) break;
      }
      continue;
    }
    if (ch === '/' && norm[i + 1] === '/') {
      i += 2;
      while (i < norm.length && norm[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && norm[i + 1] === '*') {
      const startLine = lineNum;
      i += 2;
      let closed = false;
      while (i < norm.length) {
        if (norm[i] === '\n') {
          stripped += '\n';
          lineNum++;
        }
        if (norm[i] === '*' && norm[i + 1] === '/') {
          i += 2;
          closed = true;
          break;
        }
        i++;
      }
      if (!closed) {
        throw new CCompileError(`${startLine}번 줄: 블록 주석 /* */가 닫히지 않았습니다.`);
      }
      stripped += ' ';
      continue;
    }
    if (ch === '\n') lineNum++;
    stripped += ch;
    i++;
  }

  // 2. Parse preprocessor lines (#include, #define)
  const ALLOWED_HEADERS = new Set([
    'stdio.h', 'stdlib.h', 'string.h', 'stdbool.h', 'stddef.h', 'limits.h', 'ctype.h', 'math.h',
  ]);
  const headers = new Set<string>();
  const defines = new Map<string, string>();
  defines.set('NULL', '0');

  const lines = stripped.split('\n');
  const cleanLines: string[] = [];
  for (let li = 0; li < lines.length; li++) {
    const t = lines[li].trim();
    if (t.startsWith('#')) {
      const inc = t.match(/^#\s*include\s*<([A-Za-z0-9_./]+)>\s*$/);
      if (inc) {
        if (!ALLOWED_HEADERS.has(inc[1])) {
          throw new CCompileError(`${li + 1}번 줄: 지원되지 않는 헤더 파일 <${inc[1]}>입니다.`);
        }
        headers.add(inc[1]);
        cleanLines.push('');
        continue;
      }
      const incQ = t.match(/^#\s*include\s*"([A-Za-z0-9_./]+)"\s*$/);
      if (incQ) {
        if (!ALLOWED_HEADERS.has(incQ[1])) {
          throw new CCompileError(`${li + 1}번 줄: 지원되지 않는 헤더 파일 "${incQ[1]}"입니다.`);
        }
        headers.add(incQ[1]);
        cleanLines.push('');
        continue;
      }
      if (/^#\s*define\s+[A-Za-z_][A-Za-z0-9_]*\s*\(/.test(t)) {
        throw new CCompileError(`${li + 1}번 줄: 함수형 #define 매크로는 지원되지 않습니다.`);
      }
      const defMatch = t.match(/^#\s*define\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+(.*))?$/);
      if (defMatch) {
        defines.set(defMatch[1], (defMatch[2] ?? '').trim());
        cleanLines.push('');
        continue;
      }
      throw new CCompileError(`${li + 1}번 줄: 올바르지 않은 전처리기 지시문입니다 (${t}).`);
    }
    cleanLines.push(lines[li]);
  }

  const codeAfterPre = cleanLines.join('\n');
  if (headers.has('stdbool.h')) {
    if (!defines.has('true')) defines.set('true', '1');
    if (!defines.has('false')) defines.set('false', '0');
  }
  if (headers.has('stdio.h') && !defines.has('EOF')) {
    defines.set('EOF', '(-1)');
  }
  if (headers.has('limits.h')) {
    if (!defines.has('INT_MAX')) defines.set('INT_MAX', '2147483647');
    if (!defines.has('INT_MIN')) defines.set('INT_MIN', '(-2147483647-1)');
  }

  // 3. Tokenize (with single-pass #define macro token substitution)
  const tokenizeRaw = (src: string, baseLine = 1): Tok[] => {
    const out: Tok[] = [];
    let p = 0;
    let curLine = baseLine;
    while (p < src.length) {
      const c = src[p];
      if (c === ' ' || c === '\t' || c === '\r') {
        p++;
        continue;
      }
      if (c === '\n') {
        curLine++;
        p++;
        continue;
      }
      if (c === '"') {
        const sl = curLine;
        p++;
        let raw = '';
        let closed = false;
        while (p < src.length) {
          if (src[p] === '\n') {
            throw new CCompileError(`${sl}번 줄: 문자열 리터럴이 줄 끝에서 닫히지 않았습니다.`);
          }
          if (src[p] === '\\') {
            raw += '\\';
            p++;
            if (p < src.length) {
              raw += src[p];
              p++;
            }
            continue;
          }
          if (src[p] === '"') {
            closed = true;
            p++;
            break;
          }
          raw += src[p];
          p++;
        }
        if (!closed) throw new CCompileError(`${sl}번 줄: 문자열 큰따옴표(")가 닫히지 않았습니다.`);
        const dec = decodeEscapes(raw);
        if (!dec.ok) throw new CCompileError(`${sl}번 줄: ${dec.err}`);
        out.push({ kind: 'str', val: dec.text, line: sl });
        continue;
      }
      if (c === "'") {
        const sl = curLine;
        p++;
        let raw = '';
        let closed = false;
        while (p < src.length) {
          if (src[p] === '\n') {
            throw new CCompileError(`${sl}번 줄: 문자 리터럴(')이 닫히지 않았습니다.`);
          }
          if (src[p] === '\\') {
            raw += '\\';
            p++;
            if (p < src.length) {
              raw += src[p];
              p++;
            }
            continue;
          }
          if (src[p] === "'") {
            closed = true;
            p++;
            break;
          }
          raw += src[p];
          p++;
        }
        if (!closed) throw new CCompileError(`${sl}번 줄: 문자 작은따옴표(')가 닫히지 않았습니다.`);
        const dec = decodeEscapes(raw);
        if (!dec.ok) throw new CCompileError(`${sl}번 줄: ${dec.err}`);
        if (dec.text.length !== 1) {
          throw new CCompileError(`${sl}번 줄: 문자 리터럴(' ')에는 한 글자만 넣을 수 있습니다.`);
        }
        out.push({ kind: 'char', val: dec.text, line: sl });
        continue;
      }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[p + 1] || ''))) {
        const m = src.slice(p).match(/^(?:0[xX][0-9a-fA-F]+[uUlL]*|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFlLuU]*|\.\d+[fFlL]?)/);
        const txt = m ? m[0] : c;
        out.push({ kind: 'num', val: txt, line: curLine });
        p += txt.length;
        continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        const m = src.slice(p).match(/^[A-Za-z_][A-Za-z0-9_]*/)![0];
        out.push({ kind: 'ident', val: m, line: curLine });
        p += m.length;
        continue;
      }
      const three = src.slice(p, p + 3);
      if (three === '<<=' || three === '>>=') {
        out.push({ kind: 'op', val: three, line: curLine });
        p += 3;
        continue;
      }
      const two = src.slice(p, p + 2);
      if (['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<', '>>', '->'].includes(two)) {
        out.push({ kind: 'op', val: two, line: curLine });
        p += 2;
        continue;
      }
      if ('+-*/%<>=!&~|^'.includes(c)) {
        out.push({ kind: 'op', val: c, line: curLine });
        p++;
        continue;
      }
      if ('(){}[];,.:?'.includes(c)) {
        out.push({ kind: 'punct', val: c, line: curLine });
        p++;
        continue;
      }
      throw new CCompileError(`${curLine}번 줄: 인식할 수 없는 문자 '${c}'가 있습니다.`);
    }
    return out;
  };

  const rawTokens = tokenizeRaw(codeAfterPre, 1);
  const expandTokens = (toks: Tok[], active: Set<string>): Tok[] => {
    const out: Tok[] = [];
    for (const t of toks) {
      if (t.kind === 'ident' && defines.has(t.val) && !active.has(t.val)) {
        const nextActive = new Set(active);
        nextActive.add(t.val);
        const sub = expandTokens(tokenizeRaw(defines.get(t.val)!, t.line), nextActive);
        for (const st of sub) out.push({ ...st, line: t.line });
      } else {
        out.push(t);
      }
    }
    return out;
  };
  return { tokens: expandTokens(rawTokens, new Set()), headers, defines };
}

// ============================================================================
// Parser (Recursive Descent for C99 Subset)
// ============================================================================

function typesEqual(a: CType, b: CType): boolean {
  const normBase = (t: CType) => (t.base === 'size_t' ? 'unsigned_long' : t.base);
  const effPtrA = a.ptrDepth + (a.arraySize !== undefined ? 1 : 0);
  const effPtrB = b.ptrDepth + (b.arraySize !== undefined ? 1 : 0);
  if (effPtrA !== effPtrB) return false;
  if ((a.arrayCols ?? 0) !== (b.arrayCols ?? 0)) return false;
  if (normBase(a) !== normBase(b)) return false;
  if (a.base === 'struct' && b.base === 'struct') {
    return a.structDef === b.structDef || a.structDef?.tag === b.structDef?.tag;
  }
  return true;
}

function getBaseSize(type: CType): number {
  if (type.ptrDepth > 0) return 8;
  if (type.base === 'char' || type.base === 'bool') return 1;
  if (type.base === 'short') return 2;
  if (type.base === 'int' || type.base === 'float') return 4;
  if (type.base === 'long' || type.base === 'double' || type.base === 'size_t') return 8;
  if (type.base === 'struct' && type.structDef) return type.structDef.byteSize;
  return 4;
}

function popOuterArrayDim(type: CType): CType {
  if (type.arrayCols !== undefined) {
    return { ...type, arraySize: type.arrayCols, arrayCols: undefined };
  }
  return { ...type, arraySize: undefined, arrayCols: undefined };
}

function getSlotCount(type: CType): number {
  if (type.arraySize !== undefined) {
    return type.arraySize * getSlotCount(popOuterArrayDim(type));
  }
  if (type.ptrDepth === 0 && type.base === 'struct' && type.structDef) {
    return type.structDef.slotCount;
  }
  return 1;
}

function getByteSize(type: CType): number {
  if (type.arraySize !== undefined) {
    return type.arraySize * getByteSize(popOuterArrayDim(type));
  }
  return getBaseSize(type);
}

class CParser {
  private pos = 0;
  private currentReturnType: CType | null = null;
  private static readonly BUILTIN_CALLS = new Set([
    'printf', 'scanf', 'puts', 'putchar', 'getchar',
    'strlen', 'strcpy', 'strcat', 'strcmp', 'strncpy',
    'malloc', 'calloc', 'free', 'abs',
  ]);
  structs = new Map<string, CStructDef>();
  typedefs = new Map<string, CType>();
  functions = new Map<string, CFuncDef>();
  globals: Array<{ name: string; type: CType; sizeExpr?: CExpr; init?: CExpr }> = [];

  constructor(private tokens: Tok[], private headers: Set<string> = new Set()) {
    if (this.headers.has('stdbool.h')) {
      this.typedefs.set('bool', { base: 'bool', ptrDepth: 0 });
    }
    this.typedefs.set('size_t', { base: 'size_t', unsigned: true, ptrDepth: 0 });
  }

  private peekIs(val: string, offset = 0): boolean {
    const t = this.peek(offset);
    return this.isSyntaxToken(t) && t.val === val;
  }

  private peek(offset = 0): Tok | undefined {
    return this.tokens[this.pos + offset];
  }

  private eof(): boolean {
    return this.pos >= this.tokens.length;
  }

  private isSyntaxToken(t: Tok | undefined): t is Tok {
    return !!t && (t.kind === 'ident' || t.kind === 'op' || t.kind === 'punct');
  }

  private consume(expected?: string): Tok {
    const t = this.tokens[this.pos];
    if (!t) {
      const lastLine = this.tokens.length > 0 ? this.tokens[this.tokens.length - 1].line : 1;
      throw new CCompileError(
        expected
          ? `${lastLine}번 줄 끝: '${expected}'가 누락되었습니다.`
          : '코드가 예기치 않게 끝났습니다.'
      );
    }
    if (expected && (!this.isSyntaxToken(t) || t.val !== expected)) {
      throw new CCompileError(`${t.line}번 줄: '${expected}' 자리에 '${t.val}'가 왔습니다.`);
    }
    this.pos++;
    return t;
  }

  private match(val: string): boolean {
    const t = this.peek();
    if (this.isSyntaxToken(t) && t.val === val) {
      this.pos++;
      return true;
    }
    return false;
  }

  private isTypeStart(idx = this.pos): boolean {
    const t = this.tokens[idx];
    if (!t || t.kind !== 'ident') return false;
    if (
      [
        'void', 'char', 'short', 'int', 'long', 'float', 'double',
        'signed', 'unsigned', 'const', 'struct', '_Bool', 'bool', 'size_t',
      ].includes(t.val)
    ) {
      return true;
    }
    return this.typedefs.has(t.val);
  }

  private parseTypeSpec(): CType {
    let isConst = false;
    let unsigned = false;
    let base: CType['base'] | null = null;
    let structDef: CStructDef | undefined;

    while (!this.eof()) {
      const t = this.peek()!;
      if (t.kind !== 'ident') break;
      if (t.val === 'const') {
        isConst = true;
        this.pos++;
        continue;
      }
      if (t.val === 'unsigned') {
        unsigned = true;
        this.pos++;
        continue;
      }
      if (t.val === 'signed') {
        this.pos++;
        continue;
      }
      if (t.val === 'struct') {
        this.pos++;
        let tag: string | undefined;
        if (this.peek()?.kind === 'ident') {
          tag = this.consume().val;
        }
        if (this.peekIs('{')) {
          let def: CStructDef;
          if (tag) {
            def = this.structs.get(tag) ?? { tag, fields: [], slotCount: 0, byteSize: 0, align: 1 };
            this.structs.set(tag, def);
          } else {
            def = { fields: [], slotCount: 0, byteSize: 0, align: 1 };
          }
          this.parseStructBody(def);
          structDef = def;
        } else {
          if (!tag || !this.structs.has(tag)) {
            throw new CCompileError(`${t.line}번 줄: 정의되지 않은 구조체 'struct ${tag || ''}'입니다.`);
          }
          structDef = this.structs.get(tag)!;
        }
        base = 'struct';
        break;
      }
      if (this.typedefs.has(t.val) && base === null) {
        const td = this.typedefs.get(t.val)!;
        this.pos++;
        return {
          ...td,
          isConst: isConst || td.isConst,
          pointeeConst: td.pointeeConst,
        };
      }
      if (['void', 'char', 'short', 'int', 'long', 'float', 'double', '_Bool'].includes(t.val)) {
        const mapped = t.val === '_Bool' ? 'bool' : (t.val as CType['base']);
        if (base === 'long' && mapped === 'double') base = 'double';
        else if (base === 'long' && mapped === 'int') base = 'long';
        else if (base === 'short' && mapped === 'int') base = 'short';
        else base = mapped;
        this.pos++;
        continue;
      }
      break;
    }

    if (base === null) {
      base = unsigned ? 'int' : (() => {
        const t = this.peek();
        throw new CCompileError(`${t?.line ?? 1}번 줄: 자료형을 해석할 수 없습니다 (${t?.val ?? 'EOF'}).`);
      })();
    }

    return { base, unsigned, isConst: false, pointeeConst: false, ptrDepth: 0, structDef };
  }

  private applyTypeQualifiers(baseSpec: CType, rawHadConst: boolean, ptrDepth: number): CType {
    const depth = baseSpec.ptrDepth + ptrDepth;
    if (depth > 0) {
      return ptrDepth > 0
        ? {
            ...baseSpec,
            ptrDepth: depth,
            isConst: false,
            pointeeConst: Boolean(rawHadConst || baseSpec.pointeeConst || (baseSpec.ptrDepth === 0 && baseSpec.isConst)),
          }
        : {
            ...baseSpec,
            ptrDepth: depth,
            isConst: Boolean(rawHadConst || baseSpec.isConst),
          };
    }
    return {
      ...baseSpec,
      ptrDepth: 0,
      isConst: Boolean(rawHadConst || baseSpec.isConst),
      pointeeConst: false,
    };
  }

  private parseBaseAndConst(): { baseSpec: CType; hadConst: boolean } {
    let hadConst = false;
    const saved = this.pos;
    if (this.peekIs('const')) hadConst = true;
    // Scan ahead for leading const qualifiers inside parseTypeSpec
    while (this.peekIs('const')) {
      hadConst = true;
      this.pos++;
    }
    this.pos = saved;
    const baseSpec = this.parseTypeSpec();
    // Check if first token was const (handled cleanly by scanning tokens from saved..this.pos)
    for (let k = saved; k < this.pos; k++) {
      if (this.isSyntaxToken(this.tokens[k]) && this.tokens[k].val === 'const') hadConst = true;
    }
    return { baseSpec, hadConst };
  }

  private parseStructBody(def: CStructDef): CStructDef {
    this.consume('{');
    const fields: CStructField[] = [];
    let offset = 0;
    let byteSize = 0;
    let maxAlign = 1;
    while (!this.eof() && !this.peekIs('}')) {
      const { baseSpec, hadConst } = this.parseBaseAndConst();
      do {
        let ptrDepth = 0;
        while (this.match('*')) ptrDepth++;
        const nameTok = this.consume();
        if (nameTok.kind !== 'ident') {
          throw new CCompileError(`${nameTok.line}번 줄: 구조체 멤버 이름이 올바르지 않습니다.`);
        }
        let fieldType = this.applyTypeQualifiers(baseSpec, hadConst, ptrDepth);
        if (
          fieldType.base === 'struct' &&
          fieldType.ptrDepth === 0 &&
          fieldType.structDef &&
          fieldType.structDef.fields.length === 0 &&
          fieldType.structDef.slotCount === 0
        ) {
          throw new CCompileError(`${nameTok.line}번 줄: 자기 자신을 값(비포인터) 멤버로 포함할 수 없습니다.`);
        }
        if (this.match('[')) {
          const sizeExpr = this.parseExpr();
          this.consume(']');
          const n = this.evalConstInt(sizeExpr, nameTok.line);
          fieldType = { ...fieldType, arraySize: n };
        }
        const slots = getSlotCount(fieldType);
        const elemForAlign: CType = fieldType.arraySize !== undefined ? { ...fieldType, arraySize: undefined } : fieldType;
        const fieldAlign = Math.min(
          8,
          elemForAlign.ptrDepth > 0
            ? 8
            : elemForAlign.base === 'struct'
              ? elemForAlign.structDef?.align ?? 4
              : getBaseSize(elemForAlign)
        );
        maxAlign = Math.max(maxAlign, fieldAlign);
        byteSize = Math.ceil(byteSize / fieldAlign) * fieldAlign;
        byteSize += getByteSize(fieldType);
        fields.push({ name: nameTok.val, type: fieldType, offset });
        offset += slots;
      } while (this.match(','));
      this.consume(';');
    }
    this.consume('}');
    byteSize = Math.ceil(byteSize / maxAlign) * maxAlign;
    def.fields = fields;
    def.slotCount = Math.max(1, offset);
    def.byteSize = Math.max(1, byteSize);
    def.align = maxAlign;
    return def;
  }

  private evalConstInt(expr: CExpr, line: number): number {
    if (expr.kind === 'num') return Math.trunc(expr.val);
    if (expr.kind === 'char') return expr.val;
    if (expr.kind === 'unary') {
      const v = this.evalConstInt(expr.expr, line);
      if (expr.op === '-') return -v;
      if (expr.op === '+') return v;
    }
    if (expr.kind === 'binary') {
      const l = this.evalConstInt(expr.left, line);
      const r = this.evalConstInt(expr.right, line);
      if (expr.op === '+') return l + r;
      if (expr.op === '-') return l - r;
      if (expr.op === '*') return l * r;
      if (expr.op === '/' && r !== 0) return Math.trunc(l / r);
    }
    throw new CCompileError(`${line}번 줄: 상수 정수 크기가 필요합니다.`);
  }

  parseProgram(): void {
    while (!this.eof()) {
      if (this.match('typedef')) {
        const { baseSpec, hadConst } = this.parseBaseAndConst();
        let ptrDepth = 0;
        while (this.match('*')) ptrDepth++;
        const aliasTok = this.consume();
        if (aliasTok.kind !== 'ident') {
          throw new CCompileError(`${aliasTok.line}번 줄: typedef 별칭 이름이 올바르지 않습니다.`);
        }
        const aliased = this.applyTypeQualifiers(baseSpec, hadConst, ptrDepth);
        this.typedefs.set(aliasTok.val, aliased);
        this.consume(';');
        continue;
      }

      const { baseSpec, hadConst } = this.parseBaseAndConst();

      // Standalone `struct Point { ... };`
      if (baseSpec.base === 'struct' && this.peekIs(';')) {
        this.consume(';');
        continue;
      }

      let ptrDepth = 0;
      while (this.match('*')) ptrDepth++;
      const nameTok = this.consume();
      if (nameTok.kind !== 'ident') {
        throw new CCompileError(`${nameTok.line}번 줄: 식별자가 필요합니다 (${nameTok.val}).`);
      }

      // Function declaration or definition
      if (this.peekIs('(')) {
        this.consume('(');
        const params: CParam[] = [];
        let variadic = false;
        if (this.peekIs('void') && this.peekIs(')', 1)) {
          this.consume('void');
        } else if (!this.peekIs(')')) {
          while (!this.eof()) {
            const { baseSpec: pBase, hadConst: pConst } = this.parseBaseAndConst();
            let pPtr = 0;
            while (this.match('*')) pPtr++;
            let pName = '';
            if (this.peek()?.kind === 'ident') {
              pName = this.consume().val;
            }
            let pType = this.applyTypeQualifiers(pBase, pConst, pPtr);
            if (this.match('[')) {
              if (!this.peekIs(']')) {
                this.parseExpr();
              }
              this.consume(']');
              // C rule: array parameter decays to pointer
              pType = { ...pType, ptrDepth: pType.ptrDepth + 1, arraySize: undefined };
            }
            params.push({ name: pName || `__arg${params.length}`, type: pType });
            if (!this.match(',')) break;
          }
        }
        this.consume(')');
        const retType = this.applyTypeQualifiers(baseSpec, hadConst, ptrDepth);

        const prevFn = this.functions.get(nameTok.val);
        if (prevFn) {
          if (
            !typesEqual(prevFn.returnType, retType) ||
            prevFn.params.length !== params.length ||
            params.some((pr, idx) => !typesEqual(prevFn.params[idx].type, pr.type))
          ) {
            throw new CCompileError(
              `${nameTok.line}번 줄: 함수 '${nameTok.val}'의 선언과 정의 형식이 일치하지 않습니다.`
            );
          }
        }

        if (this.match(';')) {
          if (!prevFn) {
            this.functions.set(nameTok.val, {
              name: nameTok.val,
              returnType: retType,
              params,
              variadic,
              isPrototypeOnly: true,
            });
          }
          continue;
        }

        if (prevFn && !prevFn.isPrototypeOnly) {
          throw new CCompileError(`${nameTok.line}번 줄: 함수 '${nameTok.val}'가 중복 정의되었습니다.`);
        }
        // Register signature before parsing body so recursion & C99 declaration-before-call work cleanly
        this.functions.set(nameTok.val, {
          name: nameTok.val,
          returnType: retType,
          params,
          variadic,
          isPrototypeOnly: true,
        });
        this.currentReturnType = retType;
        let bodyStmt: { kind: 'block'; stmts: CStmt[] };
        try {
          bodyStmt = this.parseBlock();
        } finally {
          this.currentReturnType = null;
        }
        this.functions.set(nameTok.val, {
          name: nameTok.val,
          returnType: retType,
          params,
          variadic,
          body: bodyStmt.stmts,
          isPrototypeOnly: false,
        });
        continue;
      }

      // Global variable declaration(s)
      this.parseVarDeclRest(baseSpec, hadConst, ptrDepth, nameTok, this.globals, false);
      this.consume(';');
    }
  }

  validateSemantics(): void {
    const lookup = (name: string, scopes: Array<Map<string, CType>>): CType | null => {
      for (let i = scopes.length - 1; i >= 0; i--) {
        if (scopes[i].has(name)) return scopes[i].get(name)!;
      }
      return null;
    };

    const builtinHeaderReq: Record<string, string> = {
      printf: 'stdio.h',
      scanf: 'stdio.h',
      puts: 'stdio.h',
      putchar: 'stdio.h',
      getchar: 'stdio.h',
      strlen: 'string.h',
      strcpy: 'string.h',
      strcat: 'string.h',
      strcmp: 'string.h',
      strncpy: 'string.h',
      malloc: 'stdlib.h',
      calloc: 'stdlib.h',
      free: 'stdlib.h',
      abs: 'stdlib.h',
    };
    const builtinFixedArity: Record<string, number> = {
      puts: 1,
      putchar: 1,
      getchar: 0,
      strlen: 1,
      strcpy: 2,
      strcat: 2,
      strcmp: 2,
      strncpy: 3,
      malloc: 1,
      calloc: 2,
      free: 1,
      abs: 1,
    };

    const checkExpr = (expr: CExpr | undefined, scopes: Array<Map<string, CType>>): void => {
      if (!expr) return;
      switch (expr.kind) {
        case 'num':
        case 'char':
        case 'str':
        case 'sizeof_type':
          return;
        case 'ident': {
          if (!lookup(expr.name, scopes)) {
            throw new CCompileError(`선언되지 않은 변수 '${expr.name}'를 사용했습니다.`);
          }
          return;
        }
        case 'unary':
        case 'postfix':
        case 'cast':
        case 'sizeof_expr':
        case 'member':
          if (expr.kind === 'member') checkExpr(expr.target, scopes);
          else checkExpr(expr.expr, scopes);
          return;
        case 'index':
          checkExpr(expr.target, scopes);
          checkExpr(expr.index, scopes);
          return;
        case 'binary':
        case 'assign':
          checkExpr(expr.left, scopes);
          checkExpr(expr.right, scopes);
          return;
        case 'ternary':
          checkExpr(expr.cond, scopes);
          checkExpr(expr.thenExpr, scopes);
          checkExpr(expr.elseExpr, scopes);
          return;
        case 'init_list':
          for (const item of expr.items) checkExpr(item, scopes);
          return;
        case 'call': {
          const reqHdr = builtinHeaderReq[expr.callee];
          if (reqHdr) {
            if (!this.headers.has(reqHdr)) {
              throw new CCompileError(`${expr.callee}()를 사용하려면 #include <${reqHdr}>가 필요합니다.`);
            }
            const arity = builtinFixedArity[expr.callee];
            if (arity !== undefined && expr.args.length !== arity) {
              throw new CCompileError(`함수 '${expr.callee}()'의 인자 개수가 맞지 않습니다 (${expr.args.length}/${arity}).`);
            }
          } else {
            const fnDef = this.functions.get(expr.callee);
            if (!fnDef) {
              throw new CCompileError(`선언되지 않은 함수 '${expr.callee}()'를 호출했습니다.`);
            }
            if (expr.args.length !== fnDef.params.length) {
              throw new CCompileError(`함수 '${expr.callee}()'의 인자 개수가 맞지 않습니다 (${expr.args.length}/${fnDef.params.length}).`);
            }
          }
          for (const a of expr.args) checkExpr(a, scopes);
          return;
        }
      }
    };

    const checkStmt = (st: CStmt | undefined, scopes: Array<Map<string, CType>>): void => {
      if (!st) return;
      switch (st.kind) {
        case 'empty':
        case 'break':
        case 'continue':
          return;
        case 'expr':
        case 'return':
          checkExpr(st.expr, scopes);
          return;
        case 'block': {
          scopes.push(new Map());
          for (const sub of st.stmts) checkStmt(sub, scopes);
          scopes.pop();
          return;
        }
        case 'var_decl': {
          const cur = scopes[scopes.length - 1];
          for (const d of st.decls) {
            if (d.sizeExpr) checkExpr(d.sizeExpr, scopes);
            cur.set(d.name, d.sizeExpr ? { ...d.type, arraySize: 1 } : d.type);
            if (d.init) checkExpr(d.init, scopes);
          }
          return;
        }
        case 'if':
          checkExpr(st.cond, scopes);
          checkStmt(st.thenBranch, scopes);
          checkStmt(st.elseBranch, scopes);
          return;
        case 'while':
          checkExpr(st.cond, scopes);
          checkStmt(st.body, scopes);
          return;
        case 'do_while':
          checkStmt(st.body, scopes);
          checkExpr(st.cond, scopes);
          return;
        case 'for': {
          scopes.push(new Map());
          if (st.init) {
            if ('kind' in st.init && (st.init.kind === 'var_decl' || st.init.kind === 'empty')) {
              checkStmt(st.init, scopes);
            } else {
              checkExpr(st.init as CExpr, scopes);
            }
          }
          checkExpr(st.cond, scopes);
          checkExpr(st.step, scopes);
          checkStmt(st.body, scopes);
          scopes.pop();
          return;
        }
        case 'switch': {
          checkExpr(st.expr, scopes);
          scopes.push(new Map());
          for (const c of st.cases) {
            for (const sub of c.stmts) checkStmt(sub, scopes);
          }
          scopes.pop();
          return;
        }
      }
    };

    const globalScope = new Map<string, CType>();
    const scopes = [globalScope];
    for (const g of this.globals) {
      globalScope.set(g.name, g.type);
      checkExpr(g.init, scopes);
    }
    for (const fn of Array.from(this.functions.values())) {
      if (!fn.body) continue;
      const fnScope = new Map<string, CType>();
      for (const p of fn.params) fnScope.set(p.name, p.type);
      const fnScopes = [globalScope, fnScope];
      for (const st of fn.body) checkStmt(st, fnScopes);
    }
  }

  private parseVarDeclRest(
    baseSpec: CType,
    hadConst: boolean,
    firstPtrDepth: number,
    firstNameTok: Tok,
    outList: Array<{ name: string; type: CType; sizeExpr?: CExpr; init?: CExpr }>,
    allowVla = false
  ): void {
    const parseOne = (ptrDepth: number, nameTok: Tok) => {
      if (nameTok.kind !== 'ident' || C_KEYWORDS.has(nameTok.val)) {
        throw new CCompileError(`${nameTok.line}번 줄: 변수 이름 '${nameTok.val}'가 올바르지 않습니다.`);
      }
      let varType = this.applyTypeQualifiers(baseSpec, hadConst, ptrDepth);
      let isBracketArray = false;
      let arrayLen: number | undefined;
      let arrayCols: number | undefined;
      let sizeExprNode: CExpr | undefined;
      if (this.match('[')) {
        isBracketArray = true;
        if (!this.peekIs(']')) {
          const parsedSize = this.parseExpr();
          try {
            arrayLen = this.evalConstInt(parsedSize, nameTok.line);
            if (arrayLen <= 0) {
              throw new CCompileError(`${nameTok.line}번 줄: 배열 크기는 1 이상이어야 합니다.`);
            }
          } catch (err) {
            if (!allowVla) throw err;
            sizeExprNode = parsedSize;
          }
        }
        this.consume(']');
        if (this.match('[')) {
          const colsLine = this.peek()?.line ?? nameTok.line;
          if (this.peekIs(']')) {
            throw new CCompileError(`${colsLine}번 줄: 2차원 배열의 열 크기는 생략할 수 없습니다.`);
          }
          arrayCols = this.evalConstInt(this.parseExpr(), colsLine);
          if (arrayCols <= 0) {
            throw new CCompileError(`${colsLine}번 줄: 배열 열 크기는 1 이상이어야 합니다.`);
          }
          this.consume(']');
        }
      }
      let init: CExpr | undefined;
      if (this.match('=')) {
        if (this.peekIs('{')) {
          init = this.parseInitList();
          if (isBracketArray && arrayLen === undefined) {
            arrayLen = init.kind === 'init_list' ? Math.max(1, init.items.length) : 1;
          }
        } else {
          const exprLine = this.peek()?.line ?? nameTok.line;
          init = this.parseExpr();
          if (isBracketArray) {
            if (varType.base === 'char' && varType.ptrDepth === 0 && arrayCols === undefined) {
              if (init.kind !== 'str') {
                throw new CCompileError(`${exprLine}번 줄: char 배열은 문자열 리터럴("...")로 초기화해야 합니다.`);
              }
              if (arrayLen === undefined && !sizeExprNode) {
                arrayLen = init.text.length + 1;
              }
            } else {
              throw new CCompileError(`${exprLine}번 줄: 배열은 중괄호 { ... } 목록으로 초기화해야 합니다.`);
            }
          }
        }
      } else if (isBracketArray && arrayLen === undefined && !sizeExprNode) {
        throw new CCompileError(`${nameTok.line}번 줄: 배열의 크기가 지정되지 않았습니다.`);
      }
      if (isBracketArray && arrayLen !== undefined) {
        varType = { ...varType, arraySize: arrayLen, ...(arrayCols !== undefined ? { arrayCols } : {}) };
      }
      outList.push({ name: nameTok.val, type: varType, ...(sizeExprNode ? { sizeExpr: sizeExprNode } : {}), init });
    };

    parseOne(firstPtrDepth, firstNameTok);
    while (this.match(',')) {
      let ptrDepth = 0;
      while (this.match('*')) ptrDepth++;
      const nextName = this.consume();
      parseOne(ptrDepth, nextName);
    }
  }

  private parseInitList(): CExpr {
    this.consume('{');
    const items: CExpr[] = [];
    if (!this.peekIs('}')) {
      do {
        if (this.peekIs('}')) break;
        items.push(this.peekIs('{') ? this.parseInitList() : this.parseExpr());
      } while (this.match(','));
    }
    this.consume('}');
    return { kind: 'init_list', items };
  }

  private parseBlock(): { kind: 'block'; stmts: CStmt[] } {
    this.consume('{');
    const stmts: CStmt[] = [];
    while (!this.eof() && !this.peekIs('}')) {
      stmts.push(this.parseStmt());
    }
    this.consume('}');
    return { kind: 'block', stmts };
  }

  private parseStmt(): CStmt {
    const t = this.peek();
    if (!t) throw new CCompileError('문장이 예기치 않게 끝났습니다.');

    if (this.peekIs('{')) return this.parseBlock();
    if (this.match(';')) return { kind: 'empty' };

    if (this.match('if')) {
      this.consume('(');
      const cond = this.parseCommaExpr();
      this.consume(')');
      const thenBranch = this.parseStmt();
      let elseBranch: CStmt | undefined;
      if (this.match('else')) {
        elseBranch = this.parseStmt();
      }
      return { kind: 'if', cond, thenBranch, elseBranch };
    }

    if (this.match('while')) {
      this.consume('(');
      const cond = this.parseCommaExpr();
      this.consume(')');
      const body = this.parseStmt();
      return { kind: 'while', cond, body };
    }

    if (this.match('do')) {
      const body = this.parseStmt();
      this.consume('while');
      this.consume('(');
      const cond = this.parseCommaExpr();
      this.consume(')');
      this.consume(';');
      return { kind: 'do_while', body, cond };
    }

    if (this.match('for')) {
      this.consume('(');
      let init: CStmt | CExpr | undefined;
      if (!this.match(';')) {
        if (this.isTypeStart()) {
          const decls = this.parseLocalDeclStmt();
          init = decls;
          this.consume(';');
        } else {
          init = this.parseCommaExpr();
          this.consume(';');
        }
      }
      let cond: CExpr | undefined;
      if (!this.match(';')) {
        cond = this.parseCommaExpr();
        this.consume(';');
      }
      let step: CExpr | undefined;
      if (!this.peekIs(')')) {
        step = this.parseCommaExpr();
      }
      this.consume(')');
      const body = this.parseStmt();
      return { kind: 'for', init, cond, step, body };
    }

    if (this.match('switch')) {
      this.consume('(');
      const expr = this.parseCommaExpr();
      this.consume(')');
      this.consume('{');
      const cases: Array<{ value: number | null; stmts: CStmt[] }> = [];
      let currentCase: { value: number | null; stmts: CStmt[] } | null = null;
      while (!this.eof() && !this.peekIs('}')) {
        if (this.match('case')) {
          const ct = this.peek();
          const valExpr = this.parseExpr();
          if (valExpr.kind === 'str') {
            throw new CCompileError(`${ct?.line ?? 1}번 줄: switch case 값에는 문자열(" ") 대신 정수나 문자(' ')를 사용해야 합니다.`);
          }
          const numVal = this.evalConstInt(valExpr, ct?.line ?? 1);
          this.consume(':');
          currentCase = { value: numVal, stmts: [] };
          cases.push(currentCase);
          continue;
        }
        if (this.match('default')) {
          this.consume(':');
          currentCase = { value: null, stmts: [] };
          cases.push(currentCase);
          continue;
        }
        const st = this.parseStmt();
        if (currentCase) currentCase.stmts.push(st);
      }
      this.consume('}');
      return { kind: 'switch', expr, cases };
    }

    if (this.match('break')) {
      this.consume(';');
      return { kind: 'break' };
    }

    if (this.match('continue')) {
      this.consume(';');
      return { kind: 'continue' };
    }

    if (this.match('return')) {
      const isVoidFn =
        this.currentReturnType &&
        this.currentReturnType.base === 'void' &&
        this.currentReturnType.ptrDepth === 0;
      if (this.match(';')) {
        if (this.currentReturnType && !isVoidFn) {
          throw new CCompileError(`${t.line}번 줄: 반환형이 있는 함수에서는 값을 함께 return 해야 합니다.`);
        }
        return { kind: 'return' };
      }
      const expr = this.parseCommaExpr();
      this.consume(';');
      if (isVoidFn) {
        throw new CCompileError(`${t.line}번 줄: void 함수에서는 값을 반환할 수 없습니다.`);
      }
      return { kind: 'return', expr };
    }

    if (this.isTypeStart()) {
      const declStmt = this.parseLocalDeclStmt();
      this.consume(';');
      return declStmt;
    }

    const expr = this.parseCommaExpr();
    this.consume(';');
    return { kind: 'expr', expr };
  }

  private parseLocalDeclStmt(): CStmt {
    const { baseSpec, hadConst } = this.parseBaseAndConst();
    let ptrDepth = 0;
    while (this.match('*')) ptrDepth++;
    const nameTok = this.consume();
    const decls: Array<{ name: string; type: CType; sizeExpr?: CExpr; init?: CExpr }> = [];
    this.parseVarDeclRest(baseSpec, hadConst, ptrDepth, nameTok, decls, true);
    return { kind: 'var_decl', decls };
  }

  private parseCommaExpr(): CExpr {
    let left = this.parseExpr();
    while (this.match(',')) {
      const right = this.parseExpr();
      left = { kind: 'binary', op: ',', left, right };
    }
    return left;
  }

  private parseExpr(): CExpr {
    return this.parseAssign();
  }

  private parseAssign(): CExpr {
    const left = this.parseTernary();
    const t = this.peek();
    if (
      t &&
      t.kind === 'op' &&
      ['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>='].includes(t.val)
    ) {
      this.pos++;
      const right = this.parseAssign();
      return { kind: 'assign', op: t.val, left, right };
    }
    return left;
  }

  private parseTernary(): CExpr {
    const cond = this.parseLogicalOr();
    if (this.match('?')) {
      const thenExpr = this.parseCommaExpr();
      this.consume(':');
      const elseExpr = this.parseTernary();
      return { kind: 'ternary', cond, thenExpr, elseExpr };
    }
    return cond;
  }

  private parseLogicalOr(): CExpr {
    let left = this.parseLogicalAnd();
    while (this.match('||')) {
      left = { kind: 'binary', op: '||', left, right: this.parseLogicalAnd() };
    }
    return left;
  }

  private parseLogicalAnd(): CExpr {
    let left = this.parseBitOr();
    while (this.match('&&')) {
      left = { kind: 'binary', op: '&&', left, right: this.parseBitOr() };
    }
    return left;
  }

  private parseBitOr(): CExpr {
    let left = this.parseBitXor();
    while (this.peek()?.kind === 'op' && this.peek()?.val === '|') {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseBitXor() };
    }
    return left;
  }

  private parseBitXor(): CExpr {
    let left = this.parseBitAnd();
    while (this.peek()?.kind === 'op' && this.peek()?.val === '^') {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseBitAnd() };
    }
    return left;
  }

  private parseBitAnd(): CExpr {
    let left = this.parseEquality();
    while (this.peek()?.kind === 'op' && this.peek()?.val === '&') {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseEquality() };
    }
    return left;
  }

  private parseEquality(): CExpr {
    let left = this.parseRelational();
    while (this.peek()?.kind === 'op' && (this.peek()?.val === '==' || this.peek()?.val === '!=')) {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseRelational() };
    }
    return left;
  }

  private parseRelational(): CExpr {
    let left = this.parseShift();
    while (this.peek()?.kind === 'op' && ['<', '>', '<=', '>='].includes(this.peek()?.val || '')) {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseShift() };
    }
    return left;
  }

  private parseShift(): CExpr {
    let left = this.parseAdditive();
    while (this.peek()?.kind === 'op' && (this.peek()?.val === '<<' || this.peek()?.val === '>>')) {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseAdditive() };
    }
    return left;
  }

  private parseAdditive(): CExpr {
    let left = this.parseMultiplicative();
    while (this.peek()?.kind === 'op' && (this.peek()?.val === '+' || this.peek()?.val === '-')) {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseMultiplicative() };
    }
    return left;
  }

  private parseMultiplicative(): CExpr {
    let left = this.parseUnary();
    while (this.peek()?.kind === 'op' && ['*', '/', '%'].includes(this.peek()?.val || '')) {
      const op = this.consume().val;
      left = { kind: 'binary', op, left, right: this.parseUnary() };
    }
    return left;
  }

  private parseUnary(): CExpr {
    const t = this.peek();
    if (!t) throw new CCompileError('표현식이 예기치 않게 끝났습니다.');

    if (t.kind === 'ident' && t.val === 'sizeof') {
      this.pos++;
      if (this.peek()?.kind === 'punct' && this.peek()?.val === '(' && this.isTypeStart(this.pos + 1)) {
        this.consume('(');
        const { baseSpec, hadConst } = this.parseBaseAndConst();
        let ptrDepth = 0;
        while (this.match('*')) ptrDepth++;
        const targetType = this.applyTypeQualifiers(baseSpec, hadConst, ptrDepth);
        this.consume(')');
        return { kind: 'sizeof_type', targetType };
      }
      if (this.match('(')) {
        const inner = this.parseExpr();
        this.consume(')');
        return { kind: 'sizeof_expr', expr: inner };
      }
      return { kind: 'sizeof_expr', expr: this.parseUnary() };
    }

    // Cast `(type)expr`
    if (t.kind === 'punct' && t.val === '(' && this.isTypeStart(this.pos + 1)) {
      this.consume('(');
      const { baseSpec, hadConst } = this.parseBaseAndConst();
      let ptrDepth = 0;
      while (this.match('*')) ptrDepth++;
      const targetType = this.applyTypeQualifiers(baseSpec, hadConst, ptrDepth);
      this.consume(')');
      return { kind: 'cast', targetType, expr: this.parseUnary() };
    }

    if (t.kind === 'op' && ['+', '-', '!', '~', '*', '&', '++', '--'].includes(t.val)) {
      this.pos++;
      return { kind: 'unary', op: t.val, expr: this.parseUnary() };
    }

    return this.parsePostfix();
  }

  private parsePostfix(): CExpr {
    let expr = this.parsePrimary();
    while (!this.eof()) {
      const t = this.peek()!;
      if (t.kind === 'punct' && t.val === '(') {
        if (expr.kind !== 'ident') {
          throw new CCompileError(`${t.line}번 줄: 호출 가능한 함수 이름이 아닙니다.`);
        }
        if (!this.functions.has(expr.name) && !CParser.BUILTIN_CALLS.has(expr.name)) {
          throw new CCompileError(`${t.line}번 줄: 선언되지 않은 함수 '${expr.name}()'를 호출했습니다.`);
        }
        this.consume('(');
        const args: CExpr[] = [];
        if (!(this.peek()?.kind === 'punct' && this.peek()?.val === ')')) {
          do {
            args.push(this.parseExpr());
          } while (this.match(','));
        }
        this.consume(')');
        expr = { kind: 'call', callee: expr.name, args };
        continue;
      }
      if (this.match('[')) {
        const index = this.parseCommaExpr();
        this.consume(']');
        expr = { kind: 'index', target: expr, index };
        continue;
      }
      if (this.match('.')) {
        const field = this.consume();
        expr = { kind: 'member', target: expr, field: field.val, viaPtr: false };
        continue;
      }
      if (this.match('->')) {
        const field = this.consume();
        expr = { kind: 'member', target: expr, field: field.val, viaPtr: true };
        continue;
      }
      if (t.kind === 'op' && (t.val === '++' || t.val === '--')) {
        this.pos++;
        expr = { kind: 'postfix', op: t.val, expr };
        continue;
      }
      break;
    }
    return expr;
  }

  private parsePrimary(): CExpr {
    const t = this.peek();
    if (!t) throw new CCompileError('값이 필요한 위치에서 코드가 끝났습니다.');

    if (t.kind === 'num') {
      this.pos++;
      const isHex = /^0x/i.test(t.val);
      const clean = isHex ? t.val.replace(/[uUlL]+$/, '') : t.val.replace(/[fFlLuU]+$/, '');
      const isFloat = !isHex && (clean.includes('.') || /[eE]/.test(clean));
      const isFloat32 = isFloat && /[fF]$/.test(t.val);
      const val = isFloat
        ? parseFloat(clean)
        : isHex
          ? parseInt(clean, 16)
          : /^0[0-7]+$/.test(clean)
            ? parseInt(clean, 8)
            : parseInt(clean, 10);
      return { kind: 'num', val: Number.isNaN(val) ? 0 : val, isFloat, isFloat32, raw: t.val };
    }
    if (t.kind === 'char') {
      this.pos++;
      return { kind: 'char', val: t.val.charCodeAt(0) };
    }
    if (t.kind === 'str') {
      this.pos++;
      let combined = t.val;
      while (this.peek()?.kind === 'str') {
        combined += this.consume().val;
      }
      return { kind: 'str', text: combined };
    }
    if (t.kind === 'ident') {
      this.pos++;
      return { kind: 'ident', name: t.val };
    }
    if (this.match('(')) {
      const inner = this.parseCommaExpr();
      this.consume(')');
      return inner;
    }
    throw new CCompileError(`${t.line}번 줄: 올바르지 않은 토큰 '${t.val}'입니다.`);
  }
}

// ============================================================================
// Virtual Machine / Evaluator
// ============================================================================

interface VarSlot {
  addr: number;
  type: CType;
}

class CEvalVM {
  private mem = new Map<number, number>();
  private regions = new Map<number, MemRegion>(); // key: baseAddr
  private nextStaticAddr = 0x1000;
  private nextStackAddr = 0x10000;
  private nextHeapAddr = 0x80000;
  private stringPool = new Map<string, number>();

  private globalVars = new Map<string, VarSlot>();
  private scopes: Array<Map<string, VarSlot>> = [];
  private steps = 0;
  private callDepth = 0;
  private readonly MAX_STEPS = 2000000;
  private readonly MAX_DEPTH = 200;
  private readonly startMs = Date.now();
  private inMainFn = false;

  public stdout = '';
  public displayStdout = '';
  public mainScopeSnapshot: Record<string, unknown> = {};
  private stdinTokens: string[] = [];
  private stdinCharBuffer = '';
  private stdinLineIndex = 0;
  private pauseOnMissingInput: boolean;
  private providedLines: string[];

  constructor(
    private program: CParser,
    private headers: Set<string>,
    stdinText: string,
    options?: CExecOptions
  ) {
    this.pauseOnMissingInput = Boolean(options?.pauseOnMissingInput);
    if (options?.providedLines) {
      this.providedLines = options.providedLines;
      this.stdinCharBuffer = options.providedLines.join('\n') + (options.providedLines.length ? '\n' : '');
    } else {
      this.providedLines = stdinText ? stdinText.replace(/\r\n/g, '\n').split('\n') : [];
      this.stdinCharBuffer = stdinText ? stdinText.replace(/\r\n/g, '\n') : '';
    }
    void this.stdinTokens;
  }

  private tick(): void {
    this.steps++;
    if (this.steps > this.MAX_STEPS || ((this.steps & 4095) === 0 && Date.now() - this.startMs > 2000)) {
      throw new CRuntimeError('반복 횟수가 너무 많아 실행이 중단되었습니다 (무한 루프 방지).');
    }
  }

  private allocStaticString(text: string): number {
    if (this.stringPool.has(text)) return this.stringPool.get(text)!;
    const base = this.nextStaticAddr;
    const slots = text.length + 1;
    this.nextStaticAddr += slots + 8;
    for (let i = 0; i < text.length; i++) {
      this.mem.set(base + i, text.charCodeAt(i));
    }
    this.mem.set(base + text.length, 0);
    this.regions.set(base, {
      baseAddr: base,
      slotCount: slots,
      elemType: { base: 'char', isConst: true, ptrDepth: 0 },
      elemSlotCount: 1,
      readOnly: true,
      isHeap: false,
      freed: false,
    });
    this.stringPool.set(text, base);
    return base;
  }

  private allocStack(type: CType): number {
    const base = this.nextStackAddr;
    const slots = getSlotCount(type);
    this.nextStackAddr += slots + 4;
    for (let i = 0; i < slots; i++) {
      this.mem.set(base + i, 0);
    }
    const elemType: CType =
      type.arraySize !== undefined ? { ...type, arraySize: undefined } : type;
    const elemSlotCount = getSlotCount(elemType);
    this.regions.set(base, {
      baseAddr: base,
      slotCount: slots,
      elemType,
      elemSlotCount,
      readOnly: false,
      isHeap: false,
      freed: false,
    });
    return base;
  }

  private releaseStackTo(mark: number): void {
    for (const [base, reg] of Array.from(this.regions.entries())) {
      if (!reg.isHeap && base >= mark && base < 0x80000) {
        for (let k = 0; k < reg.slotCount; k++) this.mem.delete(base + k);
        this.regions.delete(base);
      }
    }
    this.nextStackAddr = mark;
  }

  private allocHeap(byteSize: number, zeroInit: boolean, exactSlots?: number): number {
    if (byteSize <= 0) return 0;
    const base = this.nextHeapAddr;
    // Allocate flexible slots (>= byteSize slots so byte, int, double, or struct accesses work cleanly)
    const slots = exactSlots ?? Math.max(byteSize, 16);
    this.nextHeapAddr += Math.max(slots, 16) + 16;
    if (zeroInit) {
      for (let i = 0; i < slots; i++) this.mem.set(base + i, 0);
    }
    this.regions.set(base, {
      baseAddr: base,
      slotCount: slots,
      elemType: { base: 'int', ptrDepth: 0 },
      elemSlotCount: 1,
      readOnly: false,
      isHeap: true,
      freed: false,
    });
    return base;
  }

  private findRegion(addr: number): MemRegion | null {
    if (addr === 0) return null;
    for (const reg of Array.from(this.regions.values())) {
      if (addr >= reg.baseAddr && addr < reg.baseAddr + reg.slotCount) {
        return reg;
      }
    }
    return null;
  }

  private readAddr(addr: number, readOnlyErr = false): number {
    void readOnlyErr;
    if (addr === 0) throw new CRuntimeError('NULL 포인터를 역참조할 수 없습니다.');
    const reg = this.findRegion(addr);
    if (!reg) throw new CRuntimeError('유효하지 않은 메모리 주소를 읽으려 했습니다.');
    if (reg.freed) throw new CRuntimeError('이미 free()로 해제된 메모리에 접근할 수 없습니다.');
    return this.mem.get(addr) ?? 0;
  }

  private writeAddr(addr: number, val: number, targetType?: CType): void {
    if (addr === 0) throw new CRuntimeError('NULL 포인터가 가리키는 위치에 값을 쓸 수 없습니다.');
    const reg = this.findRegion(addr);
    if (!reg) throw new CRuntimeError('유효하지 않은 메모리 주소에 쓰려 했습니다.');
    if (reg.freed) throw new CRuntimeError('이미 free()로 해제된 메모리에 값을 쓸 수 없습니다.');
    if (reg.readOnly) {
      throw new CRuntimeError('읽기 전용 문자열 영역은 수정할 수 없습니다.');
    }
    this.mem.set(addr, this.coerceNum(val, targetType));
  }

  private coerceNum(val: number, type?: CType): number {
    if (!type || type.ptrDepth > 0) return Math.trunc(val);
    if (type.base === 'bool') return val ? 1 : 0;
    if (type.base === 'char') {
      const byte = Math.trunc(val) & 0xff;
      return type.unsigned ? byte : ((byte << 24) >> 24);
    }
    if (type.base === 'short') {
      return type.unsigned ? (Math.trunc(val) & 0xffff) : ((Math.trunc(val) << 16) >> 16);
    }
    if (type.base === 'int') {
      return type.unsigned ? (Math.trunc(val) >>> 0) : (Math.trunc(val) | 0);
    }
    if (type.base === 'long' || type.base === 'size_t') {
      return type.unsigned ? Math.max(0, Math.trunc(val)) : Math.trunc(val);
    }
    if (type.base === 'float') return Math.fround(val);
    return val;
  }

  private getPointeeStride(ptrType: CType): number {
    const pointee: CType = { ...ptrType, ptrDepth: ptrType.ptrDepth - 1 };
    return pointee.ptrDepth === 0 && pointee.base === 'void' && pointee.arraySize === undefined
      ? 1
      : getSlotCount(pointee);
  }

  private copyStruct(dst: number, src: number, slotCount: number): void {
    for (let k = 0; k < slotCount; k++) {
      this.mem.set(dst + k, this.mem.get(src + k) ?? 0);
    }
  }

  private readCString(addr: number): string {
    if (addr === 0) return '(null)';
    const reg = this.findRegion(addr);
    if (!reg) throw new CRuntimeError('문자열의 메모리 주소가 유효하지 않습니다.');
    if (reg.freed) throw new CRuntimeError('이미 해제된 문자열 메모리를 읽을 수 없습니다.');
    let out = '';
    const maxLen = reg.baseAddr + reg.slotCount - addr;
    for (let i = 0; i < maxLen; i++) {
      const code = this.mem.get(addr + i) ?? 0;
      if (code === 0) return out;
      out += String.fromCharCode(code & 0xff);
    }
    return out;
  }

  private lookupVar(name: string): VarSlot | null {
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      if (this.scopes[i].has(name)) return this.scopes[i].get(name)!;
    }
    return this.globalVars.get(name) ?? null;
  }

  private formatScopeForMemoryBox(): Record<string, unknown> {
    const snap: Record<string, unknown> = {};
    const collect = (map: Map<string, VarSlot>) => {
      for (const [name, slot] of Array.from(map.entries())) {
        try {
          if (slot.type.ptrDepth > 0) {
            const ptr = this.mem.get(slot.addr) ?? 0;
            const reg = ptr !== 0 ? this.findRegion(ptr) : undefined;
            if (ptr === 0) {
              snap[name] = 'NULL';
            } else if (reg?.freed) {
              snap[name] = '(freed)';
            } else {
              snap[name] = slot.type.base === 'char' ? `"${this.readCString(ptr)}"` : `*->${this.mem.get(ptr) ?? 0}`;
            }
          } else if (slot.type.arraySize !== undefined) {
            if (slot.type.arrayCols !== undefined) {
              const rows: string[] = [];
              for (let r = 0; r < Math.min(slot.type.arraySize, 4); r++) {
                const rowItems: number[] = [];
                for (let c = 0; c < Math.min(slot.type.arrayCols, 4); c++) {
                  rowItems.push(this.mem.get(slot.addr + r * slot.type.arrayCols + c) ?? 0);
                }
                rows.push(`[${rowItems.join(', ')}]`);
              }
              snap[name] = `[${rows.join(', ')}]`;
            } else if (slot.type.base === 'char') {
              snap[name] = `"${this.readCString(slot.addr)}"`;
            } else {
              const items: number[] = [];
              for (let k = 0; k < Math.min(slot.type.arraySize, 8); k++) {
                items.push(this.mem.get(slot.addr + k) ?? 0);
              }
              snap[name] = `[${items.join(', ')}]`;
            }
          } else if (slot.type.base === 'char') {
            const chCode = this.mem.get(slot.addr) ?? 0;
            snap[name] = `'${String.fromCharCode(chCode & 0xff)}'`;
          } else if (slot.type.base === 'struct' && slot.type.structDef) {
            const fieldsStr = slot.type.structDef.fields
              .map((f) => `${f.name}:${this.mem.get(slot.addr + f.offset) ?? 0}`)
              .join(', ');
            snap[name] = `{${fieldsStr}}`;
          } else {
            snap[name] = this.mem.get(slot.addr) ?? 0;
          }
        } catch {
          snap[name] = '(invalid)';
        }
      }
    };
    collect(this.globalVars);
    for (const sc of this.scopes) collect(sc);
    return snap;
  }

  run(): number {
    for (const g of this.program.globals) {
      this.declareVar(this.globalVars, g);
    }
    const mainFn = this.program.functions.get('main');
    if (!mainFn || !mainFn.body) {
      throw new CCompileError('프로그램의 시작점인 int main(void) 함수가 정의되지 않았습니다.');
    }
    const res = mainFn.params.length === 2
      ? this.callFunction('main', [
          { type: { base: 'int', ptrDepth: 0 }, num: 1 },
          { type: { base: 'char', ptrDepth: 2 }, num: 0 },
        ])
      : this.callFunction('main', []);
    return Math.trunc(res.num);
  }

  private declareVar(
    scope: Map<string, VarSlot>,
    decl: { name: string; type: CType; sizeExpr?: CExpr; init?: CExpr }
  ): void {
    let effectiveType = decl.type;
    if (decl.sizeExpr) {
      const dynLen = Math.trunc(this.evalExpr(decl.sizeExpr).num);
      if (dynLen <= 0) {
        throw new CRuntimeError(`배열 '${decl.name}'의 크기는 1 이상이어야 합니다.`);
      }
      effectiveType = { ...decl.type, arraySize: dynLen };
    }
    const addr = this.allocStack(effectiveType);
    scope.set(decl.name, { addr, type: effectiveType });
    if (decl.init) {
      this.initAggregate(addr, effectiveType, decl.init, decl.name);
    }
  }

  private initAggregate(addr: number, type: CType, expr: CExpr, label: string): void {
    if (type.arraySize !== undefined) {
      if (type.base === 'char' && type.ptrDepth === 0 && type.arrayCols === undefined && expr.kind === 'str') {
        const s = expr.text;
        if (s.length > type.arraySize) {
          throw new CCompileError(`문자 배열 크기가 문자열 "${s}"를 담기에 부족합니다.`);
        }
        for (let i = 0; i < s.length; i++) this.mem.set(addr + i, s.charCodeAt(i));
        if (s.length < type.arraySize) {
          this.mem.set(addr + s.length, 0);
        }
        return;
      }
      if (expr.kind !== 'init_list') {
        throw new CCompileError(`변수 '${label}'의 초기값 형식이 올바르지 않습니다.`);
      }
      const count = type.arraySize;
      const elemType = popOuterArrayDim(type);
      const elemSlots = getSlotCount(elemType);
      if (expr.items.length > count) {
        throw new CCompileError('초기화 목록의 요소 개수가 배열 크기를 초과했습니다.');
      }
      for (let i = 0; i < count; i++) {
        const slotAddr = addr + i * elemSlots;
        if (i >= expr.items.length) {
          for (let k = 0; k < elemSlots; k++) this.mem.set(slotAddr + k, 0);
        } else {
          this.initAggregate(slotAddr, elemType, expr.items[i], label);
        }
      }
      return;
    }

    if (type.base === 'struct' && type.ptrDepth === 0 && type.structDef) {
      if (expr.kind === 'init_list') {
        const fields = type.structDef.fields;
        for (let fi = 0; fi < fields.length; fi++) {
          const f = fields[fi];
          if (fi < expr.items.length) {
            this.initAggregate(addr + f.offset, f.type, expr.items[fi], f.name);
          } else {
            const fSlots = getSlotCount(f.type);
            for (let k = 0; k < fSlots; k++) this.mem.set(addr + f.offset + k, 0);
          }
        }
        return;
      }
      const v = this.evalExpr(expr);
      if (v.lvalueAddr && v.type.base === 'struct' && v.type.ptrDepth === 0 && typesEqual(type, v.type)) {
        this.copyStruct(addr, v.lvalueAddr, type.structDef.slotCount);
        return;
      }
      throw new CCompileError(`구조체 변수 '${label}'의 초기값 형식이 올바르지 않습니다.`);
    }

    const val = this.evalExpr(expr);
    if (type.ptrDepth === 0 && val.type.ptrDepth > 0 && type.base !== 'bool') {
      throw new CCompileError(`포인터 값을 일반 변수 '${label}'에 직접 대입할 수 없습니다.`);
    }
    if (type.ptrDepth > 0 && val.type.ptrDepth === 0 && !(expr.kind === 'num' && val.num === 0)) {
      throw new CCompileError(`정수 값을 포인터 '${label}'에 직접 대입할 수 없습니다.`);
    }
    this.mem.set(addr, this.coerceNum(val.num, type));
  }

  private callFunction(name: string, args: CVal[]): CVal {
    const fn = this.program.functions.get(name);
    if (!fn) {
      throw new CCompileError(`정의되지 않은 함수 '${name}()'를 호출했습니다.`);
    }
    if (!fn.body) {
      throw new CCompileError(`함수 '${name}()'의 원형만 선언되고 본문이 정의되지 않았습니다.`);
    }
    if (args.length !== fn.params.length) {
      throw new CCompileError(`함수 '${name}()'의 인자 개수가 맞지 않습니다 (${args.length}/${fn.params.length}).`);
    }
    this.tick();
    this.callDepth++;
    if (this.callDepth > this.MAX_DEPTH) {
      throw new CRuntimeError('함수 호출 깊이가 너무 깊습니다.');
    }

    const stackMark = this.nextStackAddr;
    const fnScope = new Map<string, VarSlot>();
    for (let i = 0; i < fn.params.length; i++) {
      const p = fn.params[i];
      const addr = this.allocStack(p.type);
      if (p.type.base === 'struct' && p.type.ptrDepth === 0 && p.type.structDef) {
        if (
          !args[i].lvalueAddr ||
          args[i].type.base !== 'struct' ||
          args[i].type.ptrDepth > 0 ||
          !typesEqual(p.type, args[i].type)
        ) {
          throw new CCompileError(`함수 '${name}'의 구조체 인자 자료형이 일치하지 않습니다.`);
        }
        this.copyStruct(addr, args[i].lvalueAddr!, p.type.structDef.slotCount);
      } else {
        this.mem.set(addr, this.coerceNum(args[i].num, p.type));
      }
      fnScope.set(p.name, { addr, type: p.type });
    }
    const savedScopes = this.scopes;
    const prevInMain = this.inMainFn;
    this.scopes = [fnScope];
    this.inMainFn = name === 'main';

    let result: CVal = { type: fn.returnType, num: 0 };
    let structSnap: number[] | null = null;
    try {
      const sig = this.execStmts(fn.body);
      if (name === 'main') {
        this.mainScopeSnapshot = this.formatScopeForMemoryBox();
      }
      if (sig?.kind === 'return') {
        if (fn.returnType.base === 'void' && fn.returnType.ptrDepth === 0) {
          if (sig.value !== undefined) {
            throw new CCompileError(`void 함수 '${name}'는 값을 반환할 수 없습니다.`);
          }
        } else if (fn.returnType.base === 'struct' && fn.returnType.ptrDepth === 0 && fn.returnType.structDef) {
          const slots = fn.returnType.structDef.slotCount;
          structSnap = Array.from({ length: slots }, (_, k) =>
            sig.value?.lvalueAddr ? (this.mem.get(sig.value.lvalueAddr + k) ?? 0) : 0
          );
        } else if (sig.value) {
          result = { type: fn.returnType, num: this.coerceNum(sig.value.num, fn.returnType) };
        }
      }
    } finally {
      this.inMainFn = prevInMain;
      this.scopes = savedScopes;
      this.callDepth--;
      this.releaseStackTo(stackMark);
    }

    if (structSnap && fn.returnType.structDef) {
      const retAddr = this.allocStack(fn.returnType);
      for (let k = 0; k < structSnap.length; k++) this.mem.set(retAddr + k, structSnap[k]);
      return { type: fn.returnType, num: retAddr, lvalueAddr: retAddr };
    }
    return result;
  }

  private execBlock(stmts: CStmt[]): ControlFlowSignal | null {
    const stackMark = this.nextStackAddr;
    const blockScope = new Map<string, VarSlot>();
    this.scopes.push(blockScope);
    try {
      return this.execStmts(stmts);
    } finally {
      if (this.inMainFn && this.scopes.length <= 2) {
        this.mainScopeSnapshot = this.formatScopeForMemoryBox();
      }
      this.scopes.pop();
      this.releaseStackTo(stackMark);
    }
  }

  private execStmts(stmts: CStmt[]): ControlFlowSignal | null {
    for (const s of stmts) {
      const sig = this.execStmt(s);
      if (sig) return sig;
    }
    return null;
  }

  private execStmt(s: CStmt): ControlFlowSignal | null {
    switch (s.kind) {
      case 'empty':
        return null;
      case 'block':
        return this.execBlock(s.stmts);
      case 'expr':
        this.evalExpr(s.expr);
        return null;
      case 'var_decl': {
        const cur = this.scopes[this.scopes.length - 1] ?? this.globalVars;
        for (const d of s.decls) {
          if (cur.has(d.name)) {
            throw new CCompileError(`같은 블록에서 변수 '${d.name}'가 중복 선언되었습니다.`);
          }
          this.declareVar(cur, d);
        }
        return null;
      }
      case 'return': {
        const val = s.expr ? this.evalExpr(s.expr) : undefined;
        return new ControlFlowSignal('return', val);
      }
      case 'break':
        return new ControlFlowSignal('break');
      case 'continue':
        return new ControlFlowSignal('continue');
      case 'if': {
        const c = this.evalExpr(s.cond);
        if (c.num !== 0) return this.execStmt(s.thenBranch);
        if (s.elseBranch) return this.execStmt(s.elseBranch);
        return null;
      }
      case 'while': {
        while (true) {
          this.tick();
          if (this.evalExpr(s.cond).num === 0) break;
          const sig = this.execStmt(s.body);
          if (sig?.kind === 'return') return sig;
          if (sig?.kind === 'break') break;
        }
        return null;
      }
      case 'do_while': {
        do {
          this.tick();
          const sig = this.execStmt(s.body);
          if (sig?.kind === 'return') return sig;
          if (sig?.kind === 'break') break;
          if (this.evalExpr(s.cond).num === 0) break;
        } while (true);
        return null;
      }
      case 'for': {
        const forStackMark = this.nextStackAddr;
        const forScope = new Map<string, VarSlot>();
        this.scopes.push(forScope);
        try {
          if (s.init) {
            if ('kind' in s.init && (s.init.kind === 'var_decl' || s.init.kind === 'empty')) {
              this.execStmt(s.init);
            } else {
              this.evalExpr(s.init as CExpr);
            }
          }
          while (true) {
            this.tick();
            if (s.cond && this.evalExpr(s.cond).num === 0) break;
            const sig = this.execStmt(s.body);
            if (sig?.kind === 'return') return sig;
            if (sig?.kind === 'break') break;
            if (s.step) this.evalExpr(s.step);
          }
          return null;
        } finally {
          this.scopes.pop();
          this.releaseStackTo(forStackMark);
        }
      }
      case 'switch': {
        const target = Math.trunc(this.evalExpr(s.expr).num);
        let matchIdx = s.cases.findIndex((c) => c.value === target);
        if (matchIdx === -1) {
          matchIdx = s.cases.findIndex((c) => c.value === null);
        }
        if (matchIdx !== -1) {
          for (let ci = matchIdx; ci < s.cases.length; ci++) {
            const sig = this.execStmts(s.cases[ci].stmts);
            if (sig?.kind === 'return') return sig;
            if (sig?.kind === 'break') break;
            if (sig?.kind === 'continue') return sig;
          }
        }
        return null;
      }
    }
  }

  private evalExpr(e: CExpr): CVal {
    switch (e.kind) {
      case 'num':
        return {
          type: { base: e.isFloat ? (e.isFloat32 ? 'float' : 'double') : 'int', ptrDepth: 0 },
          num: e.isFloat32 ? Math.fround(e.val) : e.val,
        };
      case 'char':
        return { type: { base: 'int', ptrDepth: 0 }, num: e.val };
      case 'str': {
        const addr = this.allocStaticString(e.text);
        return { type: { base: 'char', pointeeConst: true, ptrDepth: 1 }, num: addr };
      }
      case 'ident': {
        const slot = this.lookupVar(e.name);
        if (!slot) throw new CCompileError(`선언되지 않은 변수 '${e.name}'를 사용했습니다.`);
        if (slot.type.arraySize !== undefined) {
          return {
            type: {
              ...slot.type,
              ptrDepth: slot.type.ptrDepth + 1,
              arraySize: slot.type.arrayCols,
              arrayCols: undefined,
              isConst: false,
              pointeeConst: Boolean(slot.type.isConst || slot.type.pointeeConst),
            },
            num: slot.addr,
            lvalueAddr: slot.addr,
            isArrayDecay: true,
          };
        }
        return {
          type: slot.type,
          num: this.mem.get(slot.addr) ?? 0,
          lvalueAddr: slot.addr,
        };
      }
      case 'sizeof_type':
        return { type: { base: 'size_t', unsigned: true, ptrDepth: 0 }, num: getByteSize(e.targetType) };
      case 'sizeof_expr': {
        const t = this.inferExprType(e.expr);
        return { type: { base: 'size_t', unsigned: true, ptrDepth: 0 }, num: getByteSize(t) };
      }
      case 'cast': {
        const v = this.evalExpr(e.expr);
        return { type: e.targetType, num: this.coerceNum(v.num, e.targetType) };
      }
      case 'unary': {
        if (e.op === '&') {
          const v = this.evalExpr(e.expr);
          if (!v.lvalueAddr) throw new CCompileError('주소 연산자(&)는 변수 또는 메모리 위치에만 적용할 수 있습니다.');
          return {
            type: {
              ...v.type,
              ptrDepth: v.type.ptrDepth + 1,
              pointeeConst: v.type.isConst || v.type.pointeeConst,
              isConst: false,
            },
            num: v.lvalueAddr,
          };
        }
        if (e.op === '*') {
          const v = this.evalExpr(e.expr);
          if (v.type.ptrDepth <= 0) throw new CCompileError('포인터가 아닌 값에 역참조(*)를 적용할 수 없습니다.');
          const addr = Math.trunc(v.num);
          const derefType: CType = {
            ...v.type,
            ptrDepth: v.type.ptrDepth - 1,
            isConst: v.type.ptrDepth === 1 ? Boolean(v.type.pointeeConst) : false,
          };
          return { type: derefType, num: this.readAddr(addr), lvalueAddr: addr };
        }
        if (e.op === '++' || e.op === '--') {
          const v = this.evalExpr(e.expr);
          this.ensureWritable(v);
          const stepSlots = v.type.ptrDepth > 0 ? this.getPointeeStride(v.type) : 1;
          const delta = (e.op === '++' ? 1 : -1) * stepSlots;
          const next = v.num + delta;
          this.writeAddr(v.lvalueAddr!, next, v.type);
          return { type: v.type, num: this.coerceNum(next, v.type) };
        }
        const v = this.evalExpr(e.expr);
        if (e.op === '+') return v;
        if (e.op === '-') return { type: v.type, num: -v.num };
        if (e.op === '!') return { type: { base: 'int', ptrDepth: 0 }, num: v.num === 0 ? 1 : 0 };
        if (e.op === '~') {
          if (this.isFloatType(v.type) || v.type.ptrDepth > 0 || v.type.base === 'struct') {
            throw new CCompileError('비트 부정(~) 연산자는 정수에만 사용할 수 있습니다.');
          }
          return { type: { base: 'int', ptrDepth: 0 }, num: ~Math.trunc(v.num) };
        }
        throw new CCompileError(`지원하지 않는 단항 연산자 ${e.op}`);
      }
      case 'postfix': {
        const v = this.evalExpr(e.expr);
        this.ensureWritable(v);
        const oldVal = v.num;
        const stepSlots = v.type.ptrDepth > 0 ? this.getPointeeStride(v.type) : 1;
        const next = oldVal + (e.op === '++' ? 1 : -1) * stepSlots;
        this.writeAddr(v.lvalueAddr!, next, v.type);
        return { type: v.type, num: oldVal };
      }
      case 'index': {
        const arr = this.evalExpr(e.target);
        const idx = Math.trunc(this.evalExpr(e.index).num);
        if (arr.type.ptrDepth <= 0) throw new CCompileError('인덱스 접근은 배열 또는 포인터에만 가능합니다.');
        const baseAddr = Math.trunc(arr.num);
        const stepSlots = this.getPointeeStride(arr.type);
        const elemAddr = baseAddr + idx * stepSlots;
        const derefType: CType = {
          ...arr.type,
          ptrDepth: arr.type.ptrDepth - 1,
          isConst: arr.type.ptrDepth === 1 ? Boolean(arr.type.pointeeConst) : false,
        };
        if (derefType.arraySize !== undefined) {
          return {
            type: {
              ...derefType,
              ptrDepth: derefType.ptrDepth + 1,
              arraySize: undefined,
              arrayCols: undefined,
              isConst: false,
              pointeeConst: Boolean(derefType.isConst || derefType.pointeeConst),
            },
            num: elemAddr,
            lvalueAddr: elemAddr,
            isArrayDecay: true,
          };
        }
        return { type: derefType, num: this.readAddr(elemAddr), lvalueAddr: elemAddr };
      }
      case 'member': {
        const baseVal = this.evalExpr(e.target);
        let structAddr: number;
        let structType = baseVal.type;
        if (e.viaPtr) {
          if (baseVal.type.ptrDepth !== 1 || baseVal.type.base !== 'struct') {
            throw new CCompileError("'->' 연산자는 구조체 포인터에만 사용할 수 있습니다.");
          }
          structAddr = Math.trunc(baseVal.num);
          if (structAddr === 0) throw new CRuntimeError('NULL 구조체 포인터를 역참조했습니다.');
          structType = { ...baseVal.type, ptrDepth: 0 };
        } else {
          if (baseVal.type.ptrDepth > 0 || baseVal.type.base !== 'struct') {
            throw new CCompileError("'.' 연산자는 구조체 변수에만 사용할 수 있습니다.");
          }
          structAddr = baseVal.lvalueAddr ?? 0;
        }
        const def = structType.structDef;
        const field = def?.fields.find((f) => f.name === e.field);
        if (!field) throw new CCompileError(`구조체에 '${e.field}' 멤버가 없습니다.`);
        const fAddr = structAddr + field.offset;
        const structConst = e.viaPtr ? Boolean(baseVal.type.pointeeConst) : Boolean(baseVal.type.isConst);
        if (field.type.arraySize !== undefined) {
          return {
            type: {
              ...field.type,
              ptrDepth: field.type.ptrDepth + 1,
              arraySize: undefined,
              isConst: false,
              pointeeConst: Boolean(field.type.isConst || field.type.pointeeConst || structConst),
            },
            num: fAddr,
            lvalueAddr: fAddr,
            isArrayDecay: true,
          };
        }
        return {
          type: { ...field.type, isConst: Boolean(field.type.isConst || structConst) },
          num: this.readAddr(fAddr),
          lvalueAddr: fAddr,
        };
      }
      case 'assign': {
        const lhs = this.evalExpr(e.left);
        this.ensureWritable(lhs);
        const rhs = this.evalExpr(e.right);
        if (lhs.type.base === 'struct' && lhs.type.ptrDepth === 0 && lhs.type.structDef) {
          if (e.op !== '=' || rhs.type.base !== 'struct' || rhs.type.ptrDepth > 0 || !rhs.lvalueAddr || !typesEqual(lhs.type, rhs.type)) {
            throw new CCompileError('구조체 대입에는 같은 구조체 값이 필요합니다.');
          }
          this.copyStruct(lhs.lvalueAddr!, rhs.lvalueAddr, lhs.type.structDef.slotCount);
          return { type: lhs.type, num: lhs.lvalueAddr!, lvalueAddr: lhs.lvalueAddr };
        }
        if (lhs.type.ptrDepth === 0 && rhs.type.ptrDepth > 0 && lhs.type.base !== 'bool') {
          throw new CCompileError('포인터를 일반 변수에 대입할 수 없습니다.');
        }
        if (lhs.type.ptrDepth > 0 && rhs.type.ptrDepth === 0 && e.op === '=' && !(e.right.kind === 'num' && rhs.num === 0)) {
          throw new CCompileError('정수를 포인터 변수에 대입할 수 없습니다.');
        }
        let resNum: number;
        if (lhs.type.ptrDepth > 0 && (e.op === '+=' || e.op === '-=')) {
          if (rhs.type.ptrDepth > 0 || this.isFloatType(rhs.type)) {
            throw new CCompileError('포인터 복합 대입에는 정수 오프셋만 사용할 수 있습니다.');
          }
          const stepSlots = this.getPointeeStride(lhs.type);
          resNum = Math.trunc(lhs.num) + (e.op === '+=' ? 1 : -1) * Math.trunc(rhs.num) * stepSlots;
        } else if (['&=', '|=', '^=', '<<=', '>>='].includes(e.op)) {
          if (this.isFloatType(lhs.type) || this.isFloatType(rhs.type) || lhs.type.ptrDepth > 0 || rhs.type.ptrDepth > 0) {
            throw new CCompileError(`비트 복합 대입(${e.op}) 연산자는 정수에만 사용할 수 있습니다.`);
          }
          const li = Math.trunc(lhs.num);
          const ri = Math.trunc(rhs.num);
          if (e.op === '&=') resNum = li & ri;
          else if (e.op === '|=') resNum = li | ri;
          else if (e.op === '^=') resNum = li ^ ri;
          else if (e.op === '<<=') resNum = li << ri;
          else resNum = li >> ri;
        } else if (e.op === '=') resNum = rhs.num;
        else if (e.op === '+=') resNum = lhs.num + rhs.num;
        else if (e.op === '-=') resNum = lhs.num - rhs.num;
        else if (e.op === '*=') resNum = lhs.num * rhs.num;
        else if (e.op === '/=') {
          const outT = this.promoteType(lhs.type, rhs.type);
          if (!this.isFloatType(outT) && Math.trunc(rhs.num) === 0) throw new CRuntimeError('0으로 나눌 수 없습니다.');
          resNum = this.isFloatType(outT) ? lhs.num / rhs.num : Math.trunc(lhs.num / rhs.num);
        } else {
          if (this.isFloatType(lhs.type) || this.isFloatType(rhs.type)) {
            throw new CCompileError('나머지(%=) 연산자는 정수에만 사용할 수 있습니다.');
          }
          if (Math.trunc(rhs.num) === 0) throw new CRuntimeError('0으로 나머지 연산을 할 수 없습니다.');
          resNum = Math.trunc(lhs.num) % Math.trunc(rhs.num);
        }
        const coerced = this.coerceNum(resNum, lhs.type);
        this.writeAddr(lhs.lvalueAddr!, coerced, lhs.type);
        return { type: lhs.type, num: coerced };
      }
      case 'ternary': {
        const c = this.evalExpr(e.cond);
        const v = c.num !== 0 ? this.evalExpr(e.thenExpr) : this.evalExpr(e.elseExpr);
        const tT = this.inferExprType(e.thenExpr);
        const eT = this.inferExprType(e.elseExpr);
        if (tT.ptrDepth === 0 && eT.ptrDepth === 0 && tT.base !== 'struct' && eT.base !== 'struct') {
          const outT = this.promoteType(tT, eT);
          return { type: outT, num: this.coerceNum(v.num, outT) };
        }
        return v;
      }
      case 'binary': {
        if (e.op === ',') {
          this.evalExpr(e.left);
          return this.evalExpr(e.right);
        }
        if (e.op === '&&') {
          const l = this.evalExpr(e.left);
          if (l.num === 0) return { type: { base: 'int', ptrDepth: 0 }, num: 0 };
          const r = this.evalExpr(e.right);
          return { type: { base: 'int', ptrDepth: 0 }, num: r.num !== 0 ? 1 : 0 };
        }
        if (e.op === '||') {
          const l = this.evalExpr(e.left);
          if (l.num !== 0) return { type: { base: 'int', ptrDepth: 0 }, num: 1 };
          const r = this.evalExpr(e.right);
          return { type: { base: 'int', ptrDepth: 0 }, num: r.num !== 0 ? 1 : 0 };
        }
        const l = this.evalExpr(e.left);
        const r = this.evalExpr(e.right);
        // Pointer subtraction / pointer + integer offset / integer + pointer offset
        if (l.type.ptrDepth > 0 && r.type.ptrDepth > 0 && e.op === '-') {
          const stepSlots = this.getPointeeStride(l.type);
          return { type: { base: 'int', ptrDepth: 0 }, num: Math.trunc((Math.trunc(l.num) - Math.trunc(r.num)) / stepSlots) };
        }
        if (l.type.ptrDepth > 0 && r.type.ptrDepth === 0 && (e.op === '+' || e.op === '-')) {
          const stepSlots = this.getPointeeStride(l.type);
          const nextAddr = Math.trunc(l.num) + (e.op === '+' ? 1 : -1) * Math.trunc(r.num) * stepSlots;
          return { type: l.type, num: nextAddr };
        }
        if (l.type.ptrDepth === 0 && r.type.ptrDepth > 0 && e.op === '+') {
          const stepSlots = this.getPointeeStride(r.type);
          const nextAddr = Math.trunc(r.num) + Math.trunc(l.num) * stepSlots;
          return { type: r.type, num: nextAddr };
        }
        if (e.op === '+') {
          const outT = this.promoteType(l.type, r.type);
          return { type: outT, num: this.coerceNum(l.num + r.num, outT) };
        }
        if (e.op === '-') {
          const outT = this.promoteType(l.type, r.type);
          return { type: outT, num: this.coerceNum(l.num - r.num, outT) };
        }
        if (e.op === '*') {
          const outT = this.promoteType(l.type, r.type);
          return { type: outT, num: this.coerceNum(l.num * r.num, outT) };
        }
        if (e.op === '/') {
          const outT = this.promoteType(l.type, r.type);
          if (!this.isFloatType(outT) && Math.trunc(r.num) === 0) throw new CRuntimeError('0으로 나눌 수 없습니다.');
          const v = this.isFloatType(outT) ? l.num / r.num : Math.trunc(l.num / r.num);
          return { type: outT, num: this.coerceNum(v, outT) };
        }
        if (e.op === '%') {
          if (this.isFloatType(l.type) || this.isFloatType(r.type) || l.type.ptrDepth > 0 || r.type.ptrDepth > 0) {
            throw new CCompileError('나머지(%) 연산자는 정수에만 사용할 수 있습니다.');
          }
          if (Math.trunc(r.num) === 0) throw new CRuntimeError('0으로 나머지 연산을 할 수 없습니다.');
          const outT = this.promoteType(l.type, r.type);
          return { type: outT, num: this.coerceNum(Math.trunc(l.num) % Math.trunc(r.num), outT) };
        }
        const cmpMap: Record<string, boolean> = {
          '==': l.num === r.num,
          '!=': l.num !== r.num,
          '<': l.num < r.num,
          '>': l.num > r.num,
          '<=': l.num <= r.num,
          '>=': l.num >= r.num,
        };
        if (e.op in cmpMap) {
          if ((l.type.ptrDepth === 0 && l.type.base === 'struct') || (r.type.ptrDepth === 0 && r.type.base === 'struct')) {
            throw new CCompileError('구조체 변수는 비교 연산자로 직접 비교할 수 없습니다.');
          }
          return { type: { base: 'int', ptrDepth: 0 }, num: cmpMap[e.op] ? 1 : 0 };
        }
        if (e.op === '&' || e.op === '|' || e.op === '^' || e.op === '<<' || e.op === '>>') {
          if (this.isFloatType(l.type) || this.isFloatType(r.type) || l.type.ptrDepth > 0 || r.type.ptrDepth > 0) {
            throw new CCompileError(`비트/시프트(${e.op}) 연산자는 정수에만 사용할 수 있습니다.`);
          }
          const outT = this.promoteType(l.type, r.type);
          const li = Math.trunc(l.num);
          const ri = Math.trunc(r.num);
          const val = e.op === '&' ? (li & ri) : e.op === '|' ? (li | ri) : e.op === '^' ? (li ^ ri) : e.op === '<<' ? (li << ri) : (li >> ri);
          return { type: outT, num: this.coerceNum(val, outT) };
        }
        throw new CCompileError(`지원되지 않는 연산자 ${e.op}`);
      }
      case 'call':
        return this.evalCall(e.callee, e.args);
      case 'init_list':
        return { type: { base: 'int', ptrDepth: 0 }, num: 0 };
    }
  }

  private inferExprType(e: CExpr): CType {
    switch (e.kind) {
      case 'num':
        return { base: e.isFloat ? (e.isFloat32 ? 'float' : 'double') : 'int', ptrDepth: 0 };
      case 'char':
        return { base: 'int', ptrDepth: 0 };
      case 'str':
        return { base: 'char', arraySize: e.text.length + 1, ptrDepth: 0 };
      case 'ident': {
        const slot = this.lookupVar(e.name);
        if (!slot) throw new CCompileError(`선언되지 않은 변수 '${e.name}'입니다.`);
        return slot.type;
      }
      case 'cast':
        return e.targetType;
      case 'unary': {
        const inner = this.inferExprType(e.expr);
        if (e.op === '&') return { ...inner, ptrDepth: inner.ptrDepth + 1, arraySize: undefined };
        if (e.op === '*') {
          if (inner.ptrDepth > 0) return { ...inner, ptrDepth: inner.ptrDepth - 1, arraySize: undefined };
          if (inner.arraySize !== undefined) return { ...inner, arraySize: undefined };
        }
        return inner;
      }
      case 'index': {
        const inner = this.inferExprType(e.target);
        if (inner.arraySize !== undefined) return popOuterArrayDim(inner);
        if (inner.ptrDepth > 0) return { ...inner, ptrDepth: inner.ptrDepth - 1 };
        return inner;
      }
      case 'member': {
        const inner = this.inferExprType(e.target);
        const f = inner.structDef?.fields.find((x) => x.name === e.field);
        return f ? f.type : { base: 'int', ptrDepth: 0 };
      }
      case 'binary': {
        const l = this.inferExprType(e.left);
        const r = this.inferExprType(e.right);
        if (l.ptrDepth > 0) return l;
        return this.promoteType(l, r);
      }
      case 'call': {
        if (e.callee === 'strlen') return { base: 'size_t', unsigned: true, ptrDepth: 0 };
        if (e.callee === 'strcat' || e.callee === 'strncpy' || e.callee === 'strcpy') return { base: 'char', ptrDepth: 1 };
        const fn = this.program.functions.get(e.callee);
        return fn ? fn.returnType : { base: 'int', ptrDepth: 0 };
      }
      default:
        return { base: 'int', ptrDepth: 0 };
    }
  }

  private ensureWritable(v: CVal): void {
    if (!v.lvalueAddr || v.isArrayDecay) {
      throw new CCompileError('값을 변경할 수 있는 대입 대상이 아닙니다.');
    }
    if (v.type.isConst) {
      throw new CCompileError('const로 선언된 읽기 전용 값은 변경할 수 없습니다.');
    }
    const reg = this.findRegion(v.lvalueAddr);
    if (reg?.readOnly) {
      throw new CCompileError('const 또는 읽기 전용 문자열 영역에는 쓸 수 없습니다.');
    }
  }

  private isFloatType(t: CType): boolean {
    return t.ptrDepth === 0 && (t.base === 'float' || t.base === 'double');
  }

  private promoteType(a: CType, b: CType): CType {
    if ((a.ptrDepth === 0 && a.base === 'double') || (b.ptrDepth === 0 && b.base === 'double')) {
      return { base: 'double', ptrDepth: 0 };
    }
    if ((a.ptrDepth === 0 && a.base === 'float') || (b.ptrDepth === 0 && b.base === 'float')) {
      return { base: 'float', ptrDepth: 0 };
    }
    if ((a.ptrDepth === 0 && a.base === 'size_t') || (b.ptrDepth === 0 && b.base === 'size_t')) {
      return { base: 'size_t', unsigned: true, ptrDepth: 0 };
    }
    if ((a.ptrDepth === 0 && a.base === 'long') || (b.ptrDepth === 0 && b.base === 'long')) {
      return { base: 'long', unsigned: Boolean(a.unsigned || b.unsigned), ptrDepth: 0 };
    }
    const isUnsigned = Boolean((a.ptrDepth === 0 && a.unsigned) || (b.ptrDepth === 0 && b.unsigned));
    return { base: 'int', unsigned: isUnsigned, ptrDepth: 0 };
  }

  private evalCall(name: string, argExprs: CExpr[]): CVal {
    const builtinArity: Record<string, number> = {
      puts: 1,
      putchar: 1,
      getchar: 0,
      strlen: 1,
      strcpy: 2,
      strcat: 2,
      strcmp: 2,
      strncpy: 3,
      malloc: 1,
      calloc: 2,
      free: 1,
      abs: 1,
    };
    const needArgs = builtinArity[name];
    if (needArgs !== undefined && argExprs.length !== needArgs) {
      throw new CCompileError(`함수 '${name}()'의 인자 개수가 맞지 않습니다 (${argExprs.length}/${needArgs}).`);
    }
    if (name === 'printf') {
      if (!this.headers.has('stdio.h')) {
        throw new CCompileError('printf()를 사용하려면 #include <stdio.h>가 필요합니다.');
      }
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args.length === 0 || args[0].type.base !== 'char' || args[0].type.ptrDepth === 0) {
        throw new CCompileError('printf()의 첫 번째 인자는 형식 문자열이어야 합니다.');
      }
      const fmt = this.readCString(Math.trunc(args[0].num));
      const piece = this.formatPrintf(fmt, args.slice(1));
      this.stdout += piece;
      this.displayStdout += piece;
      return { type: { base: 'int', ptrDepth: 0 }, num: piece.length };
    }
    if (name === 'scanf') {
      if (!this.headers.has('stdio.h')) {
        throw new CCompileError('scanf()를 사용하려면 #include <stdio.h>가 필요합니다.');
      }
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args.length < 2 || args[0].type.base !== 'char' || args[0].type.ptrDepth === 0) {
        throw new CCompileError('scanf()에는 형식 문자열과 입력 변수 주소(&)가 필요합니다.');
      }
      const fmt = this.readCString(Math.trunc(args[0].num));
      const assigned = this.runScanf(fmt, args.slice(1));
      return { type: { base: 'int', ptrDepth: 0 }, num: assigned };
    }
    if (name === 'puts') {
      if (!this.headers.has('stdio.h')) throw new CCompileError('puts()를 쓰려면 #include <stdio.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args[0].type.ptrDepth === 0 || args[0].type.base !== 'char') {
        throw new CCompileError('puts()의 인자는 문자열(char *)이어야 합니다.');
      }
      const line = `${this.readCString(Math.trunc(args[0].num))}\n`;
      this.stdout += line;
      this.displayStdout += line;
      return { type: { base: 'int', ptrDepth: 0 }, num: line.length };
    }
    if (name === 'putchar') {
      if (!this.headers.has('stdio.h')) throw new CCompileError('putchar()를 쓰려면 #include <stdio.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      const ch = String.fromCharCode(Math.trunc(args[0].num) & 0xff);
      this.stdout += ch;
      this.displayStdout += ch;
      return { type: { base: 'int', ptrDepth: 0 }, num: ch.charCodeAt(0) };
    }
    if (name === 'getchar') {
      if (!this.headers.has('stdio.h')) throw new CCompileError('getchar()를 쓰려면 #include <stdio.h>가 필요합니다.');
      const ch = this.nextScanfChar(false);
      if (ch === null) return { type: { base: 'int', ptrDepth: 0 }, num: -1 };
      this.echoScanfToken(ch);
      return { type: { base: 'int', ptrDepth: 0 }, num: ch.charCodeAt(0) };
    }
    if (name === 'strlen') {
      if (!this.headers.has('string.h')) throw new CCompileError('strlen()을 쓰려면 #include <string.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args[0].type.ptrDepth === 0 || args[0].type.base !== 'char') {
        throw new CCompileError('strlen()의 인자는 문자열(char *)이어야 합니다.');
      }
      const s = this.readCString(Math.trunc(args[0].num));
      return { type: { base: 'size_t', unsigned: true, ptrDepth: 0 }, num: s.length };
    }
    if (name === 'strcpy') {
      if (!this.headers.has('string.h')) throw new CCompileError('strcpy()를 쓰려면 #include <string.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args[0].type.ptrDepth === 0 || args[0].type.base !== 'char' || args[1].type.ptrDepth === 0 || args[1].type.base !== 'char') {
        throw new CCompileError('strcpy()의 인자는 문자열(char *)이어야 합니다.');
      }
      const destAddr = Math.trunc(args[0].num);
      const srcStr = this.readCString(Math.trunc(args[1].num));
      const reg = this.findRegion(destAddr);
      if (!reg || reg.readOnly) throw new CCompileError('strcpy()의 대상은 쓰기 가능한 배열이어야 합니다.');
      if (destAddr - reg.baseAddr + srcStr.length + 1 > reg.slotCount) {
        throw new CRuntimeError('strcpy() 대상 배열의 크기가 부족합니다.');
      }
      for (let i = 0; i < srcStr.length; i++) this.writeAddr(destAddr + i, srcStr.charCodeAt(i), { base: 'char', ptrDepth: 0 });
      this.writeAddr(destAddr + srcStr.length, 0, { base: 'char', ptrDepth: 0 });
      return { type: { base: 'char', ptrDepth: 1 }, num: destAddr };
    }
    if (name === 'strcat') {
      if (!this.headers.has('string.h')) throw new CCompileError('strcat()을 쓰려면 #include <string.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args[0].type.ptrDepth === 0 || args[0].type.base !== 'char' || args[1].type.ptrDepth === 0 || args[1].type.base !== 'char') {
        throw new CCompileError('strcat()의 인자는 문자열(char *)이어야 합니다.');
      }
      const destAddr = Math.trunc(args[0].num);
      const curStr = this.readCString(destAddr);
      const srcStr = this.readCString(Math.trunc(args[1].num));
      const reg = this.findRegion(destAddr);
      if (!reg || reg.readOnly) throw new CCompileError('strcat()의 대상은 쓰기 가능한 배열이어야 합니다.');
      if (destAddr - reg.baseAddr + curStr.length + srcStr.length + 1 > reg.slotCount) {
        throw new CRuntimeError('strcat() 대상 배열의 크기가 부족합니다.');
      }
      for (let i = 0; i < srcStr.length; i++) {
        this.writeAddr(destAddr + curStr.length + i, srcStr.charCodeAt(i), { base: 'char', ptrDepth: 0 });
      }
      this.writeAddr(destAddr + curStr.length + srcStr.length, 0, { base: 'char', ptrDepth: 0 });
      return { type: { base: 'char', ptrDepth: 1 }, num: destAddr };
    }
    if (name === 'strncpy') {
      if (!this.headers.has('string.h')) throw new CCompileError('strncpy()를 쓰려면 #include <string.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args[0].type.ptrDepth === 0 || args[0].type.base !== 'char' || args[1].type.ptrDepth === 0 || args[1].type.base !== 'char') {
        throw new CCompileError('strncpy()의 인자는 문자열(char *)이어야 합니다.');
      }
      const destAddr = Math.trunc(args[0].num);
      const srcStr = this.readCString(Math.trunc(args[1].num));
      const n = Math.max(0, Math.trunc(args[2].num));
      const reg = this.findRegion(destAddr);
      if (!reg || reg.readOnly) throw new CCompileError('strncpy()의 대상은 쓰기 가능한 배열이어야 합니다.');
      if (destAddr - reg.baseAddr + n > reg.slotCount) {
        throw new CRuntimeError('strncpy() 대상 배열의 크기가 부족합니다.');
      }
      for (let i = 0; i < n; i++) {
        const chCode = i < srcStr.length ? srcStr.charCodeAt(i) : 0;
        this.writeAddr(destAddr + i, chCode, { base: 'char', ptrDepth: 0 });
      }
      return { type: { base: 'char', ptrDepth: 1 }, num: destAddr };
    }
    if (name === 'strcmp') {
      if (!this.headers.has('string.h')) throw new CCompileError('strcmp()를 쓰려면 #include <string.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      if (args[0].type.ptrDepth === 0 || args[0].type.base !== 'char' || args[1].type.ptrDepth === 0 || args[1].type.base !== 'char') {
        throw new CCompileError('strcmp()의 인자는 문자열(char *)이어야 합니다.');
      }
      const a = this.readCString(Math.trunc(args[0].num));
      const b = this.readCString(Math.trunc(args[1].num));
      const cmp = a === b ? 0 : a < b ? -1 : 1;
      return { type: { base: 'int', ptrDepth: 0 }, num: cmp };
    }
    if (name === 'malloc' || name === 'calloc') {
      if (!this.headers.has('stdlib.h')) throw new CCompileError(`${name}()을 쓰려면 #include <stdlib.h>가 필요합니다.`);
      const args = argExprs.map((a) => this.evalExpr(a));
      const count = Math.trunc(args[0].num);
      const elemBytes = Math.trunc(args[1]?.num ?? 1);
      const bytes = name === 'calloc' ? count * elemBytes : count;
      const exactSlots = name === 'calloc' && count >= 2 && (elemBytes === 1 || elemBytes === 4)
        ? count
        : undefined;
      const ptr = this.allocHeap(bytes, name === 'calloc', exactSlots);
      return { type: { base: 'void', ptrDepth: 1 }, num: ptr };
    }
    if (name === 'free') {
      if (!this.headers.has('stdlib.h')) throw new CCompileError('free()를 쓰려면 #include <stdlib.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      const ptr = Math.trunc(args[0].num);
      if (ptr !== 0) {
        const reg = this.regions.get(ptr);
        if (!reg || !reg.isHeap) throw new CRuntimeError('malloc()으로 할당한 포인터만 free()로 해제할 수 있습니다.');
        if (reg.freed) throw new CRuntimeError('이미 해제된 메모리를 다시 free()할 수 없습니다.');
        reg.freed = true;
      }
      return { type: { base: 'void', ptrDepth: 0 }, num: 0 };
    }
    if (name === 'abs') {
      if (!this.headers.has('stdlib.h')) throw new CCompileError('abs()를 쓰려면 #include <stdlib.h>가 필요합니다.');
      const args = argExprs.map((a) => this.evalExpr(a));
      return { type: { base: 'int', ptrDepth: 0 }, num: Math.abs(Math.trunc(args[0].num)) };
    }

    const args = argExprs.map((a) => this.evalExpr(a));
    return this.callFunction(name, args);
  }

  private formatFixedHalfToEven(absVal: number, p: number): string {
    if (Number.isNaN(absVal)) return 'nan';
    if (!Number.isFinite(absVal)) return 'inf';
    const ext = absVal.toFixed(Math.min(100, p + 25));
    const dotIdx = ext.indexOf('.');
    const intPart = dotIdx === -1 ? ext : ext.slice(0, dotIdx);
    const fracPart = dotIdx === -1 ? '' : ext.slice(dotIdx + 1);
    if (fracPart.length <= p) return absVal.toFixed(p);
    const nextDigit = fracPart[p];
    const rest = fracPart.slice(p + 1);
    if (nextDigit !== '5' || !/^0*$/.test(rest)) return absVal.toFixed(p);
    const truncatedFrac = fracPart.slice(0, p);
    const lastChar = p > 0 ? truncatedFrac[p - 1] : intPart[intPart.length - 1];
    if (parseInt(lastChar, 10) % 2 === 0) {
      return p > 0 ? `${intPart}.${truncatedFrac}` : intPart;
    }
    const digits = (intPart + truncatedFrac).split('').map((d) => Number(d));
    let carry = 1;
    for (let idx = digits.length - 1; idx >= 0 && carry > 0; idx--) {
      const sum = digits[idx] + carry;
      digits[idx] = sum % 10;
      carry = Math.floor(sum / 10);
    }
    const all = (carry > 0 ? '1' : '') + digits.join('');
    if (p === 0) return all;
    return `${all.slice(0, all.length - p)}.${all.slice(all.length - p)}`;
  }

  private formatPrintf(fmt: string, args: CVal[]): string {
    let out = '';
    let ai = 0;
    let i = 0;
    while (i < fmt.length) {
      if (fmt[i] !== '%') {
        out += fmt[i];
        i++;
        continue;
      }
      i++;
      if (fmt[i] === '%') {
        out += '%';
        i++;
        continue;
      }
      const m = fmt.slice(i).match(/^([-+0 ]*)(\d*)(?:\.(\d+))?(hh|h|l|ll|z)?([diufFcspxX])/);
      if (!m) {
        throw new CCompileError('지원하지 않는 printf() 서식 지정자입니다.');
      }
      i += m[0].length;
      const flags = m[1] || '';
      const width = m[2] ? parseInt(m[2], 10) : 0;
      const hasPrec = m[3] !== undefined;
      const lenMod = m[4] || '';
      const spec = m[5];
      const prec = hasPrec ? parseInt(m[3], 10) : (spec === 'f' || spec === 'F' ? 6 : undefined);
      const arg = args[ai++];
      if (!arg) throw new CCompileError('printf() 서식 지정자에 대응하는 인자가 부족합니다.');

      const leftAlign = flags.includes('-');
      const plusSign = flags.includes('+');
      const spaceSign = flags.includes(' ');
      const zeroPad = flags.includes('0') && !leftAlign && !(hasPrec && 'diuxX'.includes(spec));

      if (spec === 'f' || spec === 'F') {
        if (arg.type.ptrDepth > 0 || !this.isFloatType(arg.type)) {
          throw new CCompileError(`printf()의 %${spec} 서식에는 실수(double/float) 인자가 필요합니다.`);
        }
      } else if ('diuxXc'.includes(spec)) {
        if (arg.type.ptrDepth > 0 || this.isFloatType(arg.type) || arg.type.base === 'struct') {
          throw new CCompileError(`printf()의 %${spec} 서식에는 정수/문자 인자가 필요합니다.`);
        }
      } else if (spec === 's') {
        if (arg.type.ptrDepth === 0 || arg.type.base !== 'char') {
          throw new CCompileError('printf()의 %s 서식에는 문자열(char *) 인자가 필요합니다.');
        }
      } else if (spec === 'p') {
        if (arg.type.ptrDepth === 0) {
          throw new CCompileError('printf()의 %p 서식에는 포인터 인자가 필요합니다.');
        }
      }

      let piece = '';
      if (spec === 'd' || spec === 'i') {
        const n = (lenMod === 'l' || lenMod === 'll' || lenMod === 'z') ? Math.trunc(arg.num) : (Math.trunc(arg.num) | 0);
        const sign = n < 0 ? '-' : plusSign ? '+' : spaceSign ? ' ' : '';
        let digits = String(Math.abs(n));
        if (prec !== undefined) digits = prec === 0 && n === 0 ? '' : digits.padStart(prec, '0');
        if (zeroPad && width > sign.length + digits.length) {
          digits = digits.padStart(width - sign.length, '0');
        }
        piece = sign + digits;
      } else if (spec === 'u' || spec === 'x' || spec === 'X') {
        const u = Math.trunc(arg.num) >>> 0;
        let digits = spec === 'u' ? String(u) : (spec === 'X' ? u.toString(16).toUpperCase() : u.toString(16));
        if (prec !== undefined) digits = prec === 0 && u === 0 ? '' : digits.padStart(prec, '0');
        if (zeroPad && width > digits.length) {
          digits = digits.padStart(width, '0');
        }
        piece = digits;
      } else if (spec === 'f' || spec === 'F') {
        const neg = arg.num < 0 || Object.is(arg.num, -0);
        const sign = Number.isNaN(arg.num) ? '' : neg ? '-' : plusSign ? '+' : spaceSign ? ' ' : '';
        let body = this.formatFixedHalfToEven(Math.abs(Number(arg.num)), prec ?? 6);
        if (Number.isFinite(arg.num) && zeroPad && width > sign.length + body.length) {
          body = body.padStart(width - sign.length, '0');
        }
        piece = sign + body;
      } else if (spec === 'c') {
        piece = String.fromCharCode(Math.trunc(arg.num) & 0xff);
      } else if (spec === 's') {
        piece = this.readCString(Math.trunc(arg.num));
        if (prec !== undefined) piece = piece.slice(0, prec);
      } else if (spec === 'p') {
        piece = arg.num === 0 ? '0x0' : '0x' + (Math.trunc(arg.num) >>> 0).toString(16);
      }
      if (width > 0 && piece.length < width) {
        piece = leftAlign ? piece.padEnd(width, ' ') : piece.padStart(width, ' ');
      }
      out += piece;
    }
    return out;
  }

  private skipScanfWs(): void {
    let idx = 0;
    while (idx < this.stdinCharBuffer.length && /\s/.test(this.stdinCharBuffer[idx])) {
      if (this.stdinCharBuffer[idx] === '\n') this.stdinLineIndex++;
      idx++;
    }
    this.stdinCharBuffer = this.stdinCharBuffer.slice(idx);
  }

  private consumeScanfPrefix(re: RegExp): string | null {
    const m = this.stdinCharBuffer.match(re);
    if (!m) return null;
    const tok = m[0];
    this.stdinCharBuffer = this.stdinCharBuffer.slice(tok.length);
    return tok;
  }

  private nextScanfChar(skipWs: boolean): string | null {
    if (skipWs) this.skipScanfWs();
    if (this.stdinCharBuffer.length === 0) {
      if (this.pauseOnMissingInput) {
        throw new InputPauseSignal(Math.max(this.stdinLineIndex, this.providedLines.length));
      }
      return null;
    }
    const ch = this.stdinCharBuffer[0];
    if (ch === '\n') this.stdinLineIndex++;
    this.stdinCharBuffer = this.stdinCharBuffer.slice(1);
    return ch;
  }

  private echoScanfToken(tok: string): void {
    const nextCh = this.stdinCharBuffer[0];
    const sep = nextCh === ' ' || nextCh === '\t' ? ' ' : '\n';
    this.displayStdout += `${tok}${sep}`;
  }

  private runScanf(fmt: string, destArgs: CVal[]): number {
    let ai = 0;
    let i = 0;
    let assigned = 0;
    let sawConversion = false;
    while (i < fmt.length) {
      if (/\s/.test(fmt[i])) {
        while (i < fmt.length && /\s/.test(fmt[i])) i++;
        this.skipScanfWs();
        continue;
      }
      if (fmt[i] !== '%') {
        if (this.stdinCharBuffer.length === 0) {
          if (this.pauseOnMissingInput) {
            throw new InputPauseSignal(Math.max(this.stdinLineIndex, this.providedLines.length));
          }
          return sawConversion ? assigned : -1;
        }
        if (this.stdinCharBuffer[0] !== fmt[i]) {
          return assigned;
        }
        if (this.stdinCharBuffer[0] === '\n') this.stdinLineIndex++;
        this.stdinCharBuffer = this.stdinCharBuffer.slice(1);
        i++;
        continue;
      }
      i++;
      if (fmt[i] === '%') {
        if (this.stdinCharBuffer[0] !== '%') return assigned;
        this.stdinCharBuffer = this.stdinCharBuffer.slice(1);
        i++;
        continue;
      }
      const m = fmt.slice(i).match(/^(hh|h|ll|l|z)?([diufcsx])/);
      if (!m) {
        throw new CCompileError('지원하지 않는 scanf() 서식 지정자입니다.');
      }
      i += m[0].length;
      const spec = m[2];
      const dest = destArgs[ai++];
      if (!dest || dest.type.ptrDepth <= 0) {
        throw new CCompileError('scanf() 대상에는 & 기호를 붙인 변수 주소를 전달해야 합니다.');
      }
      const destAddr = Math.trunc(dest.num);
      const targetType: CType = { ...dest.type, ptrDepth: dest.type.ptrDepth - 1 };

      if (spec === 'c') {
        if (targetType.ptrDepth > 0 || targetType.base !== 'char') {
          throw new CCompileError('scanf()의 %c 대상은 char 변수 주소여야 합니다.');
        }
      } else if (spec === 's') {
        if (targetType.base !== 'char') {
          throw new CCompileError('scanf()의 %s 대상은 char 배열 또는 char *여야 합니다.');
        }
      } else if (spec === 'f') {
        if (targetType.ptrDepth > 0 || !this.isFloatType(targetType) || (m[1] === 'l') !== (targetType.base === 'double')) {
          throw new CCompileError('scanf()의 실수 서식(%f/%lf)과 대상 변수의 자료형(float/double)이 일치하지 않습니다.');
        }
      } else {
        if (targetType.ptrDepth > 0 || this.isFloatType(targetType) || targetType.base === 'struct') {
          throw new CCompileError(`scanf()의 %${spec} 서식에는 정수 변수 주소를 전달해야 합니다.`);
        }
      }

      if (spec === 'c') {
        const ch = this.nextScanfChar(false);
        if (ch === null) return sawConversion ? assigned : -1;
        sawConversion = true;
        this.echoScanfToken(ch);
        this.writeAddr(destAddr, ch.charCodeAt(0), { base: 'char', ptrDepth: 0 });
        assigned++;
      } else if (spec === 's') {
        this.skipScanfWs();
        if (this.stdinCharBuffer.length === 0) {
          if (this.pauseOnMissingInput) {
            throw new InputPauseSignal(Math.max(this.stdinLineIndex, this.providedLines.length));
          }
          return sawConversion ? assigned : -1;
        }
        sawConversion = true;
        const tok = this.consumeScanfPrefix(/^\S+/);
        if (!tok) return assigned;
        this.echoScanfToken(tok);
        for (let k = 0; k < tok.length; k++) {
          this.writeAddr(destAddr + k, tok.charCodeAt(k), { base: 'char', ptrDepth: 0 });
        }
        this.writeAddr(destAddr + tok.length, 0, { base: 'char', ptrDepth: 0 });
        assigned++;
      } else if (spec === 'f') {
        this.skipScanfWs();
        if (this.stdinCharBuffer.length === 0) {
          if (this.pauseOnMissingInput) {
            throw new InputPauseSignal(Math.max(this.stdinLineIndex, this.providedLines.length));
          }
          return sawConversion ? assigned : -1;
        }
        sawConversion = true;
        const tok = this.consumeScanfPrefix(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);
        if (!tok) return assigned;
        this.echoScanfToken(tok);
        this.writeAddr(destAddr, parseFloat(tok), targetType);
        assigned++;
      } else {
        this.skipScanfWs();
        if (this.stdinCharBuffer.length === 0) {
          if (this.pauseOnMissingInput) {
            throw new InputPauseSignal(Math.max(this.stdinLineIndex, this.providedLines.length));
          }
          return sawConversion ? assigned : -1;
        }
        sawConversion = true;
        const tok = this.consumeScanfPrefix(spec === 'x' ? /^[+-]?(?:0[xX])?[0-9a-fA-F]+/ : /^[+-]?\d+/);
        if (!tok) return assigned;
        this.echoScanfToken(tok);
        this.writeAddr(destAddr, parseInt(tok, spec === 'x' ? 16 : 10), targetType);
        assigned++;
      }
    }
    return assigned;
  }
}

// ============================================================================
// Public Entrypoints
// ============================================================================

export function evaluateCLocally(
  code: string,
  stdin: string = '',
  options?: CExecOptions
): CExecResult {
  if (!code || !code.trim()) {
    return {
      success: false,
      stdout: '',
      stderr: '코드가 비어 있습니다.',
      errorTitle: '코드가 비어 있습니다',
      errorMessage: 'C 코드를 작성하거나 블록을 조립해주세요.',
    };
  }

  let vm: CEvalVM | null = null;
  try {
    const { tokens, headers } = preprocessAndLex(code);
    const parser = new CParser(tokens, headers);
    parser.parseProgram();
    parser.validateSemantics();
    vm = new CEvalVM(parser, headers, stdin, options);
    try {
      vm.run();
      return {
        success: true,
        stdout: vm.stdout.replace(/\r\n/g, '\n'),
        displayStdout: vm.displayStdout.replace(/\r\n/g, '\n'),
        stderr: '',
        scope: vm.mainScopeSnapshot,
      };
    } catch (err) {
      if (err instanceof InputPauseSignal) {
        return {
          success: true,
          stdout: vm.stdout,
          displayStdout: vm.displayStdout,
          stderr: '',
          waitingForInput: true,
          inputLineIndex: err.lineIndex,
          scope: vm.mainScopeSnapshot,
        };
      }
      throw err;
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'C 코드 실행 오류';
    const isCompile = err instanceof CCompileError;
    return {
      success: false,
      stdout: vm ? vm.stdout.replace(/\r\n/g, '\n') : '',
      displayStdout: vm ? vm.displayStdout.replace(/\r\n/g, '\n') : '',
      stderr: msg,
      errorTitle: isCompile ? '컴파일 오류 (C99)' : '실행 오류',
      errorMessage: msg,
      scope: vm?.mainScopeSnapshot,
    };
  }
}

function normalizeCOutput(s: string): string {
  return (s || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .trimEnd();
}

function normalizeCodeLines(s: string): string {
  return (s || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n')
    .trim();
}

export function evaluateCSubmission(
  userCode: string,
  question: PracticeQuestion,
  isEn: boolean = false
): CGradeResult {
  const trimmed = (userCode || '').trim();
  if (!trimmed) {
    return {
      passed: false,
      stdout: '',
      stderr: isEn ? 'Code is empty.' : '코드가 비어 있습니다.',
      errorTitle: isEn ? 'Empty Code' : '코드가 비어 있습니다',
      errorMessage: isEn ? 'Write your C code first.' : 'C 코드를 작성한 뒤 실행해주세요.',
    };
  }

  if (question.kind === 'fix_bug' && question.templateCode) {
    if (normalizeCodeLines(trimmed) === normalizeCodeLines(question.templateCode)) {
      return {
        passed: false,
        stdout: '',
        stderr: isEn ? 'The bug has not been fixed yet.' : '아직 틀린 곳이 수정되지 않았습니다.',
        errorTitle: isEn ? 'Bug Not Fixed' : '수정이 필요합니다',
        errorMessage: isEn
          ? 'Find and fix the error in the starter code.'
          : '코드에서 잘못된 부분을 찾아 올바르게 수정해보세요.',
      };
    }
  }

  const cases =
    question.testCases && question.testCases.length > 0
      ? question.testCases
      : [{ input: '', expectedOutput: question.expectedOutput || '' }];

  let primaryStdout = '';
  let lastScope: Record<string, unknown> | undefined;

  for (let i = 0; i < cases.length; i++) {
    const tc = cases[i];
    const res = evaluateCLocally(userCode, tc.input || '');
    if (i === 0) {
      primaryStdout = res.stdout;
      lastScope = res.scope;
    }
    if (!res.success) {
      return {
        passed: false,
        stdout: primaryStdout,
        stderr: res.stderr,
        errorTitle: res.errorTitle,
        errorMessage: res.errorMessage,
        scope: lastScope,
      };
    }
    const actualNorm = normalizeCOutput(res.stdout);
    const expectedNorm = normalizeCOutput(tc.expectedOutput || '');
    if (actualNorm !== expectedNorm) {
      return {
        passed: false,
        stdout: primaryStdout,
        stderr: '',
        errorTitle: isEn ? 'Output Mismatch' : '출력 결과 불일치',
        errorMessage: isEn
          ? `Expected output did not match (case ${i + 1}).`
          : cases.length > 1
            ? `테스트 케이스 ${i + 1}의 출력 결과가 기대 출력과 다릅니다.`
            : '실행 결과가 목표 출력과 다릅니다.',
        scope: lastScope,
      };
    }
  }

  return {
    passed: true,
    stdout: primaryStdout,
    stderr: '',
    scope: lastScope,
  };
}
