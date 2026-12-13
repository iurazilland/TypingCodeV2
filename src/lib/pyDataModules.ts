/**
 * 0ms Local Python Data Science & AI Runtime (`numpy` & `pandas`)
 * Pure TypeScript implementation with zero external/WASM dependencies.
 * Designed for deterministic grading & offline school PCs alongside blockEvaluator.ts.
 */

import { parseCsvRows } from './workspaceFiles';

export type NdDtype = 'int64' | 'float64' | 'bool';

export interface PyTuple extends Array<any> {
  __isTuple?: boolean;
}

export interface NdArray {
  __pyType: 'ndarray';
  shape: number[];
  dtype: NdDtype;
  data: any[];
}

export interface PdIndex {
  __pyType: 'Index';
  data: any[];
}

export interface PdSeries {
  __pyType: 'Series';
  data: any[];
  index: any[];
  name: string | null;
  dtype: string;
}

export interface PdDataFrame {
  __pyType: 'DataFrame';
  columns: string[];
  index: any[];
  rows: Record<string, any>[];
}

export interface PdGroupBy {
  __pyType: 'GroupBy';
  df: PdDataFrame;
  by: string;
  col?: string;
}

export interface PdLocIndexer {
  __pyType: 'LocIndexer' | 'ILocIndexer';
  target: PdDataFrame | PdSeries;
}

export interface PyDataInspectorItem {
  name: string;
  kind: 'ndarray' | 'Series' | 'DataFrame';
  shapeLabel: string;
  dtypeLabel?: string;
  columns?: string[];
  index?: string[];
  rows?: string[][];
  matrix2d?: number[][];
  matrix2dTruncated?: boolean;
  flatNumbers?: number[];
  previewText: string;
}

export interface EvalHelpers {
  evalExpr: (expr: string) => any;
  splitTopLevelArgs: (s: string) => string[];
  splitTopLevelColon: (s: string) => string[] | null;
  findStandaloneAssignIndex: (s: string) => number;
  makeTuple: (items: any[]) => PyTuple;
  isTuple: (val: any) => boolean;
  pyInt: (val: any, base?: number) => number;
  pyEquals: (a: any, b: any) => boolean;
  formatPythonValue: (val: any, rawExpr?: string) => string;
  readVfsFile?: (rawPath: string) => string;
}

export function isPyDataObj(val: any): boolean {
  return Boolean(
    val &&
      typeof val === 'object' &&
      (val.__pyType === 'ndarray' ||
        val.__pyType === 'Series' ||
        val.__pyType === 'DataFrame' ||
        val.__pyType === 'GroupBy' ||
        val.__pyType === 'Index' ||
        val.__pyType === 'LocIndexer' ||
        val.__pyType === 'ILocIndexer')
  );
}

function makeLocalTuple(items: any[]): PyTuple {
  const arr = [...items] as PyTuple;
  Object.defineProperty(arr, '__isTuple', {
    value: true,
    enumerable: false,
  });
  return arr;
}

function isMissingVal(v: any): boolean {
  return v === null || v === undefined || (typeof v === 'number' && Number.isNaN(v));
}

function inferDtype(values: any[]): NdDtype {
  if (values.length === 0) return 'float64';
  if (values.every((v) => typeof v === 'boolean')) return 'bool';
  if (values.some((v) => typeof v === 'number' && !Number.isInteger(v))) return 'float64';
  if (values.some((v) => typeof v === 'number' && Number.isNaN(v))) return 'float64';
  return 'int64';
}

function parseRequestedDtype(rawDtype: any): NdDtype | undefined {
  if (!rawDtype) return undefined;
  if (typeof rawDtype === 'string') {
    const clean = rawDtype.trim().toLowerCase();
    if (clean === 'int' || clean === 'int64' || clean === 'int32') return 'int64';
    if (clean === 'float' || clean === 'float64' || clean === 'float32') return 'float64';
    if (clean === 'bool') return 'bool';
  }
  if (typeof rawDtype === 'object' && rawDtype.__isBuiltinType) {
    if (rawDtype.name === 'int') return 'int64';
    if (rawDtype.name === 'float') return 'float64';
    if (rawDtype.name === 'bool') return 'bool';
  }
  return undefined;
}

function castToDtype(val: any, dtype: NdDtype): any {
  if (dtype === 'bool') return Boolean(val);
  if (dtype === 'int64') {
    if (typeof val === 'boolean') return val ? 1 : 0;
    const n = Number(val);
    return Number.isNaN(n) ? 0 : Math.trunc(n);
  }
  if (typeof val === 'boolean') return val ? 1 : 0;
  return Number(val);
}

function createNdArray(shape: number[], data: any[], forcedDtype?: NdDtype): NdArray {
  const dtype = forcedDtype || inferDtype(data);
  const castData = data.map((v) => castToDtype(v, dtype));
  return {
    __pyType: 'ndarray',
    shape: [...shape],
    dtype,
    data: castData,
  };
}

function isNestedSeq(v: any): boolean {
  return Array.isArray(v) || (v && v.__pyType === 'ndarray') || (v && v.__pyType === 'Series');
}

function toFlatJsArray(v: any): any[] {
  if (v && v.__pyType === 'ndarray') return toNestedList(v);
  if (v && v.__pyType === 'Series') return [...v.data];
  if (Array.isArray(v)) return [...v];
  return [v];
}

function flattenNested(obj: any): { shape: number[]; data: any[] } {
  if (obj && obj.__pyType === 'ndarray') {
    return { shape: [...obj.shape], data: [...obj.data] };
  }
  if (obj && obj.__pyType === 'Series') {
    return { shape: [obj.data.length], data: [...obj.data] };
  }
  if (obj && obj.__pyType === 'Index') {
    return { shape: [obj.data.length], data: [...obj.data] };
  }
  if (!Array.isArray(obj)) {
    return { shape: [1], data: [obj] };
  }
  if (obj.length === 0) {
    return { shape: [0], data: [] };
  }
  if (Array.isArray(obj[0]) || (obj[0] && obj[0].__pyType === 'ndarray')) {
    const first = toFlatJsArray(obj[0]);
    const cols = first.length;
    const flat: any[] = [];
    for (let r = 0; r < obj.length; r++) {
      const row = toFlatJsArray(obj[r]);
      if (row.length !== cols) {
        throw new Error('ValueError: inhomogeneous shape in array');
      }
      for (let c = 0; c < cols; c++) {
        if (isNestedSeq(row[c])) {
          throw new Error('ValueError: arrays beyond 2D are not supported in local runtime');
        }
        flat.push(row[c]);
      }
    }
    return { shape: [obj.length, cols], data: flat };
  }
  return { shape: [obj.length], data: [...obj] };
}

function markFloatList<T extends any[]>(arr: T, isFloat: boolean): T {
  if (isFloat) {
    Object.defineProperty(arr, '__isFloatList', { value: true, enumerable: false });
  }
  return arr;
}

function toNestedList(arr: NdArray): any[] {
  const isFloat = arr.dtype === 'float64';
  if (arr.shape.length <= 1) {
    return markFloatList([...arr.data], isFloat);
  }
  if (arr.shape.length === 2) {
    const [rows, cols] = arr.shape;
    const out: any[][] = [];
    for (let r = 0; r < rows; r++) {
      out.push(markFloatList(arr.data.slice(r * cols, (r + 1) * cols), isFloat));
    }
    return out;
  }
  return markFloatList([...arr.data], isFloat);
}

function parseShapeArg(rawShape: any): number[] {
  if (typeof rawShape === 'number') {
    const n = Math.trunc(rawShape);
    if (n < 0) throw new Error('ValueError: negative dimensions are not allowed');
    return [n];
  }
  if (Array.isArray(rawShape)) {
    return rawShape.map((d) => {
      const n = Math.trunc(Number(d));
      if (n < 0) throw new Error('ValueError: negative dimensions are not allowed');
      return n;
    });
  }
  throw new Error('TypeError: invalid shape argument');
}

function formatScalarNum(v: any, dtype?: NdDtype): string {
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  if (typeof v === 'number') {
    if (Number.isNaN(v)) return 'nan';
    if (v === Infinity) return 'inf';
    if (v === -Infinity) return '-inf';
    if (dtype === 'float64' && Number.isInteger(v)) return `${v}.`;
    return String(Object.is(v, -0) ? 0 : v);
  }
  return String(v);
}

function formatSeriesColVal(v: any): string {
  if (isMissingVal(v)) return 'NaN';
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  if (typeof v === 'number') return String(Object.is(v, -0) ? 0 : v);
  return String(v);
}

export function formatPyDataObject(val: any): string {
  if (!val || typeof val !== 'object') return String(val);
  if (val.__pyType === 'Index') {
    const items = val.data.map((x: any) =>
      typeof x === 'string' ? `'${x}'` : formatSeriesColVal(x)
    );
    return `Index([${items.join(', ')}])`;
  }
  if (val.__pyType === 'ndarray') {
    const nd = val as NdArray;
    if (nd.shape.length <= 1) {
      return `[${nd.data.map((x) => formatScalarNum(x, nd.dtype)).join(' ')}]`;
    }
    if (nd.shape.length === 2) {
      const [rows, cols] = nd.shape;
      const lines: string[] = [];
      for (let r = 0; r < rows; r++) {
        const rowStr = nd.data
          .slice(r * cols, (r + 1) * cols)
          .map((x) => formatScalarNum(x, nd.dtype))
          .join(' ');
        lines.push(r === 0 ? `[[${rowStr}]` : ` [${rowStr}]${r === rows - 1 ? ']' : ''}`);
      }
      if (rows === 1) return `[${lines[0]}]`;
      return lines.join('\n');
    }
    return `[${nd.data.join(' ')}]`;
  }
  if (val.__pyType === 'Series') {
    const s = val as PdSeries;
    const lines = s.data.map((v, i) => `${s.index[i]}    ${formatSeriesColVal(v)}`);
    lines.push(`dtype: ${s.dtype}`);
    return lines.join('\n');
  }
  if (val.__pyType === 'DataFrame') {
    const df = val as PdDataFrame;
    if (df.rows.length === 0) {
      return `Empty DataFrame\nColumns: [${df.columns.join(', ')}]`;
    }
    const header = '   ' + df.columns.join('  ');
    const body = df.rows.map((r, idx) => {
      const vals = df.columns.map((c) => formatSeriesColVal(r[c]));
      return `${df.index[idx]}  ${vals.join('  ')}`;
    });
    return [header, ...body].join('\n');
  }
  if (val.__pyType === 'GroupBy') {
    return `<pandas.DataFrameGroupBy by='${val.by}'>`;
  }
  return String(val);
}

function numVal(v: any): number {
  if (typeof v === 'boolean') return v ? 1 : 0;
  return Number(v);
}

