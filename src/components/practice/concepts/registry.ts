export type MascotMood = 'happy' | 'neutral' | 'tired';

export interface ConceptSceneState {
  bgColor: string;
  mascot?: {
    mood: MascotMood;
    badge?: string;
    badgeBg?: string;
    /** Top-center comic speech bubble spoken by the mascot */
    speech?: string;
  };
  transition?: 'diag' | 'iris';
  irisColor?: string;
}

export type ConceptId =
  | 'print'
  | 'sep_end'
  | 'variable'
  | 'input'
  | 'data_type'
  | 'boolean'
  | 'if_stmt'
  | 'for_loop'
  | 'while_loop'
  | 'list_basic'
  | 'string_index'
  // Python Basic expanded 25 concepts
  | 'logic_ops'
  | 'nested_for'
  | 'list_slicing'
  | 'f_string'
  | 'str_split'
  | 'tuple_unpack'
  | 'dict_basic'
  | 'set_basic'
  | 'list_2d'
  | 'list_copy'
  | 'func_def'
  | 'func_return'
  | 'var_scope'
  | 'set_ops'
  | 'list_comp'
  | 'class_basic'
  | 'class_init'
  | 'try_except'
  | 'class_inherit'
  | 'try_else_finally'
  | 'str_join'
  | 'fstring_spec'
  | 'builtin_map'
  | 'builtin_zip'
  | 'args_lambda'
  // Web HTML5 6 concepts
  | 'html_heading'
  | 'html_div_span'
  | 'html_table'
  | 'html_table_span'
  | 'html_form'
  | 'html_semantic';

export interface ConceptConfig {
  id: ConceptId;
  titleKo: string;
  titleEn: string;
  badge: string;
  /** Duration in ms for each of the 4 scenes */
  sceneDurations: [number, number, number, number];
}

