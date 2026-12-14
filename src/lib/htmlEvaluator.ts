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

const RAW_TEXT_TAGS = new Set(['style', 'script', 'textarea', 'title']);

export interface HtmlValidationResult {
  valid: boolean;
  errorTitle?: string;
  errorMessage?: string;
  errorDetail?: string;
}

export interface ParsedTagToken {
  raw: string;
  kind: 'open' | 'close' | 'self' | 'doctype' | 'comment';
  name: string;
  attrs: string;
  start: number;
  end: number;
}

/**
 * Scans HTML into tag tokens and checks bracket balance cleanly outside quotes/comments.
 */
export function scanHtmlTags(
  code: string
): { tokens: ParsedTagToken[]; bracketError?: { code: 'unclosed_lt' | 'stray_gt'; detail: string } } {
  const tokens: ParsedTagToken[] = [];
  let i = 0;
  const n = code.length;
  let foreignDepth = 0;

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
          start: i,
          end: endIdx + 3,
        });
        i = endIdx + 3;
        continue;
      }

      // Only start a tag when '<' is immediately followed by [A-Za-z], '/' + [A-Za-z], or '!'
      const nextCh = i + 1 < n ? code[i + 1] : '';
      const startsTag =
        /[A-Za-z!]/.test(nextCh) ||
        (nextCh === '/' && i + 2 < n && /[A-Za-z]/.test(code[i + 2]));
      if (!startsTag) {
        i++;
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
        tokens.push({ raw, kind: 'doctype', name: '!doctype', attrs: inner, start: i, end: j + 1 });
        i = j + 1;
      } else if (inner.startsWith('/')) {
        const closeName = inner.slice(1).trim().toLowerCase().split(/\s+/)[0] || '';
        if ((closeName === 'svg' || closeName === 'math') && foreignDepth > 0) foreignDepth--;
        tokens.push({ raw, kind: 'close', name: closeName, attrs: '', start: i, end: j + 1 });
        i = j + 1;
      } else {
        const isExplicitSelf =
          inner.endsWith('/') &&
          inner.length > 1 &&
          (/[\s"']$/.test(inner.slice(0, -1)) || /^[A-Za-z][A-Za-z0-9:-]*\/$/.test(inner));
        const body = isExplicitSelf ? inner.slice(0, -1).trim() : inner;
        const m = body.match(/^([A-Za-z][A-Za-z0-9:-]*)([\s\S]*)$/);
        const tagName = (m ? m[1] : body).toLowerCase();
        const attrs = m ? m[2].trim() : '';
        const isSelfInForeign = isExplicitSelf && (foreignDepth > 0 || tagName === 'svg' || tagName === 'math');
        const kind = HTML_VOID_TAGS.has(tagName) || isSelfInForeign ? 'self' : 'open';
        if (kind === 'open' && (tagName === 'svg' || tagName === 'math')) foreignDepth++;
        tokens.push({ raw, kind, name: tagName, attrs, start: i, end: j + 1 });
        i = j + 1;

        if (kind === 'open' && RAW_TEXT_TAGS.has(tagName)) {
          const rest = code.slice(i);
          const closeRe = new RegExp(`</${tagName}(?=[\\s>/])`, 'i');
          const rm = closeRe.exec(rest);
          i = rm ? i + rm.index : n;
        }
      }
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
const HTML_BOOLEAN_ATTRS = new Set([
  'required', 'disabled', 'checked', 'selected', 'readonly', 'multiple',
  'autofocus', 'controls', 'autoplay', 'loop', 'muted', 'hidden', 'open', 'novalidate',
  'defer', 'async', 'default', 'reversed', 'allowfullscreen', 'playsinline', 'inert',
  'formnovalidate', 'ismap', 'nomodule',
]);

function normalizeCssDeclVal(val: string): string {
  return normalizeCssSegment(val, true).replace(
    /"(?:\\.|[^"])*"|url\([^)]*\)|var\([^)]*\)|#[0-9A-Fa-f]{3,8}\b|(\s*!\s*important\b)/gi,
    (tok, imp) => (imp ? ' !important' : tok.startsWith('#') ? tok.toLowerCase() : tok)
  );
}

function canonicalizeInlineStyle(rawStyle: string): string {
  const parts = String(rawStyle || '').split(';').map((s) => s.trim()).filter(Boolean);
  const normDecls = parts.map((decl) => {
    const colonIdx = decl.indexOf(':');
    if (colonIdx === -1) return normalizeCssSegment(decl, true);
    const prop = decl.slice(0, colonIdx).trim();
    const val = decl.slice(colonIdx + 1).trim();
    const normProp = prop.startsWith('--') ? prop : prop.toLowerCase();
    return `${normProp}:${normalizeCssDeclVal(val)}`;
  });
  return normDecls.filter(Boolean).join(';');
}

