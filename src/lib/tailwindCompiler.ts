/**
 * Zero-dependency local Tailwind CSS utility compiler for offline sandbox preview.
 * Scans HTML class attributes and emits corresponding CSS rules cleanly with zero network requests.
 */

const SPACING_SCALE: Record<string, string> = {
  '0': '0px',
  px: '1px',
  '0.5': '0.125rem',
  '1': '0.25rem',
  '1.5': '0.375rem',
  '2': '0.5rem',
  '2.5': '0.625rem',
  '3': '0.75rem',
  '3.5': '0.875rem',
  '4': '1rem',
  '5': '1.25rem',
  '6': '1.5rem',
  '7': '1.75rem',
  '8': '2rem',
  '9': '2.25rem',
  '10': '2.5rem',
  '11': '2.75rem',
  '12': '3rem',
  '14': '3.5rem',
  '16': '4rem',
  '20': '5rem',
  '24': '6rem',
  '28': '7rem',
  '32': '8rem',
  '36': '9rem',
  '40': '10rem',
  '44': '11rem',
  '48': '12rem',
  '56': '14rem',
  '64': '16rem',
  '72': '18rem',
  '80': '20rem',
  '96': '24rem',
  full: '100%',
  auto: 'auto',
  '1/2': '50%',
  '1/3': '33.333333%',
  '2/3': '66.666667%',
  '1/4': '25%',
  '3/4': '75%',
};

const PALETTE: Record<string, Record<string, string>> = {
  slate: {
    '50': '#f8fafc', '100': '#f1f5f9', '200': '#e2e8f0', '300': '#cbd5e1',
    '400': '#94a3b8', '500': '#64748b', '600': '#475569', '700': '#334155',
    '800': '#1e293b', '900': '#0f172a', '950': '#020617',
  },
  gray: {
    '50': '#f9fafb', '100': '#f3f4f6', '200': '#e5e7eb', '300': '#d1d5db',
    '400': '#9ca3af', '500': '#6b7280', '600': '#4b5563', '700': '#374151',
    '800': '#1f2937', '900': '#111827', '950': '#030712',
  },
  red: {
    '50': '#fef2f2', '100': '#fee2e2', '200': '#fecaca', '300': '#fca5a5',
    '400': '#f87171', '500': '#ef4444', '600': '#dc2626', '700': '#b91c1c', '800': '#991b1b', '900': '#7f1d1d',
  },
  orange: {
    '50': '#fff7ed', '100': '#ffedd5', '200': '#fed7aa', '300': '#fdba74',
    '400': '#fb923c', '500': '#f97316', '600': '#ea580c', '700': '#c2410c', '800': '#9a3412', '900': '#7c2d12',
  },
  amber: {
    '50': '#fffbeb', '100': '#fef3c7', '200': '#fde68a', '300': '#fcd34d',
    '400': '#fbbf24', '500': '#f59e0b', '600': '#d97706', '700': '#b45309', '800': '#92400e', '900': '#78350f',
  },
  yellow: {
    '50': '#fefce8', '100': '#fef9c3', '200': '#fef08a', '300': '#fde047',
    '400': '#facc15', '500': '#eab308', '600': '#ca8a04', '700': '#a16207', '800': '#854d0e', '900': '#713f12',
  },
  green: {
    '50': '#f0fdf4', '100': '#dcfce7', '200': '#bbf7d0', '300': '#86efac',
    '400': '#4ade80', '500': '#22c55e', '600': '#16a34a', '700': '#15803d', '800': '#166534', '900': '#14532d',
  },
  emerald: {
    '50': '#ecfdf5', '100': '#d1fae5', '200': '#a7f3d0', '300': '#6ee7b7',
    '400': '#34d399', '500': '#10b981', '600': '#059669', '700': '#047857', '800': '#065f46', '900': '#064e3b',
  },
  cyan: {
    '50': '#ecfeff', '100': '#cffafe', '200': '#a5f3fc', '300': '#67e8f9',
    '400': '#22d3ee', '500': '#06b6d4', '600': '#0891b2', '700': '#0e7490', '800': '#155e75', '900': '#164e63',
  },
  sky: {
    '50': '#f0f9ff', '100': '#e0f2fe', '200': '#bae6fd', '300': '#7dd3fc',
    '400': '#38bdf8', '500': '#0ea5e9', '600': '#0284c7', '700': '#0369a1', '800': '#075985', '900': '#0c4a6e',
  },
  blue: {
    '50': '#eff6ff', '100': '#dbeafe', '200': '#bfdbfe', '300': '#93c5fd',
    '400': '#60a5fa', '500': '#3b82f6', '600': '#2563eb', '700': '#1d4ed8', '800': '#1e40af', '900': '#1e3a8a',
  },
  indigo: {
    '50': '#eef2ff', '100': '#e0e7ff', '200': '#c7d2fe', '300': '#a5b4fc',
    '400': '#818cf8', '500': '#6366f1', '600': '#4f46e5', '700': '#4338ca', '800': '#3730a3', '900': '#312e81',
  },
  violet: {
    '50': '#f5f3ff', '100': '#ede9fe', '200': '#ddd6fe', '300': '#c4b5fd',
    '400': '#a78bfa', '500': '#8b5cf6', '600': '#7c3aed', '700': '#6d28d9', '800': '#5b21b6', '900': '#4c1d95',
  },
  purple: {
    '50': '#faf5ff', '100': '#f3e8ff', '200': '#e9d5ff', '300': '#d8b4fe',
    '400': '#c084fc', '500': '#a855f7', '600': '#9333ea', '700': '#7e22ce', '800': '#6b21a8', '900': '#581c87',
  },
  pink: {
    '50': '#fdf2f8', '100': '#fce7f3', '200': '#fbcfe8', '300': '#f9a8d4',
    '400': '#f472b6', '500': '#ec4899', '600': '#db2777', '700': '#be185d', '800': '#9d174d', '900': '#831843',
  },
};

