'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Code2, FileCode2, FileJson, FileText, Lock, Table2, Terminal, X } from 'lucide-react';
import { getWorkspaceFileKind, parseCsvRows, type WorkspaceFileKind } from '@/lib/workspaceFiles';
import { tokenizeCLines, tokenizeJsLines, tokenizePythonLines, VSCODE_DARK_PLUS } from '@/components/practice/TypingStage';

export interface WorkspaceFilePeekProps {
  filePath: string;
  content: string;
  isEn: boolean;
  wideSplit: boolean;
  onClose: () => void;
}

const MAX_CSV_PREVIEW_ROWS = 200;

export function getFileKindMeta(kind: WorkspaceFileKind, isEn: boolean) {
  if (kind === 'stdin') {
    return {
      label: isEn ? 'AUTO STDIN' : '자동 입력',
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.14)',
      border: 'rgba(245, 158, 11, 0.35)',
      Icon: Terminal,
    };
  }
  if (kind === 'csv') {
    return {
      label: isEn ? 'DATA' : '데이터',
      color: '#34d399',
      bg: 'rgba(16, 185, 129, 0.14)',
      border: 'rgba(16, 185, 129, 0.35)',
      Icon: Table2,
    };
  }
  if (kind === 'json') {
    return {
      label: isEn ? 'CONFIG' : '설정',
      color: '#fbbf24',
      bg: 'rgba(251, 191, 36, 0.14)',
      border: 'rgba(251, 191, 36, 0.35)',
      Icon: FileJson,
    };
  }
  if (kind === 'python') {
    return {
      label: isEn ? 'MODULE' : '모듈',
      color: '#38bdf8',
      bg: 'rgba(56, 189, 248, 0.14)',
      border: 'rgba(56, 189, 248, 0.35)',
      Icon: FileCode2,
    };
  }
  return {
    label: isEn ? 'READ ONLY' : '읽기 전용',
    color: '#94a3b8',
    bg: 'rgba(148, 163, 184, 0.14)',
    border: 'rgba(148, 163, 184, 0.35)',
    Icon: FileText,
  };
}

function renderJsonHighlightedLine(line: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /("(?:\\.|[^"\\])*")(?=\s*:)|("(?:\\.|[^"\\])*")|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let k = 0;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(<span key={`p-${k++}`} style={{ color: '#d4d4d4' }}>{line.slice(lastIdx, match.index)}</span>);
    }
    const color = match[1]
      ? '#9cdcfe'
      : match[2]
        ? '#ce9178'
        : match[3]
          ? '#569cd6'
          : '#b5cea8';
    parts.push(<span key={`m-${k++}`} style={{ color }}>{match[0]}</span>);
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < line.length) {
    parts.push(<span key="tail" style={{ color: '#d4d4d4' }}>{line.slice(lastIdx)}</span>);
  }
  return parts.length > 0 ? parts : ' ';
}

/**
 * Non-modal right-side read-only file peek panel for inspecting CSV tables, JSON configs, modules, or stdin.
 */
