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
  id: 'print';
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
    // 2.0s title + 2.8s alone(?) + 3.0s wrap print(✓) + 3.6s text & number(★) = 11.4s
    sceneDurations: [2000, 2800, 3000, 3600],
  },
};

/**
 * Returns the ConceptConfig attached to a given course language & level, if any.
 * Easily extended as more grammar concept animations are authored.
 */
export function getConceptForLevel(langKey: string, levelNum: number): ConceptConfig | null {
  if (langKey === 'python' && levelNum === 1) {
    return CONCEPT_REGISTRY.print;
  }
  return null;
}
