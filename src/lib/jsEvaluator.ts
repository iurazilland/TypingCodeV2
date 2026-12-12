import type { PracticeQuestion } from './practiceTypes';

export interface JsExecResult {
  success: boolean;
  stdout: string;
  stderr: string;
  errorTitle?: string;
  errorMessage?: string;
}

class MockClassList {
  private el: MockElement;
  constructor(el: MockElement) {
    this.el = el;
  }
  private getSet(): Set<string> {
    return new Set((this.el.className || '').split(/\s+/).filter(Boolean));
  }
  private commit(set: Set<string>) {
    this.el.className = Array.from(set).join(' ');
  }
  add(...tokens: string[]) {
    const s = this.getSet();
    tokens.forEach((t) => s.add(t));
    this.commit(s);
  }
  remove(...tokens: string[]) {
    const s = this.getSet();
    tokens.forEach((t) => s.delete(t));
    this.commit(s);
  }
  toggle(token: string, force?: boolean): boolean {
    const s = this.getSet();
    const shouldAdd = force !== undefined ? force : !s.has(token);
    if (shouldAdd) s.add(token);
    else s.delete(token);
    this.commit(s);
    return shouldAdd;
  }
  contains(token: string): boolean {
    return this.getSet().has(token);
  }
}

class MockElement {
  tagName: string;
  id: string;
  className: string;
  attributes: Record<string, string>;
  style: Record<string, string>;
  children: MockElement[] = [];
  parentNode: MockElement | null = null;
  listeners: Record<string, Array<(evt: { target: MockElement; preventDefault: () => void }) => void>> = {};
  value = '';
  private _text = '';

  classList: MockClassList;

  constructor(tagName: string, attrs: Record<string, string> = {}, text = '') {
    this.tagName = tagName.toUpperCase();
    this.id = attrs.id || '';
    this.className = attrs.class || '';
    this.attributes = { ...attrs };
    this.style = {};
    this._text = text;
    this.classList = new MockClassList(this);
  }

  get textContent(): string {
    if (this.children.length === 0) return this._text;
    return this._text + this.children.map((c) => c.textContent).join('');
  }

  set textContent(val: string) {
    this.children = [];
    this._text = String(val ?? '');
  }

  get innerText(): string {
    return this.textContent;
  }

  set innerText(val: string) {
    this.textContent = val;
  }

  get innerHTML(): string {
    if (this.children.length === 0) return this._text;
    return this._text + this.children.map((c) => c.outerHTML()).join('');
  }

  set innerHTML(val: string) {
    this.children = [];
    this._text = String(val ?? '');
  }

  outerHTML(): string {
    const tag = this.tagName.toLowerCase();
    const attrs: string[] = [];
    if (this.id) attrs.push(`id="${this.id}"`);
    if (this.className) attrs.push(`class="${this.className}"`);
    for (const [k, v] of Object.entries(this.attributes)) {
      if (k !== 'id' && k !== 'class') attrs.push(`${k}="${v}"`);
    }
    const attrStr = attrs.length ? ' ' + attrs.join(' ') : '';
    return `<${tag}${attrStr}>${this.innerHTML}</${tag}>`;
  }

