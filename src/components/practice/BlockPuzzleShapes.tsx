import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { BLOCK_GEOMETRY } from '@/lib/blockGeometry';

export interface BlockTraceInputProps {
  value: string;
  targetValue?: string;
  onChange: (val: string) => void;
  minChars?: number;
  minWidthPx?: number;
  height?: string;
  padding?: string;
  borderRadius?: string;
  fontSize?: string;
  fontWeight?: number;
  fontStyle?: string;
  background?: string;
  color?: string;
  ghostColor?: string;
  border?: string;
  boxShadow?: string;
  allowAnyText?: boolean;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
}

export const BlockTraceInput: React.FC<BlockTraceInputProps> = ({
  value,
  targetValue,
  onChange,
  minChars = 1,
  minWidthPx = 0,
  height = '24px',
  padding = '1px 6px',
  borderRadius = '6px',
  fontSize = '0.88rem',
  fontWeight = 800,
  fontStyle = 'normal',
  background = '#ffffff',
  color = '#0f172a',
  ghostColor = 'rgba(15, 23, 42, 0.36)',
  border = '1px solid rgba(0, 0, 0, 0.25)',
  boxShadow = 'none',
  allowAnyText = false,
  onFocus,
  onClick,
}) => {
  const valStr = value ?? '';
  const targetStr = targetValue ?? '';
  const effectiveMinWidth = Math.max(minWidthPx, 22);
  const isMismatch =
    targetValue !== undefined && !allowAnyText && valStr.length > 0 && !targetStr.startsWith(valStr);

  // Calculate visual monospace columns occupied by valStr (CJK/Hangul = 2 cols, ASCII = 1 col).
  // Slicing targetStr itself for the hidden prefix guarantees the visible ghost text
  // never shifts left or right by even a single pixel when typing Korean!
  let visualCols = 0;
  for (let i = 0; i < valStr.length; i++) {
    const code = valStr.charCodeAt(i);
    if (
      (code >= 0x1100 && code <= 0x11ff) ||
      (code >= 0x3130 && code <= 0x318f) ||
      (code >= 0xac00 && code <= 0xd7af)
    ) {
      visualCols += 2;
    } else {
      visualCols += 1;
    }
  }
  const hiddenTargetCols = Math.min(targetStr.length, visualCols);

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-grid',
        alignItems: 'center',
        minWidth: `${effectiveMinWidth}px`,
        height,
        borderRadius,
        background,
        border: isMismatch ? '1.5px solid #ef4444' : border,
        boxShadow,
        boxSizing: 'border-box',
        overflow: 'hidden',
        transition: 'border 0.15s, box-shadow 0.15s, background 0.15s',
      }}
    >
      {/* Native DOM auto-sizer for current value (symmetric left/right padding) */}
      <span
        aria-hidden="true"
        style={{
          gridArea: '1 / 1',
          visibility: 'hidden',
          whiteSpace: 'pre',
          padding,
          fontFamily: 'var(--font-mono)',
          fontVariantLigatures: 'none',
          fontFeatureSettings: '"liga" 0, "calt" 0',
          fontSize,
          fontWeight,
          fontStyle,
          pointerEvents: 'none',
          userSelect: 'none',
          boxSizing: 'border-box',
        }}
      >
        {valStr}
      </span>
      {targetStr.length > 0 && (
        <div
          aria-hidden="true"
          style={{
            gridArea: '1 / 1',
            padding,
            display: 'flex',
            alignItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontVariantLigatures: 'none',
            fontFeatureSettings: '"liga" 0, "calt" 0',
            fontSize,
            fontWeight,
            fontStyle,
            whiteSpace: 'pre',
            pointerEvents: 'none',
            userSelect: 'none',
            boxSizing: 'border-box',
          }}
        >
          <span style={{ visibility: 'hidden' }}>{targetStr.slice(0, hiddenTargetCols)}</span>
          <span style={{ color: ghostColor }}>{targetStr.slice(hiddenTargetCols)}</span>
        </div>
      )}
      <input
        type="text"
        value={valStr}
        placeholder=""
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onDragStart={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            const canvasEl = e.currentTarget.closest('#tour-col-canvas');
            if (!canvasEl) return;
            const inputs = Array.from(
              canvasEl.querySelectorAll<HTMLInputElement>('input[type="text"]:not(:disabled)')
            ).filter((el) => el.offsetParent !== null);
            if (inputs.length <= 1) return;
            const rects = new Map(inputs.map((el) => [el, el.getBoundingClientRect()]));
            inputs.sort((a, b) => {
              const ra = rects.get(a)!;
              const rb = rects.get(b)!;
              if (Math.abs(ra.top - rb.top) > 12) {
                return ra.top - rb.top;
              }
              return ra.left - rb.left;
            });
            const idx = inputs.indexOf(e.currentTarget);
            if (idx === -1) return;
            e.preventDefault();
            const nextIdx = e.shiftKey
              ? (idx - 1 + inputs.length) % inputs.length
              : (idx + 1) % inputs.length;
            inputs[nextIdx].focus();
          }
        }}
        onFocus={targetValue !== undefined ? undefined : onFocus}
        onClick={targetValue !== undefined ? undefined : onClick}
        onChange={(e) => onChange(e.target.value)}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          width: 'calc(100% + 2px)',
          height: '100%',
          padding,
          margin: 0,
          border: 'none',
          background: 'transparent',
          color: isMismatch ? '#dc2626' : color,
          fontWeight,
          fontFamily: 'var(--font-mono)',
          fontVariantLigatures: 'none',
          fontFeatureSettings: '"liga" 0, "calt" 0',
          fontStyle,
          fontSize,
          textAlign: 'left',
          outline: 'none',
          cursor: 'text',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
};