export const CONCEPT_REGISTRY: Record<ConceptId, ConceptConfig> = {
  print: {
    id: 'print',
    titleKo: 'print() 출력',
    titleEn: 'print() Output',
    badge: 'print()',
    // 2.0s title + 4.8s alone(?) + 4.8s wrap print(✓) + 5.2s text & number(★) = 16.8s
    sceneDurations: [2000, 4800, 4800, 5200],
  },
  sep_end: {
    id: 'sep_end',
    titleKo: 'sep / end 옵션',
    titleEn: 'sep & end Options',
    badge: 'sep / end',
    // 2.0s title + 5.0s sep typing + 5.0s end typing + 5.0s summary = 17.0s
    sceneDurations: [2000, 5000, 5000, 5000],
  },
  variable: {
    id: 'variable',
    titleKo: '변수 할당과 사용',
    titleEn: 'Variables & Assignment',
    badge: 'x = 10',
    // 2.0s title + 5.0s store into box + 5.0s use in print() + 5.0s summary = 17.0s
    sceneDurations: [2000, 5000, 5000, 5000],
  },
  input: {
    id: 'input',
    titleKo: 'input() 사용자 입력',
    titleEn: 'User Input with input()',
    badge: 'input()',
    // 2.0s title + 4.8s terminal typing + 4.8s typing & output + 4.8s str summary = 16.4s
    sceneDurations: [2000, 4800, 4800, 4800],
  },
  data_type: {
    id: 'data_type',
    titleKo: '자료형과 형변환',
    titleEn: 'Data Types & Casting',
    badge: 'int / str / float',
    // 2.0s title + 5.0s number -> binary + 6.4s str/float -> type -> binary + 5.0s giant int/str/float = 18.4s
    sceneDurations: [2000, 5000, 6400, 5000],
  },
  boolean: {
    id: 'boolean',
    titleKo: '불리언 (True / False)',
    titleEn: 'Booleans (True / False)',
    badge: 'True / False',
    // 2.0s title + 5.0s True/False cards + 5.6s == comparison -> True/False + 5.2s store in variables = 17.8s
    sceneDurations: [2000, 5000, 5600, 5200],
  },
  if_stmt: {
    id: 'if_stmt',
    titleKo: 'if 조건문과 들여쓰기',
    titleEn: 'if Statements & Indentation',
    badge: 'if :',
    // 2.0s title + 5.2s True runs + 5.2s False skips + 5.6s colon & 4-space indent = 18.0s
    sceneDurations: [2000, 5200, 5200, 5600],
  },
  for_loop: {
    id: 'for_loop',
    titleKo: 'for 반복문과 range()',
    titleEn: 'for Loops & range()',
    badge: 'for / range()',
    // 2.0s title + 6.6s 5-line manual typing + 5.6s 2-line for loop + 6.4s range(5) -> i arrow = 20.6s
    sceneDurations: [2000, 6600, 5600, 6400],
  },
  while_loop: {
    id: 'while_loop',
    titleKo: 'while 조건 반복문',
    titleEn: 'while Conditional Loops',
    badge: 'while :',
    // 2.0s title + 6.4s True repeats / False stops + 5.6s while True -> infinite loop + 5.4s summary = 19.4s
    sceneDurations: [2000, 6400, 5600, 5400],
  },
  list_basic: {
    id: 'list_basic',
    titleKo: '리스트([ ])와 인덱싱',
    titleEn: 'Lists ([ ]) & Indexing',
    badge: 'list / [ ]',
    // 2.0s title + 4.6s 4 separate boxes piling up + 5.6s long connected list box + 5.2s [0]/[1]/[2] lookup = 17.4s
    sceneDurations: [2000, 4600, 5600, 5200],
  },
  string_index: {
    id: 'string_index',
    titleKo: '문자열 인덱싱과 불변성',
    titleEn: 'String Indexing & Immutability',
    badge: 'str / s[0]',
    // 2.0s title + 5.0s string splits into indexed character cells + 5.6s positive/negative index lookup + 5.2s immutability
    sceneDurations: [2000, 5000, 5600, 5200],
  },
  // --- Python Basic 25 expanded live concepts ---
  logic_ops: {
    id: 'logic_ops',
    titleKo: '논리 연산자 (and / or)',
    titleEn: 'Logical Operators (and / or)',
    badge: 'and / or',
    sceneDurations: [2000, 5400, 5400, 5400],
  },
  nested_for: {
    id: 'nested_for',
    titleKo: '중첩 for 반복문과 2D 격자',
    titleEn: 'Nested for Loops & 2D Grid',
    badge: 'for × 2',
    sceneDurations: [2000, 5800, 5400, 5200],
  },
  list_slicing: {
    id: 'list_slicing',
    titleKo: '리스트 슬라이싱 ([a:b])',
    titleEn: 'List Slicing ([a:b])',
    badge: 'nums[a:b]',
    sceneDurations: [2000, 5600, 5400, 5200],
  },
  f_string: {
    id: 'f_string',
    titleKo: 'f-string 문자열 포맷팅',
    titleEn: 'f-string Formatting',
    badge: 'f"{x}"',
    sceneDurations: [2000, 5600, 5200, 5200],
  },
  str_split: {
    id: 'str_split',
    titleKo: '.split() 문자열 분리',
    titleEn: 'Splitting Strings with .split()',
    badge: '.split()',
    sceneDurations: [2000, 5600, 5400, 5400],
  },
  tuple_unpack: {
    id: 'tuple_unpack',
    titleKo: '튜플과 언패킹',
    titleEn: 'Tuples & Unpacking',
    badge: '(a, b)',
    sceneDurations: [2000, 5200, 5200, 5000],
  },
  dict_basic: {
    id: 'dict_basic',
    titleKo: '딕셔너리 키·값 조회',
    titleEn: 'Dictionary Key-Value Lookup',
    badge: '{k: v}',
    sceneDurations: [2000, 5200, 5200, 5400],
  },
  set_basic: {
    id: 'set_basic',
    titleKo: '집합(set)과 중복 제거',
    titleEn: 'Sets & Removing Duplicates',
    badge: 'set()',
    sceneDurations: [2000, 5400, 5200, 5000],
  },
  func_def: {
    id: 'func_def',
    titleKo: '함수 정의(def)와 호출',
    titleEn: 'Defining & Calling Functions',
    badge: 'def fn():',
    sceneDurations: [2000, 5200, 5400, 5200],
  },
  func_return: {
    id: 'func_return',
    titleKo: 'print() vs return 반환',
    titleEn: 'print() vs return Value',
    badge: 'return',
    sceneDurations: [2000, 5200, 5200, 5400],
  },
  var_scope: {
    id: 'var_scope',
    titleKo: '지역변수와 global 스코프',
    titleEn: 'Local vs Global Scope',
    badge: 'scope',
    sceneDurations: [2000, 5400, 5400, 5400],
  },
  class_basic: {
    id: 'class_basic',
    titleKo: '클래스 설계도와 인스턴스',
    titleEn: 'Classes & Instances',
    badge: 'class',
    sceneDurations: [2000, 5400, 5400, 5200],
  },
  class_init: {
    id: 'class_init',
    titleKo: '생성자 __init__과 self',
    titleEn: '__init__ Constructor & self',
    badge: '__init__',
    sceneDurations: [2000, 5600, 5600, 5400],
  },
  try_except: {
    id: 'try_except',
    titleKo: 'try - except 예외 처리',
    titleEn: 'try - except Error Handling',
    badge: 'try/except',
    sceneDurations: [2000, 5400, 5800, 5200],
  },
  list_2d: {
    id: 'list_2d',
    titleKo: '2차원 리스트와 행·열 인덱싱',
    titleEn: '2D Lists & Grid Indexing',
    badge: 'grid[r][c]',
    sceneDurations: [2000, 5200, 5200, 5600],
  },
  list_copy: {
    id: 'list_copy',
    titleKo: '리스트 참조 vs .copy() 복사',
    titleEn: 'Reference vs Shallow .copy()',
    badge: '.copy()',
    sceneDurations: [2000, 5400, 5400, 5000],
  },
  set_ops: {
    id: 'set_ops',
    titleKo: '집합 연산 (&, |, -)',
    titleEn: 'Set Operations (&, |, -)',
    badge: '& | -',
    sceneDurations: [2000, 5000, 5000, 5000],
  },
  list_comp: {
    id: 'list_comp',
    titleKo: '리스트 컴프리헨션',
    titleEn: 'List Comprehension',
    badge: '[x for x]',
    sceneDurations: [2000, 5200, 5600, 5600],
  },
  str_join: {
    id: 'str_join',
    titleKo: '.join()과 .split() 왕복',
    titleEn: '.join() & .split() Round-Trip',
    badge: '.join()',
    sceneDurations: [2000, 4800, 5000, 5200],
  },
  fstring_spec: {
    id: 'fstring_spec',
    titleKo: 'f-string 서식 지정자',
    titleEn: 'f-string Format Specifiers',
    badge: ':.2f / :,',
    sceneDurations: [2000, 4800, 4800, 5000],
  },
  builtin_map: {
    id: 'builtin_map',
    titleKo: 'map() 일괄 변환',
    titleEn: 'Batch Transform with map()',
    badge: 'map()',
    sceneDurations: [2000, 5000, 4800, 5400],
  },
  builtin_zip: {
    id: 'builtin_zip',
    titleKo: 'zip() 병렬 묶기와 dict(zip())',
    titleEn: 'Parallel Pairing with zip()',
    badge: 'zip()',
    sceneDurations: [2000, 5000, 4800, 5000],
  },
  args_lambda: {
    id: 'args_lambda',
    titleKo: '*args / **kwargs와 lambda',
    titleEn: '*args / **kwargs & lambda',
    badge: 'lambda',
    sceneDurations: [2000, 5000, 4800, 5200],
  },
  class_inherit: {
    id: 'class_inherit',
    titleKo: '클래스 상속과 super()',
    titleEn: 'Inheritance & super()',
    badge: 'super()',
    sceneDurations: [2000, 5600, 5600, 5800],
  },
  try_else_finally: {
    id: 'try_else_finally',
    titleKo: 'try - except - else - finally',
    titleEn: 'try - except - else - finally',
    badge: 'finally',
    sceneDurations: [2000, 5600, 5600, 5400],
  },
  // --- Web HTML5 6 live concepts ---
  html_heading: {
    id: 'html_heading',
    titleKo: 'HTML 제목(<h1>~<h6>)과 문단(<p>)',
    titleEn: 'HTML Headings (<h1>~<h6>) & <p>',
    badge: '<h1> / <p>',
    sceneDurations: [2000, 5000, 5200, 5200],
  },
  html_div_span: {
    id: 'html_div_span',
    titleKo: '<div> 블록 vs <span> 인라인',
    titleEn: '<div> Block vs <span> Inline',
    badge: 'div / span',
    sceneDurations: [2000, 5000, 5000, 5200],
  },
  html_table: {
    id: 'html_table',
    titleKo: '표 기본 구조 (<table>·<tr>·<th>·<td>)',
    titleEn: 'HTML Table Structure',
    badge: '<table>',
    sceneDurations: [2000, 5000, 5200, 5200],
  },
  html_table_span: {
    id: 'html_table_span',
    titleKo: '표 셀 병합 (colspan · rowspan)',
    titleEn: 'Table Cell Merging (colspan / rowspan)',
    badge: 'colspan / rowspan',
    sceneDurations: [2000, 5200, 5200, 5200],
  },
  html_form: {
    id: 'html_form',
    titleKo: '입력 폼(<form>·<input>·<label>)',
    titleEn: 'HTML Forms, Inputs & Labels',
    badge: '<form>',
    sceneDurations: [2000, 5000, 5400, 5200],
  },
  html_semantic: {
    id: 'html_semantic',
    titleKo: '시맨틱 레이아웃 (<header>·<nav>·<main>·<footer>)',
    titleEn: 'HTML5 Semantic Layout',
    badge: 'semantic',
    sceneDurations: [2000, 5000, 5400, 5200],
  },
};

