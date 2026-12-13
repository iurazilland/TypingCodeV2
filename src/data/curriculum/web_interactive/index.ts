import { PracticeRound } from '@/lib/practiceTypes';
import { WEB_INTERACTIVE_SECTION_1 } from './section1';
import { WEB_INTERACTIVE_SECTION_2 } from './section2';
import { WEB_INTERACTIVE_SECTION_3 } from './section3';
import { WEB_INTERACTIVE_SECTION_4 } from './section4';

export const WEB_INTERACTIVE_ROUNDS: PracticeRound[] = [
  ...WEB_INTERACTIVE_SECTION_1,
  ...WEB_INTERACTIVE_SECTION_2,
  ...WEB_INTERACTIVE_SECTION_3,
  ...WEB_INTERACTIVE_SECTION_4,
];

const WEB_INTERACTIVE_BY_LEVEL = new Map<number, PracticeRound>(
  WEB_INTERACTIVE_ROUNDS.map((r) => [r.roundNumber, r])
);

export function getWebInteractiveRound(levelNumber: number): PracticeRound | null {
  return WEB_INTERACTIVE_BY_LEVEL.get(levelNumber) ?? null;
}

