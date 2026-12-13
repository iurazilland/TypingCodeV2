'use client';

import React, { useMemo } from 'react';
import { ChevronDown, ChevronRight, Lock, Sparkles } from 'lucide-react';
import { tokenizeHtmlLines, VSCODE_DARK_PLUS } from '@/components/practice/TypingStage';

export interface HtmlReferencePanelProps {
  htmlCode: string;
  targetCode?: string;
  mode: 'css' | 'dom';
  defaultExpanded?: boolean;
  maxHeight?: string;
  isEn?: boolean;
  onToggleExpand?: (expanded: boolean) => void;
  expanded?: boolean;
}

const MAX_HIGHLIGHT_SCAN_LINES = 200;

function extractLineClassTokens(line: string): Set<string> {
  const tokens = new Set<string>();
  const attrMatches = Array.from(line.matchAll(/(?:^|[\s<])class\s*=\s*(?:"([^"]*)"|'([^']*)')/gi));
  for (const m of attrMatches) {
    const val = m[1] ?? m[2] ?? '';
    for (const cls of val.split(/\s+/)) {
      if (cls) tokens.add(cls);
    }
  }
  return tokens;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface TargetSelectorHints {
  tags: Set<string>;
  classes: Set<string>;
  ids: Set<string>;
}

const KNOWN_HTML_TAGS = new Set([
  'html', 'head', 'body', 'header', 'nav', 'main', 'section', 'article', 'aside', 'footer',
  'div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'img', 'ul', 'ol', 'li',
  'button', 'input', 'label', 'form', 'textarea', 'select', 'option', 'table', 'thead',
  'tbody', 'tr', 'th', 'td', 'figure', 'figcaption', 'strong', 'em', 'code', 'pre', 'blockquote',
  'video', 'audio', 'canvas', 'svg', 'dl', 'dt', 'dd',
]);

function extractSelectorsFromChunk(chunk: string, hints: TargetSelectorHints): void {
  const cleaned = chunk
    .replace(/::?[a-zA-Z0-9_-]+(?:\([^)]*\))?/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ');

  const classMatches = Array.from(cleaned.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g));
  for (const m of classMatches) {
    if (m[1]) hints.classes.add(m[1]);
  }

  const idMatches = Array.from(cleaned.matchAll(/#([a-zA-Z_-][a-zA-Z0-9_-]*)/g));
  for (const m of idMatches) {
    if (m[1]) hints.ids.add(m[1]);
  }

  const withoutClassId = cleaned
    .replace(/\.[a-zA-Z_-][a-zA-Z0-9_-]*/g, ' ')
    .replace(/#[a-zA-Z_-][a-zA-Z0-9_-]*/g, ' ');
  const tagMatches = Array.from(withoutClassId.matchAll(/\b([a-zA-Z][a-zA-Z0-9]*)\b/g));
  for (const m of tagMatches) {
    const tag = m[1].toLowerCase();
    if (KNOWN_HTML_TAGS.has(tag)) {
      hints.tags.add(tag);
    }
  }
}

/**
 * Finds 0-based line numbers in starter HTML that correspond to selectors
 * targeted by the current CSS rule or JS DOM manipulation code.
 */
export function findHighlightedHtmlLines(
  htmlCode: string,
  targetCode: string,
  mode: 'css' | 'dom'
): Set<number> {
  const highlighted = new Set<number>();
  if (!htmlCode || !targetCode) return highlighted;

  const hints: TargetSelectorHints = {
    tags: new Set<string>(),
    classes: new Set<string>(),
    ids: new Set<string>(),
  };

  if (mode === 'css') {
    const stripped = targetCode
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/§+/g, '');
    // Match selector preludes before `{`, including nested rules inside @media
    const ruleHeaders = Array.from(stripped.matchAll(/([^{}@;][^{}]*)\{/g));
    for (const m of ruleHeaders) {
      const prelude = (m[1] || '').trim();
      if (!prelude || prelude.startsWith('@')) continue;
      for (const part of prelude.split(',')) {
        extractSelectorsFromChunk(part.trim(), hints);
      }
    }
  } else {
    // DOM mode: querySelector / querySelectorAll / getElementById / getElementsByClassName / getElementsByTagName
    const qsMatches = Array.from(
      targetCode.matchAll(/querySelector(?:All)?\s*\(\s*(['"`])([^'"`]+)\1\s*\)/g)
    );
    for (const m of qsMatches) {
      if (m[2]) {
        for (const part of m[2].split(',')) {
          extractSelectorsFromChunk(part.trim(), hints);
        }
      }
    }

    const idMatches = Array.from(targetCode.matchAll(/getElementById\s*\(\s*(['"`])([^'"`]+)\1\s*\)/g));
    for (const m of idMatches) {
      if (m[2]) hints.ids.add(m[2].trim());
    }

    const clsMatches = Array.from(targetCode.matchAll(/getElementsByClassName\s*\(\s*(['"`])([^'"`]+)\1\s*\)/g));
    for (const m of clsMatches) {
      if (m[2]) hints.classes.add(m[2].trim());
    }

    const tagMatches = Array.from(targetCode.matchAll(/getElementsByTagName\s*\(\s*(['"`])([^'"`]+)\1\s*\)/g));
    for (const m of tagMatches) {
      if (m[2]) hints.tags.add(m[2].trim().toLowerCase());
    }
  }

  if (hints.classes.size === 0 && hints.ids.size === 0 && hints.tags.size === 0) {
    return highlighted;
  }

  const lines = htmlCode.replace(/\r\n/g, '\n').split('\n').slice(0, MAX_HIGHLIGHT_SCAN_LINES);
  const idRegexes = Array.from(hints.ids).map(
    (id) => new RegExp(`\\bid\\s*=\\s*["']${escapeRegex(id)}["']`, 'i')
  );
  const tagRegexes = Array.from(hints.tags).map(
    (tag) => new RegExp(`<${escapeRegex(tag)}(?=[\\s>/])`, 'i')
  );

  lines.forEach((line, idx) => {
    let matchedClass = false;
    if (hints.classes.size > 0) {
      const lineClasses = extractLineClassTokens(line);
      hints.classes.forEach((cls) => {
        if (lineClasses.has(cls)) matchedClass = true;
      });
    }
    const matchedId = idRegexes.some((re) => re.test(line));
    const matchedTag = tagRegexes.some((re) => re.test(line));
    if (matchedClass || matchedId || matchedTag) {
      highlighted.add(idx);
    }
  });

  return highlighted;
}

function getTokenColor(type: string): string {
  switch (type) {
    case 'keyword':
      return VSCODE_DARK_PLUS.keyword;
    case 'constant':
      return VSCODE_DARK_PLUS.constant;
    case 'builtin':
      return VSCODE_DARK_PLUS.builtin;
    case 'string':
      return VSCODE_DARK_PLUS.string;
    case 'number':
      return VSCODE_DARK_PLUS.number;
    case 'comment':
      return VSCODE_DARK_PLUS.comment;
    case 'attribute':
      return VSCODE_DARK_PLUS.attribute;
    case 'bracket':
      return VSCODE_DARK_PLUS.bracket;
    case 'operator':
      return VSCODE_DARK_PLUS.operator;
    default:
      return '#e2e8f0';
  }
}

export default function HtmlReferencePanel({
  htmlCode,
  targetCode = '',
  mode,
  defaultExpanded = true,
  maxHeight = '168px',
  isEn = false,
  expanded: controlledExpanded,
  onToggleExpand,
}: HtmlReferencePanelProps) {
  const [internalExpanded, setInternalExpanded] = React.useState<boolean>(defaultExpanded);
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

  const handleToggle = () => {
    const next = !isExpanded;
    if (controlledExpanded === undefined) {
      setInternalExpanded(next);
    }
    onToggleExpand?.(next);
  };

  const lines = useMemo(
    () => (htmlCode || '').replace(/\r\n/g, '\n').split('\n'),
    [htmlCode]
  );

  const tokenizedLines = useMemo(() => tokenizeHtmlLines(lines), [lines]);

  const highlightedLines = useMemo(
    () => findHighlightedHtmlLines(htmlCode, targetCode, mode),
    [htmlCode, targetCode, mode]
  );

  return (
    <div
      data-testid="html-reference-panel"
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: '#11192b',
        borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
        flexShrink: 0,
      }}
    >
      {/* Header Bar */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isExpanded}
        style={{
          height: '34px',
          width: '100%',
          padding: '0 12px',
          background: '#18243a',
          border: 'none',
          borderBottom: isExpanded ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          cursor: 'pointer',
          color: '#e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
          {isExpanded ? <ChevronDown size={14} color="#94a3b8" /> : <ChevronRight size={14} color="#94a3b8" />}
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#f97316',
            }}
          >
            index.html
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 7px',
              borderRadius: '999px',
              background: 'rgba(148, 163, 184, 0.14)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              color: '#cbd5e1',
              fontSize: '0.67rem',
              fontWeight: 700,
            }}
          >
            <Lock size={10} />
            <span>{isEn ? 'Read-Only' : '읽기 전용'}</span>
          </span>
          {highlightedLines.size > 0 && (
            <span
              data-testid="html-target-highlight-badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 7px',
                borderRadius: '999px',
                background: 'rgba(56, 189, 248, 0.16)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                color: '#7dd3fc',
                fontSize: '0.67rem',
                fontWeight: 700,
              }}
            >
              <Sparkles size={10} />
              <span>{isEn ? 'Target Highlighted' : '대상 요소'}</span>
            </span>
          )}
        </div>
        <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, whiteSpace: 'nowrap' }}>
          {isExpanded ? (isEn ? 'Collapse' : '접기') : `${lines.length} lines · ${isEn ? 'Expand' : '펼치기'}`}
        </span>
      </button>

      {/* Scrollable Syntax-Highlighted HTML Reference */}
      {isExpanded && (
        <div
          style={{
            maxHeight,
            overflowY: 'auto',
            overflowX: 'auto',
            padding: '8px 0',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            lineHeight: 1.55,
            userSelect: 'text',
          }}
        >
          {lines.map((line, lineIdx) => {
            const tokens = tokenizedLines[lineIdx] || [];
            const isTargetLine = highlightedLines.has(lineIdx);
            const parts: React.ReactNode[] = [];
            let cursor = 0;

            for (let tIdx = 0; tIdx < tokens.length; tIdx++) {
              const tok = tokens[tIdx];
              if (tok.start > cursor) {
                parts.push(
                  <span key={`plain-${lineIdx}-${cursor}`} style={{ color: '#e2e8f0' }}>
                    {line.slice(cursor, tok.start)}
                  </span>
                );
              }
              parts.push(
                <span key={`tok-${lineIdx}-${tIdx}`} style={{ color: getTokenColor(tok.type) }}>
                  {tok.text}
                </span>
              );
              cursor = tok.end;
            }
            if (cursor < line.length) {
              parts.push(
                <span key={`tail-${lineIdx}`} style={{ color: '#e2e8f0' }}>
                  {line.slice(cursor)}
                </span>
              );
            }

            return (
              <div
                key={lineIdx}
                data-highlighted={isTargetLine ? 'true' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  padding: '1px 12px 1px 10px',
                  background: isTargetLine ? 'rgba(56, 189, 248, 0.14)' : 'transparent',
                  borderLeft: isTargetLine ? '3px solid #38bdf8' : '3px solid transparent',
                  minWidth: 'max-content',
                }}
              >
                <span
                  style={{
                    width: '26px',
                    flexShrink: 0,
                    textAlign: 'right',
                    paddingRight: '10px',
                    color: isTargetLine ? '#7dd3fc' : '#64748b',
                    fontSize: '0.72rem',
                    userSelect: 'none',
                  }}
                >
                  {lineIdx + 1}
                </span>
                <span style={{ whiteSpace: 'pre' }}>{parts.length > 0 ? parts : ' '}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