function applyElemOp(a: any, b: any, op: string): any {
  if (op === '&') return Boolean(a) && Boolean(b);
  if (op === '|') return Boolean(a) || Boolean(b);
  const na = numVal(a);
  const nb = numVal(b);
  if (op === '+') return na + nb;
  if (op === '-') return na - nb;
  if (op === '*') return na * nb;
  if (op === '/') return nb === 0 ? (na === 0 ? NaN : na > 0 ? Infinity : -Infinity) : na / nb;
  if (op === '//') {
    if (nb === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
    return Math.floor(na / nb);
  }
  if (op === '%') {
    if (nb === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
    return ((na % nb) + nb) % nb;
  }
  if (op === '**') return Math.pow(na, nb);
  throw new Error(`TypeError: unsupported operand type(s) for ${op}`);
}

function applyCmpOp(a: any, b: any, op: string): boolean {
  if (isMissingVal(a) || isMissingVal(b)) {
    return op === '!=';
  }
  if (op === '==') return a === b;
  if (op === '!=') return a !== b;
  if (op === '<') return a < b;
  if (op === '<=') return a <= b;
  if (op === '>') return a > b;
  if (op === '>=') return a >= b;
  return false;
}

function broadcastBinaryNd(aRaw: any, bRaw: any, op: string, isCmp = false): NdArray {
  const isArrA = aRaw && aRaw.__pyType === 'ndarray';
  const isArrB = bRaw && bRaw.__pyType === 'ndarray';

  if (op === '@' && isArrA && isArrB) {
    return matMulNd(aRaw, bRaw) as any;
  }

  const a: NdArray = isArrA ? aRaw : createNdArray([1], [aRaw]);
  const b: NdArray = isArrB ? bRaw : createNdArray([1], [bRaw]);

  // Exact match
  if (a.shape.length === b.shape.length && a.shape.every((d, i) => d === b.shape[i])) {
    const out = a.data.map((v, i) => (isCmp ? applyCmpOp(v, b.data[i], op) : applyElemOp(v, b.data[i], op)));
    const outDtype: NdDtype = isCmp || op === '&' || op === '|' ? 'bool' : op === '/' ? 'float64' : a.dtype === 'float64' || b.dtype === 'float64' ? 'float64' : inferDtype(out);
    return createNdArray(a.shape, out, outDtype);
  }

  // Scalar broadcast
  if (a.shape.length === 1 && a.data.length === 1) {
    const scalar = a.data[0];
    const out = b.data.map((v) => (isCmp ? applyCmpOp(scalar, v, op) : applyElemOp(scalar, v, op)));
    const outDtype: NdDtype = isCmp || op === '&' || op === '|' ? 'bool' : op === '/' ? 'float64' : typeof scalar === 'number' && !Number.isInteger(scalar) ? 'float64' : b.dtype === 'float64' ? 'float64' : inferDtype(out);
    return createNdArray(b.shape, out, outDtype);
  }
  if (b.shape.length === 1 && b.data.length === 1) {
    const scalar = b.data[0];
    const out = a.data.map((v) => (isCmp ? applyCmpOp(v, scalar, op) : applyElemOp(v, scalar, op)));
    const outDtype: NdDtype = isCmp || op === '&' || op === '|' ? 'bool' : op === '/' ? 'float64' : typeof scalar === 'number' && !Number.isInteger(scalar) ? 'float64' : a.dtype === 'float64' ? 'float64' : inferDtype(out);
    return createNdArray(a.shape, out, outDtype);
  }

  // 2D broadcasting (e.g. (r, c) with (c,), (1, c), or (r, 1))
  const dimsMatch = (lhs: NdArray, rhs: NdArray): { rows: number; cols: number } | null => {
    if (lhs.shape.length === 2) {
      const [r, c] = lhs.shape;
      if (rhs.shape.length === 1 && rhs.shape[0] === c) return { rows: r, cols: c };
      if (rhs.shape.length === 2 && (rhs.shape[0] === r || rhs.shape[0] === 1) && (rhs.shape[1] === c || rhs.shape[1] === 1)) {
        return { rows: r, cols: c };
      }
    }
    return null;
  };

  const forward = dimsMatch(a, b);
  const reverse = !forward ? dimsMatch(b, a) : null;
  if (forward || reverse) {
    const rows = (forward || reverse)!.rows;
    const cols = (forward || reverse)!.cols;
    const out: any[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const va =
          a.shape.length === 1
            ? a.data[c]
            : a.data[(a.shape[0] === 1 ? 0 : r) * a.shape[1] + (a.shape[1] === 1 ? 0 : c)];
        const vb =
          b.shape.length === 1
            ? b.data[c]
            : b.data[(b.shape[0] === 1 ? 0 : r) * b.shape[1] + (b.shape[1] === 1 ? 0 : c)];
        out.push(isCmp ? applyCmpOp(va, vb, op) : applyElemOp(va, vb, op));
      }
    }
    const outDtype: NdDtype = isCmp || op === '&' || op === '|' ? 'bool' : op === '/' ? 'float64' : a.dtype === 'float64' || b.dtype === 'float64' ? 'float64' : inferDtype(out);
    return createNdArray([rows, cols], out, outDtype);
  }

  throw new Error(`ValueError: operands could not be broadcast together with shapes (${a.shape.join(',')}) (${b.shape.join(',')})`);
}

function matMulNd(a: NdArray, b: NdArray): any {
  // 1D @ 1D -> scalar dot product
  if (a.shape.length === 1 && b.shape.length === 1) {
    if (a.shape[0] !== b.shape[0]) {
      throw new Error(`ValueError: shapes (${a.shape[0]},) and (${b.shape[0]},) not aligned`);
    }
    let acc = 0;
    for (let i = 0; i < a.shape[0]; i++) {
      acc += numVal(a.data[i]) * numVal(b.data[i]);
    }
    return acc;
  }
  // 2D @ 2D -> 2D
  if (a.shape.length === 2 && b.shape.length === 2) {
    const [m, k1] = a.shape;
    const [k2, n] = b.shape;
    if (k1 !== k2) {
      throw new Error(`ValueError: matmul shapes (${m},${k1}) and (${k2},${n}) not aligned`);
    }
    const out: number[] = [];
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        let acc = 0;
        for (let k = 0; k < k1; k++) {
          acc += numVal(a.data[r * k1 + k]) * numVal(b.data[k * n + c]);
        }
        out.push(acc);
      }
    }
    return createNdArray([m, n], out, a.dtype === 'float64' || b.dtype === 'float64' ? 'float64' : 'int64');
  }
  // 2D @ 1D -> 1D
  if (a.shape.length === 2 && b.shape.length === 1) {
    const [m, k] = a.shape;
    if (k !== b.shape[0]) {
      throw new Error(`ValueError: matmul shapes (${m},${k}) and (${b.shape[0]},) not aligned`);
    }
    const out: number[] = [];
    for (let r = 0; r < m; r++) {
      let acc = 0;
      for (let j = 0; j < k; j++) {
        acc += numVal(a.data[r * k + j]) * numVal(b.data[j]);
      }
      out.push(acc);
    }
    return createNdArray([m], out, a.dtype === 'float64' || b.dtype === 'float64' ? 'float64' : 'int64');
  }
  // 1D @ 2D -> 1D
  if (a.shape.length === 1 && b.shape.length === 2) {
    const [k, n] = b.shape;
    if (a.shape[0] !== k) {
      throw new Error(`ValueError: matmul shapes (${a.shape[0]},) and (${k},${n}) not aligned`);
    }
    const out: number[] = [];
    for (let c = 0; c < n; c++) {
      let acc = 0;
      for (let j = 0; j < k; j++) {
        acc += numVal(a.data[j]) * numVal(b.data[j * n + c]);
      }
      out.push(acc);
    }
    return createNdArray([n], out, a.dtype === 'float64' || b.dtype === 'float64' ? 'float64' : 'int64');
  }
  throw new Error('ValueError: unsupported dimensions for matrix multiplication');
}

function createSeries(data: any[], index?: any[], name: string | null = null, forcedDtype?: string): PdSeries {
  const idx = index ? [...index] : data.map((_, i) => i);
  if (idx.length !== data.length) {
    throw new Error(`ValueError: Length of values (${data.length}) does not match length of index (${idx.length})`);
  }
  const hasStr = data.some((v) => typeof v === 'string');
  const hasFloat = !hasStr && data.some((v) => isMissingVal(v) || (typeof v === 'number' && !Number.isInteger(v)));
  const hasBool = !hasStr && !hasFloat && data.length > 0 && data.every((v) => typeof v === 'boolean');
  const dtype = forcedDtype || (hasStr ? 'object' : hasBool ? 'bool' : hasFloat ? 'float64' : 'int64');
  return {
    __pyType: 'Series',
    data: [...data],
    index: idx,
    name,
    dtype,
  };
}

function createDataFrame(columns: string[], rows: Record<string, any>[], index?: any[]): PdDataFrame {
  const idx = index ? [...index] : rows.map((_, i) => i);
  return {
    __pyType: 'DataFrame',
    columns: [...columns],
    index: idx,
    rows: rows.map((r) => ({ ...r })),
  };
}

function seriesBinaryOp(aRaw: any, bRaw: any, op: string, isCmp = false): PdSeries {
  const isSA = aRaw && aRaw.__pyType === 'Series';
  const isSB = bRaw && bRaw.__pyType === 'Series';
  const base = (isSA ? aRaw : bRaw) as PdSeries;
  const n = base.data.length;
  const out: any[] = [];
  for (let i = 0; i < n; i++) {
    const va = isSA ? aRaw.data[i] : aRaw && aRaw.__pyType === 'ndarray' ? aRaw.data[i] : aRaw;
    const vb = isSB ? bRaw.data[i] : bRaw && bRaw.__pyType === 'ndarray' ? bRaw.data[i] : bRaw;
    if (isCmp) {
      out.push(applyCmpOp(va, vb, op));
    } else if (typeof va === 'string' && typeof vb === 'string' && op === '+') {
      out.push(va + vb);
    } else {
      out.push(applyElemOp(va, vb, op));
    }
  }
  return createSeries(out, base.index, base.name);
}

export function pyDataBinaryOp(a: any, b: any, op: string): any {
  if ((a && a.__pyType === 'Series') || (b && b.__pyType === 'Series')) {
    if (op === '@') throw new Error("TypeError: unsupported operand type(s) for @: 'Series'");
    return seriesBinaryOp(a, b, op, false);
  }
  if ((a && a.__pyType === 'ndarray') || (b && b.__pyType === 'ndarray')) {
    if (op === '@' && !(a?.__pyType === 'ndarray' && b?.__pyType === 'ndarray')) {
      const ndA = a?.__pyType === 'ndarray' ? a : createNdArray(flattenNested(a).shape, flattenNested(a).data);
      const ndB = b?.__pyType === 'ndarray' ? b : createNdArray(flattenNested(b).shape, flattenNested(b).data);
      return matMulNd(ndA, ndB);
    }
    return broadcastBinaryNd(a, b, op, false);
  }
  throw new Error(`TypeError: unsupported operand type(s) for ${op}`);
}

export function pyDataCompareOp(a: any, b: any, op: string): any {
  if ((a && a.__pyType === 'Series') || (b && b.__pyType === 'Series')) {
    return seriesBinaryOp(a, b, op, true);
  }
  if ((a && a.__pyType === 'ndarray') || (b && b.__pyType === 'ndarray')) {
    return broadcastBinaryNd(a, b, op, true);
  }
  throw new Error(`TypeError: unsupported comparison '${op}'`);
}

