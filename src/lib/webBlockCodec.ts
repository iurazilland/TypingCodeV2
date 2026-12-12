import type { AssignOperator, CanvasBlock, IfBranch } from './blockGeometry';
import { getOrderedCanvasBlocks } from './blockEvaluator';
import { HTML_BLOCK_TAGS, scanHtmlTags } from './htmlEvaluator';

const HTML_VOID_SET = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

function makeStart(trackHint: string): CanvasBlock {
  return {
    id: `start-${trackHint}`,
    type: 'start',
    x: 40,
    y: 22,
    zIndex: 30,
  };
}

// ============================================================================
// 1. HTML / Tailwind Block Parser & Serializer
// ============================================================================

export function parseHtmlToBlocks(code: string, prefillForDev = false): CanvasBlock[] {
  const norm = (code || '').replace(/\r\n/g, '\n');
  const { tokens } = scanHtmlTags(norm);
  let seq = 0;
  const nextId = (prefix: string) => `hb-${prefix}-${seq++}`;

  const pushPlainLines = (rawSlice: string, out: CanvasBlock[]) => {
    for (const line of rawSlice.split('\n')) {
      const t = line.trim();
      if (!t) continue;
      out.push({
        id: nextId('txt'),
        type: 'html_text',
        content: prefillForDev ? t : '',
        targetContent: t,
        x: 0,
        y: 0,
      });
    }
  };

  const parseTokenRange = (tokStart: number, tokEnd: number, rangeStartPos: number, rangeEndPos: number): CanvasBlock[] => {
    const out: CanvasBlock[] = [];
    let pos = rangeStartPos;
    let ti = tokStart;

    while (ti < tokEnd) {
      const tok = tokens[ti];

      // Keep any multi-item line with text or inline siblings as one verbatim html_text block (#3, #5)
      const lineStart = norm.lastIndexOf('\n', tok.start - 1) + 1;
      const nextNl = norm.indexOf('\n', tok.start);
      const lineEnd = nextNl === -1 ? rangeEndPos : Math.min(rangeEndPos, nextNl);
      if (tok.start >= pos) {
        const effectiveLineStart = Math.max(pos, lineStart);
        let singleWholeLinePairEnd = -1;
        if (tok.kind === 'self' && HTML_VOID_SET.has(tok.name) && tok.end <= lineEnd) {
          singleWholeLinePairEnd = tok.end;
        } else if (tok.kind === 'open') {
          let d = 1;
          for (let k = ti + 1; k < tokEnd && tokens[k].end <= lineEnd; k++) {
            if (tokens[k].name === tok.name) {
              if (tokens[k].kind === 'open') d++;
              else if (tokens[k].kind === 'close') {
                d--;
                if (d === 0) { singleWholeLinePairEnd = tokens[k].end; break; }
              }
            }
          }
        }
        const prefixHasText = norm.slice(effectiveLineStart, tok.start).trim().length > 0;
        const suffixHasExtra = singleWholeLinePairEnd !== -1 && norm.slice(singleWholeLinePairEnd, lineEnd).trim().length > 0;
        const multiTopLevelOnLine = singleWholeLinePairEnd !== -1 && tokens.some((t, k) => k > ti && t.start >= singleWholeLinePairEnd && t.end <= lineEnd);
        if (prefixHasText || suffixHasExtra || multiTopLevelOnLine) {
          const lineRaw = norm.slice(effectiveLineStart, lineEnd).trim();
          let tj = ti;
          while (tj < tokEnd && tokens[tj].end <= lineEnd) tj++;
          out.push({
            id: nextId('txt'),
            type: 'html_text',
            content: prefillForDev ? lineRaw : '',
            targetContent: lineRaw,
            x: 0,
            y: 0,
          });
          pos = lineEnd;
          ti = tj;
          continue;
        }
      }

      if (tok.start > pos) {
        pushPlainLines(norm.slice(pos, tok.start), out);
      }

      if (tok.kind === 'doctype') {
        out.push({ id: nextId('doc'), type: 'html_doctype', x: 0, y: 0 });
        pos = tok.end;
        ti++;
        continue;
      }

      if (tok.kind === 'comment') {
        out.push({
          id: nextId('cmt'),
          type: 'html_comment',
          content: prefillForDev ? tok.attrs : '',
          targetContent: tok.attrs,
          x: 0,
          y: 0,
        });
        pos = tok.end;
        ti++;
        continue;
      }

      if (tok.kind === 'self') {
        const isVoid = HTML_VOID_SET.has(tok.name);
        if (!isVoid) {
          out.push({
            id: nextId('txt'),
            type: 'html_text',
            content: prefillForDev ? tok.raw : '',
            targetContent: tok.raw,
            x: 0,
            y: 0,
          });
        } else {
          out.push({
            id: nextId('void'),
            type: 'html_tag',
            varName: tok.name,
            targetVarName: tok.name,
            indexExpr: tok.attrs ? (prefillForDev ? tok.attrs : '') : undefined,
            targetIndexExpr: tok.attrs || undefined,
            content: undefined,
            targetContent: undefined,
            x: 0,
            y: 0,
          });
        }
        pos = tok.end;
        ti++;
        continue;
      }

      if (tok.kind === 'open') {
        let depth = 1;
        let closeIdx = -1;
        for (let k = ti + 1; k < tokEnd; k++) {
          const cand = tokens[k];
          if (cand.name === tok.name) {
            if (cand.kind === 'open') depth++;
            else if (cand.kind === 'close') {
              depth--;
              if (depth === 0) {
                closeIdx = k;
                break;
              }
            }
          }
        }

        if (closeIdx !== -1) {
          const closeTok = tokens[closeIdx];
          const innerSlice = norm.slice(tok.end, closeTok.start);
          const isWhitespaceSignificant = tok.name === 'pre' || tok.name === 'textarea';
          const isMultilineRaw = isWhitespaceSignificant && innerSlice.includes('\n');
          const hasInnerContainer = isWhitespaceSignificant ? false : innerSlice.includes('\n');
          const openLineStart = norm.lastIndexOf('\n', tok.start - 1) + 1;
          const nlAfterOpen = norm.indexOf('\n', tok.end);
          const openLineEnd = nlAfterOpen === -1 ? rangeEndPos : Math.min(rangeEndPos, nlAfterOpen);
          const openLineTrailing = norm.slice(tok.end, openLineEnd);
          const closeLineStart = norm.lastIndexOf('\n', closeTok.start - 1) + 1;
          const nlAfterClose = norm.indexOf('\n', closeTok.end);
          const closeLineEnd = nlAfterClose === -1 ? rangeEndPos : Math.min(rangeEndPos, nlAfterClose);
          const lineAfterClose = norm.slice(closeTok.end, closeLineEnd);
          const inlineAdj =
            hasInnerContainer &&
            !HTML_BLOCK_TAGS.has(tok.name) &&
            (norm.slice(openLineStart, tok.start).trim().length > 0 ||
              openLineTrailing.trim().length > 0 ||
              norm.slice(closeLineStart, closeTok.start).trim().length > 0 ||
              lineAfterClose.trim().length > 0);
          const hasCloseInlineSuffix =
            hasInnerContainer && lineAfterClose.trim().length > 0 && !lineAfterClose.trim().startsWith('<');
          if (isMultilineRaw || inlineAdj || hasCloseInlineSuffix) {
            const rawStart = tok.start;
            const rawEnd = closeLineEnd;
            const fullRangeSlice = norm.slice(rawStart, rawEnd);
            out.push({
              id: nextId('txt'),
              type: 'html_text',
              content: prefillForDev ? fullRangeSlice : '',
              targetContent: fullRangeSlice,
              x: 0,
              y: 0,
            });
            pos = rawEnd;
            ti = closeIdx + 1;
            while (ti < tokEnd && tokens[ti].start < rawEnd) ti++;
            continue;
          }
          if (!hasInnerContainer) {
            out.push({
              id: nextId('tag'),
              type: 'html_tag',
              varName: tok.name,
              targetVarName: tok.name,
              indexExpr: tok.attrs ? (prefillForDev ? tok.attrs : '') : undefined,
              targetIndexExpr: tok.attrs || undefined,
              content: prefillForDev ? innerSlice : '',
              targetContent: innerSlice,
              x: 0,
              y: 0,
            });
          } else {
            out.push({
              id: nextId('cnt'),
              type: 'html_container',
              varName: tok.name,
              targetVarName: tok.name,
              indexExpr: tok.attrs ? (prefillForDev ? tok.attrs : '') : undefined,
              targetIndexExpr: tok.attrs || undefined,
              innerBlocks: parseTokenRange(ti + 1, closeIdx, tok.end, closeTok.start),
              x: 0,
              y: 0,
            });
          }
          pos = closeTok.end;
          ti = closeIdx + 1;
          continue;
        }
      }

      // Unmatched open or stray close tag -> verbatim html_text fallback
      pushPlainLines(tok.raw, out);
      pos = tok.end;
      ti++;
    }

    if (rangeEndPos > pos) {
      pushPlainLines(norm.slice(pos, rangeEndPos), out);
    }
    return out;
  };

  const blocks = parseTokenRange(0, tokens.length, 0, norm.length);
  const positioned = blocks.map((b, idx) => ({ ...b, x: 40, y: 68 + idx * 44, zIndex: 25 - idx }));
  return [makeStart('html'), ...positioned];
}

