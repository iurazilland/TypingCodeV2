import type { PracticeQuestion } from './practiceTypes';
import { compileTailwindUtilities } from './tailwindCompiler';

const HTML_VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

export interface HtmlValidationResult {
  valid: boolean;
  errorTitle?: string;
  errorMessage?: string;
  errorDetail?: string;
}

interface ParsedTagToken {
  raw: string;
  kind: 'open' | 'close' | 'self' | 'doctype' | 'comment';
  name: string;
  attrs: string;
}

/**
 * Scans HTML into tag tokens and checks bracket balance cleanly outside quotes/comments.
 */
function scanHtmlTags(
  code: string
): { tokens: ParsedTagToken[]; bracketError?: { code: 'unclosed_lt' | 'stray_gt'; detail: string } } {
  const tokens: ParsedTagToken[] = [];
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];
    if (ch === '<') {
      // Comment <!-- ... -->
      if (code.startsWith('<!--', i)) {
        const endIdx = code.indexOf('-->', i + 4);
        if (endIdx === -1) {
          return { tokens, bracketError: { code: 'unclosed_lt', detail: '<!--' } };
        }
        tokens.push({
          raw: code.slice(i, endIdx + 3),
          kind: 'comment',
          name: 'comment',
          attrs: code.slice(i + 4, endIdx).trim(),
        });
        i = endIdx + 3;
        continue;
      }

      // Scan until matching '>' outside quotes
      let j = i + 1;
      let quote: '"' | "'" | null = null;
      while (j < n) {
        const c = code[j];
        if (quote) {
          if (c === quote) quote = null;
        } else if (c === '"' || c === "'") {
          quote = c;
        } else if (c === '>') {
          break;
        } else if (c === '<') {
          return { tokens, bracketError: { code: 'unclosed_lt', detail: code.slice(i, j).trim() } };
        }
        j++;
      }

      if (j >= n || code[j] !== '>') {
        return { tokens, bracketError: { code: 'unclosed_lt', detail: code.slice(i).trim() } };
      }

      const inner = code.slice(i + 1, j).trim();
      const raw = code.slice(i, j + 1);

      if (/^!doctype\b/i.test(inner)) {
        tokens.push({ raw, kind: 'doctype', name: '!doctype', attrs: inner });
      } else if (inner.startsWith('/')) {
        const closeName = inner.slice(1).trim().toLowerCase().split(/\s+/)[0] || '';
        tokens.push({ raw, kind: 'close', name: closeName, attrs: '' });
      } else {
        const isExplicitSelf = inner.endsWith('/');
        const body = isExplicitSelf ? inner.slice(0, -1).trim() : inner;
        const m = body.match(/^([A-Za-z][A-Za-z0-9:-]*)([\s\S]*)$/);
        const tagName = (m ? m[1] : body).toLowerCase();
        const attrs = m ? m[2].trim() : '';
        const kind = isExplicitSelf || HTML_VOID_TAGS.has(tagName) ? 'self' : 'open';
        tokens.push({ raw, kind, name: tagName, attrs });
      }

      i = j + 1;
    } else if (ch === '>') {
      return { tokens, bracketError: { code: 'stray_gt', detail: '>' } };
    } else {
      i++;
    }
  }

  return { tokens };
}

/**
 * Validates HTML bracket balance and opening/closing tag matching.
 */
