import type { AssignOperator, CanvasBlock, IfBranch } from './blockGeometry';
import { getOrderedCanvasBlocks } from './blockEvaluator';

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
  const lines = (code || '').replace(/\r\n/g, '\n').split('\n');
  let seq = 0;
  const nextId = (prefix: string) => `hb-${prefix}-${seq++}`;

  const parseRange = (startIdx: number, endIdx: number): CanvasBlock[] => {
    const out: CanvasBlock[] = [];
    let i = startIdx;

    while (i < endIdx) {
      const raw = lines[i];
      const trimmed = raw.trim();
      if (!trimmed) {
        i++;
        continue;
      }

      if (/^<!doctype\b/i.test(trimmed)) {
        out.push({ id: nextId('doc'), type: 'html_doctype', x: 0, y: 0 });
        i++;
        continue;
      }

      const commentMatch = trimmed.match(/^<!--([\s\S]*)-->$/);
      if (commentMatch) {
        const inner = commentMatch[1].trim();
        out.push({
          id: nextId('cmt'),
          type: 'html_comment',
          content: prefillForDev ? inner : '',
          targetContent: inner,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Single-line full element: <tag attrs>inner</tag>
      const singleLinePair = trimmed.match(/^<([A-Za-z][A-Za-z0-9-]*)(\s+[^>]*)?>([\s\S]*)<\/\1>$/);
      if (singleLinePair) {
        const tag = singleLinePair[1].toLowerCase();
        const attrs = (singleLinePair[2] || '').trim();
        const content = singleLinePair[3];
        out.push({
          id: nextId('tag'),
          type: 'html_tag',
          varName: tag,
          targetVarName: tag,
          indexExpr: attrs ? (prefillForDev ? attrs : '') : undefined,
          targetIndexExpr: attrs || undefined,
          content: prefillForDev ? content : '',
          targetContent: content,
          x: 0,
          y: 0,
        });
        i++;
        continue;
      }

      // Single-line void/self-closing element: <img ...> or <br> or <hr>
      const singleOpen = trimmed.match(/^<([A-Za-z][A-Za-z0-9-]*)(\s+[^>]*)?\/?>$/);
      if (singleOpen) {
        const tag = singleOpen[1].toLowerCase();
        const attrs = (singleOpen[2] || '').replace(/\/$/, '').trim();

        if (HTML_VOID_SET.has(tag) || trimmed.endsWith('/>')) {
          out.push({
            id: nextId('void'),
            type: 'html_tag',
            varName: tag,
            targetVarName: tag,
            indexExpr: attrs ? (prefillForDev ? attrs : '') : undefined,
            targetIndexExpr: attrs || undefined,
            x: 0,
            y: 0,
          });
          i++;
          continue;
        }

        // Multi-line container <tag attrs> ... </tag>
        let depth = 1;
        let closeIdx = -1;
        for (let k = i + 1; k < endIdx; k++) {
          const lineT = lines[k].trim();
          const openRe = new RegExp(`<${tag}(?:\\s[^>]*)?>`, 'gi');
          const closeRe = new RegExp(`</${tag}>`, 'gi');
          const opens = (lineT.match(openRe) || []).length;
          const closes = (lineT.match(closeRe) || []).length;
          depth += opens - closes;
          if (depth <= 0) {
            closeIdx = k;
            break;
          }
        }

        if (closeIdx > i) {
          out.push({
            id: nextId('cnt'),
            type: 'html_container',
            varName: tag,
            targetVarName: tag,
            indexExpr: attrs ? (prefillForDev ? attrs : '') : undefined,
            targetIndexExpr: attrs || undefined,
            innerBlocks: parseRange(i + 1, closeIdx),
            x: 0,
            y: 0,
          });
          i = closeIdx + 1;
          continue;
        }
      }

      // Fallback single raw tag/text
      out.push({
        id: nextId('raw'),
        type: 'html_tag',
        varName: 'p',
        targetVarName: 'p',
        content: prefillForDev ? trimmed : '',
        targetContent: trimmed,
        x: 0,
        y: 0,
      });
      i++;
    }

    return out;
  };

  const blocks = parseRange(0, lines.length);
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
      } else if (blk.type === 'html_tag') {
        const tag = (blk.varName || blk.targetVarName || 'p').trim().toLowerCase();
        const attrs = (blk.indexExpr ?? '').trim();
        const attrPart = attrs ? ` ${attrs}` : '';
        if (HTML_VOID_SET.has(tag)) {
          out.push(`${indent}<${tag}${attrPart}>`);
        } else {
          out.push(`${indent}<${tag}${attrPart}>${blk.content ?? ''}</${tag}>`);
        }
      } else if (blk.type === 'html_container') {
        const tag = (blk.varName || blk.targetVarName || 'div').trim().toLowerCase();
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

      // Find next '{' or ';'
      const braceOpen = segment.indexOf('{', i);
      const semi = segment.indexOf(';', i);

      if (braceOpen !== -1 && (semi === -1 || braceOpen < semi)) {
        const selector = segment.slice(i, braceOpen).trim();
        let depth = 1;
        let j = braceOpen + 1;
        let quote: '"' | "'" | null = null;
        while (j < n && depth > 0) {
          const ch = segment[j];
          if (quote) {
            if (ch === '\\') j++;
            else if (ch === quote) quote = null;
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
        const innerRaw = segment.slice(braceOpen + 1, j);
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

      // Declaration: prop: value;
      const declEnd = semi !== -1 ? semi : n;
      const decl = segment.slice(i, declEnd).trim();
      if (decl && decl.includes(':')) {
        const colon = decl.indexOf(':');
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
      }
      i = declEnd + 1;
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
        const prop = (blk.varName || blk.targetVarName || 'color').trim();
        const val = (blk.content ?? '').trim();
        out.push(`${indent}${prop}: ${val};`);
      } else if (blk.type === 'css_rule') {
        const sel = (blk.varName || blk.targetVarName || 'div').trim();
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
  const lines = (code || '').replace(/\r\n/g, '\n').split('\n');
  let seq = 0;
  const nextId = (prefix: string) => `jb-${prefix}-${seq++}`;

  const findClosingBrace = (startLine: number): number => {
    let depth = 0;
    let started = false;
    for (let k = startLine; k < lines.length; k++) {
      const l = lines[k];
      const startCol = k === startLine ? Math.max(0, l.lastIndexOf('{')) : 0;
      for (let idx = startCol; idx < l.length; idx++) {
        if (l[idx] === '{') {
          depth++;
          started = true;
        } else if (l[idx] === '}') {
          if (started) {
            depth--;
            if (depth === 0) return k;
          }
        }
      }
    }
    return lines.length - 1;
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
      const assignMatch = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*(\+=|-=|\*=|\/=|%=|=)\s*(.+?);?$/);
      if (assignMatch && !trimmed.endsWith('{')) {
        const [, name, op, rhs] = assignMatch;
        out.push({
          id: nextId('asg'),
          type: 'js_assign',
          varName: name,
          targetVarName: name,
          assignOp: (prefillForDev ? op : '=') as AssignOperator,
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
      if (retMatch) {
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

      // if (...) { ... } [else if (...) { ... }] [else { ... }]
      const ifMatch = trimmed.match(/^if\s*\((.*)\)\s*\{$/);
      if (ifMatch) {
        const branches: IfBranch[] = [];
        let cursor = i;
        let firstCond = ifMatch[1].trim();
        let closeIdx = findClosingBrace(cursor);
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
          const elseIfSame = closingLine.match(/^\}\s*else\s+if\s*\((.*)\)\s*\{$/);
          const elseSame = /^\}\s*else\s*\{$/.test(closingLine);
          if (elseIfSame) {
            const nextClose = findClosingBrace(cursor);
            const cond = elseIfSame[1].trim();
            branches.push({
              id: nextId('br-elif'),
              kind: 'elif',
              condition: prefillForDev ? cond : '',
              targetCondition: cond,
              innerBlocks: parseLines(cursor + 1, nextClose),
            });
            cursor = nextClose;
            continue;
          }
          if (elseSame) {
            const nextClose = findClosingBrace(cursor);
            branches.push({
              id: nextId('br-else'),
              kind: 'else',
              innerBlocks: parseLines(cursor + 1, nextClose),
            });
            cursor = nextClose;
            continue;
          }
          // Check next line if separate `} \n else {`
          if (cursor + 1 < endIdx) {
            const nextT = lines[cursor + 1].trim();
            const elseIfNext = nextT.match(/^else\s+if\s*\((.*)\)\s*\{$/);
            const elseNext = /^else\s*\{$/.test(nextT);
            if (elseIfNext) {
              const nextClose = findClosingBrace(cursor + 1);
              const cond = elseIfNext[1].trim();
              branches.push({
                id: nextId('br-elif'),
                kind: 'elif',
                condition: prefillForDev ? cond : '',
                targetCondition: cond,
                innerBlocks: parseLines(cursor + 2, nextClose),
              });
              cursor = nextClose;
              continue;
            }
            if (elseNext) {
              const nextClose = findClosingBrace(cursor + 1);
              branches.push({
                id: nextId('br-else'),
                kind: 'else',
                innerBlocks: parseLines(cursor + 2, nextClose),
              });
              cursor = nextClose;
              continue;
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
      const forMatch = trimmed.match(/^for\s*\((.*)\)\s*\{$/);
      if (forMatch) {
        const closeIdx = findClosingBrace(i);
        const header = forMatch[1].trim();
        out.push({
          id: nextId('for'),
          type: 'js_for',
          content: prefillForDev ? header : '',
          targetContent: header,
          innerBlocks: parseLines(i + 1, closeIdx),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // while (...) {
      const whileMatch = trimmed.match(/^while\s*\((.*)\)\s*\{$/);
      if (whileMatch) {
        const closeIdx = findClosingBrace(i);
        const header = whileMatch[1].trim();
        out.push({
          id: nextId('while'),
          type: 'js_while',
          content: prefillForDev ? header : '',
          targetContent: header,
          innerBlocks: parseLines(i + 1, closeIdx),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // function name(params) {
      const fnMatch = trimmed.match(/^function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\((.*)\)\s*\{$/);
      if (fnMatch) {
        const closeIdx = findClosingBrace(i);
        const [, fnName, params] = fnMatch;
        out.push({
          id: nextId('fn'),
          type: 'js_func',
          varName: fnName,
          targetVarName: fnName,
          content: prefillForDev ? params.trim() : '',
          targetContent: params.trim(),
          innerBlocks: parseLines(i + 1, closeIdx),
          x: 0,
          y: 0,
        });
        i = closeIdx + 1;
        continue;
      }

      // Multi-line statement block (e.g., btn.addEventListener('click', () => { ... }); or switch (...) { ... })
      if (trimmed.endsWith('{')) {
        const closeIdx = findClosingBrace(i);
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
        const name = blk.varName || blk.targetVarName || 'x';
        out.push(`${indent}${kind} ${name} = ${(blk.content ?? '').trim()};`);
      } else if (blk.type === 'js_assign') {
        const name = blk.varName || blk.targetVarName || 'x';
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
        const fnName = blk.varName || blk.targetVarName || 'fn';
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
          for (const sub of raw.split('\n')) {
            out.push(`${indent}${sub}`);
          }
        }
      }
    }
    return out;
  };
  return serializeList(ordered).join('\n');
}