export function pyDataUnaryOp(val: any, op: string): any {
  if (val && val.__pyType === 'Series') {
    const s = val as PdSeries;
    if (op === '~') return createSeries(s.data.map((x) => !Boolean(x)), s.index, s.name);
    if (op === '-') return createSeries(s.data.map((x) => -numVal(x)), s.index, s.name);
    if (op === '+') return createSeries(s.data.map((x) => +numVal(x)), s.index, s.name);
  }
  if (val && val.__pyType === 'ndarray') {
    const nd = val as NdArray;
    if (op === '~') return createNdArray(nd.shape, nd.data.map((x) => !Boolean(x)), 'bool');
    if (op === '-') return createNdArray(nd.shape, nd.data.map((x) => -numVal(x)), nd.dtype === 'bool' ? 'int64' : nd.dtype);
    if (op === '+') return createNdArray(nd.shape, nd.data.map((x) => +numVal(x)), nd.dtype);
  }
  throw new Error(`TypeError: bad operand type for unary ${op}`);
}

function reduceNumbers(arr: number[], op: string): number {
  if (arr.length === 0) return op === 'sum' ? 0 : NaN;
  if (op === 'sum') return arr.reduce((a, b) => a + b, 0);
  if (op === 'mean') return arr.reduce((a, b) => a + b, 0) / arr.length;
  if (op === 'min') return Math.min(...arr);
  if (op === 'max') return Math.max(...arr);
  if (op === 'var' || op === 'std') {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const v = arr.reduce((acc, x) => acc + (x - mean) ** 2, 0) / arr.length;
    return op === 'var' ? v : Math.sqrt(v);
  }
  if (op === 'argmax') {
    let bestIdx = 0;
    for (let i = 1; i < arr.length; i++) if (arr[i] > arr[bestIdx]) bestIdx = i;
    return bestIdx;
  }
  if (op === 'argmin') {
    let bestIdx = 0;
    for (let i = 1; i < arr.length; i++) if (arr[i] < arr[bestIdx]) bestIdx = i;
    return bestIdx;
  }
  throw new Error(`AttributeError: unknown reduction '${op}'`);
}

function reduceNdArray(nd: NdArray, op: string, rawAxis?: number | null, keepdims = false): any {
  const isFloatOp = op === 'mean' || op === 'std' || op === 'var';
  let axis = rawAxis;
  if (axis !== undefined && axis !== null && axis < 0) {
    axis = nd.shape.length + axis;
  }
  if (axis === undefined || axis === null) {
    const val = reduceNumbers(nd.data.map(numVal), op);
    if (keepdims) {
      return createNdArray(
        nd.shape.length === 2 ? [1, 1] : [1],
        [val],
        op === 'argmax' || op === 'argmin' ? 'int64' : isFloatOp || nd.dtype === 'float64' ? 'float64' : undefined
      );
    }
    return val;
  }
  if (nd.shape.length !== 2) {
    if (axis === 0) return reduceNdArray(nd, op, undefined, keepdims);
    throw new Error(`AxisError: axis ${axis} is out of bounds for array of dimension ${nd.shape.length}`);
  }
  const [rows, cols] = nd.shape;
  const outDt: NdDtype | undefined = op === 'argmax' || op === 'argmin' ? 'int64' : isFloatOp || nd.dtype === 'float64' ? 'float64' : undefined;
  if (axis === 0) {
    const res: number[] = [];
    for (let c = 0; c < cols; c++) {
      const colVals: number[] = [];
      for (let r = 0; r < rows; r++) colVals.push(numVal(nd.data[r * cols + c]));
      res.push(reduceNumbers(colVals, op));
    }
    return createNdArray(keepdims ? [1, cols] : [cols], res, outDt);
  }
  if (axis === 1) {
    const res: number[] = [];
    for (let r = 0; r < rows; r++) {
      const rowVals = nd.data.slice(r * cols, (r + 1) * cols).map(numVal);
      res.push(reduceNumbers(rowVals, op));
    }
    return createNdArray(keepdims ? [rows, 1] : [rows], res, outDt);
  }
  throw new Error(`AxisError: axis ${axis} is out of bounds for array of dimension 2`);
}

function parseCallArguments(rawArgsStr: string, h: EvalHelpers): { pos: any[]; posRaw: string[]; kw: Record<string, any> } {
  const rawArgs = h.splitTopLevelArgs(rawArgsStr);
  const pos: any[] = [];
  const posRaw: string[] = [];
  const kw: Record<string, any> = {};
  for (const ra of rawArgs) {
    const eqIdx = h.findStandaloneAssignIndex(ra);
    if (eqIdx > 0) {
      const k = ra.slice(0, eqIdx).trim();
      const v = h.evalExpr(ra.slice(eqIdx + 1));
      kw[k] = v;
    } else {
      pos.push(h.evalExpr(ra));
      posRaw.push(ra.trim());
    }
  }
  return { pos, posRaw, kw };
}

function hasFloatLiteralInExpr(expr: string): boolean {
  if (!expr) return false;
  const stripped = expr.replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, '');
  return /(?<![A-Za-z0-9_])(?:\d+\.\d*|\.\d+|\d+[eE][+-]?\d+)(?![A-Za-z0-9_])/.test(stripped);
}

function unwrapConstantScalar(val: any): number {
  if (Array.isArray(val)) {
    if (val.length === 0) throw new Error('ValueError: Invalid constant_values for np.pad');
    return unwrapConstantScalar(val[0]);
  }
  const n = Number(val);
  if (Number.isNaN(n)) {
    throw new Error('ValueError: Invalid constant_values for np.pad');
  }
  return n;
}

function sliceIndices(len: number, sliceParts: string[], h: EvalHelpers, inclusiveStop = false): number[] {
  const step = sliceParts.length === 3 && sliceParts[2].trim() !== '' ? h.pyInt(h.evalExpr(sliceParts[2])) : 1;
  if (step === 0) throw new Error('ValueError: slice step cannot be zero');
  const out: number[] = [];
  if (step > 0) {
    let start = sliceParts[0].trim() === '' ? 0 : h.pyInt(h.evalExpr(sliceParts[0]));
    let stop = sliceParts[1].trim() === '' ? len : h.pyInt(h.evalExpr(sliceParts[1])) + (inclusiveStop ? 1 : 0);
    start = start < 0 ? Math.max(0, len + start) : Math.min(len, start);
    stop = stop < 0 ? Math.max(0, len + stop) : Math.min(len, stop);
    for (let i = start; i < stop; i += step) out.push(i);
  } else {
    let start = sliceParts[0].trim() === '' ? len - 1 : h.pyInt(h.evalExpr(sliceParts[0]));
    if (start < 0) start = len + start;
    if (start >= len) start = len - 1;
    let stop = sliceParts[1].trim() === '' ? -1 : h.pyInt(h.evalExpr(sliceParts[1]));
    if (stop < 0 && sliceParts[1].trim() !== '') stop = len + stop;
    for (let i = start; i > Math.max(-1, stop); i += step) {
      if (i >= 0 && i < len) out.push(i);
    }
  }
  return out;
}

function resolveAxisSelector(
  part: string,
  len: number,
  labels: any[] | null,
  h: EvalHelpers,
  isLoc: boolean
): { single: boolean; indices: number[] } {
  const sliceParts = h.splitTopLevelColon(part);
  if (sliceParts) {
    if (isLoc && labels) {
      const startLabel = sliceParts[0].trim() ? h.evalExpr(sliceParts[0]) : undefined;
      const endLabel = sliceParts[1].trim() ? h.evalExpr(sliceParts[1]) : undefined;
      const startIdx = startLabel === undefined ? 0 : labels.findIndex((x) => h.pyEquals(x, startLabel));
      const endIdx = endLabel === undefined ? labels.length - 1 : labels.findIndex((x) => h.pyEquals(x, endLabel));
      if (startIdx === -1 || endIdx === -1) throw new Error('KeyError: slice label not found');
      const idxs: number[] = [];
      for (let i = startIdx; i <= endIdx; i++) idxs.push(i);
      return { single: false, indices: idxs };
    }
    return { single: false, indices: sliceIndices(len, sliceParts, h, false) };
  }

  const val = h.evalExpr(part);
  if (val && (val.__pyType === 'ndarray' || val.__pyType === 'Series')) {
    const arrData = val.data;
    if (arrData.length > 0 && typeof arrData[0] === 'boolean') {
      const idxs: number[] = [];
      arrData.forEach((b: boolean, i: number) => {
        if (b) idxs.push(i);
      });
      return { single: false, indices: idxs };
    }
    return { single: false, indices: arrData.map((x: any) => h.pyInt(x)) };
  }
  if (Array.isArray(val)) {
    if (val.length > 0 && typeof val[0] === 'boolean') {
      const idxs: number[] = [];
      val.forEach((b: boolean, i: number) => {
        if (b) idxs.push(i);
      });
      return { single: false, indices: idxs };
    }
    if (isLoc && labels) {
      return {
        single: false,
        indices: val.map((lbl) => {
          const found = labels.findIndex((x) => h.pyEquals(x, lbl));
          if (found === -1) throw new Error(`KeyError: '${lbl}' not in index`);
          return found;
        }),
      };
    }
    return { single: false, indices: val.map((x) => h.pyInt(x)) };
  }
  if (isLoc && labels) {
    const found = labels.findIndex((x) => h.pyEquals(x, val));
    if (found === -1) throw new Error(`KeyError: '${val}' not in index`);
    return { single: true, indices: [found] };
  }
  const idx = h.pyInt(val);
  const norm = idx < 0 ? len + idx : idx;
  if (norm < 0 || norm >= len) throw new Error('IndexError: index out of range');
  return { single: true, indices: [norm] };
}

