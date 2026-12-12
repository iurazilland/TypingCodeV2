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
  '52': '13rem',
  '56': '14rem',
  '60': '15rem',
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
  '1/5': '20%',
  '2/5': '40%',
  '3/5': '60%',
  '4/5': '80%',
  '1/6': '16.666667%',
  '5/6': '83.333333%',
  '1/12': '8.333333%',
  '5/12': '41.666667%',
  '7/12': '58.333333%',
  '11/12': '91.666667%',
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
    '400': '#f87171', '500': '#ef4444', '600': '#dc2626', '700': '#b91c1c', '800': '#991b1b', '900': '#7f1d1d', '950': '#450a0a',
  },
  orange: {
    '50': '#fff7ed', '100': '#ffedd5', '200': '#fed7aa', '300': '#fdba74',
    '400': '#fb923c', '500': '#f97316', '600': '#ea580c', '700': '#c2410c', '800': '#9a3412', '900': '#7c2d12', '950': '#431407',
  },
  amber: {
    '50': '#fffbeb', '100': '#fef3c7', '200': '#fde68a', '300': '#fcd34d',
    '400': '#fbbf24', '500': '#f59e0b', '600': '#d97706', '700': '#b45309', '800': '#92400e', '900': '#78350f', '950': '#451a03',
  },
  yellow: {
    '50': '#fefce8', '100': '#fef9c3', '200': '#fef08a', '300': '#fde047',
    '400': '#facc15', '500': '#eab308', '600': '#ca8a04', '700': '#a16207', '800': '#854d0e', '900': '#713f12', '950': '#422006',
  },
  lime: {
    '50': '#f7fee7', '100': '#ecfccb', '200': '#d9f99d', '300': '#bef264',
    '400': '#a3e635', '500': '#84cc16', '600': '#65a30d', '700': '#4d7c0f', '800': '#3f6212', '900': '#365314', '950': '#1a2e05',
  },
  green: {
    '50': '#f0fdf4', '100': '#dcfce7', '200': '#bbf7d0', '300': '#86efac',
    '400': '#4ade80', '500': '#22c55e', '600': '#16a34a', '700': '#15803d', '800': '#166534', '900': '#14532d', '950': '#052e16',
  },
  emerald: {
    '50': '#ecfdf5', '100': '#d1fae5', '200': '#a7f3d0', '300': '#6ee7b7',
    '400': '#34d399', '500': '#10b981', '600': '#059669', '700': '#047857', '800': '#065f46', '900': '#064e3b', '950': '#022c22',
  },
  teal: {
    '50': '#f0fdfa', '100': '#ccfbf1', '200': '#99f6e4', '300': '#5eead4',
    '400': '#2dd4bf', '500': '#14b8a6', '600': '#0d9488', '700': '#0f766e', '800': '#115e59', '900': '#134e4a', '950': '#042f2e',
  },
  cyan: {
    '50': '#ecfeff', '100': '#cffafe', '200': '#a5f3fc', '300': '#67e8f9',
    '400': '#22d3ee', '500': '#06b6d4', '600': '#0891b2', '700': '#0e7490', '800': '#155e75', '900': '#164e63', '950': '#083344',
  },
  sky: {
    '50': '#f0f9ff', '100': '#e0f2fe', '200': '#bae6fd', '300': '#7dd3fc',
    '400': '#38bdf8', '500': '#0ea5e9', '600': '#0284c7', '700': '#0369a1', '800': '#075985', '900': '#0c4a6e', '950': '#082f49',
  },
  blue: {
    '50': '#eff6ff', '100': '#dbeafe', '200': '#bfdbfe', '300': '#93c5fd',
    '400': '#60a5fa', '500': '#3b82f6', '600': '#2563eb', '700': '#1d4ed8', '800': '#1e40af', '900': '#1e3a8a', '950': '#172554',
  },
  indigo: {
    '50': '#eef2ff', '100': '#e0e7ff', '200': '#c7d2fe', '300': '#a5b4fc',
    '400': '#818cf8', '500': '#6366f1', '600': '#4f46e5', '700': '#4338ca', '800': '#3730a3', '900': '#312e81', '950': '#1e1b4b',
  },
  violet: {
    '50': '#f5f3ff', '100': '#ede9fe', '200': '#ddd6fe', '300': '#c4b5fd',
    '400': '#a78bfa', '500': '#8b5cf6', '600': '#7c3aed', '700': '#6d28d9', '800': '#5b21b6', '900': '#4c1d95', '950': '#2e1065',
  },
  purple: {
    '50': '#faf5ff', '100': '#f3e8ff', '200': '#e9d5ff', '300': '#d8b4fe',
    '400': '#c084fc', '500': '#a855f7', '600': '#9333ea', '700': '#7e22ce', '800': '#6b21a8', '900': '#581c87', '950': '#3b0764',
  },
  fuchsia: {
    '50': '#fdf4ff', '100': '#fae8ff', '200': '#f5d0fe', '300': '#f0abfc',
    '400': '#e879f9', '500': '#d946ef', '600': '#c026d3', '700': '#a21caf', '800': '#86198f', '900': '#701a75', '950': '#4a044e',
  },
  pink: {
    '50': '#fdf2f8', '100': '#fce7f3', '200': '#fbcfe8', '300': '#f9a8d4',
    '400': '#f472b6', '500': '#ec4899', '600': '#db2777', '700': '#be185d', '800': '#9d174d', '900': '#831843', '950': '#500724',
  },
  rose: {
    '50': '#fff1f2', '100': '#ffe4e6', '200': '#fecdd3', '300': '#fda4af',
    '400': '#fb7185', '500': '#f43f5e', '600': '#e11d48', '700': '#be123c', '800': '#9f1239', '900': '#881337', '950': '#4c0519',
  },
  zinc: {
    '50': '#fafafa', '100': '#f4f4f5', '200': '#e4e4e7', '300': '#d4d4d8',
    '400': '#a1a1aa', '500': '#71717a', '600': '#52525b', '700': '#3f3f46', '800': '#27272a', '900': '#18181b', '950': '#09090b',
  },
  neutral: {
    '50': '#fafafa', '100': '#f5f5f5', '200': '#e5e5e5', '300': '#d4d4d4',
    '400': '#a3a3a3', '500': '#737373', '600': '#525252', '700': '#404040', '800': '#262626', '900': '#171717', '950': '#0a0a0a',
  },
  stone: {
    '50': '#fafaf9', '100': '#f5f5f4', '200': '#e7e5e4', '300': '#d6d3d1',
    '400': '#a8a29e', '500': '#78716c', '600': '#57534e', '700': '#44403c', '800': '#292524', '900': '#1c1917', '950': '#0c0a09',
  },
};

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function readArbitraryValue(token: string): string | null {
  if (!token.startsWith('[') || !token.endsWith(']')) return null;
  const inner = token.slice(1, -1).trim();
  if (!inner || /[<>;{}\\\r\n]/.test(inner) || inner.includes('/*') || inner.includes('*/') || inner.toLowerCase().includes('</')) {
    return null;
  }
  return inner.replace(/_/g, ' ');
}

