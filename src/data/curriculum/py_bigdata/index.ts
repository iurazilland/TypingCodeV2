import type { PracticeRound } from '@/lib/practiceTypes';
import { PY_BIGDATA_SECTION_1 } from './section1';
import { PY_BIGDATA_SECTION_2 } from './section2';
import { PY_BIGDATA_SECTION_3 } from './section3';
import { PY_BIGDATA_SECTION_4 } from './section4';

export const PY_BIGDATA_ROUNDS: PracticeRound[] = [
  ...PY_BIGDATA_SECTION_1,
  ...PY_BIGDATA_SECTION_2,
  ...PY_BIGDATA_SECTION_3,
  ...PY_BIGDATA_SECTION_4,
];

export function getPyBigdataRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > PY_BIGDATA_ROUNDS.length) {
    return null;
  }
  return PY_BIGDATA_ROUNDS[roundNumber - 1];
}