export function pyDataSubscriptGet(target: any, bracketContent: string, h: EvalHelpers): any {
  const commaParts = h.splitTopLevelArgs(bracketContent);

  if (target.__pyType === 'ndarray') {
    const nd = target as NdArray;
    if (commaParts.length === 1) {
      const sliceParts = h.splitTopLevelColon(commaParts[0]);
      if (sliceParts) {
        const rows = sliceIndices(nd.shape[0], sliceParts, h);
        if (nd.shape.length === 1) {
          return createNdArray([rows.length], rows.map((i) => nd.data[i]), nd.dtype);
        }
        const cols = nd.shape[1];
        const flat: any[] = [];
        rows.forEach((r) => {
          for (let c = 0; c < cols; c++) flat.push(nd.data[r * cols + c]);
        });
        return createNdArray([rows.length, cols], flat, nd.dtype);
      }
      const keyVal = h.evalExpr(commaParts[0]);
      // Boolean mask or fancy integer indexing
      if ((keyVal && keyVal.__pyType === 'ndarray') || Array.isArray(keyVal)) {
        const maskData = keyVal.__pyType === 'ndarray' ? keyVal.data : keyVal;
        const maskDtype = keyVal.__pyType === 'ndarray' ? keyVal.dtype : inferDtype(maskData);
        if (maskDtype === 'bool' || (maskData.length > 0 && typeof maskData[0] === 'boolean')) {
          const picked = nd.data.filter((_, i) => Boolean(maskData[i]));
          return createNdArray([picked.length], picked, nd.dtype);
        }
        // Fancy row indexing (e.g. np.eye(3)[labels])
        const idxs = maskData.map((x: any) => h.pyInt(x));
        if (nd.shape.length === 1) {
          return createNdArray([idxs.length], idxs.map((i: number) => nd.data[i < 0 ? nd.shape[0] + i : i]), nd.dtype);
        }
        const cols = nd.shape[1];
        const flat: any[] = [];
        for (const rRaw of idxs) {
          const r = rRaw < 0 ? nd.shape[0] + rRaw : rRaw;
          if (r < 0 || r >= nd.shape[0]) throw new Error('IndexError: index out of range');
          for (let c = 0; c < cols; c++) flat.push(nd.data[r * cols + c]);
        }
        return createNdArray([idxs.length, cols], flat, nd.dtype);
      }
      const idx = h.pyInt(keyVal);
      const norm = idx < 0 ? nd.shape[0] + idx : idx;
      if (norm < 0 || norm >= nd.shape[0]) throw new Error('IndexError: index out of range');
      if (nd.shape.length === 1) return nd.data[norm];
      const cols = nd.shape[1];
      return createNdArray([cols], nd.data.slice(norm * cols, (norm + 1) * cols), nd.dtype);
    }
    if (commaParts.length === 2 && nd.shape.length === 2) {
      const [rows, cols] = nd.shape;
      const rSel = resolveAxisSelector(commaParts[0], rows, null, h, false);
      const cSel = resolveAxisSelector(commaParts[1], cols, null, h, false);
      if (rSel.single && cSel.single) {
        return nd.data[rSel.indices[0] * cols + cSel.indices[0]];
      }
      if (rSel.single && !cSel.single) {
        const r = rSel.indices[0];
        return createNdArray([cSel.indices.length], cSel.indices.map((c) => nd.data[r * cols + c]), nd.dtype);
      }
      if (!rSel.single && cSel.single) {
        const c = cSel.indices[0];
        return createNdArray([rSel.indices.length], rSel.indices.map((r) => nd.data[r * cols + c]), nd.dtype);
      }
      const flat: any[] = [];
      for (const r of rSel.indices) {
        for (const c of cSel.indices) {
          flat.push(nd.data[r * cols + c]);
        }
      }
      return createNdArray([rSel.indices.length, cSel.indices.length], flat, nd.dtype);
    }
    throw new Error('IndexError: too many indices for array');
  }

  if (target.__pyType === 'Series') {
    const s = target as PdSeries;
    const sel = resolveAxisSelector(commaParts[0], s.data.length, s.index, h, false);
    if (sel.single) return s.data[sel.indices[0]];
    return createSeries(
      sel.indices.map((i) => s.data[i]),
      sel.indices.map((i) => s.index[i]),
      s.name
    );
  }

  if (target.__pyType === 'DataFrame') {
    const df = target as PdDataFrame;
    const sliceParts = h.splitTopLevelColon(bracketContent);
    if (sliceParts) {
      const rowIdxs = sliceIndices(df.rows.length, sliceParts, h);
      return createDataFrame(df.columns, rowIdxs.map((i) => df.rows[i]), rowIdxs.map((i) => df.index[i]));
    }
    const keyVal = h.evalExpr(bracketContent);
    if (typeof keyVal === 'string') {
      if (!df.columns.includes(keyVal)) throw new Error(`KeyError: '${keyVal}'`);
      return createSeries(df.rows.map((r) => r[keyVal]), df.index, keyVal);
    }
    if (keyVal && keyVal.__pyType === 'Series' && keyVal.dtype === 'bool') {
      const keepIdx: number[] = [];
      keyVal.data.forEach((b: boolean, i: number) => {
        if (b) keepIdx.push(i);
      });
      return createDataFrame(df.columns, keepIdx.map((i) => df.rows[i]), keepIdx.map((i) => df.index[i]));
    }
    if ((keyVal && keyVal.__pyType === 'ndarray') || Array.isArray(keyVal)) {
      const arr = keyVal.__pyType === 'ndarray' ? keyVal.data : keyVal;
      if (arr.length > 0 && typeof arr[0] === 'boolean') {
        const keepIdx: number[] = [];
        arr.forEach((b: boolean, i: number) => {
          if (b) keepIdx.push(i);
        });
        return createDataFrame(df.columns, keepIdx.map((i) => df.rows[i]), keepIdx.map((i) => df.index[i]));
      }
      const cols = arr.map((c: any) => String(c));
      for (const c of cols) {
        if (!df.columns.includes(c)) throw new Error(`KeyError: '${c}'`);
      }
      const subRows = df.rows.map((r) => {
        const nr: Record<string, any> = {};
        cols.forEach((c: string) => {
          nr[c] = r[c];
        });
        return nr;
      });
      return createDataFrame(cols, subRows, df.index);
    }
    throw new Error(`KeyError: '${keyVal}'`);
  }

  if (target.__pyType === 'GroupBy') {
    const gb = target as PdGroupBy;
    const key = String(h.evalExpr(bracketContent));
    if (!gb.df.columns.includes(key)) throw new Error(`KeyError: '${key}'`);
    return { __pyType: 'GroupBy', df: gb.df, by: gb.by, col: key } as PdGroupBy;
  }

  if (target.__pyType === 'LocIndexer' || target.__pyType === 'ILocIndexer') {
    const isLoc = target.__pyType === 'LocIndexer';
    if (target.target.__pyType === 'Series') {
      const s = target.target as PdSeries;
      const sel = resolveAxisSelector(commaParts[0], s.data.length, isLoc ? s.index : null, h, isLoc);
      if (sel.single) return s.data[sel.indices[0]];
      return createSeries(sel.indices.map((i) => s.data[i]), sel.indices.map((i) => s.index[i]), s.name);
    }
    const df = target.target as PdDataFrame;
    const rSel = resolveAxisSelector(commaParts[0], df.rows.length, isLoc ? df.index : null, h, isLoc);
    const cSel =
      commaParts.length >= 2
        ? resolveAxisSelector(commaParts[1], df.columns.length, isLoc ? df.columns : null, h, isLoc)
        : { single: false, indices: df.columns.map((_, i) => i) };

    if (rSel.single && cSel.single) {
      return df.rows[rSel.indices[0]][df.columns[cSel.indices[0]]];
    }
    if (rSel.single && !cSel.single) {
      const r = df.rows[rSel.indices[0]];
      const cols = cSel.indices.map((c) => df.columns[c]);
      return createSeries(cols.map((c) => r[c]), cols, String(df.index[rSel.indices[0]]));
    }
    if (!rSel.single && cSel.single) {
      const colName = df.columns[cSel.indices[0]];
      return createSeries(
        rSel.indices.map((rIdx) => df.rows[rIdx][colName]),
        rSel.indices.map((rIdx) => df.index[rIdx]),
        colName
      );
    }
    const cols = cSel.indices.map((c) => df.columns[c]);
    const rows = rSel.indices.map((rIdx) => {
      const nr: Record<string, any> = {};
      cols.forEach((c) => {
        nr[c] = df.rows[rIdx][c];
      });
      return nr;
    });
    return createDataFrame(cols, rows, rSel.indices.map((rIdx) => df.index[rIdx]));
  }

  if (target.__pyType === 'Index') {
    const idxObj = target as PdIndex;
    const sel = resolveAxisSelector(commaParts[0], idxObj.data.length, null, h, false);
    if (sel.single) return idxObj.data[sel.indices[0]];
    return { __pyType: 'Index', data: sel.indices.map((i) => idxObj.data[i]) } as PdIndex;
  }

  throw new Error(`TypeError: '${target.__pyType}' object is not subscriptable`);
}

export function pyDataSubscriptSet(
  target: any,
  bracketContent: string,
  rhsVal: any,
  op: string,
  h: EvalHelpers
): void {
  const commaParts = h.splitTopLevelArgs(bracketContent);

  if (target.__pyType === 'ndarray') {
    const nd = target as NdArray;
    if (commaParts.length === 1) {
      const keyVal = h.evalExpr(commaParts[0]);
      if ((keyVal && keyVal.__pyType === 'ndarray') || Array.isArray(keyVal)) {
        const mask = keyVal.__pyType === 'ndarray' ? keyVal.data : keyVal;
        for (let i = 0; i < nd.data.length; i++) {
          if (mask[i]) {
            nd.data[i] = castToDtype(op === '=' ? rhsVal : applyElemOp(nd.data[i], rhsVal, op.slice(0, -1)), nd.dtype);
          }
        }
        return;
      }
      const idx = h.pyInt(keyVal);
      const norm = idx < 0 ? nd.shape[0] + idx : idx;
      if (norm < 0 || norm >= nd.shape[0]) throw new Error('IndexError: index out of range');
      if (nd.shape.length === 1) {
        nd.data[norm] = castToDtype(op === '=' ? rhsVal : applyElemOp(nd.data[norm], rhsVal, op.slice(0, -1)), nd.dtype);
        return;
      }
      const cols = nd.shape[1];
      const rhsFlat = rhsVal?.__pyType === 'ndarray' ? rhsVal.data : Array.isArray(rhsVal) ? rhsVal : null;
      for (let c = 0; c < cols; c++) {
        const v = rhsFlat ? rhsFlat[c] : rhsVal;
        nd.data[norm * cols + c] = castToDtype(op === '=' ? v : applyElemOp(nd.data[norm * cols + c], v, op.slice(0, -1)), nd.dtype);
      }
      return;
    }
    if (commaParts.length === 2 && nd.shape.length === 2) {
      const [rows, cols] = nd.shape;
      const rSel = resolveAxisSelector(commaParts[0], rows, null, h, false);
      const cSel = resolveAxisSelector(commaParts[1], cols, null, h, false);
      for (const r of rSel.indices) {
        for (const c of cSel.indices) {
          nd.data[r * cols + c] = castToDtype(
            op === '=' ? rhsVal : applyElemOp(nd.data[r * cols + c], rhsVal, op.slice(0, -1)),
            nd.dtype
          );
        }
      }
      return;
    }
  }

  if (target.__pyType === 'DataFrame') {
    const df = target as PdDataFrame;
    const colName = String(h.evalExpr(bracketContent));
    const vals =
      rhsVal && (rhsVal.__pyType === 'Series' || rhsVal.__pyType === 'ndarray')
        ? rhsVal.data
        : Array.isArray(rhsVal)
        ? rhsVal
        : df.rows.map(() => rhsVal);
    if (vals.length !== df.rows.length) {
      throw new Error(`ValueError: Length of values (${vals.length}) does not match length of index (${df.rows.length})`);
    }
    if (!df.columns.includes(colName)) df.columns.push(colName);
    df.rows.forEach((r, i) => {
      r[colName] = op === '=' ? vals[i] : applyElemOp(r[colName], vals[i], op.slice(0, -1));
    });
    return;
  }

  if (target.__pyType === 'LocIndexer' && target.target.__pyType === 'DataFrame') {
    const df = target.target as PdDataFrame;
    const rSel = resolveAxisSelector(commaParts[0], df.rows.length, df.index, h, true);
    const cSel =
      commaParts.length >= 2
        ? resolveAxisSelector(commaParts[1], df.columns.length, df.columns, h, true)
        : { single: false, indices: df.columns.map((_, i) => i) };
    for (const rIdx of rSel.indices) {
      for (const cIdx of cSel.indices) {
        const col = df.columns[cIdx];
        df.rows[rIdx][col] = op === '=' ? rhsVal : applyElemOp(df.rows[rIdx][col], rhsVal, op.slice(0, -1));
      }
    }
    return;
  }

  throw new Error('TypeError: object does not support item assignment');
}