function resolveColor(token: string): string | null {
  if (token === 'white') return '#ffffff';
  if (token === 'black') return '#000000';
  if (token === 'transparent') return 'transparent';
  if (token.startsWith('[') && token.endsWith(']')) return token.slice(1, -1);
  const m = token.match(/^([a-z]+)-(\d{2,3})(?:\/(\d{1,3}))?$/);
  if (!m) return null;
  const hex = PALETTE[m[1]]?.[m[2]];
  if (!hex) return null;
  if (!m[3]) return hex;
  const alpha = Math.max(0, Math.min(100, Number(m[3]))) / 100;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function resolveSize(token: string): string | null {
  if (token.startsWith('[') && token.endsWith(']')) return token.slice(1, -1);
  if (token === 'screen') return '100vw';
  if (token === 'fit') return 'fit-content';
  if (token === 'min') return 'min-content';
  if (token === 'max') return 'max-content';
  return SPACING_SCALE[token] ?? null;
}

function escapeCssSelector(cls: string): string {
  return cls.replace(/([^a-zA-Z0-9_-])/g, '\\$1');
}

function resolveUtilityDeclarations(base: string): string | null {
  const sp = (key: string): string | null => SPACING_SCALE[key] ?? (key.startsWith('[') && key.endsWith(']') ? key.slice(1, -1) : null);

  // Display & Layout
  const exact: Record<string, string> = {
    block: 'display: block;',
    'inline-block': 'display: inline-block;',
    inline: 'display: inline;',
    flex: 'display: flex;',
    'inline-flex': 'display: inline-flex;',
    grid: 'display: grid;',
    hidden: 'display: none;',
    'flex-row': 'flex-direction: row;',
    'flex-col': 'flex-direction: column;',
    'flex-wrap': 'flex-wrap: wrap;',
    'flex-nowrap': 'flex-wrap: nowrap;',
    'flex-1': 'flex: 1 1 0%;',
    'flex-auto': 'flex: 1 1 auto;',
    'flex-none': 'flex: none;',
    'items-start': 'align-items: flex-start;',
    'items-center': 'align-items: center;',
    'items-end': 'align-items: flex-end;',
    'items-stretch': 'align-items: stretch;',
    'justify-start': 'justify-content: flex-start;',
    'justify-center': 'justify-content: center;',
    'justify-end': 'justify-content: flex-end;',
    'justify-between': 'justify-content: space-between;',
    'justify-around': 'justify-content: space-around;',
    'justify-evenly': 'justify-content: space-evenly;',
    relative: 'position: relative;',
    absolute: 'position: absolute;',
    fixed: 'position: fixed;',
    sticky: 'position: sticky;',
    'inset-0': 'inset: 0px;',
    'overflow-hidden': 'overflow: hidden;',
    'overflow-auto': 'overflow: auto;',
    'cursor-pointer': 'cursor: pointer;',
    'text-left': 'text-align: left;',
    'text-center': 'text-align: center;',
    'text-right': 'text-align: right;',
    'font-normal': 'font-weight: 400;',
    'font-medium': 'font-weight: 500;',
    'font-semibold': 'font-weight: 600;',
    'font-bold': 'font-weight: 700;',
    'font-extrabold': 'font-weight: 800;',
    'font-sans': 'font-family: ui-sans-serif, system-ui, sans-serif;',
    'font-mono': 'font-family: ui-monospace, monospace;',
    italic: 'font-style: italic;',
    underline: 'text-decoration-line: underline;',
    'no-underline': 'text-decoration-line: none;',
    uppercase: 'text-transform: uppercase;',
    lowercase: 'text-transform: lowercase;',
    capitalize: 'text-transform: capitalize;',
    truncate: 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;',
    'leading-none': 'line-height: 1;',
    'leading-tight': 'line-height: 1.25;',
    'leading-normal': 'line-height: 1.5;',
    'leading-relaxed': 'line-height: 1.625;',
    'tracking-tight': 'letter-spacing: -0.025em;',
    'tracking-wide': 'letter-spacing: 0.025em;',
    'tracking-wider': 'letter-spacing: 0.05em;',
    rounded: 'border-radius: 0.25rem;',
    'rounded-sm': 'border-radius: 0.125rem;',
    'rounded-md': 'border-radius: 0.375rem;',
    'rounded-lg': 'border-radius: 0.5rem;',
    'rounded-xl': 'border-radius: 0.75rem;',
    'rounded-2xl': 'border-radius: 1rem;',
    'rounded-full': 'border-radius: 9999px;',
    'rounded-none': 'border-radius: 0px;',
    border: 'border-width: 1px; border-style: solid;',
    'border-0': 'border-width: 0px;',
    'border-2': 'border-width: 2px; border-style: solid;',
    'border-4': 'border-width: 4px; border-style: solid;',
    'border-t': 'border-top-width: 1px; border-top-style: solid;',
    'border-b': 'border-bottom-width: 1px; border-bottom-style: solid;',
    'border-l': 'border-left-width: 1px; border-left-style: solid;',
    'border-r': 'border-right-width: 1px; border-right-style: solid;',
    'shadow-sm': 'box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);',
    shadow: 'box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);',
    'shadow-md': 'box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);',
    'shadow-lg': 'box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);',
    'shadow-xl': 'box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);',
    'shadow-none': 'box-shadow: none;',
    transition: 'transition-property: color, background-color, border-color, opacity, box-shadow, transform; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);',
    'transition-all': 'transition-property: all; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);',
    'transition-colors': 'transition-property: color, background-color, border-color; transition-duration: 150ms;',
    'transition-transform': 'transition-property: transform; transition-duration: 150ms;',
    'transition-shadow': 'transition-property: box-shadow; transition-duration: 150ms;',
    'ring-2': 'box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);',
    'outline-none': 'outline: 2px solid transparent; outline-offset: 2px;',
  };
  if (exact[base]) return exact[base];

  // Text sizes
  const textSizes: Record<string, string> = {
    'text-xs': 'font-size: 0.75rem; line-height: 1rem;',
    'text-sm': 'font-size: 0.875rem; line-height: 1.25rem;',
    'text-base': 'font-size: 1rem; line-height: 1.5rem;',
    'text-lg': 'font-size: 1.125rem; line-height: 1.75rem;',
    'text-xl': 'font-size: 1.25rem; line-height: 1.75rem;',
    'text-2xl': 'font-size: 1.5rem; line-height: 2rem;',
    'text-3xl': 'font-size: 1.875rem; line-height: 2.25rem;',
    'text-4xl': 'font-size: 2.25rem; line-height: 2.5rem;',
  };
  if (textSizes[base]) return textSizes[base];

  // Max width
  const maxW: Record<string, string> = {
    'max-w-xs': 'max-width: 20rem;',
    'max-w-sm': 'max-width: 24rem;',
    'max-w-md': 'max-width: 28rem;',
    'max-w-lg': 'max-width: 32rem;',
    'max-w-xl': 'max-width: 36rem;',
    'max-w-2xl': 'max-width: 42rem;',
    'max-w-3xl': 'max-width: 48rem;',
    'max-w-4xl': 'max-width: 56rem;',
    'max-w-full': 'max-width: 100%;',
  };
  if (maxW[base]) return maxW[base];

  // Duration / Opacity / Z-index / Grid cols / Col span
  let m: RegExpMatchArray | null;
  if ((m = base.match(/^duration-(\d+)$/))) return `transition-duration: ${m[1]}ms;`;
  if ((m = base.match(/^opacity-(\d+)$/))) return `opacity: ${Number(m[1]) / 100};`;
  if ((m = base.match(/^z-(\d+)$/))) return `z-index: ${m[1]};`;
  if ((m = base.match(/^grid-cols-(\d+)$/))) return `grid-template-columns: repeat(${m[1]}, minmax(0, 1fr));`;
  if ((m = base.match(/^col-span-(\d+)$/))) return `grid-column: span ${m[1]} / span ${m[1]};`;
  if ((m = base.match(/^scale-(\d+)$/))) return `transform: scale(${Number(m[1]) / 100});`;
  if ((m = base.match(/^-?translate-y-(.+)$/))) {
    const val = sp(m[1]);
    if (val) return `transform: translateY(${base.startsWith('-') ? '-' : ''}${val});`;
  }
  if ((m = base.match(/^-?translate-x-(.+)$/))) {
    const val = sp(m[1]);
    if (val) return `transform: translateX(${base.startsWith('-') ? '-' : ''}${val});`;
  }
  if ((m = base.match(/^rotate-(\d+)$/))) return `transform: rotate(${m[1]}deg);`;

  // Padding & Margin
  if ((m = base.match(/^(p|px|py|pt|pb|pl|pr)-(.+)$/))) {
    const v = sp(m[2]);
    if (!v) return null;
    if (m[1] === 'p') return `padding: ${v};`;
    if (m[1] === 'px') return `padding-left: ${v}; padding-right: ${v};`;
    if (m[1] === 'py') return `padding-top: ${v}; padding-bottom: ${v};`;
    if (m[1] === 'pt') return `padding-top: ${v};`;
    if (m[1] === 'pb') return `padding-bottom: ${v};`;
    if (m[1] === 'pl') return `padding-left: ${v};`;
    if (m[1] === 'pr') return `padding-right: ${v};`;
  }
  if ((m = base.match(/^(m|mx|my|mt|mb|ml|mr)-(.+)$/))) {
    const v = sp(m[2]);
    if (!v) return null;
    if (m[1] === 'm') return `margin: ${v};`;
    if (m[1] === 'mx') return `margin-left: ${v}; margin-right: ${v};`;
    if (m[1] === 'my') return `margin-top: ${v}; margin-bottom: ${v};`;
    if (m[1] === 'mt') return `margin-top: ${v};`;
    if (m[1] === 'mb') return `margin-bottom: ${v};`;
    if (m[1] === 'ml') return `margin-left: ${v};`;
    if (m[1] === 'mr') return `margin-right: ${v};`;
  }
  if ((m = base.match(/^gap-(.+)$/))) {
    const v = sp(m[1]);
    if (v) return `gap: ${v};`;
  }
  if ((m = base.match(/^w-(.+)$/))) {
    const v = resolveSize(m[1]);
    if (v) return `width: ${v};`;
  }
  if ((m = base.match(/^h-(.+)$/))) {
    if (m[1] === 'screen') return 'height: 100vh;';
    const v = resolveSize(m[1]);
    if (v) return `height: ${v};`;
  }
  if ((m = base.match(/^min-h-(.+)$/))) {
    if (m[1] === 'screen') return 'min-height: 100vh;';
    const v = resolveSize(m[1]);
    if (v) return `min-height: ${v};`;
  }

  // Colors
  if ((m = base.match(/^bg-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `background-color: ${c};`;
  }
  if ((m = base.match(/^text-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `color: ${c};`;
  }
  if ((m = base.match(/^border-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `border-color: ${c};`;
  }

  return null;
}

const RESPONSIVE_MIN: Record<string, string> = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
};

/**
 * Compiles Tailwind classes present in the given HTML into pure scoped CSS rules.
 */
export function compileTailwindUtilities(html: string): string {
  const classes = new Set<string>();
  const classAttrRe = /\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  let match: RegExpExecArray | null;
  while ((match = classAttrRe.exec(html || '')) !== null) {
    const raw = (match[1] ?? match[2] ?? '').trim();
    for (const token of raw.split(/\s+/)) {
      if (token) classes.add(token);
    }
  }

  const baseRules: string[] = [];
  const darkRules: string[] = [];
  const mediaRules: Record<string, string[]> = { sm: [], md: [], lg: [], xl: [] };

  for (const fullCls of Array.from(classes)) {
    const parts = fullCls.split(':');
    const utility = parts[parts.length - 1];
    const variants = parts.slice(0, -1);

    const spaceY = utility.match(/^space-y-(.+)$/);
    const spaceX = utility.match(/^space-x-(.+)$/);
    let selectorSuffix = '';
    let decl: string | null = null;
    if (spaceY && SPACING_SCALE[spaceY[1]]) {
      selectorSuffix = ' > * + *';
      decl = `margin-top: ${SPACING_SCALE[spaceY[1]]};`;
    } else if (spaceX && SPACING_SCALE[spaceX[1]]) {
      selectorSuffix = ' > * + *';
      decl = `margin-left: ${SPACING_SCALE[spaceX[1]]};`;
    } else {
      decl = resolveUtilityDeclarations(utility);
    }

    if (!decl) continue;

    let selector = `.${escapeCssSelector(fullCls)}`;
    let mediaKey: string | null = null;
    let isDark = false;

    for (const v of variants) {
      if (RESPONSIVE_MIN[v]) {
        mediaKey = v;
      } else if (v === 'dark') {
        isDark = true;
      } else if (v === 'hover' || v === 'focus' || v === 'active') {
        selector += `:${v}`;
      } else if (v === 'group-hover') {
        selector = `.group:hover ${selector}`;
      }
    }
    selector += selectorSuffix;

    const rule = isDark
      ? `html[data-theme="dark"] ${selector}, body.dark ${selector} { ${decl} }`
      : `${selector} { ${decl} }`;
    if (mediaKey) {
      mediaRules[mediaKey].push(rule);
    } else if (isDark) {
      darkRules.push(rule);
    } else {
      baseRules.push(rule);
    }
  }

  const sections: string[] = [...baseRules, ...darkRules];
  for (const bp of ['sm', 'md', 'lg', 'xl']) {
    if (mediaRules[bp].length > 0) {
      sections.push(`@media (min-width: ${RESPONSIVE_MIN[bp]}) {\n  ${mediaRules[bp].join('\n  ')}\n}`);
    }
  }

  return sections.join('\n');
}