export function serializeHtmlBlocks(blocks: CanvasBlock[], allBlocks?: CanvasBlock[]): string {
  const ordered = getOrderedCanvasBlocks(blocks);
  const serializeList = (list: CanvasBlock[], indent = ''): string[] => {
    const out: string[] = [];
    for (const blk of list) {
      if (blk.type === 'start') continue;
      if (blk.type === 'html_doctype') {
        out.push(`${indent}<!DOCTYPE html>`);
      } else if (blk.type === 'html_comment') {
        out.push(`${indent}<!-- ${(blk.content ?? '').trim()} -->`);
      } else if (blk.type === 'html_text') {
        const txt = (blk.content ?? '').trim();
        if (txt) {
          const parts = txt.split('\n');
          out.push(`${indent}${parts[0]}`);
          for (let pi = 1; pi < parts.length; pi++) out.push(parts[pi]);
        }
      } else if (blk.type === 'html_tag') {
        const tag = (blk.varName ?? '').trim().toLowerCase() || '__blank__';
        const attrs = (blk.indexExpr ?? '').trim();
        const attrPart = attrs ? ` ${attrs}` : '';
        if (HTML_VOID_SET.has(tag)) {
          out.push(`${indent}<${tag}${attrPart}>`);
        } else {
          out.push(`${indent}<${tag}${attrPart}>${blk.content ?? ''}</${tag}>`);
        }
      } else if (blk.type === 'html_container') {
        const tag = (blk.varName ?? '').trim().toLowerCase() || '__blank__';
        const attrs = (blk.indexExpr ?? '').trim();
        const attrPart = attrs ? ` ${attrs}` : '';
        out.push(`${indent}<${tag}${attrPart}>`);
        const children = serializeList(blk.innerBlocks || [], `${indent}  `);
        out.push(...children);
        out.push(`${indent}</${tag}>`);
      }
    }
    return out;
  };
  void allBlocks;
  return serializeList(ordered).join('\n');
}

// ============================================================================
// 2. CSS / Responsive Block Parser & Serializer
// ============================================================================