export function pyDataAttrGet(target: any, attr: string, h: EvalHelpers): any {
  if (target.__pyType === 'ndarray') {
    const nd = target as NdArray;
    if (attr === 'shape') return h.makeTuple(nd.shape);
    if (attr === 'ndim') return nd.shape.length;
    if (attr === 'size') return nd.data.length;
    if (attr === 'dtype') return nd.dtype;
    if (attr === 'T') {
      if (nd.shape.length <= 1) return createNdArray(nd.shape, nd.data, nd.dtype);
      const [rows, cols] = nd.shape;
      const out: any[] = [];
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          out.push(nd.data[r * cols + c]);
        }
      }
      return createNdArray([cols, rows], out, nd.dtype);
    }
  }
  if (target.__pyType === 'Series') {
    const s = target as PdSeries;
    if (attr === 'index') return { __pyType: 'Index', data: [...s.index] } as PdIndex;
    if (attr === 'values') return createNdArray([s.data.length], s.data);
    if (attr === 'shape') return h.makeTuple([s.data.length]);
    if (attr === 'size') return s.data.length;
    if (attr === 'dtype') return s.dtype;
    if (attr === 'name') return s.name;
    if (attr === 'loc') return { __pyType: 'LocIndexer', target: s } as PdLocIndexer;
    if (attr === 'iloc') return { __pyType: 'ILocIndexer', target: s } as PdLocIndexer;
  }
  if (target.__pyType === 'DataFrame') {
    const df = target as PdDataFrame;
    if (attr === 'shape') return h.makeTuple([df.rows.length, df.columns.length]);
    if (attr === 'columns') return { __pyType: 'Index', data: [...df.columns] } as PdIndex;
    if (attr === 'index') return { __pyType: 'Index', data: [...df.index] } as PdIndex;
    if (attr === 'size') return df.rows.length * df.columns.length;
    if (attr === 'values') {
      const flat: any[] = [];
      df.rows.forEach((r) => df.columns.forEach((c) => flat.push(r[c])));
      return createNdArray([df.rows.length, df.columns.length], flat);
    }
    if (attr === 'dtypes') {
      const dtypes = df.columns.map((c) => createSeries(df.rows.map((r) => r[c])).dtype);
      return createSeries(dtypes, df.columns);
    }
    if (attr === 'loc') return { __pyType: 'LocIndexer', target: df } as PdLocIndexer;
    if (attr === 'iloc') return { __pyType: 'ILocIndexer', target: df } as PdLocIndexer;
  }
  throw new Error(`AttributeError: '${target.__pyType}' object has no attribute '${attr}'`);
}

function groupByAggregate(gb: PdGroupBy, aggSpec: string | string[] | Record<string, string | string[]>): any {
  const groups = new Map<any, Record<string, any>[]>();
  const keyTypes: Record<string, any> = {};
  gb.df.rows.forEach((r) => {
    const k = r[gb.by];
    const kKey = String(k);
    keyTypes[kKey] = k;
    if (!groups.has(kKey)) groups.set(kKey, []);
    groups.get(kKey)!.push(r);
  });
  const sortedKeys = Array.from(groups.keys()).sort((a, b) => {
    const va = keyTypes[a];
    const vb = keyTypes[b];
    if (typeof va === 'number' && typeof vb === 'number') return va - vb;
    return String(va).localeCompare(String(vb));
  });

  const evalMetric = (rows: Record<string, any>[], colName: string, fnName: string): number => {
    if (fnName === 'count') return rows.filter((r) => !isMissingVal(r[colName])).length;
    const nums = rows.map((r) => r[colName]).filter((v) => !isMissingVal(v) && typeof v !== 'string').map(numVal);
    return reduceNumbers(nums, fnName);
  };

  if (gb.col && typeof aggSpec === 'string') {
    const vals = sortedKeys.map((k) => evalMetric(groups.get(k)!, gb.col!, aggSpec));
    const dt = aggSpec === 'mean' || aggSpec === 'std' || aggSpec === 'var' ? 'float64' : undefined;
    return createSeries(vals, sortedKeys.map((k) => keyTypes[k]), gb.col, dt);
  }
  if (gb.col && Array.isArray(aggSpec)) {
    const cols = aggSpec.map(String);
    const outRows = sortedKeys.map((k) => {
      const nr: Record<string, any> = {};
      cols.forEach((fn) => {
        nr[fn] = evalMetric(groups.get(k)!, gb.col!, fn);
      });
      return nr;
    });
    return createDataFrame(cols, outRows, sortedKeys.map((k) => keyTypes[k]));
  }
  if (typeof aggSpec === 'string') {
    const numCols = gb.df.columns.filter(
      (c) => c !== gb.by && gb.df.rows.every((r) => isMissingVal(r[c]) || typeof r[c] === 'number' || typeof r[c] === 'boolean')
    );
    const outRows = sortedKeys.map((k) => {
      const nr: Record<string, any> = {};
      numCols.forEach((c) => {
        nr[c] = evalMetric(groups.get(k)!, c, aggSpec);
      });
      return nr;
    });
    return createDataFrame(numCols, outRows, sortedKeys.map((k) => keyTypes[k]));
  }
  if (aggSpec && typeof aggSpec === 'object' && !Array.isArray(aggSpec)) {
    const cols: string[] = [];
    const colFnMap: Array<{ outCol: string; srcCol: string; fn: string }> = [];
    for (const [srcCol, spec] of Object.entries(aggSpec)) {
      if (Array.isArray(spec)) {
        spec.forEach((fn) => {
          const outCol = `${srcCol}_${fn}`;
          cols.push(outCol);
          colFnMap.push({ outCol, srcCol, fn: String(fn) });
        });
      } else {
        cols.push(srcCol);
        colFnMap.push({ outCol: srcCol, srcCol, fn: String(spec) });
      }
    }
    const outRows = sortedKeys.map((k) => {
      const nr: Record<string, any> = {};
      colFnMap.forEach((m) => {
        nr[m.outCol] = evalMetric(groups.get(k)!, m.srcCol, m.fn);
      });
      return nr;
    });
    return createDataFrame(cols, outRows, sortedKeys.map((k) => keyTypes[k]));
  }
  throw new Error('TypeError: invalid groupby aggregation specification');
}

