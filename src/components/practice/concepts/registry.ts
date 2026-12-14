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

export interface ConceptConfig {
  id: 'print' | 'sep_end' | 'variable' | 'input' | 'data_type' | 'boolean' | 'if_stmt' | 'for_loop' | 'while_loop' | 'list_basic' | 'string_index';
  titleKo: string;
  titleEn: string;
  badge: string;
  /** Duration in ms for each of the 4 scenes */
  sceneDurations: [number, number, number, number];
}

export const CONCEPT_REGISTRY: Record<string, ConceptConfig> = {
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
};

export const PLANNED_CONCEPT_LEVELS: Record<string, number[]> = {
  // Python Basic (라이브 11개 별도: Lv.1, 9, 11, 15, 17, 21, 26, 31, 36, 41, 51)
  'py-basic': [
    3, 8, 12, 13, 19, 23, 24, 28, 32, 37, 38, 39, 42, 43, 45,
    52, 54, 56, 58, 59, 60, 63, 66, 67, 68, 70, 71, 73, 74, 79,
    84, 87, 90, 92, 93, 96, 99, 103, 104, 105, 107, 110, 111, 112, 113,
  ],
  // Python 전문 트랙
  'py-bigdata': [1, 3, 6, 7, 8, 13, 14, 15, 19, 20, 21, 22],
  'py-ai': [1, 2, 3, 4, 7, 8, 9, 11, 13, 14, 15, 16],
  'py-deeplearning': [1, 2, 3, 4, 7, 8, 9, 11, 13, 14, 15, 16, 17],
  // C / JavaScript 기초
  'c-basic': [1, 6, 9, 12, 13, 15, 17, 20, 21, 22, 24, 26, 27, 31, 32, 34, 36, 37, 38, 39, 42, 44, 45],
  'js-basic': [2, 4, 5, 7, 9, 13, 14, 15, 19, 22, 23, 24, 26, 28, 29, 30, 32, 34, 35, 37, 40],
  // Web 트랙
  'web-html': [1, 3, 4, 6, 8, 9, 11, 12, 16, 17, 19],
  'web-css': [1, 6, 8, 11, 12, 13, 16, 17, 19, 21, 23, 24],
  'web-tailwind': [1, 3, 6, 7, 8, 11, 12, 13],
  'web-responsive': [1, 2, 3, 6, 7, 8, 9, 11, 12, 13],
  'web-interactive': [1, 2, 4, 6, 7, 8, 9, 11, 12, 15, 16, 18],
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

/**
 * Returns the ConceptConfig attached to a given course language & level, if any.
 * Easily extended as more grammar concept animations are authored.
 */
export function getConceptForLevel(langKey: string, levelNum: number): ConceptConfig | null {
  if (langKey === 'python') {
    if (levelNum === 1) return CONCEPT_REGISTRY.print;
    if (levelNum === 9) return CONCEPT_REGISTRY.sep_end;
    if (levelNum === 11) return CONCEPT_REGISTRY.variable;
    if (levelNum === 15) return CONCEPT_REGISTRY.input;
    if (levelNum === 17) return CONCEPT_REGISTRY.data_type;
    if (levelNum === 21) return CONCEPT_REGISTRY.boolean;
    if (levelNum === 26) return CONCEPT_REGISTRY.if_stmt;
    if (levelNum === 31) return CONCEPT_REGISTRY.for_loop;
    if (levelNum === 36) return CONCEPT_REGISTRY.while_loop;
    if (levelNum === 41) return CONCEPT_REGISTRY.list_basic;
    if (levelNum === 51) return CONCEPT_REGISTRY.string_index;
  }
  return null;
}