export function parseCssToBlocks(code: string, prefillForDev = false): CanvasBlock[] {
  const text = (code || '').replace(/\r\n/g, '\n');
  let seq = 0;
  const nextId = (prefix: string) => `cb-${prefix}-${seq++}`;

  const findBoundary = (seg: string, start: number): { idx: number; ch: '{' | ';' | '' } => {
    let q: '"' | "'" | null = null;
    let pDepth = 0;
    for (let k = start; k < seg.length; k++) {
      const c = seg[k];
      if (q) {
        if (c === '\\') { k++; continue; }
        if (c === q) q = null;
        continue;
      }
      if (seg.startsWith('/*', k)) {
        const end = seg.indexOf('*/', k + 2);
        k = end === -1 ? seg.length : end + 1;
        continue;
      }
      if (c === '"' || c === "'") { q = c; continue; }
      if (c === '(') { pDepth++; continue; }
      if (c === ')' && pDepth > 0) { pDepth--; continue; }
      if (pDepth === 0 && (c === '{' || c === ';')) {
        return { idx: k, ch: c };
      }
    }
    return { idx: seg.length, ch: '' };
  };

  const findTopLevelColon = (decl: string): number => {
    let q: '"' | "'" | null = null;
    let pDepth = 0;
    for (let k = 0; k < decl.length; k++) {
      const c = decl[k];
      if (q) {
        if (c === '\\') { k++; continue; }
        if (c === q) q = null;
        continue;
      }
      if (c === '"' || c === "'") { q = c; continue; }
      if (c === '(') { pDepth++; continue; }
      if (c === ')' && pDepth > 0) { pDepth--; continue; }
      if (pDepth === 0 && c === ':') return k;
    }
    return -1;
  };

  const parseSegment = (segment: string): CanvasBlock[] => {
    const out: CanvasBlock[] = [];
    let i = 0;
    const n = segment.length;

    while (i < n) {
      while (i < n && /\s/.test(segment[i])) i++;
      if (i >= n) break;

      if (segment.startsWith('/*', i)) {
        const end = segment.indexOf('*/', i + 2);
        const endPos = end === -1 ? n : end + 2;
        const rawInner = segment.slice(i + 2, end === -1 ? n : end).trim();
        out.push({
          id: nextId('cmt'),
          type: 'css_comment',
          content: prefillForDev ? rawInner : '',
          targetContent: rawInner,
          x: 0,
          y: 0,
        });
        i = endPos;
        continue;
      }

      const boundary = findBoundary(segment, i);
      if (boundary.ch === '{') {
        const rawSelector = segment.slice(i, boundary.idx);
        const leadingCmts = Array.from(rawSelector.matchAll(/\/\*([\s\S]*?)\*\//g));
        for (const cm of leadingCmts) {
          const rawInner = cm[1].trim();
          out.push({
            id: nextId('cmt'),
            type: 'css_comment',
            content: prefillForDev ? rawInner : '',
            targetContent: rawInner,
            x: 0,
            y: 0,
          });
        }
        const selector = rawSelector.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
        let depth = 1;
        let j = boundary.idx + 1;
        let quote: '"' | "'" | null = null;
        while (j < n && depth > 0) {
          const ch = segment[j];
          if (quote) {
            if (ch === '\\') j++;
            else if (ch === quote) quote = null;
          } else if (segment.startsWith('/*', j)) {
            const end = segment.indexOf('*/', j + 2);
            j = end === -1 ? n : end + 1;
          } else if (ch === '"' || ch === "'") {
            quote = ch;
          } else if (ch === '{') {
            depth++;
          } else if (ch === '}') {
            depth--;
            if (depth === 0) break;
          }
          j++;
        }
        const innerRaw = segment.slice(boundary.idx + 1, j);
        out.push({
          id: nextId('rule'),
          type: 'css_rule',
          varName: selector,
          targetVarName: selector,
          innerBlocks: parseSegment(innerRaw),
          x: 0,
          y: 0,
        });
        i = j + 1;
        continue;
      }

      // Declaration (prop: value;) or colon-less CSS statement (@import "...";, @charset "...";)
      const decl = segment.slice(i, boundary.idx).trim();
      if (decl) {
        const colon = findTopLevelColon(decl);
        if (colon !== -1) {
          const prop = decl.slice(0, colon).trim();
          const val = decl.slice(colon + 1).trim();
          out.push({
            id: nextId('decl'),
            type: 'css_decl',
            varName: prop,
            targetVarName: prop,
            content: prefillForDev ? val : '',
            targetContent: val,
            x: 0,
            y: 0,
          });
        } else {
          const stmt = boundary.ch === ';' ? `${decl};` : decl;
          out.push({
            id: nextId('stmt'),
            type: 'css_stmt',
            content: prefillForDev ? stmt : '',
            targetContent: stmt,
            x: 0,
            y: 0,
          });
        }
      }
      i = boundary.idx + 1;
    }

    return out;
  };

  const blocks = parseSegment(text);
  const positioned = blocks.map((b, idx) => ({ ...b, x: 40, y: 68 + idx * 44, zIndex: 25 - idx }));
  return [makeStart('css'), ...positioned];
}

export function serializeCssBlocks(blocks: CanvasBlock[]): string {
  const ordered = getOrderedCanvasBlocks(blocks);
  const serializeList = (list: CanvasBlock[], indent = ''): string[] => {
    const out: string[] = [];
    for (const blk of list) {
      if (blk.type === 'start') continue;
      if (blk.type === 'css_comment') {
        out.push(`${indent}/* ${(blk.content ?? '').trim()} */`);
      } else if (blk.type === 'css_decl') {
        const prop = (blk.varName ?? '').trim() || '__blank__';
        const val = (blk.content ?? '').trim();
        out.push(`${indent}${prop}: ${val};`);
      } else if (blk.type === 'css_stmt') {
        const stmt = (blk.content ?? '').trim();
        if (stmt) out.push(`${indent}${stmt}`);
      } else if (blk.type === 'css_rule') {
        const sel = (blk.varName ?? '').trim() || '__blank__';
        out.push(`${indent}${sel} {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      }
    }
    return out;
  };
  return serializeList(ordered).join('\n');
}

// ============================================================================
// 3. JavaScript Block Parser & Serializer
// ============================================================================

export function parseJsToBlocks(code: string, prefillForDev = false): CanvasBlock[] {
  const src = (code || '').replace(/\r\n/g, '\n');
  let seq = 0;
  const nextId = (prefix: string) => `jb-${prefix}-${seq++}`;

  // Split raw JS into comment-stripped, string/paren-aware logical lines (#13-#16)
  const REGEX_KEYWORDS = new Set([
    'return', 'case', 'throw', 'typeof', 'void', 'delete',
    'in', 'of', 'instanceof', 'new', 'else', 'do', 'yield', 'await',
  ]);

  const canStartRegex = (lastSigChar: string, lastSigWord: string): boolean =>
    lastSigChar === '' ||
    (lastSigChar !== '++' &&
      lastSigChar !== '--' &&
      '(=,:![!&|?{;~+-*%^<>'.includes(lastSigChar)) ||
    REGEX_KEYWORDS.has(lastSigWord);

  const readJsWord = (s: string, idx: number) => {
    const prevC = idx > 0 ? s[idx - 1] : '';
    let wEnd = idx + 1;
    while (wEnd < s.length && /[A-Za-z0-9_$]/.test(s[wEnd])) wEnd++;
    return { wEnd, word: prevC === '.' ? '' : s.slice(idx, wEnd), sig: s[wEnd - 1] };
  };

  const consumeQuoteOrTemplateOrRegex = (
    s: string,
    idx: number,
    lastSigChar: string,
    lastSigWord: string
  ): { end: number; sig: string } | null => {
    const ch = s[idx];
    if (ch === '"' || ch === "'") {
      let k = idx + 1;
      while (k < s.length) {
        if (s[k] === '\\' && k + 1 < s.length) { k += 2; continue; }
        if (s[k] === ch) { k++; break; }
        k++;
      }
      return { end: k, sig: ch };
    }
    if (ch === '`') {
      let k = idx + 1;
      while (k < s.length) {
        if (s[k] === '\\' && k + 1 < s.length) { k += 2; continue; }
        if (s[k] === '`') { k++; break; }
        if (s[k] === '$' && s[k + 1] === '{') {
          k += 2;
          let depth = 1;
          let lSig = '{';
          let lWord = '';
          while (k < s.length && depth > 0) {
            const innerLit = consumeQuoteOrTemplateOrRegex(s, k, lSig, lWord);
            if (innerLit) { k = innerLit.end; lSig = innerLit.sig; lWord = ''; continue; }
            const c = s[k];
            if (c === '{') depth++;
            else if (c === '}') { depth--; if (depth === 0) { k++; break; } }
            if (s.startsWith('++', k) || s.startsWith('--', k)) {
              lSig = s.slice(k, k + 2); lWord = ''; k += 2; continue;
            }
            if (/[A-Za-z_$]/.test(c)) {
              const w = readJsWord(s, k);
              lWord = w.word; lSig = w.sig; k = w.wEnd; continue;
            }
            if (!/\s/.test(c)) { lSig = c; lWord = ''; }
            k++;
          }
          continue;
        }
        k++;
      }
      return { end: k, sig: '`' };
    }
    if (ch === '/' && canStartRegex(lastSigChar, lastSigWord)) {
      let k = idx + 1;
      let inCls = false;
      while (k < s.length) {
        const rc = s[k];
        if (rc === '\\' && k + 1 < s.length) { k += 2; continue; }
        if (rc === '[') inCls = true;
        else if (rc === ']' && inCls) inCls = false;
        else if (rc === '/' && !inCls) {
          k++;
          while (k < s.length && /[a-z]/i.test(s[k])) k++;
          return { end: k, sig: '/' };
        } else if (rc === '\n') {
          return null;
        }
        k++;
      }
      return { end: k, sig: '/' };
    }
    return null;
  };

  const buildLogicalLines = (text: string): string[] => {
    // Pass 1: Strip comments cleanly outside strings/template/regex while preserving standalone comment lines
    const preLines: string[] = [];
    let i = 0;
    const n = text.length;
    let cur = '';
    let lastSig = '';
    let lastWord = '';
    let p1 = 0, b1 = 0;

    const pushCur = () => {
      const t = cur.trim();
      if (t) preLines.push(t);
      cur = '';
    };

    while (i < n) {
      const ch = text[i];
      if (ch === '/' && text[i + 1] === '/') {
        const nl = text.indexOf('\n', i + 2);
        const end = nl === -1 ? n : nl;
        if (!cur.trim()) {
          cur = '// ' + text.slice(i + 2, end).trim();
          pushCur();
        }
        i = end;
        continue;
      }
      if (ch === '/' && text[i + 1] === '*') {
        const end = text.indexOf('*/', i + 2);
        const closePos = end === -1 ? n : end + 2;
        if (!cur.trim()) {
          const body = text.slice(i + 2, end === -1 ? n : end).replace(/\s+/g, ' ').trim();
          if (body) preLines.push(`// ${body}`);
        } else {
          cur += ' ';
        }
        i = closePos;
        continue;
      }
      const lit = consumeQuoteOrTemplateOrRegex(text, i, lastSig, lastWord);
      if (lit) {
        cur += text.slice(i, lit.end);
        lastSig = lit.sig;
        lastWord = '';
        i = lit.end;
        continue;
      }
      if (text.startsWith('++', i) || text.startsWith('--', i)) {
        const op = text.slice(i, i + 2);
        cur += op;
        lastSig = op;
        lastWord = '';
        i += 2;
        continue;
      }
      if (/[A-Za-z_$]/.test(ch)) {
        const w = readJsWord(text, i);
        cur += text.slice(i, w.wEnd);
        lastSig = w.sig;
        lastWord = w.word;
        i = w.wEnd;
        continue;
      }
      if (ch === '\n') {
        pushCur();
        if (p1 === 0 && b1 === 0) {
          lastSig = '';
          lastWord = '';
        }
        i++;
        continue;
      }
      if (ch === '(') p1++;
      else if (ch === ')' && p1 > 0) p1--;
      else if (ch === '[') b1++;
      else if (ch === ']' && b1 > 0) b1--;
      cur += ch;
      if (!/\s/.test(ch)) { lastSig = ch; lastWord = ''; }
      i++;
    }
    pushCur();

    // Pass 2: Merge multi-line continuations and hoist comments inside multi-line expressions
    const countState = (s: string) => {
      let p = 0, b = 0, c = 0;
      let ls = '', lw = '';
      let endedWithLiteral = false;
      for (let k = 0; k < s.length; k++) {
        if (s.startsWith('//', k) && k === 0) break;
        const lit = consumeQuoteOrTemplateOrRegex(s, k, ls, lw);
        if (lit) { k = lit.end - 1; ls = lit.sig; lw = ''; endedWithLiteral = true; continue; }
        if (s.startsWith('++', k) || s.startsWith('--', k)) {
          ls = s.slice(k, k + 2); lw = ''; endedWithLiteral = false; k++; continue;
        }
        const ch = s[k];
        if (/[A-Za-z_$]/.test(ch)) {
          const w = readJsWord(s, k);
          ls = w.sig; lw = w.word; endedWithLiteral = false; k = w.wEnd - 1; continue;
        }
        if (ch === '(') p++;
        else if (ch === ')') p--;
        else if (ch === '[') b++;
        else if (ch === ']') b--;
        else if (ch === '{') c++;
        else if (ch === '}') c--;
        if (!/\s/.test(ch)) { ls = ch; lw = ''; endedWithLiteral = false; }
      }
      return { p, b, c, endedWithLiteral };
    };

    const endsWithContinuation = (prev: string, st: { endedWithLiteral: boolean }): boolean => {
      if (st.endedWithLiteral) return false;
      const t = prev.trimEnd();
      if (!t || t.endsWith('++') || t.endsWith('--')) return false;
      return /(=>|&&|\|\||\?\?|[=,?:<>!~^&|*/%+-])$/.test(t);
    };

    const startsWithContinuation = (l: string, prev: string): boolean => {
      if (l.startsWith('.') && !/^\.\d/.test(l) && !prev.endsWith('}')) return true;
      return /^(\?\?|\?(?!\.)|:|&&|\|\||(?![+-]{2}|\/\*|\/\/)[*/%+-])/.test(l);
    };

    const merged: string[] = [];
    let lastCodeIdx = -1;
    for (let idx = 0; idx < preLines.length; idx++) {
      const l = preLines[idx];
      if (l.startsWith('//')) {
        if (lastCodeIdx !== -1) {
          const prevCode = merged[lastCodeIdx];
          const st = countState(prevCode);
          if (st.p > 0 || st.b > 0 || endsWithContinuation(prevCode, st)) {
            merged.splice(lastCodeIdx, 0, l);
            lastCodeIdx++;
            continue;
          }
        }
        merged.push(l);
        continue;
      }
      if (lastCodeIdx !== -1 && lastCodeIdx === merged.length - 1) {
        const prev = merged[lastCodeIdx];
        const st = countState(prev);
        if (
          !prev.trim().endsWith('{') &&
          (st.p > 0 || st.b > 0 || endsWithContinuation(prev, st) || startsWithContinuation(l, prev))
        ) {
          merged[lastCodeIdx] = `${prev} ${l}`;
          continue;
        }
      }
      merged.push(l);
      lastCodeIdx = merged.length - 1;
    }

    const braceUnclosedWithTrailingCode = (line: string, openIdx: number): boolean => {
      let d = 1;
      let ls = '{';
      let lw = '';
      let hasTrailing = false;
      for (let k = openIdx + 1; k < line.length; k++) {
        const ch = line[k];
        if (!/\s/.test(ch)) hasTrailing = true;
        const lit = consumeQuoteOrTemplateOrRegex(line, k, ls, lw);
        if (lit) { k = lit.end - 1; ls = lit.sig; lw = ''; continue; }
        if (line.startsWith('++', k) || line.startsWith('--', k)) {
          ls = line.slice(k, k + 2); lw = ''; k++; continue;
        }
        if (/[A-Za-z_$]/.test(ch)) {
          const w = readJsWord(line, k);
          ls = w.sig; lw = w.word; k = w.wEnd - 1; continue;
        }
        if (ch === '{') d++;
        else if (ch === '}') {
          d--;
          if (d === 0) return false;
        }
        if (!/\s/.test(ch)) { ls = ch; lw = ''; }
      }
      return hasTrailing && d > 0;
    };

    // Pass 3: Split multiple top-level ';' statements, unmatched '}', and inline block-openers 'if (x) { a();'
    const finalLines: string[] = [];
    for (const line of merged) {
      if (line.startsWith('//')) {
        finalLines.push(line);
        continue;
      }
      let seg = '';
      let p = 0, b = 0, c = 0;
      let ls = '', lw = '';
      for (let k = 0; k < line.length; k++) {
        const lit = consumeQuoteOrTemplateOrRegex(line, k, ls, lw);
        if (lit) {
          seg += line.slice(k, lit.end);
          ls = lit.sig; lw = ''; k = lit.end - 1; continue;
        }
        if (line.startsWith('++', k) || line.startsWith('--', k)) {
          const op = line.slice(k, k + 2);
          seg += op; ls = op; lw = ''; k++; continue;
        }
        const ch = line[k];
        if (/[A-Za-z_$]/.test(ch)) {
          const w = readJsWord(line, k);
          seg += line.slice(k, w.wEnd);
          ls = w.sig; lw = w.word; k = w.wEnd - 1; continue;
        }
        if (ch === '(') { p++; seg += ch; ls = ch; lw = ''; continue; }
        if (ch === ')') { p--; seg += ch; ls = ch; lw = ''; continue; }
        if (ch === '[') { b++; seg += ch; ls = ch; lw = ''; continue; }
        if (ch === ']') { b--; seg += ch; ls = ch; lw = ''; continue; }
        if (ch === '{') {
          if (p === 0 && b === 0 && c === 0 && braceUnclosedWithTrailingCode(line, k)) {
            seg += '{';
            if (seg.trim()) finalLines.push(seg.trim());
            seg = '';
            ls = '{'; lw = ''; continue;
          }
          c++; seg += ch; ls = ch; lw = ''; continue;
        }
        if (ch === '}') {
          if (c === 0 && p === 0 && b === 0) {
            if (seg.trim()) {
              finalLines.push(seg.trim());
              seg = '';
            }
            const restLine = line.slice(k + 1).trim();
            if (!restLine || /^(?:else\b|catch\b|finally\b|while\b|[);,])/.test(restLine)) {
              seg = '}';
            } else {
              finalLines.push('}');
              seg = '';
            }
          } else {
            c--;
            seg += ch;
          }
          ls = ch; lw = ''; continue;
        }
        if (ch === ';' && p === 0 && b === 0 && c === 0) {
          seg += ';';
          if (seg.trim()) finalLines.push(seg.trim());
          seg = '';
          ls = ch; lw = ''; continue;
        }
        seg += ch;
        if (!/\s/.test(ch)) { ls = ch; lw = ''; }
      }
      if (seg.trim()) finalLines.push(seg.trim());
    }
    return finalLines;
  };

  const lines = buildLogicalLines(src);

  const findClosingBrace = (startLine: number, maxEnd = lines.length): number => {
    let depth = 0;
    let pDepth = 0;
    let bDepth = 0;
    let started = false;
    const limit = Math.min(lines.length, maxEnd);
    for (let k = startLine; k < limit; k++) {
      const l = lines[k];
      if (l.trim().startsWith('//')) continue;
      let lastSig = '';
      let lastWord = '';
      for (let idx = 0; idx < l.length; idx++) {
        const lit = consumeQuoteOrTemplateOrRegex(l, idx, lastSig, lastWord);
        if (lit) {
          lastSig = lit.sig; lastWord = ''; idx = lit.end - 1; continue;
        }
        if (l.startsWith('++', idx) || l.startsWith('--', idx)) {
          lastSig = l.slice(idx, idx + 2); lastWord = ''; idx++; continue;
        }
        const ch = l[idx];
        if (/[A-Za-z_$]/.test(ch)) {
          const w = readJsWord(l, idx);
          lastWord = w.word; lastSig = w.sig; idx = w.wEnd - 1; continue;
        }
        if (ch === '(') pDepth++;
        else if (ch === ')' && pDepth > 0) pDepth--;
        else if (ch === '[') bDepth++;
        else if (ch === ']' && bDepth > 0) bDepth--;
        else if (ch === '{') {
          depth++;
          started = true;
        } else if (ch === '}') {
          if (started && depth > 0) {
            depth--;
            if (k > startLine && depth === 0 && pDepth === 0 && bDepth === 0) return k;
          }
        }
        if (!/\s/.test(ch)) { lastSig = ch; lastWord = ''; }
      }
      if (started && depth === 0 && pDepth === 0 && bDepth === 0) return k;
    }
    return Math.max(startLine, limit - 1);
  };

  const parseLines = (startIdx: number, endIdx: number): CanvasBlock[] => {
    const out: CanvasBlock[] = [];
    let i = startIdx;

    while (i < endIdx) {
      const trimmed = lines[i].trim();
      if (!trimmed || trimmed === '}') {
        i++;
        continue;
      }

      // Single-line comment
      if (trimmed.startsWith('//')) {
        const inner = trimmed.slice(2).trim();
        out.push({
          id: nextId('cmt'),
          type: 'js_comment',
          content: prefillForDev ? inner : '',
          targetContent: inner,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // console.log(...)
      const logMatch = trimmed.match(/^console\.log\((.*)\);?$/);
      if (logMatch) {
        const inner = logMatch[1].trim();
        out.push({
          id: nextId('log'),
          type: 'js_log',
          content: prefillForDev ? inner : '',
          targetContent: inner,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // const / let declaration: const x = ...;
      const varMatch = trimmed.match(/^(const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(.+?);?$/);
      if (varMatch && !trimmed.endsWith('{')) {
        const [, kind, name, rhs] = varMatch;
        out.push({
          id: nextId('var'),
          type: 'js_var',
          methodName: kind,
          varName: name,
          targetVarName: name,
          content: prefillForDev ? rhs.trim() : '',
          targetContent: rhs.trim(),
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Assignment / compound assignment: x = ...; or x += ...;
      const assignMatch = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*(\+=|-=|\*=|\/=|%=|=(?!=))\s*(.+?);?$/);
      if (assignMatch && !trimmed.endsWith('{')) {
        const [, name, op, rhs] = assignMatch;
        out.push({
          id: nextId('asg'),
          type: 'js_assign',
          varName: name,
          targetVarName: name,
          assignOp: (prefillForDev ? op : '=') as AssignOperator,
          targetAssignOp: op as AssignOperator,
          content: prefillForDev ? rhs.trim() : '',
          targetContent: rhs.trim(),
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // return expr;
      const retMatch = trimmed.match(/^return(?:\s+(.*?))?;?$/);
      if (retMatch && !trimmed.endsWith('{')) {
        const inner = (retMatch[1] || '').trim();
        out.push({
          id: nextId('ret'),
          type: 'js_return',
          content: prefillForDev ? inner : '',
          targetContent: inner,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Balanced-paren header matcher so single-line 'if (a) { x(); } else if (b) {' falls through cleanly
      const matchParenBlockHeader = (line: string, prefixRe: RegExp): string | null => {
        const pm = line.match(prefixRe);
        if (!pm) return null;
        const openIdx = pm[0].length - 1;
        let depth = 1;
        let ls = '(', lw = '';
        let idx = openIdx + 1;
        while (idx < line.length && depth > 0) {
          const lit = consumeQuoteOrTemplateOrRegex(line, idx, ls, lw);
          if (lit) { ls = lit.sig; lw = ''; idx = lit.end; continue; }
          if (line.startsWith('++', idx) || line.startsWith('--', idx)) {
            ls = line.slice(idx, idx + 2); lw = ''; idx += 2; continue;
          }
          const c = line[idx];
          if (/[A-Za-z_$]/.test(c)) {
            const w = readJsWord(line, idx);
            ls = w.sig; lw = w.word; idx = w.wEnd; continue;
          }
          if (c === '(') depth++;
          else if (c === ')') {
            depth--;
            if (depth === 0) {
              return line.slice(idx + 1).trim() === '{' ? line.slice(openIdx + 1, idx).trim() : null;
            }
          }
          if (!/\s/.test(c)) { ls = c; lw = ''; }
          idx++;
        }
        return null;
      };

      // if (...) { ... } [else if (...) { ... }] [else { ... }]
      const firstCond = matchParenBlockHeader(trimmed, /^if\s*\(/);
      if (firstCond !== null) {
        const branches: IfBranch[] = [];
        let cursor = i;
        let closeIdx = findClosingBrace(cursor, endIdx);
        branches.push({
          id: nextId('br-if'),
          kind: 'if',
          condition: prefillForDev ? firstCond : '',
          targetCondition: firstCond,
          innerBlocks: parseLines(cursor + 1, closeIdx),
        });
        cursor = closeIdx;

        while (cursor < endIdx) {
          const closingLine = lines[cursor].trim();
          const elseIfSameCond = matchParenBlockHeader(closingLine, /^\}\s*else\s+if\s*\(/);
          const elseSame = /^\}\s*else\s*\{$/.test(closingLine);
          const elseSingleSame = closingLine.match(/^\}\s*else\s+([^{\s][\s\S]*)$/);
          if (elseIfSameCond !== null) {
            const nextClose = findClosingBrace(cursor, endIdx);
            branches.push({
              id: nextId('br-elif'),
              kind: 'elif',
              condition: prefillForDev ? elseIfSameCond : '',
              targetCondition: elseIfSameCond,
              innerBlocks: parseLines(cursor + 1, nextClose),
            });
            cursor = nextClose;
            continue;
          }
          if (elseSame) {
            const nextClose = findClosingBrace(cursor, endIdx);
            branches.push({
              id: nextId('br-else'),
              kind: 'else',
              innerBlocks: parseLines(cursor + 1, nextClose),
            });
            cursor = nextClose;
            continue;
          }
          if (elseSingleSame) {
            const stmt = elseSingleSame[1].trim();
            branches.push({
              id: nextId('br-else'),
              kind: 'else',
              innerBlocks: [
                {
                  id: nextId('stmt'),
                  type: 'js_stmt',
                  content: prefillForDev ? stmt : '',
                  targetContent: stmt,
                  x: 0,
                  y: 0,
                },
              ],
            });
            break;
          }
          // Check next line if separate `} \n else {`
          if (cursor + 1 < endIdx) {
            const nextT = lines[cursor + 1].trim();
            const elseIfNextCond = matchParenBlockHeader(nextT, /^else\s+if\s*\(/);
            const elseNext = /^else\s*\{$/.test(nextT);
            const elseNextSingle = nextT.match(/^else\s+([^{\s][\s\S]*)$/);
            if (elseIfNextCond !== null) {
              const nextClose = findClosingBrace(cursor + 1, endIdx);
              branches.push({
                id: nextId('br-elif'),
                kind: 'elif',
                condition: prefillForDev ? elseIfNextCond : '',
                targetCondition: elseIfNextCond,
                innerBlocks: parseLines(cursor + 2, nextClose),
              });
              cursor = nextClose;
              continue;
            }
            if (elseNext) {
              const nextClose = findClosingBrace(cursor + 1, endIdx);
              branches.push({
                id: nextId('br-else'),
                kind: 'else',
                innerBlocks: parseLines(cursor + 2, nextClose),
              });
              cursor = nextClose;
              continue;
            }
            if (elseNextSingle) {
              const stmt = elseNextSingle[1].trim();
              branches.push({
                id: nextId('br-else'),
                kind: 'else',
                innerBlocks: [
                  {
                    id: nextId('stmt'),
                    type: 'js_stmt',
                    content: prefillForDev ? stmt : '',
                    targetContent: stmt,
                    x: 0,
                    y: 0,
                  },
                ],
              });
              cursor = cursor + 1;
              break;
            }
          }
          break;
        }

        out.push({
          id: nextId('if'),
          type: 'js_if',
          branches,
          x: 0,
          y: 0,
        });
        i = cursor + 1;
        continue;
      }

      // for (...) {
      const forHeader = matchParenBlockHeader(trimmed, /^for\s*\(/);
      if (forHeader !== null) {
        const closeIdx = findClosingBrace(i, endIdx);
        out.push({
          id: nextId('for'),
          type: 'js_for',
          content: prefillForDev ? forHeader : '',
          targetContent: forHeader,
          innerBlocks: parseLines(i + 1, closeIdx),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // while (...) {
      const whileHeader = matchParenBlockHeader(trimmed, /^while\s*\(/);
      if (whileHeader !== null) {
        const closeIdx = findClosingBrace(i, endIdx);
        out.push({
          id: nextId('while'),
          type: 'js_while',
          content: prefillForDev ? whileHeader : '',
          targetContent: whileHeader,
          innerBlocks: parseLines(i + 1, closeIdx),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // function name(params) {
      const fnPrefix = trimmed.match(/^function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/);
      const fnParams = fnPrefix ? matchParenBlockHeader(trimmed, /^function\s+[A-Za-z_$][A-Za-z0-9_$]*\s*\(/) : null;
      if (fnPrefix && fnParams !== null) {
        const closeIdx = findClosingBrace(i, endIdx);
        const fnName = fnPrefix[1];
        out.push({
          id: nextId('fn'),
          type: 'js_func',
          varName: fnName,
          targetVarName: fnName,
          content: prefillForDev ? fnParams : '',
          targetContent: fnParams,
          innerBlocks: parseLines(i + 1, closeIdx),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // Multi-line statement block (e.g., btn.addEventListener('click', () => { ... }); or try { ... } catch (e) { ... } finally { ... })
      if (trimmed.endsWith('{')) {
        let closeIdx = findClosingBrace(i, endIdx);
        while (closeIdx < endIdx) {
          const closingT = lines[closeIdx].trim();
          if (/^\}.*\{$/.test(closingT)) {
            closeIdx = findClosingBrace(closeIdx, endIdx);
          } else if (closeIdx + 1 < endIdx && /^(?:catch|finally|else)\b.*\{$/.test(lines[closeIdx + 1].trim())) {
            closeIdx = findClosingBrace(closeIdx + 1, endIdx);
          } else {
            break;
          }
        }
        const chunk = lines.slice(i, closeIdx + 1).join('\n');
        out.push({
          id: nextId('stmt'),
          type: 'js_stmt',
          content: prefillForDev ? chunk : '',
          targetContent: chunk,
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // Single-line statement fallback (DOM ops, method calls, break/continue)
      out.push({
        id: nextId('stmt'),
        type: 'js_stmt',
        content: prefillForDev ? trimmed : '',
        targetContent: trimmed,
        x: 0,
        y: 0,
      });
      i++;
    }

    return out;
  };

  const blocks = parseLines(0, lines.length);
  const positioned = blocks.map((b, idx) => ({ ...b, x: 40, y: 68 + idx * 44, zIndex: 25 - idx }));
  return [makeStart('js'), ...positioned];
}

export function serializeJsBlocks(blocks: CanvasBlock[]): string {
  const ordered = getOrderedCanvasBlocks(blocks);
  const serializeList = (list: CanvasBlock[], indent = ''): string[] => {
    const out: string[] = [];
    for (const blk of list) {
      if (blk.type === 'start') continue;
      if (blk.type === 'js_comment') {
        out.push(`${indent}// ${(blk.content ?? '').trim()}`);
      } else if (blk.type === 'js_log') {
        out.push(`${indent}console.log(${(blk.content ?? '').trim()});`);
      } else if (blk.type === 'js_var') {
        const kind = blk.methodName || 'const';
        const name = (blk.varName ?? '').trim() || '__blank__';
        out.push(`${indent}${kind} ${name} = ${(blk.content ?? '').trim()};`);
      } else if (blk.type === 'js_assign') {
        const name = (blk.varName ?? '').trim() || '__blank__';
        const op = blk.assignOp || '=';
        out.push(`${indent}${name} ${op} ${(blk.content ?? '').trim()};`);
      } else if (blk.type === 'js_return') {
        const expr = (blk.content ?? '').trim();
        out.push(expr ? `${indent}return ${expr};` : `${indent}return;`);
      } else if (blk.type === 'js_for') {
        out.push(`${indent}for (${(blk.content ?? '').trim()}) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'js_while') {
        out.push(`${indent}while (${(blk.content ?? '').trim()}) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'js_func') {
        const fnName = (blk.varName ?? '').trim() || '__blank__';
        out.push(`${indent}function ${fnName}(${(blk.content ?? '').trim()}) {`);
        out.push(...serializeList(blk.innerBlocks || [], `${indent}  `));
        out.push(`${indent}}`);
      } else if (blk.type === 'js_if') {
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
      } else if (blk.type === 'js_stmt') {
        const raw = (blk.content ?? '').trim();
        if (raw) {
          const linesRaw = raw.split('\n');
          let inTpl = false;
          for (let li = 0; li < linesRaw.length; li++) {
            const sub = linesRaw[li];
            out.push(`${li === 0 || !inTpl ? indent : ''}${sub}`);
            let q: '"' | "'" | null = null;
            for (let ci = 0; ci < sub.length; ci++) {
              const c = sub[ci];
              if (inTpl) {
                if (c === '\\') { ci++; continue; }
                if (c === '`') inTpl = false;
                continue;
              }
              if (q) {
                if (c === '\\') { ci++; continue; }
                if (c === q) q = null;
                continue;
              }
              if (c === '"' || c === "'") q = c;
              else if (c === '`') inTpl = true;
            }
          }
        }
      }
    }
    return out;
  };
  return serializeList(ordered).join('\n');
}
