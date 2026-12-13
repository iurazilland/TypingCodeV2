import type { AssignOperator, CanvasBlock, IfBranch } from './blockGeometry';
import { getOrderedCanvasBlocks } from './blockEvaluator';

function makeStart(trackHint: string): CanvasBlock {
  return {
    id: `start-${trackHint}`,
    type: 'start',
    x: 40,
    y: 22,
    zIndex: 30,
  };
}

function matchParenHeader(line: string, prefixRegex: RegExp): string | null {
  const m = line.match(prefixRegex);
  if (!m) return null;
  let i = m[0].length;
  let depth = 1;
  let inQ: '"' | "'" | null = null;
  while (i < line.length) {
    const ch = line[i];
    if (inQ) {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === inQ) inQ = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQ = ch;
      i++;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) {
        const rest = line.slice(i + 1).trim();
        if (/^\{\s*(?:\/\/.*)?$/.test(rest)) return line.slice(m[0].length, i).trim();
        return null;
      }
    }
    i++;
  }
  return null;
}

function matchCallStmt(line: string, fnName: string): string | null {
  const re = new RegExp(`^${fnName}\\s*\\(`);
  const m = line.match(re);
  if (!m) return null;
  let i = m[0].length;
  let depth = 1;
  let inQ: '"' | "'" | null = null;
  while (i < line.length) {
    const ch = line[i];
    if (inQ) {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === inQ) inQ = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQ = ch;
      i++;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) {
        const rest = line.slice(i + 1).trim();
        if (rest === ';') return line.slice(m[0].length, i).trim();
        return null;
      }
    }
    i++;
  }
  return null;
}

