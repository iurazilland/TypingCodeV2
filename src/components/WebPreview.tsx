'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Monitor, RefreshCw, Smartphone, Tablet } from 'lucide-react';
import { buildCssPreviewSrcDoc, buildHtmlPreviewSrcDoc } from '@/lib/htmlEvaluator';

export type ViewportSize = 'mobile' | 'tablet' | 'desktop';

export const VIEWPORT_PRESETS: Record<ViewportSize, { width: number; label: string }> = {
  mobile: { width: 375, label: '375px' },
  tablet: { width: 768, label: '768px' },
  desktop: { width: 1024, label: '1024px+' },
};

interface WebPreviewProps {
  htmlCode: string;
  cssCode?: string;
  jsCode?: string;
  enableTailwind?: boolean;
  allowScripts?: boolean;
  showViewportToggle?: boolean;
  viewport?: ViewportSize;
  onViewportChange?: (vp: ViewportSize) => void;
  virtualScale?: boolean;
  onScaleChange?: (info: { virtualWidth: number; scale: number }) => void;
  theme?: 'light' | 'dark';
  title?: string;
  compact?: boolean;
  hideHeader?: boolean;
}

export default function WebPreview({
  htmlCode,
  cssCode,
  jsCode,
  enableTailwind = false,
  allowScripts = false,
  showViewportToggle = false,
  viewport: controlledViewport,
  onViewportChange,
  virtualScale = false,
  onScaleChange,
  theme = 'light',
  title = 'Web Sandbox Live View',
  compact = false,
  hideHeader = false,
}: WebPreviewProps) {
  const [reloadKey, setReloadKey] = useState(0);
  const [internalViewport, setInternalViewport] = useState<ViewportSize>('desktop');
  const viewport = controlledViewport ?? internalViewport;

  const setViewport = (next: ViewportSize) => {
    if (controlledViewport === undefined) {
      setInternalViewport(next);
    }
    onViewportChange?.(next);
  };

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  useEffect(() => {
    if (!virtualScale) return;
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      setStageSize((prev) => {
        const w = Math.round(rect.width);
        const h = Math.round(rect.height);
        if (prev.width === w && prev.height === h) return prev;
        return { width: w, height: h };
      });
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [virtualScale]);

  const srcDoc = useMemo(() => {
    let baseDoc =
      cssCode !== undefined
        ? buildCssPreviewSrcDoc(htmlCode, cssCode, theme)
        : buildHtmlPreviewSrcDoc(htmlCode, theme, enableTailwind);

    // Forward-compatible hook for JS-enabled tracks (e.g. web-interactive)
    if (allowScripts && jsCode) {
      const safeJs = jsCode.replace(/<\/script/gi, '<\\/script');
      const storageShim =
        '(function(){try{window.localStorage.setItem("__tc_t","1");window.localStorage.removeItem("__tc_t");}catch(e){var _s={};var m={get length(){return Object.keys(_s).length;},getItem:function(k){return Object.prototype.hasOwnProperty.call(_s,String(k))?_s[String(k)]:null;},setItem:function(k,v){_s[String(k)]=String(v);},removeItem:function(k){delete _s[String(k)];},clear:function(){_s={};},key:function(i){return Object.keys(_s)[i]||null;}};try{Object.defineProperty(window,"localStorage",{value:m,configurable:true});}catch(_){}}})();';
      baseDoc = baseDoc
        .replace(/default-src\s+'none'\s*;/i, "default-src 'none'; script-src 'unsafe-inline';")
        .replace('</body>', `<script>${storageShim}\ntry{\n${safeJs}\n}catch(_e){}</script></body>`);
    }
    return baseDoc;
  }, [htmlCode, cssCode, jsCode, allowScripts, enableTailwind, theme]);

  const frameBg = theme === 'dark' ? '#0f172a' : '#ffffff';

  const { virtualWidth, scale } = useMemo(() => {
    if (!virtualScale) {
      return { virtualWidth: 0, scale: 1 };
    }
    const cw = stageSize.width;
    const vw =
      viewport === 'mobile'
        ? 375
        : viewport === 'tablet'
          ? 768
          : Math.max(1024, cw || 1024);
    const sc = cw > 0 && vw > cw ? cw / vw : 1;
    return { virtualWidth: vw, scale: sc };
  }, [virtualScale, viewport, stageSize.width]);

  useEffect(() => {
    if (virtualScale && onScaleChange && virtualWidth > 0) {
      onScaleChange({ virtualWidth, scale });
    }
  }, [virtualScale, virtualWidth, scale, onScaleChange]);

  const legacyFrameWidth = viewport === 'mobile' ? '375px' : viewport === 'tablet' ? '768px' : '100%';
  const minStageH = compact ? 140 : 180;
  const stageH = Math.max(stageSize.height || minStageH, minStageH);
  const scaledOuterWidth = virtualScale && virtualWidth > 0 ? Math.floor(virtualWidth * scale) : undefined;
  const innerIframeHeight = virtualScale && scale < 1 ? Math.ceil(stageH / scale) : stageH;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: compact ? '140px' : '200px',
        background: hideHeader ? frameBg : 'rgba(15, 23, 42, 0.9)',
        border: hideHeader ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: hideHeader ? '0' : '16px',
        overflow: 'hidden',
        boxShadow: hideHeader ? 'none' : '0 8px 30px rgba(0, 0, 0, 0.4)',
      }}
    >
      {(!hideHeader || showViewportToggle) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '7px 12px',
            background: 'rgba(15, 23, 42, 0.88)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {!hideHeader && (
            <>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#f59e0b' }} />
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#10b981' }} />
              </div>

              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(15, 23, 42, 0.7)',
                  padding: '3px 10px',
                  borderRadius: '6px',
                  fontSize: '0.74rem',
                  color: '#94a3b8',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <Globe size={12} color="#06b6d4" />
                <span>https://sandbox.typingcode.internal/preview</span>
              </div>
            </>
          )}

          {showViewportToggle && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: hideHeader ? '0' : 'auto' }}>
              {(
                [
                  { id: 'mobile', label: '375px', Icon: Smartphone },
                  { id: 'tablet', label: '768px', Icon: Tablet },
                  { id: 'desktop', label: '100%', Icon: Monitor },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = viewport === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewport(id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 8px',
                      borderRadius: '5px',
                      border: active ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255, 255, 255, 0.12)',
                      background: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                      color: active ? '#38bdf8' : '#94a3b8',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Icon size={11} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title="새로고침"
            style={{
              marginLeft: 'auto',
              color: '#94a3b8',
              padding: '3px 5px',
              borderRadius: '4px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <RefreshCw size={12} />
          </button>
        </div>
      )}

      {/* Live Iframe Sandbox */}
      <div
        ref={stageRef}
        data-viewport={viewport}
        data-virtual-width={virtualScale ? String(virtualWidth) : undefined}
        data-scale={virtualScale ? scale.toFixed(3) : undefined}
        style={{
          flex: 1,
          background:
            (virtualScale && viewport !== 'desktop') || (showViewportToggle && viewport !== 'desktop')
              ? '#0b1220'
              : frameBg,
          position: 'relative',
          minHeight: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          overflow: virtualScale ? 'hidden' : 'auto',
        }}
      >
        {virtualScale ? (
          <div
            data-testid="web-preview-scale-box"
            style={{
              width: scaledOuterWidth ? `${scaledOuterWidth}px` : '100%',
              height: '100%',
              minHeight: `${minStageH}px`,
              overflow: 'hidden',
              position: 'relative',
              background: frameBg,
              boxShadow: viewport !== 'desktop' ? '0 0 0 1px rgba(56, 189, 248, 0.35)' : undefined,
              flexShrink: 0,
            }}
          >
            <iframe
              key={reloadKey}
              title={title}
              srcDoc={srcDoc}
              sandbox={allowScripts ? 'allow-scripts' : ''}
              style={{
                width: `${virtualWidth || 1024}px`,
                height: `${innerIframeHeight}px`,
                transform: scale < 1 ? `scale(${scale})` : undefined,
                transformOrigin: 'top left',
                border: 'none',
                background: frameBg,
                display: 'block',
              }}
            />
          </div>
        ) : (
          <iframe
            key={reloadKey}
            title={title}
            srcDoc={srcDoc}
            sandbox={allowScripts ? 'allow-scripts' : ''}
            style={{
              width: legacyFrameWidth,
              maxWidth: '100%',
              height: '100%',
              minHeight: compact ? '140px' : '180px',
              border: showViewportToggle && viewport !== 'desktop' ? '1px solid rgba(56, 189, 248, 0.35)' : 'none',
              background: frameBg,
              display: 'block',
              transition: 'width 0.18s ease',
            }}
          />
        )}
      </div>
    </div>
  );
}
