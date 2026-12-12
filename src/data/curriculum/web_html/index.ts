import type { PracticeRound } from '@/lib/practiceTypes';
import { WEB_HTML_SECTION_1 } from './section1';
import { WEB_HTML_SECTION_2 } from './section2';
import { WEB_HTML_SECTION_3 } from './section3';
import { WEB_HTML_SECTION_4 } from './section4';

export const WEB_HTML_ROUNDS: PracticeRound[] = [
  ...WEB_HTML_SECTION_1,
  ...WEB_HTML_SECTION_2,
  ...WEB_HTML_SECTION_3,
  ...WEB_HTML_SECTION_4,
];

export function getWebHtmlRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > WEB_HTML_ROUNDS.length) {
    return null;
  }
  return WEB_HTML_ROUNDS[roundNumber - 1];
}