export function parseCToBlocks(code: string, prefillForDev = false): CanvasBlock[] {
  const lines = (code || '').replace(/\r\n/g, '\n').split('\n');
  let seq = 0;
  const nextId = (prefix: string) => `cb-${prefix}-${seq++}`;

  const findClosingBrace = (startIdx: number, endLimit: number, skipLeadingClose = false): number => {
    let depth = 0;
    let inBlockComment = false;
    for (let k = startIdx; k < endLimit; k++) {
      let inQ: '"' | "'" | null = null;
      const line = lines[k];
      const startC = k === startIdx && skipLeadingClose && line.indexOf('}') >= 0
        ? line.indexOf('}') + 1
        : 0;
      for (let c = startC; c < line.length; c++) {
        const ch = line[c];
        if (inBlockComment) {
          if (ch === '*' && line[c + 1] === '/') {
            inBlockComment = false;
            c++;
          }
          continue;
        }
        if (inQ) {
          if (ch === '\\') {
            c++;
            continue;
          }
          if (ch === inQ) inQ = null;
          continue;
        }
        if (ch === '"' || ch === "'") {
          inQ = ch;
          continue;
        }
        if (ch === '/' && line[c + 1] === '/') break;
        if (ch === '/' && line[c + 1] === '*') {
          inBlockComment = true;
          c++;
          continue;
        }
        if (ch === '{') depth++;
        else if (ch === '}') {
          depth--;
          if (depth === 0) return k;
        }
      }
    }
    return endLimit - 1;
  };

  const parseLines = (startIdx: number, endIdx: number, topLevel: boolean): CanvasBlock[] => {
    const out: CanvasBlock[] = [];
    let i = startIdx;

    while (i < endIdx) {
      const raw = lines[i];
      const trimmed = raw.trim();
      if (!trimmed || /^\}\s*(?:\/\/.*)?$/.test(trimmed)) {
        i++;
        continue;
      }

      // Single-line // comment
      if (trimmed.startsWith('//')) {
        const txt = trimmed.slice(2).trim();
        out.push({
          id: nextId('cmt'),
          type: 'c_comment',
          content: prefillForDev ? txt : '',
          targetContent: txt,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Single-line or multi-line /* ... */ comment -> c_stmt
      if (trimmed.startsWith('/*')) {
        if (trimmed.endsWith('*/') && trimmed.length >= 4) {
          out.push({
            id: nextId('stmt'),
            type: 'c_stmt',
            content: prefillForDev ? trimmed : '',
            targetContent: trimmed,
            x: 0,
            y: 0,
          });
          i++;
          continue;
        }
        let endCmt = i;
        while (endCmt < endIdx && !lines[endCmt].includes('*/')) {
          endCmt++;
        }
        endCmt = Math.min(endCmt, endIdx - 1);
        const baseIndent = lines[i].match(/^(\s*)/)?.[1].length ?? 0;
        const chunk = lines
          .slice(i, endCmt + 1)
          .map((l) => l.slice(Math.min(baseIndent, l.search(/\S|$/))))
          .join('\n');
        out.push({
          id: nextId('stmt'),
          type: 'c_stmt',
          content: prefillForDev ? chunk : '',
          targetContent: chunk,
          x: 0,
          y: 0,
        });
        i = endCmt + 1;
        continue;
      }

      // #include <header>
      const incMatch = trimmed.match(/^#\s*include\s*<([A-Za-z0-9_./]+)>\s*$/);
      if (incMatch) {
        out.push({
          id: nextId('inc'),
          type: 'c_include',
          content: prefillForDev ? incMatch[1] : '',
          targetContent: incMatch[1],
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Multi-line top-level struct / typedef struct -> c_stmt
      if (topLevel && /^(?:typedef\s+)?struct\b/.test(trimmed)) {
        if (trimmed.endsWith(';')) {
          out.push({
            id: nextId('stmt'),
            type: 'c_stmt',
            content: prefillForDev ? trimmed : '',
            targetContent: trimmed,
            x: 0,
            y: 0,
          });
          i++;
          continue;
        }
        const closeIdx = findClosingBrace(i, endIdx);
        const baseIndent = lines[i].match(/^(\s*)/)?.[1].length ?? 0;
        const chunk = lines
          .slice(i, closeIdx + 1)
          .map((l) => l.slice(Math.min(baseIndent, l.search(/\S|$/) )))
          .join('\n');
        out.push({
          id: nextId('stmt'),
          type: 'c_stmt',
          content: prefillForDev ? chunk : '',
          targetContent: chunk,
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // int main(void) { or int main() {
      if (topLevel && /^int\s+main\s*\(\s*(?:void)?\s*\)\s*\{\s*(?:\/\/.*)?$/.test(trimmed)) {
        const closeIdx = findClosingBrace(i, endIdx);
        out.push({
          id: nextId('main'),
          type: 'c_main',
          innerBlocks: parseLines(i + 1, closeIdx, false),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // Other function definitions at top level: retType name(params) {
      if (topLevel) {
        const fnHeader = trimmed.match(
          /^((?:const\s+)?(?:unsigned\s+)?(?:void|int|double|float|char|long|short|bool))\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(/
        );
        if (fnHeader) {
          const params = matchParenHeader(
            trimmed,
            /^(?:const\s+)?(?:unsigned\s+)?(?:void|int|double|float|char|long|short|bool)\s+[A-Za-z_][A-Za-z0-9_]*\s*\(/
          );
          if (params !== null) {
            const closeIdx = findClosingBrace(i, endIdx);
            const retType = fnHeader[1].replace(/\s+/g, ' ').trim();
            const fnName = fnHeader[2].trim();
            out.push({
              id: nextId('func'),
              type: 'c_func',
              methodName: retType,
              varName: prefillForDev ? fnName : '',
              targetVarName: fnName,
              content: prefillForDev ? params : '',
              targetContent: params,
              innerBlocks: parseLines(i + 1, closeIdx, false),
              x: 0,
              y: 0,
            });
            i = closeIdx + 1;
            continue;
          }
        }
      }

      // printf(...);
      const printfInner = matchCallStmt(trimmed, 'printf');
      if (printfInner !== null) {
        out.push({
          id: nextId('printf'),
          type: 'c_printf',
          content: prefillForDev ? printfInner : '',
          targetContent: printfInner,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // scanf(...);
      const scanfInner = matchCallStmt(trimmed, 'scanf');
      if (scanfInner !== null) {
        out.push({
          id: nextId('scanf'),
          type: 'c_scanf',
          content: prefillForDev ? scanfInner : '',
          targetContent: scanfInner,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // return ...; or return;
      const retMatch = trimmed.match(/^return(?:\s+([\s\S]+))?;$/);
      if (retMatch) {
        const expr = (retMatch[1] || '').trim();
        out.push({
          id: nextId('ret'),
          type: 'c_return',
          content: expr ? (prefillForDev ? expr : '') : undefined,
          targetContent: expr || undefined,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // if (...) { ... } else if (...) { ... } else { ... }
      const ifCond = matchParenHeader(trimmed, /^if\s*\(/);
      if (ifCond !== null) {
        const branches: IfBranch[] = [];
        const firstClose = findClosingBrace(i, endIdx);
        branches.push({
          id: nextId('br-if'),
          kind: 'if',
          condition: prefillForDev ? ifCond : '',
          targetCondition: ifCond,
          innerBlocks: parseLines(i + 1, firstClose, false),
        });
        let cursor = firstClose;
        while (cursor < endIdx) {
          const closeLine = lines[cursor].trim();
          const inlineElseIf = matchParenHeader(closeLine, /^\}\s*else\s+if\s*\(/);
          const inlineElse = /^\}\s*else\s*\{\s*(?:\/\/.*)?$/.test(closeLine);
          if (inlineElseIf !== null) {
            const nextClose = findClosingBrace(cursor, endIdx, true);
            branches.push({
              id: nextId('br-elif'),
              kind: 'elif',
              condition: prefillForDev ? inlineElseIf : '',
              targetCondition: inlineElseIf,
              innerBlocks: parseLines(cursor + 1, nextClose, false),
            });
            cursor = nextClose;
            continue;
          }
          if (inlineElse) {
            const nextClose = findClosingBrace(cursor, endIdx, true);
            branches.push({
              id: nextId('br-else'),
              kind: 'else',
              innerBlocks: parseLines(cursor + 1, nextClose, false),
            });
            cursor = nextClose;
            continue;
          }
          if (cursor + 1 < endIdx) {
            const nextT = lines[cursor + 1].trim();
            const nextElseIf = matchParenHeader(nextT, /^else\s+if\s*\(/);
            const nextElse = /^else\s*\{\s*(?:\/\/.*)?$/.test(nextT);
            if (nextElseIf !== null) {
              const nextClose = findClosingBrace(cursor + 1, endIdx);
              branches.push({
                id: nextId('br-elif'),
                kind: 'elif',
                condition: prefillForDev ? nextElseIf : '',
                targetCondition: nextElseIf,
                innerBlocks: parseLines(cursor + 2, nextClose, false),
              });
              cursor = nextClose;
              continue;
            }
            if (nextElse) {
              const nextClose = findClosingBrace(cursor + 1, endIdx);
              branches.push({
                id: nextId('br-else'),
                kind: 'else',
                innerBlocks: parseLines(cursor + 2, nextClose, false),
              });
              cursor = nextClose;
              continue;
            }
          }
          break;
        }
        out.push({
          id: nextId('if'),
          type: 'c_if',
          branches,
          x: 0,
          y: 0,
        });
        i = cursor + 1;
        continue;
      }

      // for (...) {
      const forHeader = matchParenHeader(trimmed, /^for\s*\(/);
      if (forHeader !== null) {
        const closeIdx = findClosingBrace(i, endIdx);
        out.push({
          id: nextId('for'),
          type: 'c_for',
          content: prefillForDev ? forHeader : '',
          targetContent: forHeader,
          innerBlocks: parseLines(i + 1, closeIdx, false),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // while (...) {
      const whileHeader = matchParenHeader(trimmed, /^while\s*\(/);
      if (whileHeader !== null) {
        const closeIdx = findClosingBrace(i, endIdx);
        out.push({
          id: nextId('while'),
          type: 'c_while',
          content: prefillForDev ? whileHeader : '',
          targetContent: whileHeader,
          innerBlocks: parseLines(i + 1, closeIdx, false),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // Scalar variable declaration (no pointers `*`, no arrays `[`, no multiple commas at decl top):
      // e.g., `int x = 10;`, `double avg = 0.0;`, `char c = 'A';`, `const int MAX = 5;`, `int x;`
      const varInitMatch = trimmed.match(
        /^((?:const\s+)?(?:unsigned\s+)?(?:int|double|float|char|long|short|bool))\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([^;]+);$/
      );
      if (varInitMatch && !varInitMatch[3].trim().startsWith('{')) {
        const declType = varInitMatch[1].replace(/\s+/g, ' ').trim();
        const vName = varInitMatch[2].trim();
        const vInit = varInitMatch[3].trim();
        out.push({
          id: nextId('var'),
          type: 'c_var',
          methodName: declType,
          varName: prefillForDev ? vName : '',
          targetVarName: vName,
          content: prefillForDev ? vInit : '',
          targetContent: vInit,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      const varUninitMatch = trimmed.match(
        /^((?:const\s+)?(?:unsigned\s+)?(?:int|double|float|char|long|short|bool))\s+([A-Za-z_][A-Za-z0-9_]*);$/
      );
      if (varUninitMatch) {
        const declType = varUninitMatch[1].replace(/\s+/g, ' ').trim();
        const vName = varUninitMatch[2].trim();
        out.push({
          id: nextId('var'),
          type: 'c_var',
          methodName: declType,
          varName: prefillForDev ? vName : '',
          targetVarName: vName,
          content: undefined,
          targetContent: undefined,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Variable / deref / element / struct member assignment: lhs (=|+=|-=|*=|/=|%=) rhs;
      const assignMatch = trimmed.match(
        /^(\*?[A-Za-z_][A-Za-z0-9_]*(?:\s*(?:\[[^\]]+\]|->\s*[A-Za-z_][A-Za-z0-9_]*|\.\s*[A-Za-z_][A-Za-z0-9_]*))*)\s*(\+=|-=|\*=|\/=|%=|=)\s*([\s\S]+);$/
      );
      if (assignMatch && !assignMatch[3].trimStart().startsWith('=') && !assignMatch[3].includes('==')) {
        const lhs = assignMatch[1].trim();
        const op = assignMatch[2] as AssignOperator;
        const rhs = assignMatch[3].trim();
        out.push({
          id: nextId('asg'),
          type: 'c_assign',
          varName: prefillForDev ? lhs : '',
          targetVarName: lhs,
          assignOp: op,
          targetAssignOp: op,
          content: prefillForDev ? rhs : '',
          targetContent: rhs,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Multi-line fallback inside body (do { ... } while (...); / switch (...) { ... } / etc.)
      if (trimmed.endsWith('{')) {
        const closeIdx = findClosingBrace(i, endIdx);
        const baseIndent = lines[i].match(/^(\s*)/)?.[1].length ?? 0;
        const chunk = lines
          .slice(i, closeIdx + 1)
          .map((l) => l.slice(Math.min(baseIndent, l.search(/\S|$/) )))
          .join('\n');
        out.push({
          id: nextId('stmt'),
          type: 'c_stmt',
          content: prefillForDev ? chunk : '',
          targetContent: chunk,
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // Single-line c_stmt fallback (arrays, pointers, struct decls, #define, prototypes, calls, ++/--, break, continue, free)
      out.push({
        id: nextId('stmt'),
        type: 'c_stmt',
        content: prefillForDev ? trimmed : '',
        targetContent: trimmed,
        x: 0,
        y: 0,
      });
      i++;
    }

    return out;
  };

  const blocks = parseLines(0, lines.length, true);
  const positioned = blocks.map((b, idx) => ({ ...b, x: 40, y: 68 + idx * 44, zIndex: 25 - idx }));
  return [makeStart('c'), ...positioned];
}

export function serializeCBlocks(blocks: CanvasBlock[]): string {
  const ordered = getOrderedCanvasBlocks(blocks);

  const serializeList = (list: CanvasBlock[], indent = ''): string[] => {
    const out: string[] = [];
    for (const blk of list) {
      if (blk.type === 'start') continue;
      if (blk.type === 'c_include') {
        const hdr = (blk.content ?? '').trim().replace(/^<|>$/g, '');
        out.push(`${indent}#include <${hdr}>`);
      } else if (blk.type === 'c_comment') {
        out.push(`${indent}// ${(blk.content ?? '').trim()}`);
      } else if (blk.type === 'c_main') {
        out.push(`${indent}int main(void) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'c_printf') {
        out.push(`${indent}printf(${(blk.content ?? '').trim()});`);
      } else if (blk.type === 'c_scanf') {
        out.push(`${indent}scanf(${(blk.content ?? '').trim()});`);
      } else if (blk.type === 'c_var') {
        const declType = (blk.methodName || 'int').trim();
        const name = (blk.varName ?? '').trim() || '@';
        const hasInit = blk.content !== undefined || blk.targetContent !== undefined;
        if (hasInit) {
          out.push(`${indent}${declType} ${name} = ${(blk.content ?? '').trim()};`);
        } else {
          out.push(`${indent}${declType} ${name};`);
        }
      } else if (blk.type === 'c_assign') {
        const name = (blk.varName ?? '').trim() || '@';
        const op = blk.assignOp || '=';
        out.push(`${indent}${name} ${op} ${(blk.content ?? '').trim()};`);
      } else if (blk.type === 'c_return') {
        const expr = (blk.content ?? '').trim();
        out.push(expr ? `${indent}return ${expr};` : `${indent}return;`);
      } else if (blk.type === 'c_for') {
        out.push(`${indent}for (${(blk.content ?? '').trim()}) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'c_while') {
        out.push(`${indent}while (${(blk.content ?? '').trim()}) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'c_func') {
        const retType = (blk.methodName || 'void').trim();
        const fnName = (blk.varName ?? '').trim() || '@';
        out.push(`${indent}${retType} ${fnName}(${(blk.content ?? '').trim()}) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'c_if') {
        const branches = blk.branches || [];
        branches.forEach((br, idx) => {
          if (br.kind === 'if') {
            out.push(`${indent}if (${(br.condition ?? '').trim()}) {`);
          } else if (br.kind === 'elif') {
            out.push(`${indent}} else if (${(br.condition ?? '').trim()}) {`);
          } else {
            out.push(`${indent}} else {`);
          }
          out.push(...serializeList(br.innerBlocks || [], `${indent}  `));
          if (idx === branches.length - 1) {
            out.push(`${indent}}`);
          }
        });
      } else if (blk.type === 'c_stmt') {
        const raw = (blk.content ?? '').trim();
        if (raw) {
          for (const sub of raw.split('\n')) {
            out.push(`${indent}${sub}`);
          }
        } else if ((blk.targetContent ?? '').trim()) {
          out.push(`${indent}@`);
        }
      }
    }
    return out;
  };

  return serializeList(ordered).join('\n');
}
