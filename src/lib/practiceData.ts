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
    title_ko: '',
    title_en: '',
    description_ko: '',
    description_en: '',
    totalQuestions: 15,
    unlockedBlocks: ['print'],
    questions: [
      {
        id: 0,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko: '',
        prompt_en: '',
        hint_ko: '',
        hint_en: '',
        targetCode: '',
        templateCode: '',
        expectedOutput: '',
        testCases: [{ input: '', expectedOutput: '' }],
      },
    ],
  };
}
