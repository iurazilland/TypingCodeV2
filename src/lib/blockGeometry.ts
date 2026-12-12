export type BlockType =
  // 시작
  | 'start'
  // 함수
  | 'print'
  | 'input'
  | 'len'
  | 'int'
  | 'float'
  | 'str'
  | 'type'
  | 'round'
  | 'abs'
  | 'sum'
  | 'min'
  | 'max'
  | 'open'
  | 'math'
  | 'range'
  | 'map'
  | 'sorted'
  | 'bool'
  | 'iter'
  | 'enumerate'
  | 'zip'
  | 'all'
  | 'any'
  | 'reversed'
  | 'ord'
  | 'chr'
  | 'isinstance'
  | 'def'
  | 'return'
  | 'call'
  | 'class'
  // 메서드
  | 'method'
  // 반복 (루프)
  | 'for_range'
  | 'for_in'
  | 'while'
  | 'break'
  | 'continue'
  | 'pass'
  // 논리 (조건) 및 예외 처리
  | 'if'
  | 'elif'
  | 'else'
  | 'try'
  | 'except'
  | 'finally'
  | 'raise'
  // 변수 / 자료형
  | 'variable'
  | 'list'
  | 'tuple'
  | 'set'
  | 'dict'
  | 'del'
  // 주석
  | 'comment'
  // Web HTML / Tailwind
  | 'html_doctype'
  | 'html_comment'
  | 'html_tag'
  | 'html_container'
  | 'html_text'
  // Web CSS / Responsive
  | 'css_comment'
  | 'css_rule'
  | 'css_decl'
  | 'css_stmt'
  // JavaScript
  | 'js_comment'
  | 'js_log'
  | 'js_var'
  | 'js_assign'
  | 'js_if'
  | 'js_for'
  | 'js_while'
  | 'js_func'
  | 'js_return'
  | 'js_stmt'
  // C Language
  | 'c_include'
  | 'c_comment'
  | 'c_main'
  | 'c_printf'
  | 'c_scanf'
  | 'c_var'
  | 'c_assign'
  | 'c_if'
  | 'c_for'
  | 'c_while'
  | 'c_func'
  | 'c_return'
  | 'c_stmt';

export interface DictPair {
  key: string;
  value: string;
}

export interface IfBranch {
  id: string;
  kind: 'if' | 'elif' | 'else' | 'try' | 'except' | 'finally';
  condition?: string;
  targetCondition?: string;
  innerBlocks: CanvasBlock[];
}

export type AssignOperator = '=' | '+=' | '-=' | '*=' | '/=' | '//=' | '%=' | '**=';

export interface CanvasBlock {
  id: string;
  type: BlockType;
  varName?: string;
  targetVarName?: string;
  indexExpr?: string;
  targetIndexExpr?: string;
  isVarRef?: boolean;
  assignOp?: AssignOperator;
  targetAssignOp?: AssignOperator;
  content?: string;
  targetContent?: string;
  items?: string[];
  targetItems?: string[];
  dictPairs?: DictPair[];
  targetDictPairs?: DictPair[];
  isIfElse?: boolean;
  hasSep?: boolean;
  sepVal?: string;
  targetSepVal?: string;
  hasEnd?: boolean;
  endVal?: string;
  targetEndVal?: string;
  methodName?: string;
  attachedMethodId?: string;
  attachedToBlockId?: string;
  argBlock?: CanvasBlock;
  innerBlocks?: CanvasBlock[];
  branches?: IfBranch[];
  x: number;
  y: number;
  nextBlockId?: string;
  prevBlockId?: string;
  zIndex?: number;
}

// Single source of truth for block geometry. Every outline, connector and snap
// distance is derived from these values, so blocks always line up exactly.
export const BLOCK_GEOMETRY = {
  CORNER: 4,                // Outer corner radius (square where blocks connect)
  NOTCH_X: 12,              // Block left edge -> start of top notch / bottom tab
  NOTCH_SCALE: 0.75,        // Vertical connector size: 27 x 6 px
  METHOD_NOTCH_SCALE: 0.5,  // Horizontal (method) connector size: 18 x 4 px
  SPINE_WIDTH: 16,          // Left column of C/E blocks

  STATEMENT_HEIGHT: 38,
  MIN_STATEMENT_WIDTH: 64,
  MIN_SLOT_WIDTH: 28,
  ARM_HEIGHT: 38,
  CLOSING_ARM_HEIGHT: 24,
  EMPTY_MOUTH_HEIGHT: 24,
  SLOT_HEIGHT: 26,

  // Snapping (distance between connection points, px; about one block height, like Scratch)
  SNAP_RADIUS: 40,
  SNAP_STICKY_EXTRA: 16,    // keep the current target a little beyond its radius...
  SNAP_PREFERENCE: 10,      // ...unless another target is at least this much closer
};

// Where a dragged block will connect. Rendered as an insertion marker inside the target.
export interface SnapTarget {
  type: 'below' | 'above' | 'mouth' | 'method_right' | 'arg_slot';
  targetBlockId: string;
  branchId?: string;
  insertIndex?: number;
}