export function pyDataMethodCall(target: any, method: string, rawArgsStr: string, h: EvalHelpers): any {
  const { pos, kw } = parseCallArguments(rawArgsStr, h);

  if (target.__pyType === 'Index') {
    if (method === 'tolist') return [...target.data];
    throw new Error(`AttributeError: 'Index' object has no attribute '${method}'`);
  }

  if (target.__pyType === 'ndarray') {
    const nd = target as NdArray;
    if (method === 'tolist') return toNestedList(nd);
    if (method === 'copy') return createNdArray(nd.shape, nd.data, nd.dtype);
    if (method === 'flatten') return createNdArray([nd.data.length], nd.data, nd.dtype);
    if (method === 'astype') {
      const dt = parseRequestedDtype(pos[0] ?? kw.dtype);
      if (!dt) throw new Error('TypeError: invalid dtype for astype');
      return createNdArray(nd.shape, nd.data, dt);
    }
    if (method === 'reshape') {
      const rawDims = pos.length === 1 && Array.isArray(pos[0]) ? pos[0] : pos;
      let dims = rawDims.map((x: any) => h.pyInt(x));
      const negCount = dims.filter((d: number) => d === -1).length;
      if (negCount > 1) throw new Error('ValueError: can only specify one unknown dimension');
      if (negCount === 1) {
        const known = dims.filter((d: number) => d !== -1).reduce((a: number, b: number) => a * b, 1);
        if (known === 0 || nd.data.length % known !== 0) throw new Error('ValueError: cannot reshape array');
        dims = dims.map((d: number) => (d === -1 ? nd.data.length / known : d));
      }
      const total = dims.reduce((a: number, b: number) => a * b, 1);
      if (total !== nd.data.length) {
        throw new Error(`ValueError: cannot reshape array of size ${nd.data.length} into shape (${dims.join(',')})`);
      }
      return createNdArray(dims, nd.data, nd.dtype);
    }
    if (['sum', 'mean', 'min', 'max', 'std', 'var', 'argmax', 'argmin'].includes(method)) {
      const axis = kw.axis !== undefined ? kw.axis : pos[0];
      const keepdims = Boolean(kw.keepdims);
      return reduceNdArray(nd, method, axis === undefined || axis === null ? null : h.pyInt(axis), keepdims);
    }
    if (method === 'round') {
      const dec = pos[0] !== undefined ? h.pyInt(pos[0]) : h.pyInt(kw.decimals ?? 0);
      const factor = Math.pow(10, dec);
      return createNdArray(nd.shape, nd.data.map((x) => Math.round(numVal(x) * factor) / factor), nd.dtype);
    }
    if (method === 'clip') {
      const lo = pos[0] ?? kw.a_min ?? kw.min ?? -Infinity;
      const hi = pos[1] ?? kw.a_max ?? kw.max ?? Infinity;
      return createNdArray(nd.shape, nd.data.map((x) => Math.min(Number(hi), Math.max(Number(lo), numVal(x)))));
    }
    if (method === 'sort') {
      return createNdArray(nd.shape, [...nd.data].sort((a, b) => Number(a) - Number(b)), nd.dtype);
    }
    throw new Error(`AttributeError: 'ndarray' object has no attribute '${method}'`);
  }

  if (target.__pyType === 'Series') {
    const s = target as PdSeries;
    if (method === 'tolist') return markFloatList([...s.data], s.dtype === 'float64');
    if (method === 'head') return createSeries(s.data.slice(0, pos[0] ?? 5), s.index.slice(0, pos[0] ?? 5), s.name);
    if (method === 'tail') {
      const n = pos[0] ?? 5;
      return createSeries(s.data.slice(-n), s.index.slice(-n), s.name);
    }
    if (['sum', 'mean', 'min', 'max', 'std', 'var'].includes(method)) {
      const nums = s.data.filter((v) => !isMissingVal(v) && typeof v !== 'string').map(numVal);
      return reduceNumbers(nums, method);
    }
    if (method === 'count') return s.data.filter((v) => !isMissingVal(v)).length;
    if (method === 'round') {
      const dec = pos[0] ?? kw.decimals ?? 0;
      const factor = Math.pow(10, h.pyInt(dec));
      const dt = s.dtype === 'float64' ? 'float64' : undefined;
      return createSeries(s.data.map((x) => (isMissingVal(x) ? x : Math.round(numVal(x) * factor) / factor)), s.index, s.name, dt);
    }
    if (method === 'isna' || method === 'isnull') return createSeries(s.data.map((v) => isMissingVal(v)), s.index, s.name);
    if (method === 'notna' || method === 'notnull') return createSeries(s.data.map((v) => !isMissingVal(v)), s.index, s.name);
    if (method === 'fillna') {
      const fill = pos[0] ?? kw.value;
      return createSeries(s.data.map((v) => (isMissingVal(v) ? fill : v)), s.index, s.name);
    }
    if (method === 'dropna') {
      const d: any[] = [];
      const idx: any[] = [];
      s.data.forEach((v, i) => {
        if (!isMissingVal(v)) {
          d.push(v);
          idx.push(s.index[i]);
        }
      });
      return createSeries(d, idx, s.name);
    }
    if (method === 'isin') {
      const allowed = toFlatJsArray(pos[0] || []);
      return createSeries(s.data.map((v) => allowed.some((a) => h.pyEquals(v, a))), s.index, s.name);
    }
    if (method === 'unique') {
      const out: any[] = [];
      s.data.forEach((v) => {
        if (!isMissingVal(v) && !out.some((x) => h.pyEquals(x, v))) out.push(v);
      });
      return createNdArray([out.length], out);
    }
    if (method === 'nunique') {
      const out: any[] = [];
      s.data.forEach((v) => {
        if (!isMissingVal(v) && !out.some((x) => h.pyEquals(x, v))) out.push(v);
      });
      return out.length;
    }
    if (method === 'value_counts') {
      const counts = new Map<string, { raw: any; count: number }>();
      s.data.forEach((v) => {
        if (isMissingVal(v)) return;
        const k = String(v);
        if (!counts.has(k)) counts.set(k, { raw: v, count: 0 });
        counts.get(k)!.count += 1;
      });
      const sorted = Array.from(counts.values()).sort((a, b) => b.count - a.count);
      return createSeries(sorted.map((x) => x.count), sorted.map((x) => x.raw), 'count');
    }
    if (method === 'sort_values') {
      const asc = kw.ascending !== undefined ? Boolean(kw.ascending) : true;
      const pairs = s.data.map((v, i) => ({ v, idx: s.index[i] }));
      pairs.sort((a, b) => (asc ? Number(a.v) - Number(b.v) : Number(b.v) - Number(a.v)));
      return createSeries(pairs.map((p) => p.v), pairs.map((p) => p.idx), s.name);
    }
    if (method === 'reset_index') {
      return createSeries(s.data, undefined, s.name);
    }
    if (method === 'astype') {
      const dt = parseRequestedDtype(pos[0] ?? kw.dtype);
      if (!dt) throw new Error('TypeError: invalid dtype for astype');
      return createSeries(s.data.map((v) => castToDtype(v, dt)), s.index, s.name);
    }
    throw new Error(`AttributeError: 'Series' object has no attribute '${method}'`);
  }

  if (target.__pyType === 'DataFrame') {
    const df = target as PdDataFrame;
    if (method === 'copy') return createDataFrame(df.columns, df.rows, df.index);
    if (method === 'head') {
      const n = pos[0] ?? 5;
      return createDataFrame(df.columns, df.rows.slice(0, n), df.index.slice(0, n));
    }
    if (method === 'tail') {
      const n = pos[0] ?? 5;
      return createDataFrame(df.columns, df.rows.slice(-n), df.index.slice(-n));
    }
    if (method === 'isna' || method === 'isnull' || method === 'notna' || method === 'notnull') {
      const checkMissing = method === 'isna' || method === 'isnull';
      const rows = df.rows.map((r) => {
        const nr: Record<string, any> = {};
        df.columns.forEach((c) => {
          nr[c] = checkMissing ? isMissingVal(r[c]) : !isMissingVal(r[c]);
        });
        return nr;
      });
      return createDataFrame(df.columns, rows, df.index);
    }
    if (method === 'fillna') {
      const fill = pos[0] ?? kw.value;
      const rows = df.rows.map((r) => {
        const nr: Record<string, any> = {};
        df.columns.forEach((c) => {
          nr[c] = isMissingVal(r[c]) ? fill : r[c];
        });
        return nr;
      });
      return createDataFrame(df.columns, rows, df.index);
    }
    if (method === 'dropna') {
      const subset: string[] = kw.subset ? kw.subset.map(String) : df.columns;
      const keepRows: Record<string, any>[] = [];
      const keepIdx: any[] = [];
      df.rows.forEach((r, i) => {
        if (subset.every((c) => !isMissingVal(r[c]))) {
          keepRows.push(r);
          keepIdx.push(df.index[i]);
        }
      });
      return createDataFrame(df.columns, keepRows, keepIdx);
    }
    if (method === 'drop') {
      const dropCols = (kw.columns || (Array.isArray(pos[0]) ? pos[0] : [pos[0]])).map(String);
      const cols = df.columns.filter((c) => !dropCols.includes(c));
      const rows = df.rows.map((r) => {
        const nr: Record<string, any> = {};
        cols.forEach((c) => {
          nr[c] = r[c];
        });
        return nr;
      });
      return createDataFrame(cols, rows, df.index);
    }
    if (method === 'rename') {
      const renameMap = (kw.columns || pos[0] || {}) as Record<string, string>;
      const cols = df.columns.map((c) => renameMap[c] ?? c);
      const rows = df.rows.map((r) => {
        const nr: Record<string, any> = {};
        df.columns.forEach((c) => {
          nr[renameMap[c] ?? c] = r[c];
        });
        return nr;
      });
      return createDataFrame(cols, rows, df.index);
    }
    if (method === 'sort_values') {
      const byCol = String(pos[0] ?? kw.by);
      if (!df.columns.includes(byCol)) throw new Error(`KeyError: '${byCol}'`);
      const asc = kw.ascending !== undefined ? Boolean(kw.ascending) : true;
      const zipped = df.rows.map((r, i) => ({ r, idx: df.index[i] }));
      zipped.sort((a, b) => {
        const va = a.r[byCol];
        const vb = b.r[byCol];
        if (typeof va === 'number' && typeof vb === 'number') return asc ? va - vb : vb - va;
        const cmp = String(va).localeCompare(String(vb));
        return asc ? cmp : -cmp;
      });
      return createDataFrame(df.columns, zipped.map((z) => z.r), zipped.map((z) => z.idx));
    }
    if (method === 'reset_index') {
      const drop = Boolean(kw.drop);
      if (drop) return createDataFrame(df.columns, df.rows);
      const cols = ['index', ...df.columns];
      const rows = df.rows.map((r, i) => ({ index: df.index[i], ...r }));
      return createDataFrame(cols, rows);
    }
    if (method === 'round') {
      const dec = pos[0] ?? kw.decimals ?? 0;
      const factor = Math.pow(10, h.pyInt(dec));
      const rows = df.rows.map((r) => {
        const nr: Record<string, any> = {};
        df.columns.forEach((c) => {
          nr[c] = typeof r[c] === 'number' && !Number.isNaN(r[c]) ? Math.round(r[c] * factor) / factor : r[c];
        });
        return nr;
      });
      return createDataFrame(df.columns, rows, df.index);
    }
    if (['sum', 'mean', 'min', 'max', 'count'].includes(method)) {
      const vals = df.columns.map((c) => {
        if (method === 'count') return df.rows.filter((r) => !isMissingVal(r[c])).length;
        const nums = df.rows.map((r) => r[c]).filter((v) => !isMissingVal(v) && typeof v !== 'string').map(numVal);
        return reduceNumbers(nums, method);
      });
      return createSeries(vals, df.columns);
    }
    if (method === 'groupby') {
      const byCol = String(pos[0] ?? kw.by);
      if (!df.columns.includes(byCol)) throw new Error(`KeyError: '${byCol}'`);
      return { __pyType: 'GroupBy', df, by: byCol } as PdGroupBy;
    }
    throw new Error(`AttributeError: 'DataFrame' object has no attribute '${method}'`);
  }

  if (target.__pyType === 'GroupBy') {
    const gb = target as PdGroupBy;
    if (['mean', 'sum', 'min', 'max', 'count'].includes(method)) {
      return groupByAggregate(gb, method);
    }
    if (method === 'agg') {
      return groupByAggregate(gb, pos[0]);
    }
    throw new Error(`AttributeError: 'GroupBy' object has no attribute '${method}'`);
  }

  throw new Error(`AttributeError: '${target.__pyType}' object has no attribute '${method}'`);
}

