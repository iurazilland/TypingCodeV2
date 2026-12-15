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
  | 'html_semantic'
  // Web CSS 8 concepts
  | 'css_selector'
  | 'css_box_model'
  | 'css_box_sizing'
  | 'css_display'
  | 'css_position'
  | 'css_flex_align'
  | 'css_grid'
  | 'css_auto_fit'
  // Web Tailwind 5 concepts
  | 'tw_spacing'
  | 'tw_flex'
  | 'tw_container'
  | 'tw_breakpoint'
  | 'tw_state'
  // Web Responsive 6 concepts
  | 'resp_clamp'
  | 'resp_media'
  | 'resp_var'
  | 'resp_transition'
  | 'resp_transform'
  | 'resp_keyframes'
  // Web Interactive 6 concepts
  | 'inter_click_state'
  | 'inter_tab_pattern'
  | 'inter_bubble'
  | 'inter_submit'
  | 'inter_delegate'
  | 'inter_storage'
  // JS Basic 13 concepts
  | 'js_let_const'
  | 'js_strict_eq'
  | 'js_logic_short'
  | 'js_for_loop'
  | 'js_func_return'
  | 'js_closure'
  | 'js_map_foreach'
  | 'js_filter_find'
  | 'js_reduce'
  | 'js_object'
  | 'js_destruct'
  | 'js_spread'
  | 'js_click_event'
  // C Basic 15 concepts
  | 'c_hello'
  | 'c_scanf'
  | 'c_if_else'
  | 'c_switch'
  | 'c_for_loop'
  | 'c_array_1d'
  | 'c_array_2d'
  | 'c_string_null'
  | 'c_call_by_value'
  | 'c_recursion'
  | 'c_pointer_basic'
  | 'c_pointer_swap'
  | 'c_pointer_arith'
  | 'c_struct'
  | 'c_malloc_free'
  // Python BigData 8 concepts
  | 'bd_numpy_1d'
  | 'bd_reshape_t'
  | 'bd_axis'
  | 'bd_matmul'
  | 'bd_dataframe'
  | 'bd_filter_mask'
  | 'bd_groupby'
  | 'bd_merge'
  // Python AI 7 concepts
  | 'ai_dot'
  | 'ai_batch'
  | 'ai_grad_step'
  | 'ai_epoch_loop'
  | 'ai_sigmoid'
  | 'ai_softmax'
  | 'ai_mlp_forward'
  // Python Deep Learning 7 concepts
  | 'dl_backprop'
  | 'dl_linear_grad'
  | 'dl_dropout'
  | 'dl_adam'
  | 'dl_conv2d'
  | 'dl_attention'
  | 'dl_causal_mask';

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
  // --- Web CSS 8 live concepts ---
  css_selector: { id: 'css_selector', titleKo: 'CSS 기본 선택자 (tag · .class · #id)', titleEn: 'CSS Selectors (tag / .class / #id)', badge: 'selector', sceneDurations: [2000, 5200, 5200, 5200] },
  css_box_model: { id: 'css_box_model', titleKo: 'CSS 박스 모델 (padding · border · margin)', titleEn: 'CSS Box Model', badge: 'box model', sceneDurations: [2000, 5200, 5200, 5200] },
  css_box_sizing: { id: 'css_box_sizing', titleKo: 'box-sizing: border-box', titleEn: 'box-sizing: border-box', badge: 'border-box', sceneDurations: [2000, 5200, 5200, 5200] },
  css_display: { id: 'css_display', titleKo: 'display 배치 방식 (block · inline · inline-block)', titleEn: 'CSS display Modes', badge: 'display', sceneDurations: [2000, 5200, 5200, 5200] },
  css_position: { id: 'css_position', titleKo: 'position: relative vs absolute', titleEn: 'position: relative vs absolute', badge: 'position', sceneDurations: [2000, 5200, 5400, 5200] },
  css_flex_align: { id: 'css_flex_align', titleKo: 'Flexbox 주축·교차축 정렬', titleEn: 'Flexbox Main & Cross Axis', badge: 'flexbox', sceneDurations: [2000, 5200, 5400, 5200] },
  css_grid: { id: 'css_grid', titleKo: 'CSS Grid와 1fr 비율 분할', titleEn: 'CSS Grid & 1fr Tracks', badge: 'grid', sceneDurations: [2000, 5200, 5200, 5200] },
  css_auto_fit: { id: 'css_auto_fit', titleKo: 'auto-fit과 minmax() 반응형 격자', titleEn: 'auto-fit & minmax() Grid', badge: 'auto-fit', sceneDurations: [2000, 5400, 5200, 5200] },
  // --- Web Tailwind 5 live concepts ---
  tw_spacing: { id: 'tw_spacing', titleKo: '여백 유틸리티 (p-* · m-* · space-y-*)', titleEn: 'Tailwind Spacing Utilities', badge: 'p-* / m-*', sceneDurations: [2000, 5200, 5200, 5200] },
  tw_flex: { id: 'tw_flex', titleKo: 'Tailwind Flex 정렬 유틸리티', titleEn: 'Tailwind Flex Alignment', badge: 'flex', sceneDurations: [2000, 5200, 5200, 5200] },
  tw_container: { id: 'tw_container', titleKo: '중앙 컨테이너 (w-full · max-w-* · mx-auto)', titleEn: 'Centered Container Pattern', badge: 'mx-auto', sceneDurations: [2000, 5200, 5200, 5200] },
  tw_breakpoint: { id: 'tw_breakpoint', titleKo: '반응형 브레이크포인트 (sm: · md: · lg:)', titleEn: 'Responsive Breakpoints', badge: 'md: / lg:', sceneDurations: [2000, 5400, 5200, 5200] },
  tw_state: { id: 'tw_state', titleKo: '상호작용 상태 (hover: · focus: · active:)', titleEn: 'Interactive State Variants', badge: 'hover:', sceneDurations: [2000, 5200, 5200, 5200] },
  // --- Web Responsive 6 live concepts ---
  resp_clamp: { id: 'resp_clamp', titleKo: 'clamp(min, val, max) 유동 크기', titleEn: 'Fluid Sizing with clamp()', badge: 'clamp()', sceneDurations: [2000, 5400, 5200, 5200] },
  resp_media: { id: 'resp_media', titleKo: '모바일 우선 @media (min-width)', titleEn: 'Mobile-First @media Queries', badge: '@media', sceneDurations: [2000, 5200, 5200, 5200] },
  resp_var: { id: 'resp_var', titleKo: 'CSS 변수 (:root & var())', titleEn: 'CSS Custom Properties', badge: 'var(--*)', sceneDurations: [2000, 5200, 5200, 5200] },
  resp_transition: { id: 'resp_transition', titleKo: 'transition과 타이밍 함수', titleEn: 'CSS Transitions & Timing', badge: 'transition', sceneDurations: [2000, 5200, 5400, 5200] },
  resp_transform: { id: 'resp_transform', titleKo: 'transform 변형 (translate · scale · rotate)', titleEn: 'CSS Transform Functions', badge: 'transform', sceneDurations: [2000, 5200, 5200, 5200] },
  resp_keyframes: { id: 'resp_keyframes', titleKo: '@keyframes 타임라인 애니메이션', titleEn: 'CSS @keyframes Animation', badge: '@keyframes', sceneDurations: [2000, 5400, 5200, 5200] },
  // --- Web Interactive 6 live concepts ---
  inter_click_state: { id: 'inter_click_state', titleKo: '클릭 이벤트 → 상태 → DOM 갱신', titleEn: 'Event → State → DOM Loop', badge: 'event', sceneDurations: [2000, 5200, 5200, 5200] },
  inter_tab_pattern: { id: 'inter_tab_pattern', titleKo: '탭 메뉴 전환 (querySelectorAll · forEach)', titleEn: 'Interactive Tab Pattern', badge: 'tabs', sceneDurations: [2000, 5200, 5200, 5200] },
  inter_bubble: { id: 'inter_bubble', titleKo: '이벤트 버블링과 stopPropagation · contains', titleEn: 'Event Bubbling & Containment', badge: 'bubbling', sceneDurations: [2000, 5400, 5400, 5200] },
  inter_submit: { id: 'inter_submit', titleKo: 'submit 제어와 preventDefault()', titleEn: 'Form submit & preventDefault()', badge: 'submit', sceneDurations: [2000, 5200, 5200, 5200] },
  inter_delegate: { id: 'inter_delegate', titleKo: '이벤트 위임과 closest()', titleEn: 'Event Delegation & closest()', badge: 'closest()', sceneDurations: [2000, 5400, 5200, 5200] },
  inter_storage: { id: 'inter_storage', titleKo: 'localStorage와 JSON 저장·복원', titleEn: 'localStorage & JSON Round-Trip', badge: 'storage', sceneDurations: [2000, 5200, 5200, 5200] },
  // --- JS Basic 13 live concepts ---
  js_let_const: { id: 'js_let_const', titleKo: 'let vs const 변수 선언', titleEn: 'let vs const Declarations', badge: 'let / const', sceneDurations: [2000, 5200, 5200, 5200] },
  js_strict_eq: { id: 'js_strict_eq', titleKo: '엄격 비교 === vs ==', titleEn: 'Strict Equality (===)', badge: '===', sceneDurations: [2000, 5200, 5200, 5200] },
  js_logic_short: { id: 'js_logic_short', titleKo: '논리 연산자 단축 평가 (&& · ||)', titleEn: 'Short-Circuit Logic (&& / ||)', badge: '&& / ||', sceneDurations: [2000, 5200, 5200, 5200] },
  js_for_loop: { id: 'js_for_loop', titleKo: 'JS for 반복문 구조', titleEn: 'JavaScript for Loop', badge: 'for (;;)', sceneDurations: [2000, 5400, 5200, 5200] },
  js_func_return: { id: 'js_func_return', titleKo: 'function 함수와 return 반환', titleEn: 'Functions & return Value', badge: 'function', sceneDurations: [2000, 5200, 5200, 5200] },
  js_closure: { id: 'js_closure', titleKo: '지역 스코프와 클로저 기초', titleEn: 'Scope & Closures', badge: 'closure', sceneDurations: [2000, 5400, 5400, 5200] },
  js_map_foreach: { id: 'js_map_foreach', titleKo: 'map() vs forEach()', titleEn: 'map() vs forEach()', badge: '.map()', sceneDurations: [2000, 5200, 5200, 5200] },
  js_filter_find: { id: 'js_filter_find', titleKo: 'filter() vs find()', titleEn: 'filter() vs find()', badge: '.filter()', sceneDurations: [2000, 5200, 5200, 5200] },
  js_reduce: { id: 'js_reduce', titleKo: 'reduce() 누적 집계', titleEn: 'Accumulating with reduce()', badge: '.reduce()', sceneDurations: [2000, 5400, 5200, 5200] },
  js_object: { id: 'js_object', titleKo: '객체 리터럴과 속성 접근 (. / [])', titleEn: 'JS Objects & Property Access', badge: '{ k: v }', sceneDurations: [2000, 5200, 5200, 5200] },
  js_destruct: { id: 'js_destruct', titleKo: '배열·객체 구조 분해 할당', titleEn: 'Array & Object Destructuring', badge: 'unpack', sceneDurations: [2000, 5200, 5200, 5200] },
  js_spread: { id: 'js_spread', titleKo: '전개 연산자 (...) 복사·병합', titleEn: 'Spread Operator (...)', badge: '...spread', sceneDurations: [2000, 5200, 5200, 5200] },
  js_click_event: { id: 'js_click_event', titleKo: 'addEventListener 클릭 이벤트', titleEn: 'Click Event Listener', badge: 'click', sceneDurations: [2000, 5200, 5200, 5200] },
  // --- C Basic 15 live concepts ---
  c_hello: { id: 'c_hello', titleKo: 'C 프로그램 기본 골격 (#include · main · printf)', titleEn: 'C Program Structure', badge: 'main()', sceneDurations: [2000, 5200, 5200, 5200] },
  c_scanf: { id: 'c_scanf', titleKo: 'scanf()와 주소 연산자 &x', titleEn: 'scanf() & Address Operator &', badge: 'scanf(&x)', sceneDurations: [2000, 5200, 5400, 5200] },
  c_if_else: { id: 'c_if_else', titleKo: 'C 조건 분기 (if / else)', titleEn: 'C if / else Branching', badge: 'if / else', sceneDurations: [2000, 5200, 5200, 5200] },
  c_switch: { id: 'c_switch', titleKo: 'switch · case · break 분기', titleEn: 'switch / case & break', badge: 'switch', sceneDurations: [2000, 5400, 5400, 5200] },
  c_for_loop: { id: 'c_for_loop', titleKo: 'C for 반복문 순환 구조', titleEn: 'C for Loop Cycle', badge: 'for (;;)', sceneDurations: [2000, 5400, 5200, 5200] },
  c_array_1d: { id: 'c_array_1d', titleKo: '1차원 배열과 연속 메모리', titleEn: '1D Arrays & Contiguous Memory', badge: 'arr[N]', sceneDurations: [2000, 5200, 5200, 5200] },
  c_array_2d: { id: 'c_array_2d', titleKo: '2차원 배열과 행·열 좌표', titleEn: '2D Arrays & Row-Major Order', badge: 'm[r][c]', sceneDurations: [2000, 5400, 5200, 5200] },
  c_string_null: { id: 'c_string_null', titleKo: '문자 배열과 널 문자 \\0', titleEn: 'C Strings & Null Terminator', badge: 'char[]', sceneDurations: [2000, 5200, 5400, 5200] },
  c_call_by_value: { id: 'c_call_by_value', titleKo: '값 전달 (Call by Value)', titleEn: 'Call by Value in C', badge: 'value', sceneDurations: [2000, 5200, 5200, 5200] },
  c_recursion: { id: 'c_recursion', titleKo: '재귀 함수와 호출 스택', titleEn: 'Recursion & Call Stack', badge: 'stack', sceneDurations: [2000, 5400, 5400, 5200] },
  c_pointer_basic: { id: 'c_pointer_basic', titleKo: '포인터 선언과 역참조 (*p)', titleEn: 'Pointers & Dereferencing (*p)', badge: 'int *p', sceneDurations: [2000, 5400, 5400, 5200] },
  c_pointer_swap: { id: 'c_pointer_swap', titleKo: '포인터 매개변수 swap(&a, &b)', titleEn: 'Pointer Swap (&a, &b)', badge: 'swap(&)', sceneDurations: [2000, 5400, 5400, 5200] },
  c_pointer_arith: { id: 'c_pointer_arith', titleKo: '배열과 포인터 산술 (p++)', titleEn: 'Pointer Arithmetic (p++)', badge: 'p++', sceneDurations: [2000, 5400, 5200, 5200] },
  c_struct: { id: 'c_struct', titleKo: '구조체(struct)와 멤버 접근', titleEn: 'C Structs & Dot Access', badge: 'struct', sceneDurations: [2000, 5200, 5200, 5200] },
  c_malloc_free: { id: 'c_malloc_free', titleKo: '동적 메모리 할당(malloc)과 해제(free)', titleEn: 'Heap Memory (malloc & free)', badge: 'malloc', sceneDurations: [2000, 5400, 5400, 5200] },
  // --- Python BigData 8 live concepts ---
  bd_numpy_1d: { id: 'bd_numpy_1d', titleKo: 'NumPy 1D 배열과 벡터 연산', titleEn: 'NumPy 1D Vectorized Ops', badge: 'np.array', sceneDurations: [2000, 5200, 5200, 5200] },
  bd_reshape_t: { id: 'bd_reshape_t', titleKo: '2D reshape vs 전치 (.T)', titleEn: '2D reshape vs Transpose (.T)', badge: 'reshape/.T', sceneDurations: [2000, 5400, 5200, 5200] },
  bd_axis: { id: 'bd_axis', titleKo: '축(axis=0 / axis=1) 집계', titleEn: 'Axis Aggregation (0 vs 1)', badge: 'axis=0/1', sceneDurations: [2000, 5400, 5200, 5200] },
  bd_matmul: { id: 'bd_matmul', titleKo: '행렬 곱셈 (A @ B)', titleEn: 'Matrix Multiplication (A @ B)', badge: 'A @ B', sceneDurations: [2000, 5400, 5200, 5200] },
  bd_dataframe: { id: 'bd_dataframe', titleKo: 'Pandas DataFrame 구조', titleEn: 'Pandas DataFrame Structure', badge: 'DataFrame', sceneDurations: [2000, 5200, 5200, 5200] },
  bd_filter_mask: { id: 'bd_filter_mask', titleKo: '불리언 마스킹과 다중 조건 필터', titleEn: 'Boolean Masking & Filtering', badge: 'df[mask]', sceneDurations: [2000, 5400, 5200, 5200] },
  bd_groupby: { id: 'bd_groupby', titleKo: 'groupby() Split-Apply-Combine', titleEn: 'groupby Split-Apply-Combine', badge: 'groupby', sceneDurations: [2000, 5400, 5200, 5200] },
  bd_merge: { id: 'bd_merge', titleKo: 'pd.merge (inner vs left)', titleEn: 'pd.merge (inner vs left)', badge: 'merge', sceneDurations: [2000, 5400, 5200, 5200] },
  // --- Python AI 7 live concepts ---
  ai_dot: { id: 'ai_dot', titleKo: '특징 벡터와 내적 가중합 (np.dot)', titleEn: 'Feature Vector Dot Product', badge: 'np.dot', sceneDurations: [2000, 5200, 5200, 5200] },
  ai_batch: { id: 'ai_batch', titleKo: '배치 행렬 선형 결합 (X @ W + b)', titleEn: 'Batch Matrix Linear Layer', badge: 'X @ W + b', sceneDurations: [2000, 5400, 5200, 5200] },
  ai_grad_step: { id: 'ai_grad_step', titleKo: '기울기(Gradient)와 학습률 업데이트', titleEn: 'Gradient Descent Step', badge: 'grad', sceneDurations: [2000, 5400, 5200, 5200] },
  ai_epoch_loop: { id: 'ai_epoch_loop', titleKo: '에포크(Epoch) 경사 하강법 루프', titleEn: 'Epoch Training Loop', badge: 'epoch', sceneDurations: [2000, 5400, 5200, 5200] },
  ai_sigmoid: { id: 'ai_sigmoid', titleKo: '시그모이드와 이진 분류 경계', titleEn: 'Sigmoid & Binary Boundary', badge: 'sigmoid', sceneDurations: [2000, 5400, 5200, 5200] },
  ai_softmax: { id: 'ai_softmax', titleKo: 'Softmax 다중 클래스 확률', titleEn: 'Softmax Probabilities', badge: 'softmax', sceneDurations: [2000, 5400, 5200, 5200] },
  ai_mlp_forward: { id: 'ai_mlp_forward', titleKo: '2층 신경망(MLP) 순전파', titleEn: '2-Layer MLP Forward Pass', badge: 'MLP', sceneDurations: [2000, 5400, 5200, 5200] },
  // --- Python Deep Learning 7 live concepts ---
  dl_backprop: { id: 'dl_backprop', titleKo: '계산 그래프와 역전파 (Backprop)', titleEn: 'Computation Graph & Backprop', badge: 'backprop', sceneDurations: [2000, 5400, 5400, 5200] },
  dl_linear_grad: { id: 'dl_linear_grad', titleKo: '선형 계층 역전파 (dW · db · dX)', titleEn: 'Linear Layer Backward', badge: 'dW / dX', sceneDurations: [2000, 5400, 5200, 5200] },
  dl_dropout: { id: 'dl_dropout', titleKo: 'Inverted Dropout (train vs eval)', titleEn: 'Inverted Dropout', badge: 'dropout', sceneDurations: [2000, 5400, 5200, 5200] },
  dl_adam: { id: 'dl_adam', titleKo: 'Adam 옵티마이저 (m · v)', titleEn: 'Adam Optimizer (m & v)', badge: 'Adam', sceneDurations: [2000, 5400, 5200, 5200] },
  dl_conv2d: { id: 'dl_conv2d', titleKo: '2D 합성곱과 제로 패딩', titleEn: '2D Convolution & Zero Padding', badge: 'Conv2D', sceneDurations: [2000, 5400, 5400, 5200] },
  dl_attention: { id: 'dl_attention', titleKo: 'Scaled Dot-Product Self-Attention', titleEn: 'Self-Attention (Q · K · V)', badge: 'Q·K·V', sceneDurations: [2000, 5400, 5400, 5200] },
  dl_causal_mask: { id: 'dl_causal_mask', titleKo: '인과 마스크(Causal Mask) Attention', titleEn: 'Causal Mask Attention', badge: 'causal', sceneDurations: [2000, 5400, 5200, 5200] },
};

