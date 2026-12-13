import type { PracticeRound } from '@/lib/practiceTypes';
import { JS_BASIC_SECTION_1 } from './section1';
import { JS_BASIC_SECTION_2 } from './section2';
import { JS_BASIC_SECTION_3 } from './section3';
import { JS_BASIC_SECTION_4 } from './section4';
import { JS_BASIC_SECTION_5 } from './section5';
import { JS_BASIC_SECTION_6 } from './section6';
import { JS_BASIC_SECTION_7 } from './section7';
import { JS_BASIC_SECTION_8 } from './section8';

export const JS_BASIC_ROUNDS: PracticeRound[] = [
  ...JS_BASIC_SECTION_1,
  ...JS_BASIC_SECTION_2,
  ...JS_BASIC_SECTION_3,
  ...JS_BASIC_SECTION_4,
  ...JS_BASIC_SECTION_5,
  ...JS_BASIC_SECTION_6,
  ...JS_BASIC_SECTION_7,
  ...JS_BASIC_SECTION_8,
];

export function getJsBasicRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > JS_BASIC_ROUNDS.length) {
    return null;
  }
  return JS_BASIC_ROUNDS[roundNumber - 1];
}