function canonicalizeAttributes(attrStr: string): string {
  if (!attrStr.trim()) return '';
  const attrs: string[] = [];
  const seenAttrs = new Set<string>();
  const re = /([A-Za-z_:][A-Za-z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let lastIdx = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(attrStr)) !== null) {
    const gap = attrStr.slice(lastIdx, m.index).trim();
    if (gap && gap !== '/') {
      attrs.push(`!residue:${gap}`);
    }
    lastIdx = re.lastIndex;

    const name = m[1].toLowerCase();
    if (seenAttrs.has(name)) continue;
    seenAttrs.add(name);
    const rawVal = m[2] ?? m[3] ?? m[4] ?? '';
    if (HTML_BOOLEAN_ATTRS.has(name) && (rawVal.trim() === '' || rawVal.trim().toLowerCase() === name)) {
      attrs.push(name);
    } else if (name === 'class') {
      const classTokens = Array.from(new Set(rawVal.trim().split(/\s+/).filter(Boolean))).sort();
      attrs.push(`class="${classTokens.join(' ')}"`);
    } else if (name === 'style') {
      const canonStyle = canonicalizeInlineStyle(rawVal);
      if (canonStyle) attrs.push(`style="${canonStyle}"`);
    } else {
      attrs.push(`${name}="${rawVal.trim().replace(/\s+/g, ' ')}"`);
    }
  }
  const tail = attrStr.slice(lastIdx).trim();
  if (tail && tail !== '/') {
    attrs.push(`!residue:${tail}`);
  }
  attrs.sort();
  return attrs.join(' ');
}

