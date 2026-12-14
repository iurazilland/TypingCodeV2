'use client';

import React, { useMemo } from 'react';
import { buildHtmlPreviewSrcDoc } from '@/lib/htmlEvaluator';

const PREVIEW_PREFIX = '__PREVIEW__:';
const PREVIEW_TW_PREFIX = '__PREVIEW_TW__:';

export function isVisualQuizChoice(choice: string | undefined): boolean {
  if (!choice) return false;
  return choice.startsWith(PREVIEW_PREFIX) || choice.startsWith(PREVIEW_TW_PREFIX);
}

export function parseVisualQuizChoice(choice: string | undefined): {
  isVisual: boolean;
  html: string;
  enableTailwind: boolean;
} {
  if (!choice) return { isVisual: false, html: '', enableTailwind: false };
  if (choice.startsWith(PREVIEW_TW_PREFIX)) {
    return { isVisual: true, html: choice.slice(PREVIEW_TW_PREFIX.length), enableTailwind: true };
  }
  if (choice.startsWith(PREVIEW_PREFIX)) {
    return { isVisual: true, html: choice.slice(PREVIEW_PREFIX.length), enableTailwind: false };
  }
  return { isVisual: false, html: '', enableTailwind: false };
}

/**
 * Compact sandboxed iframe thumbnail rendering an HTML / CSS / Tailwind quiz choice.
 * Scripts are disabled (`sandbox=""`) and pointer events are disabled so the parent
 * button handles selection clicks cleanly.
 */
export function VisualQuizChoicePreview({
  choice,
  height = 118,
}: {
  choice: string;
  height?: number;
}) {
  const srcDoc = useMemo(() => {
    const isTw = choice.startsWith(PREVIEW_TW_PREFIX);
    const payload = isTw
      ? choice.slice(PREVIEW_TW_PREFIX.length)
      : choice.startsWith(PREVIEW_PREFIX)
        ? choice.slice(PREVIEW_PREFIX.length)
        : choice;

    const compactOverride =
      '<style>html,body{margin:0;padding:8px 10px !important;overflow:hidden !important;min-height:0 !important;background:#ffffff;}</style>';
    const rawDoc = buildHtmlPreviewSrcDoc(compactOverride + payload, 'light', isTw);
    return rawDoc;
  }, [choice]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        borderRadius: '7px',
        overflow: 'hidden',
        background: '#ffffff',
        border: '1px solid rgba(15, 23, 42, 0.16)',
        pointerEvents: 'none',
      }}
    >
      <iframe
        title="Quiz visual choice preview"
        srcDoc={srcDoc}
        sandbox=""
        scrolling="no"
        tabIndex={-1}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '128%',
          height: `${Math.round(height * 1.28)}px`,
          border: 'none',
          background: '#ffffff',
          transform: 'scale(0.78)',
          transformOrigin: 'top left',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
