import type { PracticeRound } from '@/lib/practiceTypes';
import { PY_DEEPLEARNING_SECTION_1 } from './section1';
import { PY_DEEPLEARNING_SECTION_2 } from './section2';
import { PY_DEEPLEARNING_SECTION_3 } from './section3';

export const PY_DEEPLEARNING_ROUNDS: PracticeRound[] = [
  ...PY_DEEPLEARNING_SECTION_1,
  ...PY_DEEPLEARNING_SECTION_2,
  ...PY_DEEPLEARNING_SECTION_3,
];

export function getPyDeeplearningRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > PY_DEEPLEARNING_ROUNDS.length) {
    return null;
  }
  return PY_DEEPLEARNING_ROUNDS[roundNumber - 1];
}
