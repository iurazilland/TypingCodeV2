import { PracticeRound } from './practiceTypes';

/**
 * Lightweight placeholder PracticeRound returned synchronously before Supabase DB
 * (`public.curriculum_rounds` + `public.curriculum_questions`) finishes loading
 * or before dynamic local fallback resolves in `contentDb.ts`.
 */
const TRACK_FINALES: Record<string, Set<number>> = {
  'python-basic': new Set([10, 20, 30, 40, 49, 57, 65, 72, 78, 83, 94, 101, 109, 115]),
  'js-basic': new Set([6, 12, 17, 21, 25, 31, 36, 41]),
  'c-basic': new Set([5, 10, 16, 23, 29, 35, 41, 47]),
  'web-html': new Set([5, 10, 15, 20]),
  'web-css': new Set([5, 10, 15, 20, 25]),
  'web-responsive': new Set([5, 10, 15]),
  'web-tailwind': new Set([5, 10, 15]),
  'web-interactive': new Set([5, 10, 14, 19]),
  'py-bigdata': new Set([5, 11, 16, 23]),
  'py-ai': new Set([5, 10, 17]),
  'py-deeplearning': new Set([6, 12, 18]),
};

export function getPracticeRound(language: string, roundNumber: number = 1): PracticeRound {
  const clean = (language || '').trim().toLowerCase();
  const isC = clean === 'c' || clean === 'c-basic' || clean === 'c_basic';
  const isWeb =
    clean.startsWith('web') || clean === 'html' || clean === 'css' || clean === 'responsive' || clean === 'tailwind' || clean === 'interactive';
  const isWebInteractive =
    clean === 'web-interactive' || clean === 'web_interactive' || clean === 'interactive';
  const isJs =
    clean === 'js' || clean === 'javascript' || clean === 'js-basic' || clean === 'js_basic';

  const isPyBigdata =
    clean === 'py-bigdata' || clean === 'py_bigdata' || clean === 'python-bigdata' || clean === 'python_bigdata';
  const isPyAi =
    clean === 'py-ai' || clean === 'py_ai' || clean === 'python-ai' || clean === 'python_ai';
  const isPyDeeplearning =
    clean === 'py-deeplearning' ||
    clean === 'py_deeplearning' ||
    clean === 'python-deeplearning' ||
    clean === 'python_deeplearning' ||
    clean === 'deeplearning';

  const resolvedLang = isC ? 'c' : isWebInteractive || isJs ? 'javascript' : isWeb ? 'web' : 'python';
  const trackId =
    isC
      ? 'c-basic'
      : isPyBigdata
        ? 'py-bigdata'
        : isPyAi
          ? 'py-ai'
          : isPyDeeplearning
            ? 'py-deeplearning'
            : isWebInteractive
              ? 'web-interactive'
              : clean === 'web-html' || clean === 'web_html' || clean === 'html' || clean === 'web'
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
    totalQuestions:
      (TRACK_FINALES[trackId] ? TRACK_FINALES[trackId].has(roundNumber) : roundNumber % 5 === 0)
        ? 10
        : 15,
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
