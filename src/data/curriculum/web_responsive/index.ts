import type { PracticeRound } from '@/lib/practiceTypes';
import { WEB_RESPONSIVE_SECTION_1 } from './section1';
import { WEB_RESPONSIVE_SECTION_2 } from './section2';
import { WEB_RESPONSIVE_SECTION_3 } from './section3';

export const WEB_RESPONSIVE_ROUNDS: PracticeRound[] = [
  ...WEB_RESPONSIVE_SECTION_1,
  ...WEB_RESPONSIVE_SECTION_2,
  ...WEB_RESPONSIVE_SECTION_3,
];

export function getWebResponsiveRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > WEB_RESPONSIVE_ROUNDS.length) {
    return null;
  }
  return WEB_RESPONSIVE_ROUNDS[roundNumber - 1];
}