export const PLANNED_CONCEPT_LEVELS: Record<string, number[]> = {
  // 오픈 11개 과정 전체 117개 개념 애니메이션 라이브 구현 완료!
  'py-basic': [],
  'py-bigdata': [],
  'py-ai': [],
  'py-deeplearning': [],
  'c-basic': [],
  'js-basic': [],
  'web-html': [],
  'web-css': [],
  'web-tailwind': [],
  'web-responsive': [],
  'web-interactive': [],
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

const COURSE_CONCEPT_LEVEL_MAPS: Record<string, Record<number, ConceptId>> = {
  'py-basic': PYTHON_CONCEPT_LEVEL_MAP,
  'web-html': WEB_HTML_CONCEPT_LEVEL_MAP,
  'web-css': {
    1: 'css_selector',
    6: 'css_box_model',
    8: 'css_box_sizing',
    11: 'css_display',
    12: 'css_position',
    17: 'css_flex_align',
    21: 'css_grid',
    24: 'css_auto_fit',
  },
  'web-tailwind': {
    1: 'tw_spacing',
    6: 'tw_flex',
    8: 'tw_container',
    11: 'tw_breakpoint',
    12: 'tw_state',
  },
  'web-responsive': {
    2: 'resp_clamp',
    3: 'resp_media',
    6: 'resp_var',
    11: 'resp_transition',
    12: 'resp_transform',
    13: 'resp_keyframes',
  },
  'web-interactive': {
    1: 'inter_click_state',
    6: 'inter_tab_pattern',
    9: 'inter_bubble',
    12: 'inter_submit',
    16: 'inter_delegate',
    18: 'inter_storage',
  },
  'js-basic': {
    2: 'js_let_const',
    5: 'js_strict_eq',
    9: 'js_logic_short',
    13: 'js_for_loop',
    22: 'js_func_return',
    23: 'js_closure',
    28: 'js_map_foreach',
    29: 'js_filter_find',
    30: 'js_reduce',
    32: 'js_object',
    34: 'js_destruct',
    35: 'js_spread',
    40: 'js_click_event',
  },
  'c-basic': {
    1: 'c_hello',
    9: 'c_scanf',
    12: 'c_if_else',
    15: 'c_switch',
    17: 'c_for_loop',
    24: 'c_array_1d',
    26: 'c_array_2d',
    27: 'c_string_null',
    32: 'c_call_by_value',
    34: 'c_recursion',
    36: 'c_pointer_basic',
    37: 'c_pointer_swap',
    38: 'c_pointer_arith',
    42: 'c_struct',
    45: 'c_malloc_free',
  },
  'py-bigdata': {
    1: 'bd_numpy_1d',
    6: 'bd_reshape_t',
    7: 'bd_axis',
    8: 'bd_matmul',
    13: 'bd_dataframe',
    15: 'bd_filter_mask',
    20: 'bd_groupby',
    21: 'bd_merge',
  },
  'py-ai': {
    1: 'ai_dot',
    2: 'ai_batch',
    8: 'ai_grad_step',
    9: 'ai_epoch_loop',
    11: 'ai_sigmoid',
    15: 'ai_softmax',
    16: 'ai_mlp_forward',
  },
  'py-deeplearning': {
    1: 'dl_backprop',
    2: 'dl_linear_grad',
    8: 'dl_dropout',
    11: 'dl_adam',
    13: 'dl_conv2d',
    15: 'dl_attention',
    16: 'dl_causal_mask',
  },
};

const CONCEPT_TRACK_ALIASES: Record<string, string> = {
  python: 'py-basic',
  'python-basic': 'py-basic',
  py_basic: 'py-basic',
  html: 'web-html',
  web_html: 'web-html',
  css: 'web-css',
  web_css: 'web-css',
  tailwind: 'web-tailwind',
  web_tailwind: 'web-tailwind',
  responsive: 'web-responsive',
  web_responsive: 'web-responsive',
  interactive: 'web-interactive',
  web_interactive: 'web-interactive',
  javascript: 'js-basic',
  js: 'js-basic',
  js_basic: 'js-basic',
  c: 'c-basic',
  c_basic: 'c-basic',
  py_bigdata: 'py-bigdata',
  bigdata: 'py-bigdata',
  py_ai: 'py-ai',
  ai: 'py-ai',
  py_deeplearning: 'py-deeplearning',
  deeplearning: 'py-deeplearning',
};

/**
 * Returns the ConceptConfig attached to a given course language & level, if any.
 */
export function getConceptForLevel(langKey: string, levelNum: number): ConceptConfig | null {
  const norm = (langKey || '').trim().toLowerCase();
  const canonical = CONCEPT_TRACK_ALIASES[norm] ?? norm;
  const levelMap = COURSE_CONCEPT_LEVEL_MAPS[canonical];
  if (!levelMap) return null;
  const id = levelMap[levelNum];
  return id ? CONCEPT_REGISTRY[id] : null;
}