// ============================================================================
// Block outlines (Scratch-style)
// Every block draws ONE SVG path for its whole silhouette: fill, stroke, tab and a
// REAL notch hole. A connected tab therefore fits its notch exactly no matter which
// block paints first: no masks, no fake background patches, no z-index tricks.
// ============================================================================

const G = BLOCK_GEOMETRY;
const R = G.CORNER;
const HALF = 0.5; // shapes sit on the half pixel so shared edges collapse into one crisp line

const num = (v: number) => Math.round(v * 100) / 100;

// Scratch notch curve (36 x 8 at scale 1): relative cubic / line segments traced
// along +x while dipping toward +y.
const CONNECTOR: number[][] = [
  [2, 0, 3, 1, 4, 2],
  [4, 4],
  [1, 1, 2, 2, 4, 2],
  [12, 0],
  [2, 0, 3, -1, 4, -2],
  [4, -4],
  [1, -1, 2, -2, 4, -2],
];

// Trace the connector along (ux, uy), dipping toward (vx, vy).
const connector = (s: number, ux: number, uy: number, vx: number, vy: number) =>
  CONNECTOR.map((seg) => {
    const pts: string[] = [];
    for (let i = 0; i < seg.length; i += 2) {
      pts.push(`${num((seg[i] * ux + seg[i + 1] * vx) * s)} ${num((seg[i] * uy + seg[i + 1] * vy) * s)}`);
    }
    return `${seg.length === 6 ? 'c' : 'l'} ${pts.join(' ')}`;
  }).join(' ');

const CONN_W = 36 * G.NOTCH_SCALE;
const METHOD_CONN_L = 36 * G.METHOD_NOTCH_SCALE;
const NOTCH_RIGHTWARD = connector(G.NOTCH_SCALE, 1, 0, 0, 1); // top edge / C floor, left -> right
const TAB_LEFTWARD = connector(G.NOTCH_SCALE, -1, 0, 0, 1); // bottom edge / C ceiling, right -> left
const METHOD_NOTCH_DOWN = connector(G.METHOD_NOTCH_SCALE, 0, 1, -1, 0); // right edge, top -> bottom
const METHOD_TAB_UP = connector(G.METHOD_NOTCH_SCALE, 0, -1, -1, 0); // left edge, bottom -> top

const arc = (dx: number, dy: number, sweep: 0 | 1 = 1) => ` a ${R} ${R} 0 0 ${sweep} ${dx} ${dy}`;

export type OutlineKind = 'stack' | 'hat' | 'reporter' | 'method' | 'c';

export interface OutlineSpec {
  kind: OutlineKind;
  squareTL?: boolean; // a block is connected above
  squareBL?: boolean; // a block is connected below
  squareR?: boolean; // a method is attached on the right
  squareL?: boolean; // (method) attached to a host on the left
  rightNotch?: boolean; // accepts a method on the right
}

interface BoxEdges {
  tl: number;
  tr: number;
  br: number;
  bl: number;
  topNotch?: boolean;
  bottomTab?: boolean;
  rightNotch?: boolean;
  leftTab?: boolean;
}

function boxPath(w: number, h: number, e: BoxEdges): string {
  const X = G.NOTCH_X;
  let d = `M ${HALF} ${num(e.tl + HALF)}`;
  if (e.tl) d += arc(R, -R);
  if (e.topNotch) d += ` H ${X + HALF} ${NOTCH_RIGHTWARD}`;
  d += ` H ${num(w - e.tr + HALF)}`;
  if (e.tr) d += arc(R, R);
  if (e.rightNotch) d += ` V ${num((h - METHOD_CONN_L) / 2 + HALF)} ${METHOD_NOTCH_DOWN}`;
  d += ` V ${num(h - e.br + HALF)}`;
  if (e.br) d += arc(-R, R);
  if (e.bottomTab) d += ` H ${num(X + CONN_W + HALF)} ${TAB_LEFTWARD}`;
  d += ` H ${num(e.bl + HALF)}`;
  if (e.bl) d += arc(-R, -R);
  if (e.leftTab) d += ` V ${num((h + METHOD_CONN_L) / 2 + HALF)} ${METHOD_TAB_UP}`;
  return `${d} Z`;
}