export function validateHtmlSyntax(code: string, isEn: boolean): HtmlValidationResult {
  const { tokens, bracketError } = scanHtmlTags(code);

  if (bracketError) {
    if (bracketError.code === 'unclosed_lt') {
      return {
        valid: false,
        errorTitle: isEn ? 'Unclosed HTML Tag' : '닫히지 않은 HTML 꺾쇠(<)',
        errorMessage: isEn
          ? 'A "<" bracket or comment is missing its closing ">".'
          : '태그의 꺾쇠 괄호(< >) 또는 주석이 제대로 닫히지 않았습니다.',
        errorDetail: bracketError.detail,
      };
    }
    return {
      valid: false,
      errorTitle: isEn ? 'Unexpected ">"' : '잘못된 ">" 기호',
      errorMessage: isEn
        ? 'Found a closing ">" without a matching opening "<".'
        : '여는 꺾쇠(<) 없이 닫는 꺾쇠(>)만 먼저 나왔습니다.',
      errorDetail: bracketError.detail,
    };
  }

  const hasTagToken = tokens.some((t) => t.kind !== 'comment');
  if (!hasTagToken && !tokens.some((t) => t.kind === 'comment')) {
    return {
      valid: false,
      errorTitle: isEn ? 'Missing HTML Tags' : 'HTML 태그가 없습니다',
      errorMessage: isEn
        ? 'Write valid HTML tags (e.g. <h1>...</h1>) and run again.'
        : 'HTML 태그(<태그>...</태그>)를 올바르게 작성한 뒤 실행해주세요.',
    };
  }

  const stack: string[] = [];
  for (const tok of tokens) {
    if (tok.kind === 'open') {
      if (!tok.name) {
        return {
          valid: false,
          errorTitle: isEn ? 'Empty Tag Name' : '태그 이름 누락',
          errorMessage: isEn ? 'An HTML tag is missing its tag name.' : '여는 태그 <> 안에 태그 이름이 비어 있습니다.',
          errorDetail: tok.raw,
        };
      }
      stack.push(tok.name);
    } else if (tok.kind === 'close') {
      if (!tok.name) {
        return {
          valid: false,
          errorTitle: isEn ? 'Empty Closing Tag' : '닫는 태그 이름 누락',
          errorMessage: isEn ? 'A closing tag </> is missing its tag name.' : '닫는 태그 </> 안에 태그 이름이 비어 있습니다.',
          errorDetail: tok.raw,
        };
      }
      if (stack.length === 0) {
        return {
          valid: false,
          errorTitle: isEn ? 'Unexpected Closing Tag' : '짝이 없는 닫는 태그',
          errorMessage: isEn
            ? `Found </${tok.name}> with no matching opening <${tok.name}> tag.`
            : `여는 <${tok.name}> 태그 없이 닫는 </${tok.name}> 태그가 먼저 나왔습니다.`,
          errorDetail: tok.raw,
        };
      }
      const expected = stack[stack.length - 1];
      if (expected !== tok.name) {
        return {
          valid: false,
          errorTitle: isEn ? 'Mismatched Closing Tag' : '닫는 태그 짝 불일치',
          errorMessage: isEn
            ? `Expected </${expected}> to close <${expected}>, but found </${tok.name}>.`
            : `<${expected}> 태그는 </${expected}>로 닫아야 하는데 </${tok.name}>가 나왔습니다.`,
          errorDetail: `expected </${expected}>, got </${tok.name}>`,
        };
      }
      stack.pop();
    }
  }

  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    return {
      valid: false,
      errorTitle: isEn ? 'Unclosed HTML Element' : '닫히지 않은 태그',
      errorMessage: isEn
        ? `<${unclosed}> was opened but never closed with </${unclosed}>.`
        : `<${unclosed}> 태그를 열었지만 </${unclosed}>로 닫지 않았습니다.`,
      errorDetail: `<${unclosed}>`,
    };
  }

  return { valid: true };
}

/**
 * Parses HTML attributes into a sorted canonical string (e.g. `alt="logo" src="a.png"`).
 */
function canonicalizeAttributes(attrStr: string): string {
  if (!attrStr.trim()) return '';
  const attrs: string[] = [];
  const re = /([A-Za-z_:][A-Za-z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(attrStr)) !== null) {
    const name = m[1].toLowerCase();
    const val = m[2] ?? m[3] ?? m[4];
    if (val === undefined) {
      attrs.push(name);
    } else {
      attrs.push(`${name}="${val.trim().replace(/\s+/g, ' ')}"`);
    }
  }
  attrs.sort();
  return attrs.join(' ');
}

