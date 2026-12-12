import type { PracticeRound } from '@/lib/practiceTypes';
import { WEB_TAILWIND_SECTION_1 } from './section1';
import { WEB_TAILWIND_SECTION_2 } from './section2';
import { WEB_TAILWIND_SECTION_3 } from './section3';

export const WEB_TAILWIND_ROUNDS: PracticeRound[] = [
  ...WEB_TAILWIND_SECTION_1,
  ...WEB_TAILWIND_SECTION_2,
  ...WEB_TAILWIND_SECTION_3,
];

export function getWebTailwindRound(roundNumber: number): PracticeRound | null {
  if (!Number.isInteger(roundNumber) || roundNumber < 1 || roundNumber > WEB_TAILWIND_ROUNDS.length) {
    return null;
  }
  return WEB_TAILWIND_ROUNDS[roundNumber - 1];
}