const CSS_LENGTH_ARB_RE =
  /^(?:(?:calc|clamp|min|max|var)\(|(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vw|vh|%|pt|ch|ex|lh)$)/i;

function resolveColor(token: string): string | null {
  if (token === 'transparent') return 'transparent';
  if (token === 'current') return 'currentColor';
  if (token === 'inherit') return 'inherit';
  const wb = token.match(/^(white|black)(?:\/(\d{1,3}))?$/);
  if (wb) {
    const rgb = wb[1] === 'white' ? '255, 255, 255' : '0, 0, 0';
    if (!wb[2]) return wb[1] === 'white' ? '#ffffff' : '#000000';
    const alpha = Math.max(0, Math.min(100, Number(wb[2]))) / 100;
    return `rgba(${rgb}, ${alpha})`;
  }
  const arb = readArbitraryValue(token);
  if (arb) {
    if (CSS_LENGTH_ARB_RE.test(arb)) return null;
    return arb;
  }
  const m = token.match(/^([a-z]+)-(\d{2,3})(?:\/(\d{1,3}))?$/);
  if (!m) return null;
  const paletteRow = hasOwn(PALETTE, m[1]) ? PALETTE[m[1]] : undefined;
  const hex = paletteRow && hasOwn(paletteRow, m[2]) ? paletteRow[m[2]] : undefined;
  if (!hex) return null;
  if (!m[3]) return hex;
  const alpha = Math.max(0, Math.min(100, Number(m[3]))) / 100;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function resolveSize(token: string): string | null {
  const arb = readArbitraryValue(token);
  if (arb) return arb;
  if (token === 'screen') return '100vw';
  if (token === 'fit') return 'fit-content';
  if (token === 'min') return 'min-content';
  if (token === 'max') return 'max-content';
  return hasOwn(SPACING_SCALE, token) ? SPACING_SCALE[token] : null;
}

const TRANSFORM_COMPOSITE =
  'transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-rotate, 0deg)) scale(var(--tw-scale-x, 1), var(--tw-scale-y, 1));';
const SHADOW_COMPOSITE =
  'box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow, 0 0 #0000);';

function escapeCssSelector(cls: string): string {
  const leading = /^\d/.test(cls) ? `\\3${cls[0]} ` : '';
  const tail = leading ? cls.slice(1) : cls;
  return leading + tail.replace(/([^a-zA-Z0-9_-])/g, '\\$1');
}

function resolveUtilityDeclarations(base: string): string | null {
  const sp = (key: string): string | null =>
    (hasOwn(SPACING_SCALE, key) ? SPACING_SCALE[key] : null) ?? readArbitraryValue(key);

  if (base === 'group' || base === 'peer') return `/* tw-${base} */`;

  // Display & Layout
  const exact: Record<string, string> = {
    block: 'display: block;',
    'inline-block': 'display: inline-block;',
    inline: 'display: inline;',
    flex: 'display: flex;',
    'inline-flex': 'display: inline-flex;',
    grid: 'display: grid;',
    'inline-grid': 'display: inline-grid;',
    table: 'display: table;',
    'table-cell': 'display: table-cell;',
    contents: 'display: contents;',
    'flow-root': 'display: flow-root;',
    hidden: 'display: none;',
    container: 'width: 100%; margin-left: auto; margin-right: auto;',
    'flex-row': 'flex-direction: row;',
    'flex-row-reverse': 'flex-direction: row-reverse;',
    'flex-col': 'flex-direction: column;',
    'flex-col-reverse': 'flex-direction: column-reverse;',
    'flex-wrap': 'flex-wrap: wrap;',
    'flex-nowrap': 'flex-wrap: nowrap;',
    'flex-1': 'flex: 1 1 0%;',
    'flex-auto': 'flex: 1 1 auto;',
    'flex-none': 'flex: none;',
    grow: 'flex-grow: 1;',
    'flex-grow': 'flex-grow: 1;',
    'grow-0': 'flex-grow: 0;',
    'flex-grow-0': 'flex-grow: 0;',
    shrink: 'flex-shrink: 1;',
    'flex-shrink': 'flex-shrink: 1;',
    'shrink-0': 'flex-shrink: 0;',
    'flex-shrink-0': 'flex-shrink: 0;',
    'col-span-full': 'grid-column: 1 / -1;',
    'row-span-full': 'grid-row: 1 / -1;',
    'self-auto': 'align-self: auto;',
    'self-start': 'align-self: flex-start;',
    'self-end': 'align-self: flex-end;',
    'self-center': 'align-self: center;',
    'self-stretch': 'align-self: stretch;',
    'items-start': 'align-items: flex-start;',
    'items-center': 'align-items: center;',
    'items-end': 'align-items: flex-end;',
    'items-baseline': 'align-items: baseline;',
    'items-stretch': 'align-items: stretch;',
    'justify-start': 'justify-content: flex-start;',
    'justify-center': 'justify-content: center;',
    'justify-end': 'justify-content: flex-end;',
    'justify-between': 'justify-content: space-between;',
    'justify-around': 'justify-content: space-around;',
    'justify-evenly': 'justify-content: space-evenly;',
    'justify-items-start': 'justify-items: start;',
    'justify-items-center': 'justify-items: center;',
    'justify-items-end': 'justify-items: end;',
    'justify-items-stretch': 'justify-items: stretch;',
    'justify-self-auto': 'justify-self: auto;',
    'justify-self-start': 'justify-self: start;',
    'justify-self-center': 'justify-self: center;',
    'justify-self-end': 'justify-self: end;',
    'justify-self-stretch': 'justify-self: stretch;',
    'place-items-center': 'place-items: center;',
    'place-items-start': 'place-items: start;',
    'place-items-end': 'place-items: end;',
    'place-items-stretch': 'place-items: stretch;',
    'place-content-center': 'place-content: center;',
    'place-content-start': 'place-content: start;',
    'place-content-end': 'place-content: end;',
    'place-content-between': 'place-content: space-between;',
    'content-center': 'align-content: center;',
    'content-start': 'align-content: flex-start;',
    'content-end': 'align-content: flex-end;',
    'content-between': 'align-content: space-between;',
    'content-around': 'align-content: space-around;',
    'content-evenly': 'align-content: space-evenly;',
    'grid-flow-row': 'grid-auto-flow: row;',
    'grid-flow-col': 'grid-auto-flow: column;',
    'grid-flow-dense': 'grid-auto-flow: dense;',
    'grid-flow-row-dense': 'grid-auto-flow: row dense;',
    'grid-flow-col-dense': 'grid-auto-flow: column dense;',
    static: 'position: static;',
    relative: 'position: relative;',
    absolute: 'position: absolute;',
    fixed: 'position: fixed;',
    sticky: 'position: sticky;',
    visible: 'visibility: visible;',
    invisible: 'visibility: hidden;',
    'select-none': 'user-select: none;',
    'select-text': 'user-select: text;',
    'select-all': 'user-select: all;',
    'pointer-events-none': 'pointer-events: none;',
    'pointer-events-auto': 'pointer-events: auto;',
    'cursor-not-allowed': 'cursor: not-allowed;',
    'cursor-default': 'cursor: default;',
    'cursor-move': 'cursor: move;',
    'cursor-wait': 'cursor: wait;',
    'cursor-grab': 'cursor: grab;',
    'aspect-auto': 'aspect-ratio: auto;',
    'aspect-square': 'aspect-ratio: 1 / 1;',
    'aspect-video': 'aspect-ratio: 16 / 9;',
    'bg-cover': 'background-size: cover;',
    'bg-contain': 'background-size: contain;',
    'bg-center': 'background-position: center;',
    'bg-no-repeat': 'background-repeat: no-repeat;',
    'overflow-hidden': 'overflow: hidden;',
    'overflow-auto': 'overflow: auto;',
    'overflow-visible': 'overflow: visible;',
    'overflow-scroll': 'overflow: scroll;',
    'overflow-x-auto': 'overflow-x: auto;',
    'overflow-y-auto': 'overflow-y: auto;',
    'overflow-x-hidden': 'overflow-x: hidden;',
    'overflow-y-hidden': 'overflow-y: hidden;',
    'overflow-x-scroll': 'overflow-x: scroll;',
    'overflow-y-scroll': 'overflow-y: scroll;',
    'z-auto': 'z-index: auto;',
    'sr-only':
      'position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0;',
    'object-cover': 'object-fit: cover;',
    'object-contain': 'object-fit: contain;',
    'object-fill': 'object-fit: fill;',
    'object-center': 'object-position: center;',
    'whitespace-nowrap': 'white-space: nowrap;',
    'whitespace-normal': 'white-space: normal;',
    'whitespace-pre': 'white-space: pre;',
    'whitespace-pre-line': 'white-space: pre-line;',
    'whitespace-pre-wrap': 'white-space: pre-wrap;',
    'break-words': 'overflow-wrap: break-word;',
    'list-disc': 'list-style-type: disc;',
    'list-decimal': 'list-style-type: decimal;',
    'list-none': 'list-style-type: none;',
    'list-inside': 'list-style-position: inside;',
    'list-outside': 'list-style-position: outside;',
    'border-collapse': 'border-collapse: collapse;',
    'border-separate': 'border-collapse: separate;',
    'cursor-pointer': 'cursor: pointer;',
    'text-left': 'text-align: left;',
    'text-center': 'text-align: center;',
    'text-right': 'text-align: right;',
    'text-justify': 'text-align: justify;',
    'font-thin': 'font-weight: 100;',
    'font-extralight': 'font-weight: 200;',
    'font-light': 'font-weight: 300;',
    'font-normal': 'font-weight: 400;',
    'font-medium': 'font-weight: 500;',
    'font-semibold': 'font-weight: 600;',
    'font-bold': 'font-weight: 700;',
    'font-extrabold': 'font-weight: 800;',
    'font-black': 'font-weight: 900;',
    'font-sans': 'font-family: ui-sans-serif, system-ui, sans-serif;',
    'font-serif': 'font-family: ui-serif, Georgia, serif;',
    'font-mono': 'font-family: ui-monospace, monospace;',
    italic: 'font-style: italic;',
    underline: 'text-decoration-line: underline;',
    'line-through': 'text-decoration-line: line-through;',
    'no-underline': 'text-decoration-line: none;',
    uppercase: 'text-transform: uppercase;',
    lowercase: 'text-transform: lowercase;',
    capitalize: 'text-transform: capitalize;',
    truncate: 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;',
    'leading-none': 'line-height: 1;',
    'leading-tight': 'line-height: 1.25;',
    'leading-snug': 'line-height: 1.375;',
    'leading-normal': 'line-height: 1.5;',
    'leading-relaxed': 'line-height: 1.625;',
    'leading-loose': 'line-height: 2;',
    'tracking-tighter': 'letter-spacing: -0.05em;',
    'tracking-tight': 'letter-spacing: -0.025em;',
    'tracking-normal': 'letter-spacing: 0em;',
    'tracking-wide': 'letter-spacing: 0.025em;',
    'tracking-wider': 'letter-spacing: 0.05em;',
    'tracking-widest': 'letter-spacing: 0.1em;',
    rounded: 'border-radius: 0.25rem;',
    'rounded-sm': 'border-radius: 0.125rem;',
    'rounded-md': 'border-radius: 0.375rem;',
    'rounded-lg': 'border-radius: 0.5rem;',
    'rounded-xl': 'border-radius: 0.75rem;',
    'rounded-2xl': 'border-radius: 1rem;',
    'rounded-3xl': 'border-radius: 1.5rem;',
    'rounded-full': 'border-radius: 9999px;',
    'rounded-none': 'border-radius: 0px;',
    border: 'border-width: 1px; border-style: solid;',
    'border-0': 'border-width: 0px;',
    'border-2': 'border-width: 2px; border-style: solid;',
    'border-4': 'border-width: 4px; border-style: solid;',
    'border-8': 'border-width: 8px; border-style: solid;',
    'border-solid': 'border-style: solid;',
    'border-dashed': 'border-style: dashed;',
    'border-dotted': 'border-style: dotted;',
    'border-none': 'border-style: none;',
    'border-x': 'border-left-width: 1px; border-right-width: 1px; border-left-style: solid; border-right-style: solid;',
    'border-y': 'border-top-width: 1px; border-bottom-width: 1px; border-top-style: solid; border-bottom-style: solid;',
    'border-t': 'border-top-width: 1px; border-top-style: solid;',
    'border-b': 'border-bottom-width: 1px; border-bottom-style: solid;',
    'border-l': 'border-left-width: 1px; border-left-style: solid;',
    'border-r': 'border-right-width: 1px; border-right-style: solid;',
    'shadow-sm': `--tw-shadow: 0 1px 2px 0 var(--tw-shadow-color, rgba(0, 0, 0, 0.05)); ${SHADOW_COMPOSITE}`,
    shadow: `--tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgba(0, 0, 0, 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)); ${SHADOW_COMPOSITE}`,
    'shadow-md': `--tw-shadow: 0 4px 6px -1px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)), 0 2px 4px -2px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)); ${SHADOW_COMPOSITE}`,
    'shadow-lg': `--tw-shadow: 0 10px 15px -3px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)), 0 4px 6px -4px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)); ${SHADOW_COMPOSITE}`,
    'shadow-xl': `--tw-shadow: 0 20px 25px -5px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)), 0 8px 10px -6px var(--tw-shadow-color, rgba(0, 0, 0, 0.1)); ${SHADOW_COMPOSITE}`,
    'shadow-2xl': `--tw-shadow: 0 25px 50px -12px var(--tw-shadow-color, rgba(0, 0, 0, 0.25)); ${SHADOW_COMPOSITE}`,
    'shadow-inner': `--tw-shadow: inset 0 2px 4px 0 var(--tw-shadow-color, rgba(0, 0, 0, 0.05)); ${SHADOW_COMPOSITE}`,
    'shadow-none': `--tw-shadow: 0 0 #0000; ${SHADOW_COMPOSITE}`,
    'animate-spin': 'animation: spin 1s linear infinite;',
    'animate-pulse': 'animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;',
    'animate-bounce': 'animation: bounce 1s infinite;',
    transition: 'transition-property: color, background-color, border-color, opacity, box-shadow, transform; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);',
    'transition-all': 'transition-property: all; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);',
    'transition-colors': 'transition-property: color, background-color, border-color; transition-duration: 150ms;',
    'transition-opacity': 'transition-property: opacity; transition-duration: 150ms;',
    'transition-transform': 'transition-property: transform; transition-duration: 150ms;',
    'transition-shadow': 'transition-property: box-shadow; transition-duration: 150ms;',
    'ease-linear': 'transition-timing-function: linear;',
    'ease-in': 'transition-timing-function: cubic-bezier(0.4, 0, 1, 1);',
    'ease-out': 'transition-timing-function: cubic-bezier(0, 0, 0.2, 1);',
    'ease-in-out': 'transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);',
    ring: `--tw-ring-offset-shadow: 0 0 0 var(--tw-ring-offset-width, 0px) var(--tw-ring-offset-color, #fff); --tw-ring-shadow: 0 0 0 calc(3px + var(--tw-ring-offset-width, 0px)) var(--tw-ring-color, rgba(59, 130, 246, 0.5)); ${SHADOW_COMPOSITE}`,
    'ring-0': `--tw-ring-offset-shadow: 0 0 0 var(--tw-ring-offset-width, 0px) var(--tw-ring-offset-color, #fff); --tw-ring-shadow: 0 0 0 calc(0px + var(--tw-ring-offset-width, 0px)) var(--tw-ring-color, rgba(59, 130, 246, 0.5)); ${SHADOW_COMPOSITE}`,
    'ring-1': `--tw-ring-offset-shadow: 0 0 0 var(--tw-ring-offset-width, 0px) var(--tw-ring-offset-color, #fff); --tw-ring-shadow: 0 0 0 calc(1px + var(--tw-ring-offset-width, 0px)) var(--tw-ring-color, rgba(59, 130, 246, 0.5)); ${SHADOW_COMPOSITE}`,
    'ring-2': `--tw-ring-offset-shadow: 0 0 0 var(--tw-ring-offset-width, 0px) var(--tw-ring-offset-color, #fff); --tw-ring-shadow: 0 0 0 calc(2px + var(--tw-ring-offset-width, 0px)) var(--tw-ring-color, rgba(59, 130, 246, 0.5)); ${SHADOW_COMPOSITE}`,
    'ring-4': `--tw-ring-offset-shadow: 0 0 0 var(--tw-ring-offset-width, 0px) var(--tw-ring-offset-color, #fff); --tw-ring-shadow: 0 0 0 calc(4px + var(--tw-ring-offset-width, 0px)) var(--tw-ring-color, rgba(59, 130, 246, 0.5)); ${SHADOW_COMPOSITE}`,
    'outline-none': 'outline: 2px solid transparent; outline-offset: 2px;',
  };
  if (hasOwn(exact, base)) return exact[base];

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
    'text-5xl': 'font-size: 3rem; line-height: 1;',
    'text-6xl': 'font-size: 3.75rem; line-height: 1;',
    'text-7xl': 'font-size: 4.5rem; line-height: 1;',
  };
  if (hasOwn(textSizes, base)) return textSizes[base];

  // Max width
  const maxW: Record<string, string> = {
    'max-w-none': 'max-width: none;',
    'max-w-prose': 'max-width: 65ch;',
    'max-w-xs': 'max-width: 20rem;',
    'max-w-sm': 'max-width: 24rem;',
    'max-w-md': 'max-width: 28rem;',
    'max-w-lg': 'max-width: 32rem;',
    'max-w-xl': 'max-width: 36rem;',
    'max-w-2xl': 'max-width: 42rem;',
    'max-w-3xl': 'max-width: 48rem;',
    'max-w-4xl': 'max-width: 56rem;',
    'max-w-5xl': 'max-width: 64rem;',
    'max-w-6xl': 'max-width: 72rem;',
    'max-w-7xl': 'max-width: 80rem;',
    'max-w-full': 'max-width: 100%;',
    'max-w-screen-sm': 'max-width: 640px;',
    'max-w-screen-md': 'max-width: 768px;',
    'max-w-screen-lg': 'max-width: 1024px;',
    'max-w-screen-xl': 'max-width: 1280px;',
    'max-w-screen-2xl': 'max-width: 1536px;',
  };
  if (hasOwn(maxW, base)) return maxW[base];

  // Directional border widths: border-(t|r|b|l|x|y)-(0|2|4|8)
  let m: RegExpMatchArray | null;
  if ((m = base.match(/^border-(t|r|b|l|x|y)-(0|2|4|8)$/))) {
    const w = `${m[2]}px`;
    const solid = Number(m[2]) > 0;
    if (m[1] === 't') return `border-top-width: ${w};${solid ? ' border-top-style: solid;' : ''}`;
    if (m[1] === 'r') return `border-right-width: ${w};${solid ? ' border-right-style: solid;' : ''}`;
    if (m[1] === 'b') return `border-bottom-width: ${w};${solid ? ' border-bottom-style: solid;' : ''}`;
    if (m[1] === 'l') return `border-left-width: ${w};${solid ? ' border-left-style: solid;' : ''}`;
    if (m[1] === 'x') return `border-left-width: ${w}; border-right-width: ${w};${solid ? ' border-left-style: solid; border-right-style: solid;' : ''}`;
    return `border-top-width: ${w}; border-bottom-width: ${w};${solid ? ' border-top-style: solid; border-bottom-style: solid;' : ''}`;
  }

  // Rounded directional corners & arbitrary rounded
  if ((m = base.match(/^rounded-(\[.+\])$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb) return `border-radius: ${arb};`;
  }
  if ((m = base.match(/^rounded-(t|b|l|r|tl|tr|bl|br)(?:-(none|sm|md|lg|xl|2xl|3xl|full))?$/))) {
    const radii: Record<string, string> = {
      none: '0px', sm: '0.125rem', DEFAULT: '0.25rem', md: '0.375rem',
      lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem', full: '9999px',
    };
    const r = radii[m[2] || 'DEFAULT'];
    if (m[1] === 't') return `border-top-left-radius: ${r}; border-top-right-radius: ${r};`;
    if (m[1] === 'b') return `border-bottom-left-radius: ${r}; border-bottom-right-radius: ${r};`;
    if (m[1] === 'l') return `border-top-left-radius: ${r}; border-bottom-left-radius: ${r};`;
    if (m[1] === 'r') return `border-top-right-radius: ${r}; border-bottom-right-radius: ${r};`;
    if (m[1] === 'tl') return `border-top-left-radius: ${r};`;
    if (m[1] === 'tr') return `border-top-right-radius: ${r};`;
    if (m[1] === 'bl') return `border-bottom-left-radius: ${r};`;
    return `border-bottom-right-radius: ${r};`;
  }

  // Background gradients
  const gradDirs: Record<string, string> = {
    t: 'to top', tr: 'to top right', r: 'to right', br: 'to bottom right',
    b: 'to bottom', bl: 'to bottom left', l: 'to left', tl: 'to top left',
  };
  if ((m = base.match(/^bg-gradient-to-(t|tr|r|br|b|bl|l|tl)$/))) {
    return `background-image: linear-gradient(${gradDirs[m[1]]}, var(--tw-gradient-stops));`;
  }
  if ((m = base.match(/^from-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-gradient-from: ${c}; --tw-gradient-to: transparent; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);`;
  }
  if ((m = base.match(/^via-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-gradient-stops: var(--tw-gradient-from), ${c}, var(--tw-gradient-to, transparent);`;
  }
  if ((m = base.match(/^to-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-gradient-to: ${c};`;
  }

  // Max-width & Grid-cols arbitrary, order, basis, leading, opacity, z-index
  if ((m = base.match(/^max-w-(\[.+\])$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb) return `max-width: ${arb};`;
  }
  if ((m = base.match(/^grid-cols-(\[.+\])$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb) return `grid-template-columns: ${arb};`;
  }
  if ((m = base.match(/^order-(\d+|first|last|none)$/))) {
    const map: Record<string, string> = { first: '-9999', last: '9999', none: '0' };
    return `order: ${map[m[1]] ?? m[1]};`;
  }
  if ((m = base.match(/^basis-(.+)$/))) {
    const v = resolveSize(m[1]);
    if (v) return `flex-basis: ${v};`;
  }

  // Aspect arbitrary
  if ((m = base.match(/^aspect-(\[.+\])$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb) return `aspect-ratio: ${arb};`;
  }

  // Duration / Delay / Opacity / Z-index / Leading / Grid cols & rows / Span / Transform
  if ((m = base.match(/^duration-(\d+)$/))) return `transition-duration: ${m[1]}ms;`;
  if ((m = base.match(/^delay-(\d+)$/))) return `transition-delay: ${m[1]}ms;`;
  if ((m = base.match(/^opacity-(\d+)$/))) return `opacity: ${Number(m[1]) / 100};`;
  if ((m = base.match(/^-?z-(\d+)$/))) return `z-index: ${base.startsWith('-') ? '-' : ''}${m[1]};`;
  if ((m = base.match(/^leading-(\d+)$/))) return `line-height: ${Number(m[1]) * 0.25}rem;`;
  if ((m = base.match(/^leading-(\[.+\])$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb) return `line-height: ${arb};`;
  }
  if ((m = base.match(/^tracking-(\[.+\])$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb) return `letter-spacing: ${arb};`;
  }
  if ((m = base.match(/^grid-cols-(\d+)$/))) return `grid-template-columns: repeat(${m[1]}, minmax(0, 1fr));`;
  if ((m = base.match(/^grid-rows-(\d+)$/))) return `grid-template-rows: repeat(${m[1]}, minmax(0, 1fr));`;
  if ((m = base.match(/^col-span-(\d+)$/))) return `grid-column: span ${m[1]} / span ${m[1]};`;
  if ((m = base.match(/^col-start-(\d+|auto)$/))) return `grid-column-start: ${m[1]};`;
  if ((m = base.match(/^col-end-(\d+|auto)$/))) return `grid-column-end: ${m[1]};`;
  if ((m = base.match(/^row-span-(\d+)$/))) return `grid-row: span ${m[1]} / span ${m[1]};`;
  if ((m = base.match(/^row-start-(\d+|auto)$/))) return `grid-row-start: ${m[1]};`;
  if ((m = base.match(/^row-end-(\d+|auto)$/))) return `grid-row-end: ${m[1]};`;
  if ((m = base.match(/^scale-(\d+)$/))) {
    const s = Number(m[1]) / 100;
    return `--tw-scale-x: ${s}; --tw-scale-y: ${s}; ${TRANSFORM_COMPOSITE}`;
  }
  if ((m = base.match(/^-?translate-y-(.+)$/))) {
    const val = sp(m[1]);
    if (val) return `--tw-translate-y: ${base.startsWith('-') ? '-' : ''}${val}; ${TRANSFORM_COMPOSITE}`;
  }
  if ((m = base.match(/^-?translate-x-(.+)$/))) {
    const val = sp(m[1]);
    if (val) return `--tw-translate-x: ${base.startsWith('-') ? '-' : ''}${val}; ${TRANSFORM_COMPOSITE}`;
  }
  if ((m = base.match(/^-?rotate-(\d+)$/))) {
    return `--tw-rotate: ${base.startsWith('-') ? '-' : ''}${m[1]}deg; ${TRANSFORM_COMPOSITE}`;
  }

  // Positioning (inset-x / inset-y / inset / top / right / bottom / left)
  if ((m = base.match(/^-?(inset-x|inset-y|inset|top|right|bottom|left)-(.+)$/))) {
    const raw = sp(m[2]);
    if (raw) {
      const v = base.startsWith('-') && raw !== 'auto' ? `-${raw}` : raw;
      if (m[1] === 'inset') return `inset: ${v};`;
      if (m[1] === 'inset-x') return `left: ${v}; right: ${v};`;
      if (m[1] === 'inset-y') return `top: ${v}; bottom: ${v};`;
      return `${m[1]}: ${v};`;
    }
  }

  // Padding & Margin (with negative margins)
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
  if ((m = base.match(/^-?(m|mx|my|mt|mb|ml|mr)-(.+)$/))) {
    const raw = sp(m[2]);
    if (!raw) return null;
    const v = base.startsWith('-') && raw !== 'auto' ? `-${raw}` : raw;
    if (m[1] === 'm') return `margin: ${v};`;
    if (m[1] === 'mx') return `margin-left: ${v}; margin-right: ${v};`;
    if (m[1] === 'my') return `margin-top: ${v}; margin-bottom: ${v};`;
    if (m[1] === 'mt') return `margin-top: ${v};`;
    if (m[1] === 'mb') return `margin-bottom: ${v};`;
    if (m[1] === 'ml') return `margin-left: ${v};`;
    if (m[1] === 'mr') return `margin-right: ${v};`;
  }
  if ((m = base.match(/^(gap-x|gap-y|gap)-(.+)$/))) {
    const v = sp(m[2]);
    if (v) {
      if (m[1] === 'gap') return `gap: ${v};`;
      if (m[1] === 'gap-x') return `column-gap: ${v};`;
      if (m[1] === 'gap-y') return `row-gap: ${v};`;
    }
  }
  if ((m = base.match(/^size-(.+)$/))) {
    const v = resolveSize(m[1]);
    if (v) return `width: ${v}; height: ${v};`;
  }
  if ((m = base.match(/^w-(.+)$/))) {
    const v = resolveSize(m[1]);
    if (v) return `width: ${v};`;
  }
  if ((m = base.match(/^min-w-(.+)$/))) {
    const v = resolveSize(m[1]);
    if (v) return `min-width: ${v};`;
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
  if ((m = base.match(/^max-h-(.+)$/))) {
    if (m[1] === 'screen') return 'max-height: 100vh;';
    const v = resolveSize(m[1]);
    if (v) return `max-height: ${v};`;
  }

  // Colors & arbitrary text/bg/shadow
  if ((m = base.match(/^bg-(.+)$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb && /^(?:url|linear-gradient|radial-gradient)\(/i.test(arb)) {
      return `background-image: ${arb};`;
    }
    const c = resolveColor(m[1]);
    if (c) return `background-color: ${c};`;
  }
  if ((m = base.match(/^text-(.+)$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb && CSS_LENGTH_ARB_RE.test(arb)) {
      return `font-size: ${arb};`;
    }
    if (!arb || /^(?:#|rgb\(|rgba\(|hsl\(|hsla\(|current|inherit|transparent)/i.test(arb)) {
      const c = resolveColor(m[1]);
      if (c) return `color: ${c};`;
    }
  }
  if ((m = base.match(/^border-(t|r|b|l|x|y)-(.+)$/))) {
    const arb = readArbitraryValue(m[2]);
    if (arb && CSS_LENGTH_ARB_RE.test(arb)) {
      if (m[1] === 'x') return `border-left-width: ${arb}; border-right-width: ${arb}; border-left-style: solid; border-right-style: solid;`;
      if (m[1] === 'y') return `border-top-width: ${arb}; border-bottom-width: ${arb}; border-top-style: solid; border-bottom-style: solid;`;
      const side = { t: 'top', r: 'right', b: 'bottom', l: 'left' }[m[1]]!;
      return `border-${side}-width: ${arb}; border-${side}-style: solid;`;
    }
    const c = resolveColor(m[2]);
    if (c) {
      if (m[1] === 'x') return `border-left-color: ${c}; border-right-color: ${c};`;
      if (m[1] === 'y') return `border-top-color: ${c}; border-bottom-color: ${c};`;
      const side = { t: 'top', r: 'right', b: 'bottom', l: 'left' }[m[1]]!;
      return `border-${side}-color: ${c};`;
    }
  }
  if ((m = base.match(/^border-(.+)$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb && CSS_LENGTH_ARB_RE.test(arb)) {
      return `border-width: ${arb}; border-style: solid;`;
    }
    const c = resolveColor(m[1]);
    if (c) return `border-color: ${c};`;
  }
  if ((m = base.match(/^ring-offset-(0|1|2|4|8|\d+)$/))) {
    return `--tw-ring-offset-width: ${m[1]}px;`;
  }
  if ((m = base.match(/^ring-offset-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-ring-offset-color: ${c};`;
  }
  if ((m = base.match(/^ring-(.+)$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb && CSS_LENGTH_ARB_RE.test(arb)) {
      return `--tw-ring-offset-shadow: 0 0 0 var(--tw-ring-offset-width, 0px) var(--tw-ring-offset-color, #fff); --tw-ring-shadow: 0 0 0 calc(${arb} + var(--tw-ring-offset-width, 0px)) var(--tw-ring-color, rgba(59, 130, 246, 0.5)); ${SHADOW_COMPOSITE}`;
    }
    const c = resolveColor(m[1]);
    if (c) return `--tw-ring-color: ${c};`;
  }
  if ((m = base.match(/^shadow-(.+)$/))) {
    const arb = readArbitraryValue(m[1]);
    if (arb && (/\s/.test(arb) || /\d+(?:px|rem|em)\b/i.test(arb))) {
      return `--tw-shadow: ${arb}; ${SHADOW_COMPOSITE}`;
    }
    const c = resolveColor(m[1]);
    if (c) return `--tw-shadow-color: ${c};`;
  }

  return null;
}

const RESPONSIVE_MIN: Record<string, string> = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

function utilitySortRank(utility: string): number {
  if (/^text-(xs|sm|base|lg|[2-7]?xl|\[[\d.])/.test(utility)) return 1;
  if (/^leading-/.test(utility)) return 2;
  if (/^(block|inline|inline-block|flex|inline-flex|grid|inline-grid|table|table-cell|contents|flow-root)$/.test(utility)) return 3;
  if (utility === 'hidden') return 4;
  if (/^bg-gradient-to-/.test(utility)) return 5;
  if (/^from-/.test(utility)) return 6;
  if (/^via-/.test(utility)) return 7;
  if (/^to-/.test(utility)) return 8;
  if (/^p-/.test(utility)) return 10;
  if (/^p[xy]-/.test(utility)) return 11;
  if (/^p[trbl]-/.test(utility)) return 12;
  if (/^gap-/.test(utility) && !/^gap-[xy]-/.test(utility)) return 15;
  if (/^gap-[xy]-/.test(utility)) return 16;
  if (/^overflow-/.test(utility) && !/^overflow-[xy]-/.test(utility)) return 17;
  if (/^overflow-[xy]-/.test(utility)) return 18;
  if (/^-?m-/.test(utility)) return 20;
  if (/^-?m[xy]-/.test(utility)) return 21;
  if (/^-?m[trbl]-/.test(utility)) return 22;
  if (/^-?inset-/.test(utility) && !/^-?inset-[xy]-/.test(utility)) return 30;
  if (/^-?inset-[xy]-/.test(utility)) return 31;
  if (/^-?(top|right|bottom|left)-/.test(utility)) return 32;
  if (/^rounded(?:-|$)/.test(utility) && !/^rounded-[tblr]{1,2}(?:-|$)/.test(utility)) return 40;
  if (/^rounded-[tblr]{1,2}(?:-|$)/.test(utility)) return 41;
  if (utility === 'border' || /^border-(0|2|4|8)$/.test(utility)) return 50;
  if (/^border-[tblrxy](?:-(?:0|2|4|8|\[[\d.][^\]]*\]))?$/.test(utility)) return 51;
  if (/^border-(solid|dashed|dotted|none)$/.test(utility)) return 52;
  if (/^border-[tblrxy]-/.test(utility)) return 54;
  if (/^border-/.test(utility)) return 53;
  if (/^transition(?:-|$)/.test(utility)) return 60;
  if (/^duration-/.test(utility)) return 61;
  if (/^ease-/.test(utility)) return 62;
  if (/^delay-/.test(utility)) return 63;
  if (utility === 'ring' || /^ring-[0-4]$/.test(utility)) return 70;
  if (/^ring-/.test(utility)) return 71;
  return 0;
}

/**
 * Compiles Tailwind classes present in the given HTML into pure scoped CSS rules.
 */
export function compileTailwindUtilities(html: string): string {
  const classes = new Set<string>();
  const classAttrRe = /(?:^|[\s<])class\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
  let match: RegExpExecArray | null;
  while ((match = classAttrRe.exec(html || '')) !== null) {
    const raw = (match[1] ?? match[2] ?? match[3] ?? '').trim();
    for (const token of raw.split(/\s+/)) {
      if (token) classes.add(token);
    }
  }

  interface EmittedRule {
    rank: number;
    utility: string;
    css: string;
  }

  const splitTopLevelColons = (cls: string): string[] => {
    const parts: string[] = [];
    let cur = '';
    let bracket = 0;
    for (let k = 0; k < cls.length; k++) {
      const c = cls[k];
      if (c === '[') bracket++;
      else if (c === ']' && bracket > 0) bracket--;
      else if (c === ':' && bracket === 0) {
        parts.push(cur);
        cur = '';
        continue;
      }
      cur += c;
    }
    parts.push(cur);
    return parts;
  };

  const baseRules: EmittedRule[] = [];
  const darkRules: EmittedRule[] = [];
  const mediaRules: Record<string, EmittedRule[]> = { sm: [], md: [], lg: [], xl: [], '2xl': [] };
  const usedUtilities = new Set<string>();

  for (const fullCls of Array.from(classes)) {
    const parts = splitTopLevelColons(fullCls);
    const utility = parts[parts.length - 1];
    usedUtilities.add(utility);
    const variants = parts.slice(0, -1);

    const spaceY = utility.match(/^space-y-(.+)$/);
    const spaceX = utility.match(/^space-x-(.+)$/);
    const divideY = utility.match(/^divide-y(?:-(.+))?$/);
    const divideX = utility.match(/^divide-x(?:-(.+))?$/);
    const divideColor = utility.match(/^divide-(.+)$/);
    let selectorSuffix = '';
    let decl: string | null = null;
    const spaceSpacing = (key: string): string | null =>
      (hasOwn(SPACING_SCALE, key) ? SPACING_SCALE[key] : null) ?? readArbitraryValue(key);
    if (spaceY && spaceSpacing(spaceY[1])) {
      selectorSuffix = ' > * + *';
      decl = `margin-top: ${spaceSpacing(spaceY[1])};`;
    } else if (spaceX && spaceSpacing(spaceX[1])) {
      selectorSuffix = ' > * + *';
      decl = `margin-left: ${spaceSpacing(spaceX[1])};`;
    } else if (divideY && (!divideY[1] || ['0', '2', '4', '8'].includes(divideY[1]))) {
      selectorSuffix = ' > * + *';
      decl = `border-top-width: ${divideY[1] ? `${divideY[1]}px` : '1px'}; border-top-style: solid;`;
    } else if (divideX && (!divideX[1] || ['0', '2', '4', '8'].includes(divideX[1]))) {
      selectorSuffix = ' > * + *';
      decl = `border-left-width: ${divideX[1] ? `${divideX[1]}px` : '1px'}; border-left-style: solid;`;
    } else if (divideColor) {
      const dc = resolveColor(divideColor[1]);
      if (dc) {
        selectorSuffix = ' > * + *';
        decl = `border-color: ${dc};`;
      }
    }
    if (!decl) {
      decl = resolveUtilityDeclarations(utility);
    }

    if (!decl) continue;

    let selector = `.${escapeCssSelector(fullCls)}`;
    let pseudoElement = '';
    let mediaKey: string | null = null;
    let isDark = false;
    let unsupportedVariant = false;

    for (const v of variants) {
      if (hasOwn(RESPONSIVE_MIN, v)) {
        mediaKey = v;
      } else if (v === 'dark') {
        isDark = true;
      } else if (v === 'hover' || v === 'focus' || v === 'active' || v === 'disabled' || v === 'focus-within' || v === 'focus-visible' || v === 'checked') {
        selector += `:${v}`;
      } else if (v === 'first' || v === 'last') {
        selector += `:${v}-child`;
      } else if (v === 'odd') {
        selector += ':nth-child(odd)';
      } else if (v === 'even') {
        selector += ':nth-child(even)';
      } else if (v === 'placeholder' || v === 'before' || v === 'after') {
        pseudoElement += `::${v}`;
      } else if (v === 'group-hover') {
        selector = `.group:hover ${selector}`;
      } else if (v === 'group-focus') {
        selector = `.group:focus ${selector}`;
      } else if (v.startsWith('peer-')) {
        const state = v.slice(5);
        const ALLOWED_PEER_STATES = new Set([
          'hover', 'focus', 'checked', 'disabled', 'invalid', 'required', 'placeholder-shown', 'focus-visible',
        ]);
        if (!ALLOWED_PEER_STATES.has(state)) {
          unsupportedVariant = true;
          break;
        }
        selector = `.peer:${state} ~ ${selector}`;
      } else {
        unsupportedVariant = true;
        break;
      }
    }
    if (unsupportedVariant) continue;

    selector += pseudoElement + selectorSuffix;
    const declWithContent = (variants.includes('before') || variants.includes('after')) && !decl.includes('content:')
      ? `content: ""; ${decl}`
      : decl;
    const css = isDark
      ? `html[data-theme="dark"] ${selector}, body.dark ${selector} { ${declWithContent} }`
      : `${selector} { ${declWithContent} }`;
    const entry: EmittedRule = { rank: utilitySortRank(utility), utility, css };
    if (mediaKey) {
      mediaRules[mediaKey].push(entry);
    } else if (isDark) {
      darkRules.push(entry);
    } else {
      baseRules.push(entry);
    }
  }

  const sortCss = (list: EmittedRule[]) =>
    list
      .sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.utility.localeCompare(b.utility)))
      .map((r) => r.css);
  const allBase = sortCss(baseRules);
  const allDark = sortCss(darkRules);
  const usesCompositeVar =
    allBase.some((c) => c.includes('--tw-')) ||
    allDark.some((c) => c.includes('--tw-')) ||
    Object.values(mediaRules).some((list) => list.some((r) => r.css.includes('--tw-')));
  const sections: string[] = [];
  if (usesCompositeVar) {
    sections.push(
      '*, ::before, ::after { --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0deg; --tw-scale-x: 1; --tw-scale-y: 1; --tw-ring-offset-width: 0px; --tw-ring-offset-color: #fff; --tw-ring-offset-shadow: 0 0 #0000; --tw-ring-shadow: 0 0 #0000; --tw-shadow: 0 0 #0000; }'
    );
  }
  sections.push(...allBase, ...allDark);
  if (usedUtilities.has('container')) {
    for (const bp of ['sm', 'md', 'lg', 'xl', '2xl']) {
      mediaRules[bp].push({ rank: 0, utility: 'container', css: `.container { max-width: ${RESPONSIVE_MIN[bp]}; }` });
    }
  }
  for (const bp of ['sm', 'md', 'lg', 'xl', '2xl']) {
    if (mediaRules[bp].length > 0) {
      sections.push(`@media (min-width: ${RESPONSIVE_MIN[bp]}) {\n  ${sortCss(mediaRules[bp]).join('\n  ')}\n}`);
    }
  }
  if (usedUtilities.has('animate-spin')) {
    sections.push('@keyframes spin { to { transform: rotate(360deg); } }');
  }
  if (usedUtilities.has('animate-pulse')) {
    sections.push('@keyframes pulse { 50% { opacity: 0.5; } }');
  }
  if (usedUtilities.has('animate-bounce')) {
    sections.push('@keyframes bounce { 0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8,0,1,1); } 50% { transform: none; animation-timing-function: cubic-bezier(0,0,0.2,1); } }');
  }

  return sections.join('\n');
}
