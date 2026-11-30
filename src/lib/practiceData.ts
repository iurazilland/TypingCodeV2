import { PracticeRound } from './practiceTypes';

/**
 * Lightweight placeholder PracticeRound returned synchronously before Supabase DB
 * (`public.curriculum_rounds` + `public.curriculum_questions`) finishes loading.
 */
export function getPracticeRound(language: string, roundNumber: number = 1): PracticeRound {
  return {
    id: `loading-placeholder-${language}-${roundNumber}`,
    language: 'python',
    trackId: 'python-basic',
    moduleId: `py-b${roundNumber}`,
    roundNumber,
    title_ko: `Lv.${roundNumber} 불러오는 중...`,
    title_en: `Loading Lv.${roundNumber}...`,
    description_ko: '',
    description_en: '',
    totalQuestions: 1,
    unlockedBlocks: ['print'],
    questions: [
      {
        id: 0,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko: 'Supabase DB에서 학습 문항을 불러오는 중입니다...',
        prompt_en: 'Loading curriculum questions from Supabase DB...',
        hint_ko: '잠시만 기다려 주세요.',
        hint_en: 'Please wait a moment.',
        targetCode: '',
        templateCode: '',
        expectedOutput: '',
        testCases: [{ input: '', expectedOutput: '' }],
      },
    ],
  };
}