export const PLANNED_CONCEPT_LEVELS: Record<string, number[]> = {
  // Python Basic: 36개 전부 라이브 구현 완료!
  'py-basic': [],
  // Python 전문 트랙
  'py-bigdata': [1, 6, 7, 8, 13, 15, 20, 21],
  'py-ai': [1, 2, 8, 9, 11, 15, 16],
  'py-deeplearning': [1, 2, 8, 11, 13, 15, 16],
  // C / JavaScript 기초
  'c-basic': [1, 9, 12, 15, 17, 24, 26, 27, 32, 34, 36, 37, 38, 42, 45],
  'js-basic': [2, 5, 9, 13, 22, 23, 28, 29, 30, 32, 34, 35, 40],
  // Web 트랙 (web-html 6개 전부 라이브 구현 완료!)
  'web-html': [],
  'web-css': [1, 6, 8, 11, 12, 17, 21, 24],
  'web-tailwind': [1, 6, 8, 11, 12],
  'web-responsive': [2, 3, 6, 11, 12, 13],
  'web-interactive': [1, 6, 9, 12, 16, 18],
};

const PLANNED_MODULE_ALIASES: Record<string, string> = {
  python: 'py-basic',
  'python-basic': 'py-basic',
  py_basic: 'py-basic',
};