function hatPath(w: number, h: number, squareBL: boolean): string {
  const bump = Math.max(0, Math.min(80, w - R - 12));
  let d = `M ${HALF} ${HALF} c ${num(bump * 0.26)} -16 ${num(bump * 0.74)} -16 ${num(bump)} 0`;
  d += ` H ${num(w - R + HALF)}${arc(R, R)} V ${num(h - R + HALF)}${arc(-R, R)}`;
  d += ` H ${num(G.NOTCH_X + CONN_W + HALF)} ${TAB_LEFTWARD} H ${num((squareBL ? 0 : R) + HALF)}`;
  if (!squareBL) d += arc(-R, -R);
  return `${d} Z`;
}

// C / E shape: arms span the full width, mouths are open on the right. Each mouth has a
// ceiling tab and a floor notch at the same x as every other connector.
function cPath(el: HTMLElement, rect: DOMRect, o: OutlineSpec): string {
  const w = rect.width;
  const h = rect.height;
  const S = G.SPINE_WIDTH;
  const X = G.NOTCH_X;
  const tl = o.squareTL ? 0 : R;
  const bl = o.squareBL ? 0 : R;
  let d = `M ${HALF} ${num(tl + HALF)}`;
  if (tl) d += arc(R, -R);
  d += ` H ${X + HALF} ${NOTCH_RIGHTWARD} H ${num(w - R + HALF)}${arc(R, R)}`;
  for (const child of Array.from(el.children)) {
    if ((child as HTMLElement).dataset.sec !== 'mouth') continue;
    const m = child.getBoundingClientRect();
    const top = m.top - rect.top;
    const bottom = m.bottom - rect.top;
    d += ` V ${num(top - R + HALF)}${arc(-R, R)}`;
    d += ` H ${num(S + X + CONN_W + HALF)} ${TAB_LEFTWARD} H ${num(S + R + HALF)}${arc(-R, R, 0)}`;
    d += ` V ${num(bottom - R + HALF)}${arc(R, R, 0)}`;
    d += ` H ${num(S + X + HALF)} ${NOTCH_RIGHTWARD} H ${num(w - R + HALF)}${arc(R, R)}`;
  }
  d += ` V ${num(h - R + HALF)}${arc(-R, R)} H ${num(X + CONN_W + HALF)} ${TAB_LEFTWARD} H ${num(bl + HALF)}`;
  if (bl) d += arc(-R, -R);
  return `${d} Z`;
}

function buildOutline(el: HTMLElement, o: OutlineSpec): string {
  const rect = el.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  if (!w || !h) return '';
  if (o.kind === 'c') return cPath(el, rect, o);
  if (o.kind === 'hat') return hatPath(w, h, !!o.squareBL);
  const rr = o.squareR ? 0 : R;
  if (o.kind === 'method') {
    const lr = o.squareL ? 0 : R;
    return boxPath(w, h, { tl: lr, bl: lr, tr: rr, br: rr, rightNotch: true, leftTab: true });
  }
  if (o.kind === 'reporter') {
    return boxPath(w, h, { tl: R, bl: R, tr: rr, br: rr, rightNotch: o.rightNotch });
  }
  return boxPath(w, h, {
    tl: o.squareTL ? 0 : R,
    bl: o.squareBL ? 0 : R,
    tr: rr,
    br: rr,
    topNotch: true,
    bottomTab: true,
    rightNotch: o.rightNotch,
  });
}

// One shared ResizeObserver redraws an outline when its block resizes without re-rendering,
// e.g. after a late font load. It fires after layout, before paint. Observing the block root
// is enough: any mouth that grows or shrinks changes the root height too.
const resizeHandlers = new WeakMap<Element, () => void>();
let resizeObserver: ResizeObserver | null = null;

const observeResize = (el: Element, cb: () => void) => {
  if (typeof ResizeObserver === 'undefined') return;
  if (!resizeObserver) {
    resizeObserver = new ResizeObserver((entries) => {
      const run = new Set<() => void>();
      for (const entry of entries) {
        const handler = resizeHandlers.get(entry.target);
        if (handler) run.add(handler);
      }
      run.forEach((f) => f());
    });
  }
  resizeHandlers.set(el, cb);
  resizeObserver.observe(el);
};