export function getNumpyModule(h: EvalHelpers): Record<string, any> {
  const vstackArrays = (rawList: any[]): NdArray => {
    const list = rawList.map((x: any) =>
      x?.__pyType === 'ndarray' ? x : createNdArray(flattenNested(x).shape, flattenNested(x).data)
    );
    const cols = list[0].shape.length === 1 ? list[0].shape[0] : list[0].shape[1];
    let totalRows = 0;
    const flat: any[] = [];
    list.forEach((arr: NdArray) => {
      const r = arr.shape.length === 1 ? 1 : arr.shape[0];
      const c = arr.shape.length === 1 ? arr.shape[0] : arr.shape[1];
      if (c !== cols) throw new Error('ValueError: all input arrays must have the same number of columns');
      totalRows += r;
      flat.push(...arr.data);
    });
    return createNdArray([totalRows, cols], flat);
  };

  const hstackArrays = (rawList: any[]): NdArray => {
    const list = rawList.map((x: any) =>
      x?.__pyType === 'ndarray' ? x : createNdArray(flattenNested(x).shape, flattenNested(x).data)
    );
    if (list[0].shape.length === 1) {
      const flat = list.flatMap((a: NdArray) => a.data);
      return createNdArray([flat.length], flat);
    }
    const rows = list[0].shape[0];
    let totalCols = 0;
    list.forEach((a: NdArray) => {
      if (a.shape[0] !== rows) throw new Error('ValueError: all input arrays must have the same number of rows');
      totalCols += a.shape[1];
    });
    const flat: any[] = [];
    for (let r = 0; r < rows; r++) {
      list.forEach((a: NdArray) => {
        const c = a.shape[1];
        flat.push(...a.data.slice(r * c, (r + 1) * c));
      });
    }
    return createNdArray([rows, totalCols], flat);
  };

  return {
    __isModule: true,
    name: 'numpy',
    nan: Number.NaN,
    inf: Infinity,
    pi: Math.PI,
    e: Math.E,
    array: (..._rawArgs: any[]) => {
      throw new Error('Use callNumpyMember for kwargs support');
    },
    __callMember: (member: string, rawArgsStr: string) => {
      const { pos, posRaw, kw } = parseCallArguments(rawArgsStr, h);
      const forcedDtype = parseRequestedDtype(kw.dtype);

      if (member === 'array') {
        const flat = flattenNested(pos[0]);
        const explicitDtype = forcedDtype || parseRequestedDtype(pos[1]);
        const inferredFromRaw = !explicitDtype && hasFloatLiteralInExpr(posRaw[0] || '') ? 'float64' : undefined;
        return createNdArray(flat.shape, flat.data, explicitDtype || inferredFromRaw);
      }
      if (member === 'zeros' || member === 'ones' || member === 'full') {
        const shape = parseShapeArg(pos[0] ?? kw.shape);
        const total = shape.reduce((a, b) => a * b, 1);
        const fill = member === 'zeros' ? 0 : member === 'ones' ? 1 : pos[1];
        const dt = forcedDtype || (member === 'full' ? inferDtype([fill]) : 'float64');
        return createNdArray(shape, Array(total).fill(fill), dt);
      }
      if (member === 'eye') {
        const n = h.pyInt(pos[0]);
        const m = pos[1] !== undefined && !parseRequestedDtype(pos[1]) ? h.pyInt(pos[1]) : n;
        const dt = forcedDtype || 'float64';
        const out = Array(n * m).fill(0);
        for (let i = 0; i < Math.min(n, m); i++) out[i * m + i] = 1;
        return createNdArray([n, m], out, dt);
      }
      if (member === 'arange') {
        let start = 0, stop = 0, step = 1;
        if (pos.length === 1) {
          stop = Number(pos[0]);
        } else if (pos.length === 2) {
          start = Number(pos[0]);
          stop = Number(pos[1]);
        } else {
          start = Number(pos[0]);
          stop = Number(pos[1]);
          step = Number(pos[2]);
        }
        if (step === 0) throw new Error('ValueError: step must not be zero');
        const out: number[] = [];
        const allInt = [start, stop, step].every((x) => Number.isInteger(x));
        if (step > 0) {
          for (let v = start; v < stop - 1e-12; v += step) {
            out.push(allInt ? Math.round(v) : Number(v.toFixed(12)));
            if (out.length >= 2000) break;
          }
        } else {
          for (let v = start; v > stop + 1e-12; v += step) {
            out.push(allInt ? Math.round(v) : Number(v.toFixed(12)));
            if (out.length >= 2000) break;
          }
        }
        return createNdArray([out.length], out, forcedDtype || (allInt ? 'int64' : 'float64'));
      }
      if (member === 'linspace') {
        const start = Number(pos[0]);
        const stop = Number(pos[1]);
        const num = pos[2] !== undefined ? h.pyInt(pos[2]) : h.pyInt(kw.num ?? 50);
        if (num <= 0) return createNdArray([0], [], 'float64');
        if (num === 1) return createNdArray([1], [start], 'float64');
        const out: number[] = [];
        for (let i = 0; i < num; i++) {
          const val = start + ((stop - start) * i) / (num - 1);
          out.push(Number(val.toFixed(12)));
        }
        return createNdArray([out.length], out, forcedDtype || 'float64');
      }
      if (member === 'dot' || member === 'matmul') {
        const a = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data);
        const b = pos[1]?.__pyType === 'ndarray' ? pos[1] : createNdArray(flattenNested(pos[1]).shape, flattenNested(pos[1]).data);
        return matMulNd(a, b);
      }
      if (member === 'where') {
        const cond = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data, 'bool');
        if (pos.length !== 3) throw new Error('ValueError: np.where requires 3 arguments (cond, x, y)');
        const xArr = pos[1]?.__pyType === 'ndarray' ? pos[1] : null;
        const yArr = pos[2]?.__pyType === 'ndarray' ? pos[2] : null;
        const out = cond.data.map((c: any, i: number) => (c ? (xArr ? xArr.data[i] : pos[1]) : yArr ? yArr.data[i] : pos[2]));
        const outDtype: NdDtype | undefined =
          xArr?.dtype === 'float64' ||
          yArr?.dtype === 'float64' ||
          (typeof pos[1] === 'number' && !Number.isInteger(pos[1])) ||
          (typeof pos[2] === 'number' && !Number.isInteger(pos[2])) ||
          hasFloatLiteralInExpr(posRaw[1] || '') ||
          hasFloatLiteralInExpr(posRaw[2] || '')
            ? 'float64'
            : undefined;
        return createNdArray(cond.shape, out, outDtype);
      }
      if (['sum', 'mean', 'min', 'max', 'std', 'var', 'argmax', 'argmin'].includes(member)) {
        const arr = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data);
        const axis = kw.axis !== undefined ? kw.axis : pos[1];
        const keepdims = Boolean(kw.keepdims);
        return reduceNdArray(arr, member, axis === undefined || axis === null ? null : h.pyInt(axis), keepdims);
      }
      if (member === 'zeros_like' || member === 'ones_like') {
        const ref = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data);
        const fill = member === 'zeros_like' ? 0 : 1;
        return createNdArray([...ref.shape], Array(ref.data.length).fill(fill), forcedDtype || ref.dtype);
      }
      if (member === 'pad') {
        const arr = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data);
        const mode = kw.mode !== undefined ? String(kw.mode) : 'constant';
        if (mode !== 'constant') {
          throw new Error(`ValueError: Unsupported pad mode '${mode}'`);
        }
        const cVal = kw.constant_values !== undefined ? unwrapConstantScalar(kw.constant_values) : 0;
        const outDtype: NdDtype = !Number.isInteger(cVal) ? 'float64' : arr.dtype;
        const rawPad = pos[1];
        const parsePair = (p: any): [number, number] => {
          if (Array.isArray(p)) {
            const a = Math.max(0, h.pyInt(p[0]));
            const b = p.length > 1 ? Math.max(0, h.pyInt(p[1])) : a;
            return [a, b];
          }
          const v = Math.max(0, h.pyInt(p));
          return [v, v];
        };
        if (arr.shape.length === 1) {
          const [pl, pr] = parsePair(rawPad);
          const out = [...Array(pl).fill(cVal), ...arr.data, ...Array(pr).fill(cVal)];
          return createNdArray([out.length], out, outDtype);
        }
        if (arr.shape.length === 2) {
          let top = 0, bot = 0, left = 0, right = 0;
          if (Array.isArray(rawPad) && Array.isArray(rawPad[0])) {
            [top, bot] = parsePair(rawPad[0]);
            [left, right] = parsePair(rawPad[1] ?? rawPad[0]);
          } else if (Array.isArray(rawPad)) {
            [top, bot] = parsePair(rawPad);
            [left, right] = [top, bot];
          } else {
            const v = Math.max(0, h.pyInt(rawPad));
            top = bot = left = right = v;
          }
          const [rows, cols] = arr.shape;
          const newR = rows + top + bot;
          const newC = cols + left + right;
          const out = Array(newR * newC).fill(cVal);
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              out[(r + top) * newC + (c + left)] = arr.data[r * cols + c];
            }
          }
          return createNdArray([newR, newC], out, outDtype);
        }
        throw new Error('ValueError: np.pad supports 1D or 2D arrays');
      }
      if (member === 'sqrt' || member === 'exp' || member === 'log' || member === 'abs' || member === 'tanh' || member === 'sign' || member === 'isnan') {
        const fn = (x: number) =>
          member === 'sqrt'
            ? Math.sqrt(x)
            : member === 'exp'
            ? Math.exp(x)
            : member === 'log'
            ? Math.log(x)
            : member === 'abs'
            ? Math.abs(x)
            : member === 'tanh'
            ? Math.tanh(x)
            : member === 'sign'
            ? Math.sign(x)
            : Number.isNaN(x);
        const v = pos[0];
        if (v && v.__pyType === 'ndarray') {
          return createNdArray(v.shape, v.data.map((el: any) => fn(numVal(el))), member === 'isnan' ? 'bool' : member === 'abs' || member === 'sign' ? v.dtype : 'float64');
        }
        return fn(numVal(v));
      }
      if (member === 'power') {
        const a = pos[0];
        const b = pos[1];
        if (a && a.__pyType === 'ndarray') {
          const expArr = b?.__pyType === 'ndarray' ? b : null;
          return createNdArray(
            a.shape,
            a.data.map((el: any, idx: number) => Math.pow(numVal(el), numVal(expArr ? expArr.data[idx] : b))),
            a.dtype === 'float64' || (expArr && expArr.dtype === 'float64') ? 'float64' : a.dtype
          );
        }
        return Math.pow(numVal(a), numVal(b));
      }
      if (member === 'round') {
        const v = pos[0];
        const dec = pos[1] !== undefined ? h.pyInt(pos[1]) : h.pyInt(kw.decimals ?? 0);
        const factor = Math.pow(10, dec);
        if (v && v.__pyType === 'ndarray') {
          return createNdArray(v.shape, v.data.map((el: any) => Math.round(numVal(el) * factor) / factor), v.dtype);
        }
        return Math.round(numVal(v) * factor) / factor;
      }
      if (member === 'clip') {
        const v = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data);
        const lo = Number(pos[1] ?? kw.a_min ?? -Infinity);
        const hi = Number(pos[2] ?? kw.a_max ?? Infinity);
        const outDtype: NdDtype =
          v.dtype === 'float64' ||
          (Number.isFinite(lo) && !Number.isInteger(lo)) ||
          (Number.isFinite(hi) && !Number.isInteger(hi))
            ? 'float64'
            : v.dtype;
        return createNdArray(v.shape, v.data.map((el: any) => Math.min(hi, Math.max(lo, numVal(el)))), outDtype);
      }
      if (member === 'maximum' || member === 'minimum') {
        const op = member === 'maximum' ? Math.max : Math.min;
        const a = pos[0];
        const b = pos[1];
        if ((a && a.__pyType === 'ndarray') || (b && b.__pyType === 'ndarray')) {
          const ndA = a?.__pyType === 'ndarray' ? a : createNdArray([1], [a]);
          const ndB = b?.__pyType === 'ndarray' ? b : createNdArray([1], [b]);
          const outDtype: NdDtype | undefined = ndA.dtype === 'float64' || ndB.dtype === 'float64' ? 'float64' : undefined;
          if (ndA.shape.length === 1 && ndA.data.length === 1) {
            return createNdArray(ndB.shape, ndB.data.map((x: any) => op(numVal(ndA.data[0]), numVal(x))), outDtype);
          }
          if (ndB.shape.length === 1 && ndB.data.length === 1) {
            return createNdArray(ndA.shape, ndA.data.map((x: any) => op(numVal(x), numVal(ndB.data[0]))), outDtype);
          }
          return createNdArray(ndA.shape, ndA.data.map((x: any, i: number) => op(numVal(x), numVal(ndB.data[i]))), outDtype);
        }
        return op(numVal(a), numVal(b));
      }
      if (member === 'sort' || member === 'argsort') {
        const v = pos[0]?.__pyType === 'ndarray' ? pos[0] : createNdArray(flattenNested(pos[0]).shape, flattenNested(pos[0]).data);
        const indexed = v.data.map((el: any, idx: number) => ({ el: numVal(el), idx }));
        indexed.sort((a: { el: number; idx: number }, b: { el: number; idx: number }) => a.el - b.el);
        return member === 'sort'
          ? createNdArray(v.shape, indexed.map((x: { el: number }) => x.el), v.dtype)
          : createNdArray(v.shape, indexed.map((x: { idx: number }) => x.idx), 'int64');
      }
      if (member === 'vstack') {
        return vstackArrays(Array.isArray(pos[0]) ? pos[0] : pos);
      }
      if (member === 'hstack') {
        return hstackArrays(Array.isArray(pos[0]) ? pos[0] : pos);
      }
      if (member === 'concatenate') {
        const list = Array.isArray(pos[0]) ? pos[0] : [pos[0]];
        const axis = kw.axis !== undefined ? h.pyInt(kw.axis) : pos[1] !== undefined ? h.pyInt(pos[1]) : 0;
        if (list[0]?.__pyType === 'ndarray' && list[0].shape.length === 1 && axis === 0) {
          return hstackArrays(list);
        }
        return axis === 1 ? hstackArrays(list) : vstackArrays(list);
      }
      throw new Error(`AttributeError: module 'numpy' has no attribute '${member}'`);
    },
  };
}

