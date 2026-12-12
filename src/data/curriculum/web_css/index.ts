import type { PracticeRound } from '@/lib/practiceTypes';
import { WEB_CSS_SECTION_1 } from './section1';
import { WEB_CSS_SECTION_2 } from './section2';
import { WEB_CSS_SECTION_3 } from './section3';
import { WEB_CSS_SECTION_4 } from './section4';
import { WEB_CSS_SECTION_5 } from './section5';

export const WEB_CSS_ROUNDS: PracticeRound[] = [
  ...WEB_CSS_SECTION_1,
  ...WEB_CSS_SECTION_2,
  ...WEB_CSS_SECTION_3,
  ...WEB_CSS_SECTION_4,
  ...WEB_CSS_SECTION_5,
];

export function getWebCssRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > WEB_CSS_ROUNDS.length) {
    return null;
  }
  return WEB_CSS_ROUNDS[roundNumber - 1];
}
