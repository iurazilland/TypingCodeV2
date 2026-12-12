import { PracticeRound } from '@/lib/practiceTypes';
import { C_BASIC_SECTION_1_ROUNDS } from './section1';
import { C_BASIC_SECTION_2_ROUNDS } from './section2';
import { C_BASIC_SECTION_3_ROUNDS } from './section3';
import { C_BASIC_SECTION_4_ROUNDS } from './section4';
import { C_BASIC_SECTION_5_ROUNDS } from './section5';
import { C_BASIC_SECTION_6_ROUNDS } from './section6';
import { C_BASIC_SECTION_7_ROUNDS } from './section7';
import { C_BASIC_SECTION_8_ROUNDS } from './section8';

export const C_BASIC_ROUNDS: PracticeRound[] = [
  ...C_BASIC_SECTION_1_ROUNDS,
  ...C_BASIC_SECTION_2_ROUNDS,
  ...C_BASIC_SECTION_3_ROUNDS,
  ...C_BASIC_SECTION_4_ROUNDS,
  ...C_BASIC_SECTION_5_ROUNDS,
  ...C_BASIC_SECTION_6_ROUNDS,
  ...C_BASIC_SECTION_7_ROUNDS,
  ...C_BASIC_SECTION_8_ROUNDS,
];

export function getCBasicRound(roundNumber: number): PracticeRound | null {
  return C_BASIC_ROUNDS.find((r) => r.roundNumber === roundNumber) ?? null;
}