export function getPandasModule(h: EvalHelpers): Record<string, any> {
  return {
    __isModule: true,
    name: 'pandas',
    __callMember: (member: string, rawArgsStr: string) => {
      const { pos, kw } = parseCallArguments(rawArgsStr, h);

      if (member === 'read_csv') {
        const rawPath = pos[0] ?? kw.filepath_or_buffer;
        if (typeof rawPath !== 'string' || !rawPath.trim()) {
          throw new Error('ValueError: Invalid file path for pd.read_csv()');
        }
        if (!h.readVfsFile) {
          throw new Error(`FileNotFoundError: [Errno 2] No such file or directory: '${rawPath}'`);
        }
        const csvText = h.readVfsFile(rawPath);
        const { headers, rows } = parseCsvRows(csvText);
        if (headers.length === 0) {
          throw new Error('ValueError: No columns to parse from file');
        }
        const parseCell = (raw: string): any => {
          const t = raw.trim();
          if (t === '' || t === 'NaN' || t === 'nan' || t === 'null' || t === 'None') {
            return Number.NaN;
          }
          if (t === 'True') return true;
          if (t === 'False') return false;
          if (/^-?\d+(?:\.\d+)?$/.test(t)) return Number(t);
          return t;
        };
        const rowObjs = rows.map((cells) => {
          const obj: Record<string, any> = {};
          headers.forEach((col, cIdx) => {
            obj[col] = parseCell(cells[cIdx] ?? '');
          });
          return obj;
        });
        return createDataFrame(headers, rowObjs);
      }

      if (member === 'Series') {
        const raw = pos[0];
        if (raw && typeof raw === 'object' && !Array.isArray(raw) && !isPyDataObj(raw)) {
          const keys = Object.keys(raw);
          return createSeries(keys.map((k) => raw[k]), keys, kw.name ?? null);
        }
        const vals = toFlatJsArray(raw);
        return createSeries(vals, pos[1] ?? kw.index, kw.name ?? null);
      }

      if (member === 'DataFrame') {
        const raw = pos[0];
        const customIdx = kw.index ? toFlatJsArray(kw.index) : undefined;
        if (raw && typeof raw === 'object' && !Array.isArray(raw) && !isPyDataObj(raw)) {
          const cols = Object.keys(raw);
          const colArrays: Record<string, any[]> = {};
          let rowCount = customIdx ? customIdx.length : 0;
          for (const c of cols) {
            const v = raw[c];
            if (isNestedSeq(v)) {
              colArrays[c] = toFlatJsArray(v);
              rowCount = Math.max(rowCount, colArrays[c].length);
            } else {
              colArrays[c] = [];
            }
          }
          const rows: Record<string, any>[] = [];
          for (let i = 0; i < rowCount; i++) {
            const r: Record<string, any> = {};
            for (const c of cols) {
              r[c] = colArrays[c].length > 0 ? colArrays[c][i] : raw[c];
            }
            rows.push(r);
          }
          return createDataFrame(cols, rows, customIdx);
        }
        if (Array.isArray(raw) && raw.length > 0 && typeof raw[0] === 'object' && !Array.isArray(raw[0])) {
          const cols = Array.from(new Set(raw.flatMap((r: any) => Object.keys(r))));
          return createDataFrame(cols, raw, customIdx);
        }
        throw new Error('ValueError: DataFrame constructor requires a dict of columns or list of dicts');
      }

      if (member === 'concat') {
        const dfs = (pos[0] as PdDataFrame[]) || [];
        const axis = kw.axis !== undefined ? h.pyInt(kw.axis) : 0;
        const ignoreIdx = Boolean(kw.ignore_index);
        if (dfs.length === 0) throw new Error('ValueError: No objects to concatenate');
        if (axis === 0) {
          const cols = Array.from(new Set(dfs.flatMap((d) => d.columns)));
          const rows: Record<string, any>[] = [];
          const idx: any[] = [];
          dfs.forEach((d) => {
            d.rows.forEach((r, i) => {
              const nr: Record<string, any> = {};
              cols.forEach((c) => {
                nr[c] = Object.prototype.hasOwnProperty.call(r, c) ? r[c] : Number.NaN;
              });
              rows.push(nr);
              idx.push(d.index[i]);
            });
          });
          return createDataFrame(cols, rows, ignoreIdx ? undefined : idx);
        } else {
          const cols = dfs.flatMap((d) => d.columns);
          const maxRows = Math.max(...dfs.map((d) => d.rows.length));
          const rows: Record<string, any>[] = [];
          for (let i = 0; i < maxRows; i++) {
            const nr: Record<string, any> = {};
            dfs.forEach((d) => {
              d.columns.forEach((c) => {
                nr[c] = i < d.rows.length ? d.rows[i][c] : Number.NaN;
              });
            });
            rows.push(nr);
          }
          return createDataFrame(cols, rows);
        }
      }

      if (member === 'merge') {
        const left = (pos[0] ?? kw.left) as PdDataFrame;
        const right = (pos[1] ?? kw.right) as PdDataFrame;
        const onKey = String(kw.on ?? pos[2]);
        const how = String(kw.how ?? 'inner');
        const rightCols = right.columns.filter((c) => c !== onKey);
        const outCols = [...left.columns, ...rightCols];
        const outRows: Record<string, any>[] = [];
        for (const lr of left.rows) {
          const matches = right.rows.filter((rr) => h.pyEquals(lr[onKey], rr[onKey]));
          if (matches.length > 0) {
            for (const rr of matches) {
              const merged: Record<string, any> = { ...lr };
              rightCols.forEach((c) => {
                merged[c] = rr[c];
              });
              outRows.push(merged);
            }
          } else if (how === 'left') {
            const merged: Record<string, any> = { ...lr };
            rightCols.forEach((c) => {
              merged[c] = Number.NaN;
            });
            outRows.push(merged);
          }
        }
        return createDataFrame(outCols, outRows);
      }

      if (member === 'get_dummies') {
        const df = pos[0] as PdDataFrame;
        const targetCols: string[] = kw.columns
          ? kw.columns.map(String)
          : df.columns.filter((c) => df.rows.some((r) => typeof r[c] === 'string'));
        const asInt = parseRequestedDtype(kw.dtype) === 'int64';
        const passCols = df.columns.filter((c) => !targetCols.includes(c));
        const dummySpecs: Array<{ outCol: string; srcCol: string; val: any }> = [];
        for (const tc of targetCols) {
          const uniq = Array.from(new Set(df.rows.map((r) => r[tc]))).sort((a, b) =>
            String(a).localeCompare(String(b))
          );
          for (const u of uniq) {
            dummySpecs.push({ outCol: `${tc}_${u}`, srcCol: tc, val: u });
          }
        }
        const outCols = [...passCols, ...dummySpecs.map((s) => s.outCol)];
        const outRows = df.rows.map((r) => {
          const nr: Record<string, any> = {};
          passCols.forEach((c) => {
            nr[c] = r[c];
          });
          dummySpecs.forEach((s) => {
            const hit = h.pyEquals(r[s.srcCol], s.val);
            nr[s.outCol] = asInt ? (hit ? 1 : 0) : hit;
          });
          return nr;
        });
        return createDataFrame(outCols, outRows, df.index);
      }

      throw new Error(`AttributeError: module 'pandas' has no attribute '${member}'`);
    },
  };
}

export function extractInspectorItems(scope: Record<string, any> | undefined): PyDataInspectorItem[] {
  if (!scope) return [];
  const items: PyDataInspectorItem[] = [];
  for (const [name, val] of Object.entries(scope)) {
    if (!val || typeof val !== 'object') continue;
    if (val.__pyType === 'DataFrame') {
      const df = val as PdDataFrame;
      items.push({
        name,
        kind: 'DataFrame',
        shapeLabel: `(${df.rows.length}, ${df.columns.length})`,
        columns: df.columns,
        index: df.index.slice(0, 12).map(String),
        rows: df.rows.slice(0, 12).map((r) => df.columns.map((c) => formatSeriesColVal(r[c]))),
        previewText: formatPyDataObject(df),
      });
    } else if (val.__pyType === 'Series') {
      const s = val as PdSeries;
      items.push({
        name,
        kind: 'Series',
        shapeLabel: `(${s.data.length},)`,
        dtypeLabel: s.dtype,
        columns: [s.name || name],
        index: s.index.slice(0, 12).map(String),
        rows: s.data.slice(0, 12).map((v) => [formatSeriesColVal(v)]),
        flatNumbers: s.data.every((v) => typeof v === 'number' && !Number.isNaN(v)) ? [...s.data] : undefined,
        previewText: formatPyDataObject(s),
      });
    } else if (val.__pyType === 'ndarray') {
      const nd = val as NdArray;
      const numOnly = nd.data.length > 0 && nd.data.length <= 40 && nd.data.every((v) => typeof v === 'number' && !Number.isNaN(v));
      let rows: string[][] | undefined;
      let matrix2d: number[][] | undefined;
      let matrix2dTruncated = false;
      if (nd.shape.length === 2) {
        const [rCount, cCount] = nd.shape;
        rows = [];
        const allFinite2d = nd.data.length > 0 && nd.data.every((v) => typeof v === 'number' && Number.isFinite(v));
        if (allFinite2d) {
          matrix2d = [];
          matrix2dTruncated = rCount > 8 || cCount > 8;
        }
        for (let r = 0; r < Math.min(8, rCount); r++) {
          const slice = nd.data.slice(r * cCount, Math.min(cCount, 8) + r * cCount);
          rows.push(slice.map((x) => formatScalarNum(x, nd.dtype)));
          if (matrix2d) matrix2d.push(slice.map(Number));
        }
      } else if (nd.shape.length === 1) {
        rows = [nd.data.slice(0, 12).map((x) => formatScalarNum(x, nd.dtype))];
      }
      items.push({
        name,
        kind: 'ndarray',
        shapeLabel: `(${nd.shape.join(', ')})`,
        dtypeLabel: nd.dtype,
        rows,
        matrix2d,
        matrix2dTruncated: matrix2dTruncated || undefined,
        flatNumbers: numOnly ? nd.data.map(Number) : undefined,
        previewText: formatPyDataObject(nd),
      });
    }
  }
  return items;
}