function sanitizePreviewMediaSrc(html: string, isDark: boolean): string {
  const mediaOrigin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
  const SAMPLE_AUDIO_URL = `${mediaOrigin}/samples/demo.wav`;
  const SAMPLE_VIDEO_URL = `${mediaOrigin}/samples/demo.webm`;

  const toDataUri = (svg: string) =>
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  const escapeSvgText = (txt: string) =>
    (txt || '').replace(/[<>&"']/g, '').slice(0, 18);

  const makeIllustratedImgUri = (rawSrc: string, rawAlt: string) => {
    const key = `${rawSrc} ${rawAlt}`.toLowerCase();
    const label = escapeSvgText(rawAlt || rawSrc || 'image');

    // Cat illustration (cat.png)
    if (/\bcat\b|kitten/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100">` +
          `<rect width="160" height="100" rx="10" fill="#fef3c7"/>` +
          `<polygon points="52,44 62,18 76,36" fill="#f59e0b"/>` +
          `<polygon points="108,44 98,18 84,36" fill="#f59e0b"/>` +
          `<circle cx="80" cy="54" r="28" fill="#fbbf24"/>` +
          `<circle cx="70" cy="50" r="3.5" fill="#1e293b"/>` +
          `<circle cx="90" cy="50" r="3.5" fill="#1e293b"/>` +
          `<polygon points="77,58 83,58 80,62" fill="#f43f5e"/>` +
          `<path d="M73 66 Q80 71 87 66" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>` +
          `<text x="80" y="93" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#92400e">${label}</text>` +
        `</svg>`
      );
    }

    // Avatar / user / profile
    if (/avatar|user|profile|member|person/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="100" viewBox="0 0 120 100">` +
          `<rect width="120" height="100" rx="10" fill="#e0f2fe"/>` +
          `<circle cx="60" cy="36" r="16" fill="#0284c7"/>` +
          `<path d="M30 82 C30 62 90 62 90 82 Z" fill="#38bdf8"/>` +
          `<text x="60" y="95" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#0369a1">${label}</text>` +
        `</svg>`
      );
    }

    // Brand logo / mark / ui
    if (/logo|brand|mark|\bui\b/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="84" viewBox="0 0 150 84">` +
          `<rect width="150" height="84" rx="10" fill="#eef2ff"/>` +
          `<rect x="53" y="14" width="44" height="44" rx="12" fill="#4f46e5"/>` +
          `<polygon points="75,24 88,48 62,48" fill="#a5b4fc"/>` +
          `<circle cx="75" cy="40" r="5" fill="#ffffff"/>` +
          `<text x="75" y="74" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#3730a3">${label}</text>` +
        `</svg>`
      );
    }

    // Chart / wave
    if (/chart|wave|graph|stat/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="96" viewBox="0 0 160 96">` +
          `<rect width="160" height="96" rx="10" fill="#ecfdf5"/>` +
          `<rect x="26" y="48" width="18" height="28" rx="4" fill="#34d399"/>` +
          `<rect x="54" y="34" width="18" height="42" rx="4" fill="#10b981"/>` +
          `<rect x="82" y="20" width="18" height="56" rx="4" fill="#059669"/>` +
          `<rect x="110" y="40" width="18" height="36" rx="4" fill="#0d9488"/>` +
          `<text x="80" y="89" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#065f46">${label}</text>` +
        `</svg>`
      );
    }

    // Map / location
    if (/\bmap\b|location|pin/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="96" viewBox="0 0 160 96">` +
          `<rect width="160" height="96" rx="10" fill="#dcfce7"/>` +
          `<path d="M10 64 Q55 40 95 62 T150 48" fill="none" stroke="#86efac" stroke-width="8"/>` +
          `<path d="M80 18 C67 18 58 27 58 39 C58 54 80 72 80 72 C80 72 102 54 102 39 C102 27 93 18 80 18 Z" fill="#ef4444"/>` +
          `<circle cx="80" cy="39" r="8" fill="#ffffff"/>` +
          `<text x="80" y="89" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#166534">${label}</text>` +
        `</svg>`
      );
    }

    // Podcast / studio / mic / desk
    if (/podcast|mic|desk|studio|audio/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="96" viewBox="0 0 160 96">` +
          `<rect width="160" height="96" rx="10" fill="#f3e8ff"/>` +
          `<rect x="69" y="16" width="22" height="36" rx="11" fill="#7c3aed"/>` +
          `<path d="M58 44 A22 22 0 0 0 102 44" fill="none" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/>` +
          `<line x1="80" y1="66" x2="80" y2="76" stroke="#6d28d9" stroke-width="3.5"/>` +
          `<line x1="66" y1="76" x2="94" y2="76" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/>` +
          `<text x="80" y="90" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#5b21b6">${label}</text>` +
        `</svg>`
      );
    }

    // Product / shoe / item
    if (/shoe|item|product|card|shop/.test(key)) {
      return toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="96" viewBox="0 0 160 96">` +
          `<rect width="160" height="96" rx="10" fill="#ffedd5"/>` +
          `<rect x="44" y="20" width="72" height="50" rx="10" fill="#fb923c"/>` +
          `<circle cx="80" cy="45" r="14" fill="#ffffff" opacity="0.85"/>` +
          `<path d="M74 45 L79 50 L88 40" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
          `<text x="80" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#9a3412">${label}</text>` +
        `</svg>`
      );
    }

    // Sunset / landscape / hero / banner / default scenic photo
    const isSunset = /sunset|warm/.test(key);
    const sky = isSunset ? '#fed7aa' : isDark ? '#1e3a5f' : '#bae6fd';
    const sun = isSunset ? '#f97316' : '#fbbf24';
    const hill1 = isSunset ? '#ea580c' : '#34d399';
    const hill2 = isSunset ? '#9a3412' : '#059669';
    return toDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="100" viewBox="0 0 180 100">` +
        `<rect width="180" height="100" rx="10" fill="${sky}"/>` +
        `<circle cx="136" cy="28" r="14" fill="${sun}"/>` +
        `<path d="M0 84 L52 38 L108 84 Z" fill="${hill1}"/>` +
        `<path d="M64 84 L122 44 L180 84 Z" fill="${hill2}"/>` +
        `<rect x="0" y="80" width="180" height="20" fill="#0f172a" opacity="0.55"/>` +
        `<text x="90" y="93" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#ffffff">${label}</text>` +
      `</svg>`
    );
  };

  const makeVideoPosterUri = (rawName: string) => {
    const label = escapeSvgText(rawName || 'video.mp4');
    return toDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="135" viewBox="0 0 240 135">` +
        `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>` +
        `<rect width="240" height="135" rx="8" fill="url(#g)"/>` +
        `<circle cx="120" cy="60" r="24" fill="#38bdf8" opacity="0.92"/>` +
        `<polygon points="114,49 114,71 134,60" fill="#0f172a"/>` +
        `<rect x="14" y="108" width="212" height="5" rx="2.5" fill="#334155"/>` +
        `<rect x="14" y="108" width="68" height="5" rx="2.5" fill="#38bdf8"/>` +
        `<text x="16" y="100" font-family="monospace" font-size="10" font-weight="700" fill="#e2e8f0">${label}</text>` +
        `<text x="224" y="100" text-anchor="end" font-family="monospace" font-size="9" fill="#94a3b8">00:15</text>` +
      `</svg>`
    );
  };

  let out = html.replace(/<meta\b[^>]*http-equiv\s*=\s*(?:"refresh"|'refresh'|refresh)[^>]*>/gi, '');
  out = out.replace(/<img\b([^>]*)(>|$)/gi, (full, attrs: string, closeTok: string) => {
    const altMatch = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|"([^"]*)$|'([^']*)$|([^\s"'=<>`]+))/i);
    if (!srcMatch) return closeTok ? full : `${full}>`;
    const rawSrc = (srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? srcMatch[4] ?? srcMatch[5] ?? '').trim();

    // Preserve intentional broken-image lessons (missing.png, broken.png, etc.) so native alt fallback shows
    if (/missing|broken|404|error|invalid/i.test(rawSrc)) {
      return closeTok ? full : `${full}>`;
    }

    const rawAlt = altMatch ? (altMatch[1] ?? altMatch[2] ?? '') : '';
    const dataUri = makeIllustratedImgUri(rawSrc, rawAlt);
    let replacedAny = false;
    const updatedAttrs = attrs.replace(
      /\bsrc\s*=\s*(?:"[^"]*(?:"|$)|'[^']*(?:'|$)|[^\s"'=<>`]+)/gi,
      (m) => {
        if (/^src\s*=\s*["']?data:/i.test(m) && (m.endsWith('"') || m.endsWith("'"))) return m;
        replacedAny = true;
        return `src="${dataUri}"`;
      }
    );
    if (!replacedAny && closeTok) return full;
    return `<img${updatedAttrs}>`;
  });

  out = out.replace(/<(audio|video|source)\b([^>]*)(>|$)/gi, (full, tag: string, attrs: string, closeTok: string) => {
    const tagLower = tag.toLowerCase();
    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i);
    const rawSrc = (srcMatch?.[1] ?? srcMatch?.[2] ?? srcMatch?.[3] ?? '').trim();

    let updatedAttrs = attrs.replace(
      /\s+\bsrc\s*=\s*(?:"(?!data:)[^"]*(?:"|$)|'(?!data:)[^']*(?:'|$)|(?!(?:data:))[^\s"'=<>`]+)/gi,
      ''
    );
    if (tagLower === 'audio' && rawSrc && !/^data:/i.test(rawSrc)) {
      updatedAttrs = ` src="${SAMPLE_AUDIO_URL}"${updatedAttrs}`;
    }
    if (tagLower === 'video') {
      if (rawSrc && !/^data:/i.test(rawSrc)) {
        updatedAttrs = ` src="${SAMPLE_VIDEO_URL}"${updatedAttrs}`;
      }
      const posterUri = makeVideoPosterUri(rawSrc || 'video.mp4');
      if (/\bposter\s*=/i.test(updatedAttrs)) {
        updatedAttrs = updatedAttrs.replace(
          /\bposter\s*=\s*(?:"((?!data:)[^"]*)(?:"|$)|'((?!data:)[^']*)(?:'|$)|(?!(?:data:))([^\s"'=<>`]+))/gi,
          () => `poster="${posterUri}"`
        );
      } else {
        updatedAttrs = ` poster="${posterUri}"${updatedAttrs}`;
      }
    }
    if (tagLower === 'source' && rawSrc && !/^data:/i.test(rawSrc)) {
      const isAudioSrc = /\.mp3$|\.wav$|\.ogg$|\.m4a$/i.test(rawSrc) || /audio\//i.test(updatedAttrs);
      updatedAttrs = ` src="${isAudioSrc ? SAMPLE_AUDIO_URL : SAMPLE_VIDEO_URL}"${updatedAttrs}`;
    }
    return `<${tag}${updatedAttrs}${closeTok || '>'}`;
  });

  return out;
}