function sanitizePreviewMediaSrc(html: string, isDark: boolean): string {
  const makeImgDataUri = (rawLabel: string) => {
    const safeLabel = (rawLabel || 'image')
      .replace(/[<>&"']/g, '')
      .slice(0, 18);
    const bg = isDark ? '%231e293b' : '%23f1f5f9';
    const fg = isDark ? '%2394a3b8' : '%23475569';
    const stroke = isDark ? '%23475569' : '%23cbd5e1';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="72" viewBox="0 0 160 72"><rect x="1" y="1" width="158" height="70" rx="8" fill="${bg}" stroke="${stroke}"/><text x="80" y="40" text-anchor="middle" font-family="sans-serif" font-size="11" fill="${fg}">${encodeURIComponent(safeLabel)}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${svg.replace(/"/g, '%22')}`;
  };

  let out = html.replace(/<img\b([^>]*)>/gi, (full, attrs: string) => {
    const altMatch = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i);
    if (!srcMatch) return full;
    const rawSrc = (srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? '').trim();
    if (/^data:/i.test(rawSrc)) return full;
    const label = altMatch ? (altMatch[1] ?? altMatch[2] ?? rawSrc) : rawSrc;
    const dataUri = makeImgDataUri(label);
    const updatedAttrs = attrs.replace(
      /\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
      `src="${dataUri}"`
    );
    return `<img${updatedAttrs}>`;
  });

  out = out.replace(/<(audio|video|source)\b([^>]*)>/gi, (full, tag: string, attrs: string) => {
    let updatedAttrs = attrs.replace(
      /\s+\bsrc\s*=\s*(?:"(?!data:)[^"]*"|'(?!data:)[^']*'|(?!(?:data:))[^\s"'=<>`]+)/gi,
      ''
    );
    updatedAttrs = updatedAttrs.replace(
      /\bposter\s*=\s*(?:"((?!data:)[^"]*)"|'((?!data:)[^']*)'|(?!(?:data:))([^\s"'=<>`]+))/gi,
      () => `poster="${makeImgDataUri('VIDEO')}"`
    );
    return `<${tag}${updatedAttrs}>`;
  });

  return out;
}

const HTML_BLOCK_TAGS = new Set([
  '!doctype',
  'html',
  'head',
  'body',
  'title',
  'meta',
  'link',
  'style',
  'header',
  'nav',
  'main',
  'section',
  'article',
  'aside',
  'footer',
  'div',
  'p',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'dl',
  'dt',
  'dd',
  'table',
  'thead',
  'tbody',
  'tfoot',
  'tr',
  'th',
  'td',
  'caption',
  'form',
  'fieldset',
  'legend',
  'figure',
  'figcaption',
  'hr',
  'br',
  'blockquote',
  'pre',
  'select',
  'option',
  'optgroup',
  'audio',
  'video',
  'source',
]);

function isBlockBoundaryToken(tok: ParsedTagToken | null): boolean {
  if (!tok) return true;
  if (tok.kind === 'doctype' || tok.kind === 'comment') return true;
  return HTML_BLOCK_TAGS.has(tok.name);
}

/**
 * Normalizes HTML markup into a canonical form for resilient whitespace/quote/attribute-order comparison.
 */
export function normalizeHtmlForCompare(code: string, preserveComments = false): string {
  const clean = (code || '').replace(/\r\n/g, '\n').trim();
  const { tokens } = scanHtmlTags(clean);
  if (tokens.length === 0) {
    return clean.replace(/\s+/g, ' ').trim();
  }

  let result = '';
  let idx = 0;
  let prevTok: ParsedTagToken | null = null;

  for (const tok of tokens) {
    const pos = clean.indexOf(tok.raw, idx);
    if (pos > idx) {
      let text = clean.slice(idx, pos).replace(/\s+/g, ' ');
      if (isBlockBoundaryToken(prevTok)) {
        text = text.replace(/^ +/, '');
      }
      if (isBlockBoundaryToken(tok)) {
        text = text.replace(/ +$/, '');
      }
      if (text) {
        result += text;
      }
    }

    if (tok.kind === 'comment') {
      if (preserveComments) {
        result += `<!--${tok.attrs.replace(/\s+/g, ' ').trim()}-->`;
      }
    } else if (tok.kind === 'doctype') {
      result += `<${tok.attrs.replace(/\s+/g, ' ').trim().toLowerCase()}>`;
    } else if (tok.kind === 'close') {
      result += `</${tok.name}>`;
    } else {
      const canonAttrs = canonicalizeAttributes(tok.attrs);
      result += canonAttrs ? `<${tok.name} ${canonAttrs}>` : `<${tok.name}>`;
    }

    prevTok = tok;
    idx = pos >= 0 ? pos + tok.raw.length : idx;
  }

  if (idx < clean.length) {
    let tail = clean.slice(idx).replace(/\s+/g, ' ');
    if (isBlockBoundaryToken(prevTok)) {
      tail = tail.replace(/^ +/, '');
    }
    tail = tail.replace(/ +$/, '');
    if (tail) result += tail;
  }

  return result.trim();
}

export interface HtmlGradeResult {
  passed: boolean;
  isSyntaxError: boolean;
  errorTitle?: string;
  errorMessage?: string;
  errorDetail?: string;
}

/**
 * Grades an HTML submission against the current PracticeQuestion in 0ms.
 */
export function evaluateHtmlSubmission(
  userCode: string,
  question: PracticeQuestion,
  isEn: boolean
): HtmlGradeResult {
  const syntax = validateHtmlSyntax(userCode, isEn);
  if (!syntax.valid) {
    return {
      passed: false,
      isSyntaxError: true,
      errorTitle: syntax.errorTitle,
      errorMessage: syntax.errorMessage,
      errorDetail: syntax.errorDetail,
    };
  }

  const preserveComments = /<!--/.test(question.targetCode || '');
  const normUser = normalizeHtmlForCompare(userCode, preserveComments);
  const normTarget = normalizeHtmlForCompare(question.targetCode || '', preserveComments);

  // Guard fill_blank skeleton so non-blank lines stay intact
  if (question.kind === 'fill_blank' && question.templateCode && question.templateCode.includes('§')) {
    const normSkel = (s: string) => s.replace(/\s+/g, '').replace(/'/g, '"').toLowerCase();
    const tplLines = question.templateCode
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    const usrLines = userCode
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    if (usrLines.length === tplLines.length) {
      for (let i = 0; i < tplLines.length; i++) {
        if (!tplLines[i].includes('§')) {
          if (normSkel(usrLines[i]) !== normSkel(tplLines[i])) {
            return {
              passed: false,
              isSyntaxError: false,
              errorTitle: isEn ? 'Check Existing Lines' : '기존 코드 줄을 확인해주세요',
              errorMessage: isEn
                ? 'Keep the pre-filled HTML lines unchanged and only fill in the blanks.'
                : '빈칸이 아닌 기존 HTML 줄은 수정하지 말고 빈칸만 채워주세요.',
            };
          }
        } else {
          const parts = tplLines[i]
            .split(/§+/)
            .map((p) => normSkel(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
          const pat = new RegExp(`^${parts.join('.+')}$`);
          if (!pat.test(normSkel(usrLines[i]))) {
            return {
              passed: false,
              isSyntaxError: false,
              errorTitle: isEn ? 'Check Blank Structure' : '빈칸 구조를 확인해주세요',
              errorMessage: isEn
                ? 'Your completed HTML does not match the target template structure.'
                : '빈칸을 채운 HTML 구조가 목표 화면과 다릅니다. 태그와 속성을 다시 확인해보세요.',
            };
          }
        }
      }
    }
  }

  if (question.kind === 'fix_bug' && question.templateCode) {
    const normTemplate = normalizeHtmlForCompare(question.templateCode, preserveComments);
    if (normUser === normTemplate && normTemplate !== normTarget) {
      return {
        passed: false,
        isSyntaxError: false,
        errorTitle: isEn ? 'Bug Not Fixed Yet' : '틀린 곳이 수정되지 않았습니다',
        errorMessage: isEn
          ? 'Find and fix the incorrect HTML tag or attribute before running.'
          : '코드에 있는 잘못된 HTML 태그나 속성을 찾아 올바르게 수정해보세요.',
      };
    }
  }

  if (normUser !== normTarget) {
    return {
      passed: false,
      isSyntaxError: false,
      errorTitle: isEn ? 'Preview Does Not Match Target' : '목표 화면과 일치하지 않습니다',
      errorMessage: isEn
        ? 'Compare your Live Preview with the Expected Preview below and check tags, attributes, and text.'
        : '왼쪽 상단 [실시간 미리보기]와 하단 [목표 화면]을 비교해 태그·속성·글자를 확인해보세요.',
    };
  }

  return { passed: true, isSyntaxError: false };
}

/**
 * Wraps user HTML snippets into a safe, crisp iframe srcDoc with clean default HTML5 element styling.
 */
export function buildHtmlPreviewSrcDoc(
  rawHtml: string,
  theme: 'light' | 'dark' = 'light',
  enableTailwind = false
): string {
  const isDark = theme === 'dark';
  const cleanHtml = (rawHtml || '').replace(/§+/g, '...');
  const hasFullDoc = /<!doctype|<html[\s>]/i.test(cleanHtml);
  const tailwindCss = enableTailwind ? compileTailwindUtilities(cleanHtml) : '';

  const baseCss = `
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px 18px;
      background-color: ${isDark ? '#0f172a' : '#ffffff'};
      color: ${isDark ? '#f8fafc' : '#0f172a'};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans KR", sans-serif;
      font-size: 14px;
      line-height: 1.55;
    }
    h1, h2, h3, h4, h5, h6 { margin: 0 0 8px 0; font-weight: 800; line-height: 1.25; }
    h1 { font-size: 1.55rem; }
    h2 { font-size: 1.25rem; }
    h3 { font-size: 1.08rem; }
    p { margin: 0 0 8px 0; }
    a { color: ${isDark ? '#38bdf8' : '#0284c7'}; text-decoration: underline; }
    ul, ol { margin: 0 0 10px 0; padding-left: 22px; }
    dl { margin: 0 0 10px 0; }
    dt { font-weight: 700; margin-top: 6px; }
    dd { margin-left: 16px; color: ${isDark ? '#cbd5e1' : '#334155'}; }
    hr { border: none; border-top: 1px solid ${isDark ? '#334155' : '#cbd5e1'}; margin: 10px 0; }
    img { max-width: 100%; border-radius: 6px; border: 1px solid ${isDark ? '#334155' : '#cbd5e1'}; background: ${isDark ? '#1e293b' : '#f1f5f9'}; padding: 2px; }
    table { border-collapse: collapse; width: 100%; margin: 6px 0; font-size: 13px; }
    th, td { border: 1px solid ${isDark ? '#475569' : '#cbd5e1'}; padding: 6px 10px; text-align: left; }
    th { background: ${isDark ? '#1e293b' : '#f1f5f9'}; font-weight: 700; }
    form { display: flex; flex-direction: column; gap: 8px; max-width: 340px; }
    label { font-weight: 600; font-size: 13px; display: inline-flex; align-items: center; gap: 6px; }
    input:not([type="checkbox"]):not([type="radio"]), select, textarea {
      font: inherit;
      padding: 6px 9px;
      border-radius: 6px;
      border: 1px solid ${isDark ? '#475569' : '#cbd5e1'};
      background: ${isDark ? '#1e293b' : '#ffffff'};
      color: ${isDark ? '#f8fafc' : '#0f172a'};
    }
    button {
      font: inherit;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 6px;
      border: none;
      background: #0284c7;
      color: #ffffff;
      cursor: pointer;
      width: fit-content;
    }
    header, nav, main, section, article, aside, footer, figure {
      padding: 8px 10px;
      margin-bottom: 6px;
      border-radius: 6px;
      border: 1px dashed ${isDark ? 'rgba(148,163,184,0.35)' : 'rgba(14,165,233,0.35)'};
      background: ${isDark ? 'rgba(30,41,59,0.45)' : 'rgba(240,249,255,0.6)'};
    }
    figcaption { font-size: 12px; color: ${isDark ? '#94a3b8' : '#475569'}; margin-top: 4px; }
    audio, video { max-width: 100%; display: block; margin-top: 4px; }
  `;

  const safeHtml = sanitizePreviewMediaSrc(cleanHtml, isDark);
  const headGuard =
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; media-src data:;" /><base target="_blank" />';

  if (hasFullDoc) {
    let doc = safeHtml;
    if (/<head\b[^>]*>/i.test(doc)) {
      doc = doc.replace(/<head\b[^>]*>/i, (m) => `${m}${headGuard}`);
    } else if (/<html\b[^>]*>/i.test(doc)) {
      doc = doc.replace(/<html\b[^>]*>/i, (m) => `${m}<head>${headGuard}</head>`);
    } else {
      doc = `<head>${headGuard}</head>${doc}`;
    }

    if (/<\/head>/i.test(doc)) {
      return doc.replace(/<\/head>/i, `<style>${baseCss}\n${tailwindCss}</style></head>`);
    }
    return `<style>${baseCss}\n${tailwindCss}</style>${doc}`;
  }

  return `<!DOCTYPE html>
<html data-theme="${theme}">
  <head>
    ${headGuard}
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>${baseCss}\n${tailwindCss}</style>
  </head>
  <body${isDark ? ' class="dark"' : ''}>
    ${safeHtml}
  </body>
</html>`;
}

// ============================================================================
// CSS & Responsive Web Evaluator + Sandbox Preview Builder
// ============================================================================

export function validateCssSyntax(code: string, isEn: boolean): HtmlValidationResult {
  const clean = (code || '').trim();
  if (!clean) {
    return {
      valid: false,
      errorTitle: isEn ? 'Empty Stylesheet' : 'CSS 코드가 비어 있습니다',
      errorMessage: isEn
        ? 'Write at least one CSS rule (e.g. h1 { color: blue; }) before running.'
        : '실행하기 전에 CSS 규칙(예: h1 { color: blue; })을 작성해주세요.',
    };
  }

  let depth = 0;
  let inComment = false;
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inComment) {
      if (ch === '*' && clean[i + 1] === '/') {
        inComment = false;
        i++;
      }
      continue;
    }
    if (quote) {
      if (ch === '\\') {
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '/' && clean[i + 1] === '*') {
      inComment = true;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth < 0) {
        return {
          valid: false,
          errorTitle: isEn ? 'Unexpected Closing Brace' : '짝이 없는 닫는 중괄호(})',
          errorMessage: isEn
            ? 'Found a "}" without a matching opening "{".'
            : '여는 중괄호({) 없이 닫는 중괄호(})가 나왔습니다.',
        };
      }
    }
  }

  if (inComment) {
    return {
      valid: false,
      errorTitle: isEn ? 'Unclosed CSS Comment' : '닫히지 않은 CSS 주석',
      errorMessage: isEn ? 'A /* comment is missing its closing */.' : '/* 주석이 */ 기호로 닫히지 않았습니다.',
    };
  }
  if (depth !== 0) {
    return {
      valid: false,
      errorTitle: isEn ? 'Unclosed Brace' : '닫히지 않은 중괄호({)',
      errorMessage: isEn
        ? 'A CSS block is missing its closing "}" brace.'
        : '여는 중괄호({)에 대응하는 닫는 중괄호(})가 빠졌습니다.',
    };
  }

  // Strip comments and validate at least one rule block or property:value exists
  const stripped = clean.replace(/\/\*[\s\S]*?\*\//g, '').trim();
  if (stripped && (!stripped.includes('{') || !stripped.includes(':'))) {
    return {
      valid: false,
      errorTitle: isEn ? 'Incomplete CSS Rule' : 'CSS 규칙 형식을 확인해주세요',
      errorMessage: isEn
        ? 'Each CSS rule requires a selector, braces { }, and property: value; declarations.'
        : '선택자, 중괄호 { }, 속성: 값; 형식을 올바르게 작성해주세요.',
    };
  }

  return { valid: true };
}

export function normalizeCssForCompare(code: string, preserveComments = false): string {
  let clean = (code || '').replace(/\r\n/g, '\n');
  if (preserveComments) {
    clean = clean.replace(/\/\*([\s\S]*?)\*\//g, (_, inner: string) => {
      return `/*${inner.replace(/\s+/g, ' ').trim()}*/`;
    });
  } else {
    clean = clean.replace(/\/\*[\s\S]*?\*\//g, '');
  }

  return clean
    .replace(/'([^']*)'/g, '"$1"')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>+~()])\s*/g, '$1')
    .replace(/;}/g, '}')
    .toLowerCase()
    .trim();
}

export function evaluateCssSubmission(
  userCode: string,
  question: PracticeQuestion,
  isEn: boolean
): HtmlGradeResult {
  const syntax = validateCssSyntax(userCode, isEn);
  if (!syntax.valid) {
    return {
      passed: false,
      isSyntaxError: true,
      errorTitle: syntax.errorTitle,
      errorMessage: syntax.errorMessage,
      errorDetail: syntax.errorDetail,
    };
  }

  const preserveComments = /\/\*/.test(question.targetCode || '');
  const normUser = normalizeCssForCompare(userCode, preserveComments);
  const normTarget = normalizeCssForCompare(question.targetCode || '', preserveComments);

  if (question.kind === 'fill_blank' && question.templateCode && question.templateCode.includes('§')) {
    const normSkel = (s: string) => s.replace(/\s+/g, '').replace(/'/g, '"').toLowerCase();
    const tplLines = question.templateCode
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    const usrLines = userCode
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    if (usrLines.length === tplLines.length) {
      for (let i = 0; i < tplLines.length; i++) {
        if (!tplLines[i].includes('§')) {
          if (normSkel(usrLines[i]) !== normSkel(tplLines[i])) {
            return {
              passed: false,
              isSyntaxError: false,
              errorTitle: isEn ? 'Check Existing Lines' : '기존 CSS 줄을 확인해주세요',
              errorMessage: isEn
                ? 'Keep pre-filled CSS lines unchanged and only complete the blanks.'
                : '빈칸이 아닌 기존 CSS 줄은 수정하지 말고 빈칸만 채워주세요.',
            };
          }
        } else {
          const parts = tplLines[i]
            .split(/§+/)
            .map((p) => normSkel(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
          const pat = new RegExp(`^${parts.join('.+')}$`);
          if (!pat.test(normSkel(usrLines[i]))) {
            return {
              passed: false,
              isSyntaxError: false,
              errorTitle: isEn ? 'Check Blank Structure' : '빈칸 구조를 확인해주세요',
              errorMessage: isEn
                ? 'Your CSS does not match the template structure.'
                : '빈칸을 채운 CSS 구조가 목표 코드와 다릅니다.',
            };
          }
        }
      }
    }
  }

  if (question.kind === 'fix_bug' && question.templateCode) {
    const normTemplate = normalizeCssForCompare(question.templateCode, preserveComments);
    if (normUser === normTemplate && normTemplate !== normTarget) {
      return {
        passed: false,
        isSyntaxError: false,
        errorTitle: isEn ? 'Bug Not Fixed Yet' : '틀린 곳이 수정되지 않았습니다',
        errorMessage: isEn
          ? 'Find and fix the CSS error before running.'
          : '코드에 있는 잘못된 CSS 문법이나 속성값을 올바르게 수정해보세요.',
      };
    }
  }

  if (normUser !== normTarget) {
    return {
      passed: false,
      isSyntaxError: false,
      errorTitle: isEn ? 'Styles Do Not Match Target' : '목표 화면과 스타일이 다릅니다',
      errorMessage: isEn
        ? 'Compare Live Preview with Expected Preview and check selectors, properties, and values.'
        : '왼쪽 상단 [실시간 미리보기]와 하단 [목표 화면]을 비교해 선택자·속성·값을 확인해보세요.',
    };
  }

  return { passed: true, isSyntaxError: false };
}

/**
 * Builds an isolated HTML+CSS preview document for CSS3 & Responsive courses.
 */
export function buildCssPreviewSrcDoc(
  fixtureHtml: string,
  rawCss: string,
  theme: 'light' | 'dark' = 'light'
): string {
  const isDark = theme === 'dark';
  const cleanCss = (rawCss || '').replace(/§+/g, '').replace(/<\/style>/gi, '');
  const safeHtml = sanitizePreviewMediaSrc(fixtureHtml || '<div class="card"><h1>Preview Box</h1><p>Sample text</p></div>', isDark);
  const headGuard =
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; media-src data:;" /><base target="_blank" />';

  const baseCss = `
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px 18px;
      background-color: ${isDark ? '#0f172a' : '#ffffff'};
      color: ${isDark ? '#f8fafc' : '#0f172a'};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.55;
    }
  `;

  return `<!DOCTYPE html>
<html data-theme="${theme}">
  <head>
    ${headGuard}
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>${baseCss}\n${cleanCss}</style>
  </head>
  <body${isDark ? ' class="dark"' : ''}>
    ${safeHtml}
  </body>
</html>`;
}