export default function WorkspaceFilePeek({
  filePath,
  content,
  isEn,
  wideSplit,
  onClose,
}: WorkspaceFilePeekProps) {
  const kind = getWorkspaceFileKind(filePath);
  const meta = getFileKindMeta(kind, isEn);
  const [csvView, setCsvView] = useState<'table' | 'raw'>('table');

  useEffect(() => {
    setCsvView('table');
  }, [filePath]);

  const parsedCsv = useMemo(() => {
    if (kind !== 'csv') return null;
    return parseCsvRows(content, MAX_CSV_PREVIEW_ROWS);
  }, [kind, content]);

  const codeLines = useMemo(() => {
    return (content || '').replace(/\r\n/g, '\n').split('\n');
  }, [content]);

  const tokenRows = useMemo(() => {
    if (kind === 'python') return tokenizePythonLines(codeLines);
    const lower = filePath.toLowerCase();
    if (lower.endsWith('.js') || lower.endsWith('.ts')) return tokenizeJsLines(codeLines);
    if (lower.endsWith('.c') || lower.endsWith('.cpp') || lower.endsWith('.h')) return tokenizeCLines(codeLines);
    return null;
  }, [kind, filePath, codeLines]);

  const Icon = meta.Icon;

  return (
    <aside
      data-testid="vscode-file-peek"
      aria-label={`${filePath} read-only preview`}
      style={
        wideSplit
          ? {
              width: '340px',
              flexShrink: 0,
              borderLeft: '1px solid #2b2b2b',
              background: '#181818',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
              overflow: 'hidden',
              userSelect: 'text',
            }
          : {
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '320px',
              maxWidth: '46%',
              borderLeft: '1px solid #3c3c3c',
              background: '#181818',
              boxShadow: '-8px 0 24px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
              overflow: 'hidden',
              zIndex: 25,
              userSelect: 'text',
            }
      }
    >
      {/* Peek Header */}
      <div
        style={{
          padding: '7px 10px',
          background: '#202022',
          borderBottom: '1px solid #2b2b2b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '6px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          <Icon size={14} color={meta.color} style={{ flexShrink: 0 }} />
          <span
            title={filePath}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 700,
              color: '#f1f5f9',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {filePath}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '1px 6px',
              borderRadius: '4px',
              background: meta.bg,
              border: `1px solid ${meta.border}`,
              color: meta.color,
              fontSize: '0.64rem',
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            <Lock size={10} />
            {isEn ? 'Read-only' : '읽기 전용'}
          </span>
        </div>

        <button
          type="button"
          data-testid="vscode-peek-close"
          onClick={onClose}
          title={isEn ? 'Back to code (Esc)' : '코드로 돌아가기 (Esc)'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 7px',
            borderRadius: '4px',
            border: '1px solid #3c3c3c',
            background: '#252526',
            color: '#cbd5e1',
            fontSize: '0.68rem',
            fontWeight: 700,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <span>{isEn ? 'Code' : '코드로'}</span>
          <X size={12} />
        </button>
      </div>

      {/* CSV Sub-toolbar */}
      {kind === 'csv' && (
        <div
          style={{
            padding: '5px 10px',
            background: '#1a1a1c',
            borderBottom: '1px solid #2b2b2b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'inline-flex', borderRadius: '5px', background: '#141414', border: '1px solid #2b2b2b', padding: '2px' }}>
            <button
              type="button"
              data-testid="vscode-peek-csv-table"
              onClick={() => setCsvView('table')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 8px',
                border: 'none',
                borderRadius: '3px',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer',
                background: csvView === 'table' ? '#007acc' : 'transparent',
                color: csvView === 'table' ? '#ffffff' : '#858585',
              }}
            >
              <Table2 size={11} />
              <span>Table</span>
            </button>
            <button
              type="button"
              data-testid="vscode-peek-csv-raw"
              onClick={() => setCsvView('raw')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 8px',
                border: 'none',
                borderRadius: '3px',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer',
                background: csvView === 'raw' ? '#007acc' : 'transparent',
                color: csvView === 'raw' ? '#ffffff' : '#858585',
              }}
            >
              <Code2 size={11} />
              <span>Raw</span>
            </button>
          </div>
          <span style={{ fontSize: '0.68rem', color: '#858585', fontFamily: 'var(--font-mono)' }}>
            {parsedCsv ? `${parsedCsv.rows.length} rows × ${parsedCsv.headers.length} cols` : ''}
          </span>
        </div>
      )}

      {/* Peek Content Body */}
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: kind === 'csv' && csvView === 'table' ? '0' : '10px 12px' }}>
        {kind === 'csv' && csvView === 'table' && parsedCsv ? (
          <div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
              }}
            >
              <thead style={{ position: 'sticky', top: 0, background: '#202022', zIndex: 2 }}>
                <tr>
                  <th
                    style={{
                      padding: '5px 8px',
                      borderBottom: '1px solid #3c3c3c',
                      borderRight: '1px solid #2b2b2b',
                      color: '#6e7681',
                      textAlign: 'right',
                      width: '28px',
                    }}
                  >
                    #
                  </th>
                  {parsedCsv.headers.map((col, idx) => (
                    <th
                      key={`${col}-${idx}`}
                      style={{
                        padding: '5px 8px',
                        borderBottom: '1px solid #3c3c3c',
                        borderRight: '1px solid #2b2b2b',
                        color: '#dcdcaa',
                        textAlign: 'left',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsedCsv.rows.map((row, rIdx) => (
                  <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? '#181818' : '#1b1b1d' }}>
                    <td
                      style={{
                        padding: '4px 8px',
                        borderBottom: '1px solid #252526',
                        borderRight: '1px solid #252526',
                        color: '#6e7681',
                        textAlign: 'right',
                      }}
                    >
                      {rIdx + 1}
                    </td>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        style={{
                          padding: '4px 8px',
                          borderBottom: '1px solid #252526',
                          borderRight: '1px solid #252526',
                          color: /^-?\d+(?:\.\d+)?$/.test(cell) ? '#b5cea8' : '#e2e8f0',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {parsedCsv.truncated && (
              <div style={{ padding: '6px 10px', fontSize: '0.68rem', color: '#858585' }}>
                {isEn ? `Showing first ${MAX_CSV_PREVIEW_ROWS} rows.` : `최대 ${MAX_CSV_PREVIEW_ROWS}행까지 표시합니다.`}
              </div>
            )}
          </div>
        ) : (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', lineHeight: 1.6 }}>
            {codeLines.map((line, lIdx) => (
              <div key={lIdx} style={{ display: 'flex', gap: '10px' }}>
                <span style={{ width: '22px', textAlign: 'right', color: '#555555', flexShrink: 0, userSelect: 'none' }}>
                  {lIdx + 1}
                </span>
                <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {kind === 'json'
                    ? renderJsonHighlightedLine(line)
                    : tokenRows
                      ? (() => {
                          const tokens = tokenRows[lIdx] || [];
                          if (line.length === 0) return ' ';
                          const parts: React.ReactNode[] = [];
                          let pos = 0;
                          tokens.forEach((tk, tIdx) => {
                            if (tk.start > pos) {
                              parts.push(
                                <span key={`w-${tIdx}`} style={{ color: '#d4d4d4' }}>
                                  {line.slice(pos, tk.start)}
                                </span>
                              );
                            }
                            parts.push(
                              <span key={`t-${tIdx}`} style={{ color: VSCODE_DARK_PLUS[tk.type] || VSCODE_DARK_PLUS.default }}>
                                {tk.text}
                              </span>
                            );
                            pos = tk.end;
                          });
                          if (pos < line.length) {
                            parts.push(
                              <span key="tail" style={{ color: '#d4d4d4' }}>
                                {line.slice(pos)}
                              </span>
                            );
                          }
                          return parts;
                        })()
                      : (
                        <span style={{ color: kind === 'stdin' ? '#fde68a' : '#e2e8f0' }}>
                          {line.length === 0 ? ' ' : line}
                        </span>
                      )}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Peek Footer Hint */}
      <div
        style={{
          padding: '5px 10px',
          borderTop: '1px solid #2b2b2b',
          background: '#161618',
          fontSize: '0.67rem',
          color: '#858585',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <span>{isEn ? 'Ctrl+Enter still runs code' : '열어둔 채로 Ctrl+Enter 실행 가능'}</span>
        <span>Esc {isEn ? 'Close' : '닫기'}</span>
      </div>
    </aside>
  );
}
