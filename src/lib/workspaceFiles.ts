import type { PracticeQuestion, PracticeRound, WorkspaceFile } from './practiceTypes';

export type WorkspaceFileKind = 'stdin' | 'csv' | 'json' | 'python' | 'text';

export interface ParsedCsvData {
  headers: string[];
  rows: string[][];
  truncated: boolean;
}

/**
 * Checks whether a raw path attempts absolute filesystem access or parent traversal.
 */
export function isUnsafeWorkspacePath(rawPath: string): boolean {
  const clean = (rawPath || '').trim().replace(/\\/g, '/');
  if (!clean) return true;
  if (clean.startsWith('/') || /^[a-zA-Z]:/.test(clean)) return true;
  const parts = clean.split('/').filter(Boolean);
  return parts.some((seg) => seg === '..');
}

/**
 * Normalizes a relative workspace path (`./data/sales.csv` -> `data/sales.csv`).
 */
export function normalizeWorkspacePath(rawPath: string): string {
  const unified = (rawPath || '').trim().replace(/\\/g, '/').replace(/\/{2,}/g, '/');
  const stripped = unified.replace(/^(?:\.\/)+/, '').replace(/\/+$/, '');
  return stripped;
}

export function getWorkspaceFileKind(filePath: string): WorkspaceFileKind {
  const norm = normalizeWorkspacePath(filePath).toLowerCase();
  const base = norm.split('/').pop() || norm;
  if (base === 'input.txt') return 'stdin';
  if (norm.endsWith('.csv')) return 'csv';
  if (norm.endsWith('.json')) return 'json';
  if (norm.endsWith('.py')) return 'python';
  return 'text';
}

/**
 * Resolves effective workspace files for a step:
 * round-level files -> question-level overrides -> auto-injected input.txt when stdin exists.
 */
export function buildQuestionWorkspaceFiles(
  round?: Partial<PracticeRound> | null,
  question?: Partial<PracticeQuestion> | null,
  overrideStdin?: string
): WorkspaceFile[] {
  const fileMap = new Map<string, WorkspaceFile>();

  const register = (items?: WorkspaceFile[]) => {
    if (!Array.isArray(items)) return;
    for (const item of items) {
      if (!item || typeof item.path !== 'string') continue;
      if (isUnsafeWorkspacePath(item.path)) continue;
      const norm = normalizeWorkspacePath(item.path);
      if (!norm) continue;
      fileMap.set(norm, {
        path: norm,
        content: typeof item.content === 'string' ? item.content : String(item.content ?? ''),
      });
    }
  };

  register(round?.workspaceFiles);
  register(question?.workspaceFiles);

  const rawStdin =
    overrideStdin !== undefined
      ? overrideStdin
      : question?.testCases?.[0]?.input ?? '';
  if (typeof rawStdin === 'string' && rawStdin.length > 0 && !fileMap.has('input.txt')) {
    fileMap.set('input.txt', {
      path: 'input.txt',
      content: rawStdin.replace(/\r\n/g, '\n'),
    });
  }

  return Array.from(fileMap.values());
}

export function buildQuestionVfs(
  round?: Partial<PracticeRound> | null,
  question?: Partial<PracticeQuestion> | null,
  overrideStdin?: string
): Record<string, string> {
  const files = buildQuestionWorkspaceFiles(round, question, overrideStdin);
  const vfs: Record<string, string> = {};
  for (const f of files) {
    vfs[f.path] = f.content;
  }
  return vfs;
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

/**
 * Shared CSV parser used by both pd.read_csv and the read-only CSV Table peek.
 */
export function parseCsvRows(text: string, maxDataRows?: number): ParsedCsvData {
  const normalized = (text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const rawLines = normalized.split('\n');
  while (rawLines.length > 0 && rawLines[rawLines.length - 1].trim() === '') {
    rawLines.pop();
  }
  if (rawLines.length === 0) {
    return { headers: [], rows: [], truncated: false };
  }

  const headers = parseCsvLine(rawLines[0]);
  const dataLines = rawLines.slice(1).filter((l) => l.trim().length > 0);
  const limit = typeof maxDataRows === 'number' && maxDataRows > 0 ? maxDataRows : dataLines.length;
  const truncated = dataLines.length > limit;
  const rows = dataLines.slice(0, limit).map((line) => {
    const parsed = parseCsvLine(line);
    while (parsed.length < headers.length) parsed.push('');
    return parsed;
  });

  return { headers, rows, truncated };
}
