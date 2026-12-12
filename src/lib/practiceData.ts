import { PracticeRound } from './practiceTypes';

/**
 * Lightweight placeholder PracticeRound returned synchronously before Supabase DB
 * (`public.curriculum_rounds` + `public.curriculum_questions`) finishes loading
 * or before dynamic local fallback resolves in `contentDb.ts`.
 */
export function getPracticeRound(language: string, roundNumber: number = 1): PracticeRound {
  const clean = (language || '').trim().toLowerCase();
  const isWeb =
    clean.startsWith('web') || clean === 'html' || clean === 'css' || clean === 'responsive' || clean === 'tailwind';
  const isJs =
    clean === 'js' || clean === 'javascript' || clean.startsWith('js-') || clean.startsWith('js_');

  const resolvedLang = isWeb ? 'web' : isJs ? 'javascript' : 'python';
  const trackId =
    clean === 'web-html' || clean === 'web_html' || clean === 'html' || clean === 'web'
      ? 'web-html'
      : clean === 'web-css' || clean === 'web_css' || clean === 'css'
        ? 'web-css'
        : clean === 'web-responsive' || clean === 'web_responsive' || clean === 'responsive'
          ? 'web-responsive'
          : clean === 'web-tailwind' || clean === 'web_tailwind' || clean === 'tailwind'
            ? 'web-tailwind'
            : isJs
              ? 'js-basic'
              : 'python-basic';

  return {
    id: `loading-placeholder-${trackId}-${roundNumber}`,
    language: resolvedLang,
    trackId,
    moduleId: trackId,
    roundNumber,
    title_ko: '',
    title_en: '',
    description_ko: '',
    description_en: '',
    totalQuestions: trackId === 'python-basic' ? 15 : roundNumber % 5 === 0 ? 10 : 15,
    unlockedBlocks: trackId === 'python-basic' ? ['print'] : [],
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