const unobserveResize = (el: Element) => {
  resizeHandlers.delete(el);
  resizeObserver?.unobserve(el);
};

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Measures the block root and writes its outline path directly, before paint.
// Redraws only when outline flags / branch count change or ResizeObserver detects
// a real size change on the block (or a C-block mouth), avoiding full-page reflows.
export function useBlockOutline(spec: OutlineSpec, mouthCount: number = 0) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const specRef = useRef(spec);
  specRef.current = spec;

  const draw = useCallback(() => {
    const el = rootRef.current;
    const path = pathRef.current;
    if (!el || !path) return;
    const d = buildOutline(el, specRef.current);
    if (!d) return;
    if (path.getAttribute('d') !== d) path.setAttribute('d', d);
    // Drops the plain-box fallback (see globals.css) once the real outline exists.
    if (!el.hasAttribute('data-drawn')) el.setAttribute('data-drawn', '');
  }, []);

  useIsoLayoutEffect(draw, [
    draw,
    spec.kind,
    spec.squareTL,
    spec.squareBL,
    spec.squareR,
    spec.squareL,
    spec.rightNotch,
    mouthCount,
  ]);

  useIsoLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observed: Element[] = [el];
    if (spec.kind === 'c') {
      el.querySelectorAll(':scope > [data-sec="mouth"]').forEach((m) => observed.push(m));
    }
    observed.forEach((node) => observeResize(node, draw));
    return () => observed.forEach((node) => unobserveResize(node));
  }, [draw, spec.kind, mouthCount]);

  return { rootRef, pathRef };
}

const OUTLINE_SVG_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  top: 0,
  width: '100%',
  height: '100%',
  overflow: 'visible',
  pointerEvents: 'none',
  zIndex: -1,
};

// The block silhouette. Lives inside an isolated block root, so all block content paints above it.
export const BlockOutline: React.FC<{ pathRef: React.Ref<SVGPathElement>; fill: string; stroke: string }> = ({
  pathRef,
  fill,
  stroke,
}) => (
  <svg aria-hidden="true" focusable="false" style={OUTLINE_SVG_STYLE}>
    <path ref={pathRef} data-outline="" fill={fill} stroke={stroke} strokeWidth={1} strokeLinejoin="round" />
  </svg>
);

// ============================================================================
// Insertion markers (Scratch-style): a grey copy of the dragged blocks placed inside
// the target stack itself, so the blocks below move aside exactly as they will on drop.
// ============================================================================

const MARKER_FILL = 'rgba(148, 163, 184, 0.35)';
const MARKER_STROKE = 'rgba(203, 213, 225, 0.8)';

export interface MarkerShape {
  width: number;
  height: number;
  paths: { d: string; x: number; y: number }[];
}

// Snapshot the outline paths of a rendered stack (taken once, when a drag starts).
// Reporters nested in argument slots are left out so the marker reads as a clean silhouette.
export const captureMarkerShape = (el: HTMLElement): MarkerShape => {
  const base = el.getBoundingClientRect();
  const paths: MarkerShape['paths'] = [];
  el.querySelectorAll<SVGPathElement>('path[data-outline]').forEach((p) => {
    const host = p.ownerSVGElement?.parentElement;
    if (!host || host.closest('.arg-slot-filled')) return;
    const r = host.getBoundingClientRect();
    paths.push({ d: p.getAttribute('d') || '', x: num(r.left - base.left), y: num(r.top - base.top) });
  });
  return { width: num(base.width), height: num(base.height), paths };
};

export const InsertionMarker: React.FC<{ shape: MarkerShape; style?: React.CSSProperties }> = ({ shape, style }) => (
  <div
    data-marker=""
    style={{
      position: 'relative',
      width: `${shape.width}px`,
      height: `${shape.height}px`,
      flexShrink: 0,
      pointerEvents: 'none',
      ...style,
    }}
  >
    <svg aria-hidden="true" focusable="false" style={{ ...OUTLINE_SVG_STYLE, zIndex: 'auto' }}>
      {shape.paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          transform={`translate(${p.x} ${p.y})`}
          fill={MARKER_FILL}
          stroke={MARKER_STROKE}
          strokeWidth={1}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  </div>
);

// Grey method marker; stretches to the height of the row it is inserted into.
export const GhostMethod: React.FC<{ width: number }> = ({ width }) => {
  const { rootRef, pathRef } = useBlockOutline({ kind: 'method', squareL: true });
  return (
    <div
      ref={rootRef}
      data-marker=""
      style={{
        position: 'relative',
        isolation: 'isolate',
        width: `${width}px`,
        minHeight: `${G.SLOT_HEIGHT}px`,
        alignSelf: 'stretch',
        flexShrink: 0,
        pointerEvents: 'none',
      }}
    >
      <BlockOutline pathRef={pathRef} fill={MARKER_FILL} stroke={MARKER_STROKE} />
    </div>
  );
};
