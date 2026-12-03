export type MascotMood = 'happy' | 'neutral' | 'tired';

export interface ConceptSceneState {
  bgColor: string;
  mascot?: {
    mood: MascotMood;
    badge?: string;
    badgeBg?: string;
  };
  transition?: 'diag' | 'iris';
  irisColor?: string;
}

export interface ConceptConfig {
  id: 'print' | 'sep_end' | 'variable' | 'input' | 'data_type' | 'boolean' | 'if_stmt' | 'for_loop';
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
    // 2.0s title + 3.6s alone(?) + 3.6s wrap print(✓) + 4.0s text & number(★) = 13.2s
    sceneDurations: [2000, 3600, 3600, 4000],
  },
  sep_end: {
    id: 'sep_end',
    titleKo: 'sep / end 옵션',
    titleEn: 'sep & end Options',
    badge: 'sep / end',
    // 2.0s title + 3.8s sep typing + 3.8s end typing + 3.8s summary = 13.4s
    sceneDurations: [2000, 3800, 3800, 3800],
  },
  variable: {
    id: 'variable',
    titleKo: '변수 할당과 사용',
    titleEn: 'Variables & Assignment',
    badge: 'x = 10',
    // 2.0s title + 3.8s store into box + 3.8s use in print() + 3.8s summary = 13.4s
    sceneDurations: [2000, 3800, 3800, 3800],
  },
  input: {
    id: 'input',
    titleKo: 'input() 사용자 입력',
    titleEn: 'User Input with input()',
    badge: 'input()',
    // 2.0s title + 3.6s terminal typing + 3.6s typing & output + 3.6s str summary = 12.8s
    sceneDurations: [2000, 3600, 3600, 3600],
  },
  data_type: {
    id: 'data_type',
    titleKo: '자료형과 형변환',
    titleEn: 'Data Types & Casting',
    badge: 'int / str / float',
    // 2.0s title + 3.8s number -> binary + 5.2s str/float -> type -> binary + 3.8s giant int/str/float = 14.8s
    sceneDurations: [2000, 3800, 5200, 3800],
  },
  boolean: {
    id: 'boolean',
    titleKo: '불리언 (True / False)',
    titleEn: 'Booleans (True / False)',
    badge: 'True / False',
    // 2.0s title + 3.8s True/False cards + 4.4s == comparison -> True/False + 4.0s store in variables = 14.2s
    sceneDurations: [2000, 3800, 4400, 4000],
  },
  if_stmt: {
    id: 'if_stmt',
    titleKo: 'if 조건문과 들여쓰기',
    titleEn: 'if Statements & Indentation',
    badge: 'if :',
    // 2.0s title + 4.0s True runs + 4.0s False skips + 4.4s colon & 4-space indent = 14.4s
    sceneDurations: [2000, 4000, 4000, 4400],
  },
  for_loop: {
    id: 'for_loop',
    titleKo: 'for 반복문과 range()',
    titleEn: 'for Loops & range()',
    badge: 'for / range()',
    // 2.0s title + 5.4s 5-line manual typing + 4.4s 2-line for loop + 5.2s range(5) -> i arrow = 17.0s
    sceneDurations: [2000, 5400, 4400, 5200],
  },
};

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
  }
  return null;
}