export const HTML_BLOCK_TAGS = new Set([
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
  'details',
  'summary',
  'address',
  'dialog',
  'menu',
  'hgroup',
  'search',
  'datalist',
  'script',
  'noscript',
  'template',
]);

function isBlockBoundaryToken(tok: ParsedTagToken | null): boolean {
  if (!tok) return true;
  if (tok.kind === 'doctype') return true;
  if (tok.kind === 'comment') return false;
  return HTML_BLOCK_TAGS.has(tok.name);
}

/**
 * Normalizes HTML markup into a canonical form for resilient whitespace/quote/attribute-order comparison.
 */
export function normalizeHtmlForCompare(
  code: string,
  preserveComments = false,
  preserveCssComments = preserveComments
): string {
  const raw = (code || '').replace(/\r\n/g, '\n').trim();
  let clean = raw;
  if (!preserveComments) {
    const { tokens: preToks } = scanHtmlTags(raw);
    if (preToks.some((t) => t.kind === 'comment')) {
      let stripped = '';
      let p = 0;
      for (const t of preToks) {
        if (t.kind === 'comment') {
          stripped += raw.slice(p, t.start);
          p = t.end;
        }
      }
      stripped += raw.slice(p);
      clean = stripped.trim();
    }
  }
  const { tokens } = scanHtmlTags(clean);
  if (tokens.length === 0) {
    return clean.replace(/\s+/g, ' ').trim();
  }

  // Comments are transparent for block-boundary whitespace trimming: look across adjacent whitespace-only comments
  const isEffectivePrevBoundary = (tokIdx: number): boolean => {
    let k = tokIdx - 1;
    let gapEnd = tokens[tokIdx]?.start ?? clean.length;
    while (k >= 0 && tokens[k].kind === 'comment') {
      if (clean.slice(tokens[k].end, gapEnd).trim().length > 0) return false;
      gapEnd = tokens[k].start;
      k--;
    }
    if (k < 0) return clean.slice(0, gapEnd).trim().length === 0;
    return clean.slice(tokens[k].end, gapEnd).trim().length === 0 && isBlockBoundaryToken(tokens[k]);
  };

  const isEffectiveNextBoundary = (tokIdx: number): boolean => {
    let k = tokIdx;
    while (k < tokens.length && tokens[k].kind === 'comment') {
      const nextStart = k + 1 < tokens.length ? tokens[k + 1].start : clean.length;
      if (clean.slice(tokens[k].end, nextStart).trim().length > 0) return false;
      k++;
    }
    if (k >= tokens.length) return true;
    return isBlockBoundaryToken(tokens[k]);
  };

  let result = '';
  let idx = 0;
  let prevTok: ParsedTagToken | null = null;
  let rawPreDepth = 0;
  let stripOneLeadingNl = false;

  for (let ti = 0; ti < tokens.length; ti++) {
    const tok = tokens[ti];
    const pos = tok.start;
    if (pos > idx) {
      let rawText = clean.slice(idx, pos);
      if (prevTok?.kind === 'open' && prevTok.name === 'style' && tok.kind === 'close' && tok.name === 'style') {
        result += normalizeCssForCompare(rawText, preserveCssComments);
      } else if (rawPreDepth > 0) {
        if (stripOneLeadingNl) {
          stripOneLeadingNl = false;
          if (rawText.startsWith('\n')) rawText = rawText.slice(1);
        }
        result += rawText;
      } else {
        let text = rawText.replace(/\s+/g, ' ');
        if (ti === 0 ? true : isEffectivePrevBoundary(ti)) {
          text = text.replace(/^ +/, '');
        }
        if (isEffectiveNextBoundary(ti)) {
          text = text.replace(/ +$/, '');
        }
        if (text) {
          result += text;
        }
      }
    }

    if (tok.kind === 'comment') {
      stripOneLeadingNl = false;
      if (preserveComments) {
        result += `<!--${tok.attrs.replace(/\s+/g, ' ').trim()}-->`;
      }
    } else if (tok.kind === 'doctype') {
      stripOneLeadingNl = false;
      result += `<${tok.attrs.replace(/\s+/g, ' ').trim().toLowerCase()}>`;
    } else if (tok.kind === 'close') {
      stripOneLeadingNl = false;
      if ((tok.name === 'pre' || tok.name === 'textarea') && rawPreDepth > 0) {
        rawPreDepth--;
      }
      result += `</${tok.name}>`;
    } else {
      const canonAttrs = canonicalizeAttributes(tok.attrs);
      result += canonAttrs ? `<${tok.name} ${canonAttrs}>` : `<${tok.name}>`;
      if (tok.kind === 'open' && (tok.name === 'pre' || tok.name === 'textarea')) {
        rawPreDepth++;
        stripOneLeadingNl = true;
      } else {
        stripOneLeadingNl = false;
      }
    }

    prevTok = tok;
    idx = tok.end;
  }

  if (idx < clean.length) {
    let rawTail = clean.slice(idx);
    if (rawPreDepth > 0) {
      if (stripOneLeadingNl && rawTail.startsWith('\n')) {
        rawTail = rawTail.slice(1);
      }
      result += rawTail;
    } else {
      let tail = rawTail.replace(/\s+/g, ' ');
      if (isEffectivePrevBoundary(tokens.length)) {
        tail = tail.replace(/^ +/, '');
      }
      tail = tail.replace(/ +$/, '');
      if (tail) result += tail;
    }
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
  const styleBodies = (question.targetCode || '').match(/<style\b[^>]*>([\s\S]*?)<\/style>/gi) || [];
  const preserveCssComments = styleBodies.some((s) => /\/\*/.test(s));
  const normUser = normalizeHtmlForCompare(userCode, preserveComments, preserveCssComments);
  const normTarget = normalizeHtmlForCompare(question.targetCode || '', preserveComments, preserveCssComments);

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
    const normTemplate = normalizeHtmlForCompare(question.templateCode, preserveComments, preserveCssComments);
    const trimLines = (s: string) => s.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).join('\n').trim();
    const rawMatchesTarget = trimLines(userCode) === trimLines(question.targetCode || '');
    if ((normUser === normTemplate && normTemplate !== normTarget) || (normTemplate === normTarget && !rawMatchesTarget)) {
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

  const baseCss = enableTailwind
    ? `
    *, *::before, *::after { box-sizing: border-box; border: 0 solid currentColor; }
    body {
      margin: 0;
      padding: 16px 18px;
      background-color: ${isDark ? '#0f172a' : '#ffffff'};
      color: ${isDark ? '#f8fafc' : '#0f172a'};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans KR", sans-serif;
      font-size: 14px;
      line-height: 1.55;
    }
    h1, h2, h3, h4, h5, h6, p, ul, ol, figure, blockquote { margin: 0; }
    ul, ol { list-style: none; padding: 0; }
  `
    : `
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
    :where(h1, h2, h3, h4, h5, h6) { margin: 0 0 8px 0; font-weight: 800; line-height: 1.25; }
    :where(h1) { font-size: 1.55rem; }
    :where(h2) { font-size: 1.25rem; }
    :where(h3) { font-size: 1.08rem; }
    :where(p) { margin: 0 0 8px 0; }
    :where(a) { color: ${isDark ? '#38bdf8' : '#0284c7'}; text-decoration: underline; }
    :where(ul, ol) { margin: 0 0 10px 0; padding-left: 22px; }
    :where(dl) { margin: 0 0 10px 0; }
    :where(dt) { font-weight: 700; margin-top: 6px; }
    :where(dd) { margin-left: 16px; color: ${isDark ? '#cbd5e1' : '#334155'}; }
    :where(hr) { border: none; border-top: 1px solid ${isDark ? '#334155' : '#cbd5e1'}; margin: 10px 0; }
    :where(img) { max-width: 100%; border-radius: 6px; border: 1px solid ${isDark ? '#334155' : '#cbd5e1'}; background: ${isDark ? '#1e293b' : '#f1f5f9'}; padding: 2px; }
    :where(table) { border-collapse: collapse; width: 100%; margin: 6px 0; font-size: 13px; }
    :where(th, td) { border: 1px solid ${isDark ? '#475569' : '#cbd5e1'}; padding: 6px 10px; text-align: left; }
    :where(th) { background: ${isDark ? '#1e293b' : '#f1f5f9'}; font-weight: 700; }
    :where(form) { display: flex; flex-direction: column; gap: 8px; max-width: 340px; }
    :where(label) { font-weight: 600; font-size: 13px; display: inline-flex; align-items: center; gap: 6px; }
    :where(input:not([type="checkbox"]):not([type="radio"]), select, textarea) {
      font: inherit;
      padding: 6px 9px;
      border-radius: 6px;
      border: 1px solid ${isDark ? '#475569' : '#cbd5e1'};
      background: ${isDark ? '#1e293b' : '#ffffff'};
      color: ${isDark ? '#f8fafc' : '#0f172a'};
    }
    :where(button) {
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
    :where(header, nav, main, section, article, aside, footer, figure) {
      padding: 8px 10px;
      margin-bottom: 6px;
      border-radius: 6px;
      border: 1px dashed ${isDark ? 'rgba(148,163,184,0.35)' : 'rgba(14,165,233,0.35)'};
      background: ${isDark ? 'rgba(30,41,59,0.45)' : 'rgba(240,249,255,0.6)'};
    }
    :where(figcaption) { font-size: 12px; color: ${isDark ? '#94a3b8' : '#475569'}; margin-top: 4px; }
    :where(audio, video) { max-width: 100%; display: block; margin-top: 4px; }
  `;

  const safeHtml = sanitizePreviewMediaSrc(cleanHtml, isDark);
  const headGuard =
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; base-uri \'none\'; style-src \'unsafe-inline\'; img-src data:; media-src data: http: https:; form-action \'none\';" /><base target="_blank" />';

  if (hasFullDoc) {
    let doc = safeHtml;
    const { tokens } = scanHtmlTags(doc);
    const htmlTok = tokens.find((t) => t.kind === 'open' && t.name === 'html');
    const bodyTok = tokens.find((t) => t.kind === 'open' && t.name === 'body');
    const headCloseTok = tokens.find((t) => t.kind === 'close' && t.name === 'head');
    const firstNonCommentTok = tokens.find((t) => t.kind !== 'comment');
    const doctypeTok = firstNonCommentTok?.kind === 'doctype' ? firstNonCommentTok : undefined;
    const doctypeIsFirst =
      Boolean(doctypeTok) &&
      doc.slice(0, doctypeTok!.start).replace(/<!--[\s\S]*?-->/g, '').trim() === '';

    const edits: Array<{ pos: number; delLen: number; ins: string }> = [];

    // Guard first: only after <!DOCTYPE> if nothing precedes it; otherwise at offset 0
    const guardPos = doctypeIsFirst ? doctypeTok!.end : 0;
    edits.push({
      pos: guardPos,
      delLen: 0,
      ins: headCloseTok ? headGuard : `${headGuard}<style>${baseCss}\n${tailwindCss}</style>`,
    });

    if (headCloseTok) {
      edits.push({
        pos: headCloseTok.start,
        delLen: 0,
        ins: `<style>${baseCss}\n${tailwindCss}</style>`,
      });
    }

    if (htmlTok && !/\bdata-theme\s*=/i.test(htmlTok.raw)) {
      edits.push({
        pos: htmlTok.end - 1,
        delLen: 0,
        ins: ` data-theme="${theme}"`,
      });
    }

    if (isDark && bodyTok) {
      const classAttrMatch = bodyTok.raw.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i);
      if (!classAttrMatch) {
        edits.push({
          pos: bodyTok.end - 1,
          delLen: 0,
          ins: ' class="dark"',
        });
      } else {
        const existing = (classAttrMatch[1] ?? classAttrMatch[2] ?? classAttrMatch[3] ?? '').split(/\s+/);
        if (!existing.includes('dark')) {
          const updatedTag = bodyTok.raw.replace(
            classAttrMatch[0],
            `class="${[...existing.filter(Boolean), 'dark'].join(' ')}"`
          );
          edits.push({
            pos: bodyTok.start,
            delLen: bodyTok.raw.length,
            ins: updatedTag,
          });
        }
      }
    }

    edits.sort((a, b) => b.pos - a.pos);
    for (const e of edits) {
      doc = doc.slice(0, e.pos) + e.ins + doc.slice(e.pos + e.delLen);
    }
    return doc;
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

function normalizeCssSegment(segment: string, isDeclaration: boolean): string {
  // Collapse whitespace outside strings, normalize single quotes to double quotes
  let out = '';
  let i = 0;
  const n = segment.length;
  let inSpace = false;

  while (i < n) {
    const ch = segment[i];
    if (ch === '"' || ch === "'") {
      if (inSpace && out && !/[{}:;,>+~()]$/.test(out)) {
        out += ' ';
      } else if (inSpace && !isDeclaration && out && /[:(]$/.test(out) === false) {
        // handled below
      }
      inSpace = false;
      const q = ch;
      let s = '"';
      i++;
      while (i < n) {
        const c = segment[i];
        if (c === '\\' && i + 1 < n) {
          s += c + segment[i + 1];
          i += 2;
          continue;
        }
        if (c === q) {
          i++;
          break;
        }
        s += c === '"' ? '\\"' : c;
        i++;
      }
      s += '"';
      out += s;
      continue;
    }

    // Preserve url(...) contents verbatim
    if (segment.slice(i, i + 4).toLowerCase() === 'url(') {
      if (inSpace && out && !/[{}:;,]$/.test(out)) out += ' ';
      inSpace = false;
      let j = i + 4;
      let urlQuote: '"' | "'" | null = null;
      let urlClosed = false;
      while (j < n) {
        const c = segment[j];
        if (urlQuote) {
          if (c === '\\' && j + 1 < n) {
            j += 2;
            continue;
          }
          if (c === urlQuote) urlQuote = null;
        } else if (c === '"' || c === "'") {
          urlQuote = c;
        } else if (c === ')') {
          urlClosed = true;
          j++;
          break;
        }
        j++;
      }
      let innerUrl = segment.slice(i + 4, urlClosed ? j - 1 : n).trim();
      if (urlClosed) {
        if (
          innerUrl.length >= 2 &&
          ((innerUrl.startsWith('"') && innerUrl.endsWith('"')) || (innerUrl.startsWith("'") && innerUrl.endsWith("'")))
        ) {
          innerUrl = innerUrl.slice(1, -1).trim();
        }
        out += `url(${innerUrl})`;
      } else {
        out += `url(${innerUrl}`;
      }
      i = j;
      continue;
    }

    if (/\s/.test(ch)) {
      inSpace = true;
      i++;
      continue;
    }

    if (isDeclaration) {
      const noSpacePunct = ch === ';' || ch === ':' || ch === ',' || ch === '(' || ch === ')';
      if (noSpacePunct) {
        if (ch === '(' && inSpace && out && /[A-Za-z0-9_-]$/.test(out)) {
          out += ' ';
        }
        inSpace = false;
        out += ch;
      } else {
        if (inSpace && out && !/[;:,()]/.test(out[out.length - 1])) {
          out += ' ';
        }
        inSpace = false;
        out += ch;
      }
    } else {
      // Selector or at-rule prelude: preserve space before ':'/'(' and after ':' (so invalid 'a: hover' != 'a:hover')
      const stripBefore = ch === ',' || ch === '>' || ch === '+' || ch === '~' || ch === ')';
      const noSpaceAfter = ch === ',' || ch === '>' || ch === '+' || ch === '~' || ch === '(';
      if (stripBefore) {
        inSpace = false;
        out += ch;
      } else {
        if (inSpace && out) {
          const prev = out[out.length - 1];
          const keepSpaceBefore = ch === ':' || ch === '(';
          const prevAllows = !/[,>+~(]/.test(prev);
          if (prevAllows && (!noSpaceAfter || keepSpaceBefore)) {
            out += ' ';
          }
        }
        inSpace = false;
        out += ch;
      }
    }
    i++;
  }
  return out.trim();
}

export function normalizeCssForCompare(code: string, preserveComments = false): string {
  const src = (code || '').replace(/\r\n/g, '\n');
  let out = '';
  let buf = '';
  const blockStack: boolean[] = []; // true = rule/prelude container (@media, @keyframes), false = declaration block
  let i = 0;
  const n = src.length;
  let quote: '"' | "'" | null = null;
  let parenDepth = 0;

  const preservedComments: string[] = [];
  const restorePlaceholders = (s: string) =>
    s.replace(/\u0001(\d+)\u0001/g, (_, idxStr: string) => preservedComments[Number(idxStr)] ?? '');

  const flushSegment = (isDecl: boolean) => {
    if (!buf.trim()) {
      buf = '';
      return;
    }
    if (isDecl) {
      // Keep placeholders intact while splitting on ';' so missing ';' between prop:val /* c */ prop2:val2 still fails!
      const parts = buf.split(';').map((s) => s.trim()).filter(Boolean);
      const normDecls = parts.map((decl) => {
        const cleanDecl = decl.replace(/^\u0001\d+\u0001\s*/, '');
        const leadingCmts = decl.slice(0, decl.length - cleanDecl.length).trim();
        const prefix = leadingCmts ? restorePlaceholders(leadingCmts) : '';
        if (!cleanDecl) return prefix;
        const colonIdx = cleanDecl.indexOf(':');
        if (colonIdx === -1) return prefix + normalizeCssSegment(restorePlaceholders(cleanDecl), true);
        const prop = restorePlaceholders(cleanDecl.slice(0, colonIdx)).trim();
        const val = restorePlaceholders(cleanDecl.slice(colonIdx + 1)).trim();
        const normProp = prop.startsWith('--') ? prop : prop.toLowerCase();
        return `${prefix}${normProp}:${normalizeCssDeclVal(val)}`;
      });
      out += normDecls.join(';');
    } else {
      let norm = normalizeCssSegment(restorePlaceholders(buf), false);
      norm = norm.replace(/\[([^\]]+)\]/g, (_, inner: string) => `[${inner.replace(/\s*=\s*/g, '=')}]`);
      if (/^@(media|supports|container)\b/i.test(norm)) {
        norm = norm
          .replace(/^(@(?:media|supports|container)\b)\s+\(/i, '$1(')
          .replace(/\(([^()]*)\)/g, (_, inner: string) => `(${inner.replace(/\s*:\s*/g, ':').toLowerCase()})`);
      }
      out += norm;
    }
    buf = '';
  };

  while (i < n) {
    const ch = src[i];
    if (quote) {
      buf += ch;
      if (ch === '\\' && i + 1 < n) {
        buf += src[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }

    if (src.startsWith('/*', i)) {
      const end = src.indexOf('*/', i + 2);
      const commentEnd = end === -1 ? n : end + 2;
      if (preserveComments) {
        const inner = src.slice(i + 2, end === -1 ? n : end).replace(/\s+/g, ' ').trim();
        const cText = `/*${inner}*/`;
        const inDecl = blockStack.length > 0 && !blockStack[blockStack.length - 1];
        if (inDecl) {
          const id = preservedComments.length;
          preservedComments.push(cText);
          buf += `\u0001${id}\u0001`;
        } else {
          flushSegment(false);
          out += cText;
        }
      } else {
        buf += ' ';
      }
      i = commentEnd;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      buf += ch;
      i++;
      continue;
    }

    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;

    if (ch === '{' && parenDepth === 0) {
      const preludeTrim = buf.trim().toLowerCase();
      flushSegment(false);
      out += '{';
      const isNestedContainer =
        preludeTrim.startsWith('@media') ||
        preludeTrim.startsWith('@supports') ||
        preludeTrim.startsWith('@container') ||
        preludeTrim.startsWith('@keyframes') ||
        preludeTrim.startsWith('@-webkit-keyframes') ||
        preludeTrim.startsWith('@layer');
      blockStack.push(isNestedContainer);
      i++;
      continue;
    }

    if (ch === '}' && parenDepth === 0) {
      const inDecl = blockStack.length > 0 && !blockStack[blockStack.length - 1];
      flushSegment(inDecl);
      out += '}';
      blockStack.pop();
      i++;
      continue;
    }

    if (ch === ';' && parenDepth === 0 && blockStack.length === 0) {
      flushSegment(false);
      out += ';';
      i++;
      continue;
    }

    buf += ch;
    i++;
  }

  const tailDecl = blockStack.length > 0 && !blockStack[blockStack.length - 1];
  flushSegment(tailDecl);
  return out.trim();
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
    const trimLines = (s: string) => s.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).join('\n').trim();
    const rawMatchesTarget = trimLines(userCode) === trimLines(question.targetCode || '');
    if ((normUser === normTemplate && normTemplate !== normTarget) || (normTemplate === normTarget && !rawMatchesTarget)) {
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
        : '왼쪽 [내 화면]과 [목표 화면]을 비교해 선택자·속성·값을 확인해보세요.',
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
  const cleanCss = (rawCss || '')
    .replace(/§+/g, '')
    .replace(/\burl\s*\((?!\s*['"]?data:)[^)]*\)/gi, 'none')
    .replace(/<\/style/gi, '<\\/style');
  const safeHtml = sanitizePreviewMediaSrc(fixtureHtml || '<div class="card"><h1>Preview Box</h1><p>Sample text</p></div>', isDark);
  const headGuard =
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; base-uri \'none\'; style-src \'unsafe-inline\'; img-src data:; media-src data: http: https:; form-action \'none\';" /><base target="_blank" />';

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