export const BLOCK_THEMES: Record<string, { bg: string; shadow: string; border: string }> = {
  // 0. 시작 블록 (선명한 시그널 그린)
  start: { bg: '#16a34a', shadow: '#15803d', border: '#4ade80' },

  // 1. 내장 함수 (로얄 블루 통일)
  print: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  input: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  len: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  int: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  float: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  str: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  type: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  round: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  abs: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  sum: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  min: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  max: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  math: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  range: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  map: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  sorted: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  bool: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  iter: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  enumerate: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  zip: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  all: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  any: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  reversed: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  ord: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  chr: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  isinstance: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  open: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },

  // 1-2. 메서드 체이닝 (인디고 블루)
  method: { bg: '#4f46e5', shadow: '#3730a3', border: '#818cf8' },

  // 2. 클래스 / 사용자 정의 함수 (함수=바이올렛, 클래스=시안)
  def: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  return: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  call: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  class: { bg: '#0891b2', shadow: '#0e7490', border: '#22d3ee' },

  // 3. 제어 - 반복 및 루프 탈출 (딥 틸 통일)
  for_range: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  for_in: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  while: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  break: { bg: '#0f766e', shadow: '#115e59', border: '#14b8a6' },
  continue: { bg: '#0f766e', shadow: '#115e59', border: '#14b8a6' },
  pass: { bg: '#b45309', shadow: '#92400e', border: '#fbbf24' },

  // 3. 제어 - 조건 (앰버 골드 통일)
  if: { bg: '#d97706', shadow: '#b45309', border: '#fbbf24' },
  elif: { bg: '#d97706', shadow: '#b45309', border: '#fbbf24' },
  else: { bg: '#d97706', shadow: '#b45309', border: '#fbbf24' },

  // 3. 제어 - 예외 처리 (로즈 크림슨 통일)
  try: { bg: '#e11d48', shadow: '#9f1239', border: '#fb7185' },
  except: { bg: '#e11d48', shadow: '#9f1239', border: '#fb7185' },
  finally: { bg: '#e11d48', shadow: '#9f1239', border: '#fb7185' },
  raise: { bg: '#e11d48', shadow: '#9f1239', border: '#fb7185' },

  // 4. 변수 / 자료형 (오렌지 · 웜 코랄 톤온톤 통일)
  variable: { bg: '#ea580c', shadow: '#9a3412', border: '#fb923c' },
  list: { bg: '#c2410c', shadow: '#7c2d12', border: '#f97316' },
  tuple: { bg: '#c2410c', shadow: '#7c2d12', border: '#f97316' },
  set: { bg: '#c2410c', shadow: '#7c2d12', border: '#f97316' },
  dict: { bg: '#c2410c', shadow: '#7c2d12', border: '#f97316' },
  del: { bg: '#dc2626', shadow: '#991b1b', border: '#f87171' },

  // 5. 주석 (슬레이트 다크)
  comment: { bg: '#334155', shadow: '#1e293b', border: '#64748b' },

  // 6. Web HTML / Tailwind 블록
  html_doctype: { bg: '#059669', shadow: '#065f46', border: '#34d399' },
  html_comment: { bg: '#334155', shadow: '#1e293b', border: '#64748b' },
  html_tag: { bg: '#ea580c', shadow: '#9a3412', border: '#fb923c' },
  html_container: { bg: '#d97706', shadow: '#92400e', border: '#fbbf24' },
  html_text: { bg: '#0891b2', shadow: '#0e7490', border: '#22d3ee' },

  // 7. Web CSS / Responsive 블록
  css_comment: { bg: '#334155', shadow: '#1e293b', border: '#64748b' },
  css_rule: { bg: '#4f46e5', shadow: '#3730a3', border: '#818cf8' },
  css_decl: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  css_stmt: { bg: '#0891b2', shadow: '#0e7490', border: '#22d3ee' },

  // 8. JavaScript 블록
  js_comment: { bg: '#334155', shadow: '#1e293b', border: '#64748b' },
  js_log: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  js_var: { bg: '#ca8a04', shadow: '#854d0e', border: '#facc15' },
  js_assign: { bg: '#d97706', shadow: '#92400e', border: '#fbbf24' },
  js_if: { bg: '#ea580c', shadow: '#9a3412', border: '#fb923c' },
  js_for: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  js_while: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  js_func: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  js_return: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  js_stmt: { bg: '#0891b2', shadow: '#0e7490', border: '#22d3ee' },

  // 9. C Language 블록
  c_include: { bg: '#059669', shadow: '#065f46', border: '#34d399' },
  c_comment: { bg: '#334155', shadow: '#1e293b', border: '#64748b' },
  c_main: { bg: '#0284c7', shadow: '#0369a1', border: '#38bdf8' },
  c_printf: { bg: '#2563eb', shadow: '#1d4ed8', border: '#60a5fa' },
  c_scanf: { bg: '#4f46e5', shadow: '#3730a3', border: '#818cf8' },
  c_var: { bg: '#ca8a04', shadow: '#854d0e', border: '#facc15' },
  c_assign: { bg: '#d97706', shadow: '#92400e', border: '#fbbf24' },
  c_if: { bg: '#ea580c', shadow: '#9a3412', border: '#fb923c' },
  c_for: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  c_while: { bg: '#0d9488', shadow: '#0f766e', border: '#2dd4bf' },
  c_func: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  c_return: { bg: '#7c3aed', shadow: '#5b21b6', border: '#a78bfa' },
  c_stmt: { bg: '#0891b2', shadow: '#0e7490', border: '#22d3ee' },
};