  appendChild(child: MockElement): MockElement {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  setAttribute(name: string, val: string) {
    const clean = name.toLowerCase();
    if (clean === 'id') this.id = String(val);
    else if (clean === 'class') this.className = String(val);
    this.attributes[clean] = String(val);
  }

  getAttribute(name: string): string | null {
    const clean = name.toLowerCase();
    if (clean === 'id') return this.id || null;
    if (clean === 'class') return this.className || null;
    return this.attributes[clean] ?? null;
  }

  addEventListener(eventName: string, fn: (evt: { target: MockElement; preventDefault: () => void }) => void) {
    if (!this.listeners[eventName]) this.listeners[eventName] = [];
    this.listeners[eventName].push(fn);
  }

  click() {
    const list = this.listeners.click || [];
    for (const fn of list) {
      fn({ target: this, preventDefault: () => {} });
    }
  }
}

function parseSimpleHtmlTree(html: string): MockElement {
  const root = new MockElement('body', {});
  const stack: MockElement[] = [root];
  const tokenRe = /<\/?([A-Za-z][A-Za-z0-9-]*)([^>]*)>|([^<]+)/g;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(html || '')) !== null) {
    if (m[3]) {
      const txt = m[3].trim();
      if (txt) {
        const parent = stack[stack.length - 1];
        if (parent.children.length === 0) parent.textContent = (parent.textContent ? parent.textContent + ' ' : '') + txt;
      }
      continue;
    }
    const full = m[0];
    const tag = m[1].toLowerCase();
    const attrStr = m[2] || '';
    if (full.startsWith('</')) {
      if (stack.length > 1) stack.pop();
    } else {
      const attrs: Record<string, string> = {};
      const attrRe = /([A-Za-z_:][A-Za-z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
      let am: RegExpExecArray | null;
      while ((am = attrRe.exec(attrStr)) !== null) {
        attrs[am[1].toLowerCase()] = am[2] ?? am[3] ?? '';
      }
      const el = new MockElement(tag, attrs);
      stack[stack.length - 1].appendChild(el);
      const voidTags = new Set(['input', 'img', 'br', 'hr']);
      if (!voidTags.has(tag) && !attrStr.trim().endsWith('/')) {
        stack.push(el);
      }
    }
  }
  return root;
}

function matchSelector(el: MockElement, sel: string): boolean {
  const clean = sel.trim();
  if (!clean) return false;
  if (clean.startsWith('#')) return el.id === clean.slice(1);
  if (clean.startsWith('.')) return el.classList.contains(clean.slice(1));
  const dotIdx = clean.indexOf('.');
  const hashIdx = clean.indexOf('#');
  if (dotIdx > 0) {
    return el.tagName.toLowerCase() === clean.slice(0, dotIdx).toLowerCase() && el.classList.contains(clean.slice(dotIdx + 1));
  }
  if (hashIdx > 0) {
    return el.tagName.toLowerCase() === clean.slice(0, hashIdx).toLowerCase() && el.id === clean.slice(hashIdx + 1);
  }
  return el.tagName.toLowerCase() === clean.toLowerCase();
}

function flattenElements(root: MockElement): MockElement[] {
  const out: MockElement[] = [];
  for (const child of root.children) {
    out.push(child);
    out.push(...flattenElements(child));
  }
  return out;
}

function formatJsVal(v: unknown): string {
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return JSON.stringify(v);
  if (typeof v === 'object') {
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  }
  return String(v);
}

/**
 * Instruments loop bodies cleanly so accidental infinite loops terminate safely without freezing the UI.
 */
function instrumentLoopGuard(code: string): string {
  const loopOpenBraceIndices = new Set<number>();
  let i = 0;
  let inQuote: string | null = null;
  let inLineComment = false;
  let inBlockComment = false;

  const skipWsAndComments = (pos: number): number => {
    let p = pos;
    while (p < code.length) {
      if (/\s/.test(code[p])) {
        p++;
      } else if (code.startsWith('//', p)) {
        const nl = code.indexOf('\n', p + 2);
        p = nl === -1 ? code.length : nl + 1;
      } else if (code.startsWith('/*', p)) {
        const end = code.indexOf('*/', p + 2);
        p = end === -1 ? code.length : end + 2;
      } else {
        break;
      }
    }
    return p;
  };

  const braceKinds: Array<'do' | 'other'> = [];
  let expectDoWhileTail = false;

  while (i < code.length) {
    const ch = code[i];
    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      i++;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && code[i + 1] === '/') {
        i += 2;
        inBlockComment = false;
        continue;
      }
      i++;
      continue;
    }
    if (inQuote) {
      if (ch === '\\' && i + 1 < code.length) {
        i += 2;
        continue;
      }
      if (ch === inQuote) inQuote = null;
      i++;
      continue;
    }
    if (code.startsWith('//', i)) {
      inLineComment = true;
      i += 2;
      continue;
    }
    if (code.startsWith('/*', i)) {
      inBlockComment = true;
      i += 2;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      expectDoWhileTail = false;
      inQuote = ch;
      i++;
      continue;
    }
    if (ch === '{') {
      expectDoWhileTail = false;
      braceKinds.push('other');
      i++;
      continue;
    }
    if (ch === '}') {
      const closed = braceKinds.pop();
      expectDoWhileTail = closed === 'do';
      i++;
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      const prevChar = i > 0 ? code[i - 1] : '';
      let j = i + 1;
      while (j < code.length && /[A-Za-z0-9_$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      const isTail = expectDoWhileTail && word === 'while';
      expectDoWhileTail = false;
      if (prevChar !== '.' && (word === 'for' || (word === 'while' && !isTail))) {
        let p = skipWsAndComments(j);
        if (code[p] === '(') {
          let paren = 1;
          p++;
          let pq: string | null = null;
          while (p < code.length && paren > 0) {
            const pc = code[p];
            if (pq) {
              if (pc === '\\') { p += 2; continue; }
              if (pc === pq) pq = null;
            } else if (pc === '"' || pc === "'" || pc === '`') {
              pq = pc;
            } else if (pc === '(') paren++;
            else if (pc === ')') paren--;
            p++;
          }
          p = skipWsAndComments(p);
          if (code[p] !== '{') {
            throw new Error('Wrap loop bodies in curly braces { ... }.');
          }
          loopOpenBraceIndices.add(p);
        }
      } else if (prevChar !== '.' && word === 'do' && /[\s/{]/.test(code[j] || '')) {
        const p = skipWsAndComments(j);
        if (code[p] !== '{') {
          throw new Error('Wrap do-while bodies in curly braces { ... }.');
        }
        loopOpenBraceIndices.add(p);
        braceKinds.push('do');
        i = p + 1;
        continue;
      }
      i = j;
      continue;
    }
    if (!/\s/.test(ch)) expectDoWhileTail = false;
    i++;
  }

  if (loopOpenBraceIndices.size === 0) return code;
  let out = '';
  for (let idx = 0; idx < code.length; idx++) {
    out += code[idx];
    if (loopOpenBraceIndices.has(idx)) {
      out += '__tick();';
    }
  }
  return out;
}

/**
 * Executes beginner JavaScript locally in 0ms with console capture and lightweight mock DOM APIs.
 */
export function evaluateJsLocally(code: string, starterDomHtml = ''): JsExecResult {
  const cleanCode = (code || '').trim();
  if (!cleanCode) {
    return {
      success: false,
      stdout: '',
      stderr: 'Empty JavaScript code.',
      errorTitle: '코드가 비어 있습니다',
      errorMessage: '실행할 JavaScript 코드를 먼저 작성해주세요.',
    };
  }

  const logs: string[] = [];
  const domRoot = parseSimpleHtmlTree(starterDomHtml);
  const mockDocument = {
    body: domRoot,
    getElementById(id: string) {
      return flattenElements(domRoot).find((el) => el.id === id) || null;
    },
    querySelector(sel: string) {
      return flattenElements(domRoot).find((el) => matchSelector(el, sel)) || null;
    },
    querySelectorAll(sel: string) {
      return flattenElements(domRoot).filter((el) => matchSelector(el, sel));
    },
    createElement(tag: string) {
      return new MockElement(tag);
    },
  };

  let ticks = 0;
  const __tick = () => {
    ticks++;
    if (ticks > 50000) {
      throw new Error('Infinite loop limit exceeded (> 50,000 iterations)');
    }
  };

  const mockConsole = {
    log: (...args: unknown[]) => logs.push(args.map(formatJsVal).join(' ')),
    info: (...args: unknown[]) => logs.push(args.map(formatJsVal).join(' ')),
    warn: (...args: unknown[]) => logs.push(args.map(formatJsVal).join(' ')),
    error: (...args: unknown[]) => logs.push(`Error: ${args.map(formatJsVal).join(' ')}`),
  };

  try {
    const guarded = instrumentLoopGuard(cleanCode);
    const fn = new Function(
      'console',
      'document',
      '__tick',
      `"use strict";\n${guarded}`
    );
    fn(mockConsole, mockDocument, __tick);
    return {
      success: true,
      stdout: logs.join('\n'),
      stderr: '',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      stdout: logs.join('\n'),
      stderr: msg,
      errorTitle: 'JavaScript 실행 오류',
      errorMessage: msg,
    };
  }
}

function normalizeJsTokens(code: string): string {
  return (code || '')
    .replace(/\/\/[^\n]*/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/'([^']*)'/g, '"$1"')
    .replace(/;+/g, '')
    .replace(/\s+/g, '')
    .trim();
}

export function evaluateJsSubmission(
  userCode: string,
  question: PracticeQuestion,
  isEn: boolean
): {
  passed: boolean;
  stdout: string;
  stderr: string;
  errorTitle?: string;
  errorMessage?: string;
} {
  const starterDom = question.starterCode || '';

  if (question.kind === 'fill_blank' && question.templateCode && question.templateCode.includes('§')) {
    const normSkel = (s: string) => s.replace(/\s+/g, '').replace(/'/g, '"');
    const tplLines = question.templateCode.split('\n').map((l) => l.trim()).filter(Boolean);
    const usrLines = userCode.split('\n').map((l) => l.trim()).filter(Boolean);
    if (usrLines.length === tplLines.length) {
      for (let i = 0; i < tplLines.length; i++) {
        if (!tplLines[i].includes('§') && normSkel(usrLines[i]) !== normSkel(tplLines[i])) {
          return {
            passed: false,
            stdout: '',
            stderr: '',
            errorTitle: isEn ? 'Check Existing Lines' : '기존 코드 줄을 확인해주세요',
            errorMessage: isEn
              ? 'Keep existing JavaScript lines unchanged and only complete the blanks.'
              : '빈칸이 아닌 기존 줄은 수정하지 말고 빈칸만 채워주세요.',
          };
        }
      }
    }
  }

  if (question.kind === 'fix_bug' && question.templateCode) {
    if (normalizeJsTokens(userCode) === normalizeJsTokens(question.templateCode) &&
        normalizeJsTokens(question.templateCode) !== normalizeJsTokens(question.targetCode || '')) {
      return {
        passed: false,
        stdout: '',
        stderr: '',
        errorTitle: isEn ? 'Bug Not Fixed Yet' : '틀린 곳이 수정되지 않았습니다',
        errorMessage: isEn ? 'Fix the bug before running.' : '잘못된 코드를 찾아 수정한 뒤 실행해보세요.',
      };
    }
  }

  const execRes = evaluateJsLocally(userCode, starterDom);
  if (!execRes.success) {
    return {
      passed: false,
      stdout: execRes.stdout,
      stderr: execRes.stderr,
      errorTitle: execRes.errorTitle,
      errorMessage: execRes.errorMessage,
    };
  }

  const expected = (question.testCases?.[0]?.expectedOutput ?? question.expectedOutput ?? '').trim();
  const actual = execRes.stdout.trim();

  if (actual !== expected) {
    return {
      passed: false,
      stdout: execRes.stdout,
      stderr: '',
      errorTitle: isEn ? 'Output Does Not Match Expected' : '출력 결과가 기대값과 다릅니다',
      errorMessage: isEn
        ? `Expected:\n${expected}\nGot:\n${actual || '(empty)'}`
        : `기대 출력: ${expected || '(없음)'} / 실제 출력: ${actual || '(없음)'}`,
    };
  }

  return {
    passed: true,
    stdout: execRes.stdout,
    stderr: '',
  };
}
