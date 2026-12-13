import type { PracticeRound } from '@/lib/practiceTypes';
import { PY_AI_SECTION_1 } from './section1';
import { PY_AI_SECTION_2 } from './section2';
import { PY_AI_SECTION_3 } from './section3';

export const PY_AI_ROUNDS: PracticeRound[] = [
  ...PY_AI_SECTION_1,
  ...PY_AI_SECTION_2,
  ...PY_AI_SECTION_3,
];

export function getPyAiRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > PY_AI_ROUNDS.length) {
    return null;
  }
  return PY_AI_ROUNDS[roundNumber - 1];
}