export function hasPlannedConceptForLevel(moduleId: string, levelNum: number): boolean {
  const raw = (moduleId || '').trim().toLowerCase();
  const key = PLANNED_MODULE_ALIASES[raw] ?? raw;
  return Boolean(PLANNED_CONCEPT_LEVELS[key]?.includes(levelNum));
}

const PYTHON_CONCEPT_LEVEL_MAP: Record<number, ConceptId> = {
  1: 'print',
  9: 'sep_end',
  11: 'variable',
  15: 'input',
  17: 'data_type',
  21: 'boolean',
  24: 'logic_ops',
  26: 'if_stmt',
  31: 'for_loop',
  36: 'while_loop',
  39: 'nested_for',
  41: 'list_basic',
  43: 'list_slicing',
  51: 'string_index',
  54: 'f_string',
  56: 'str_split',
  58: 'tuple_unpack',
  60: 'dict_basic',
  63: 'set_basic',
  66: 'func_def',
  68: 'func_return',
  71: 'var_scope',
  73: 'class_basic',
  74: 'class_init',
  79: 'try_except',
  84: 'list_2d',
  87: 'list_copy',
  90: 'set_ops',
  92: 'list_comp',
  96: 'str_join',
  99: 'fstring_spec',
  103: 'builtin_map',
  105: 'builtin_zip',
  107: 'args_lambda',
  111: 'class_inherit',
  112: 'try_else_finally',
};

const WEB_HTML_CONCEPT_LEVEL_MAP: Record<number, ConceptId> = {
  1: 'html_heading',
  4: 'html_div_span',
  8: 'html_table',
  9: 'html_table_span',
  11: 'html_form',
  17: 'html_semantic',
};

/**
 * Returns the ConceptConfig attached to a given course language & level, if any.
 */
export function getConceptForLevel(langKey: string, levelNum: number): ConceptConfig | null {
  const norm = (langKey || '').trim().toLowerCase();
  if (norm === 'python' || norm === 'py-basic' || norm === 'python-basic' || norm === 'py_basic') {
    const id = PYTHON_CONCEPT_LEVEL_MAP[levelNum];
    return id ? CONCEPT_REGISTRY[id] : null;
  }
  if (norm === 'web-html' || norm === 'web_html' || norm === 'html') {
    const id = WEB_HTML_CONCEPT_LEVEL_MAP[levelNum];
    return id ? CONCEPT_REGISTRY[id] : null;
  }
  return null;
}
