'use client';

import React, { useMemo, useState } from 'react';
import { Globe, Monitor, RefreshCw, Smartphone, Tablet } from 'lucide-react';
import { buildCssPreviewSrcDoc, buildHtmlPreviewSrcDoc } from '@/lib/htmlEvaluator';

interface WebPreviewProps {
  htmlCode: string;
  cssCode?: string;
  enableTailwind?: boolean;
  showViewportToggle?: boolean;
  theme?: 'light' | 'dark';
  title?: string;
  compact?: boolean;
  hideHeader?: boolean;
}

type ViewportSize = 'mobile' | 'tablet' | 'desktop';

export default function WebPreview({
  htmlCode,
  cssCode,
  enableTailwind = false,
  showViewportToggle = false,
  theme = 'light',
  title = 'Web Sandbox Live View',
  compact = false,
  hideHeader = false,
}: WebPreviewProps) {
  const [reloadKey, setReloadKey] = useState(0);
  const [viewport, setViewport] = useState<ViewportSize>('desktop');

  const srcDoc = useMemo(() => {
    if (cssCode !== undefined) {
      return buildCssPreviewSrcDoc(htmlCode, cssCode, theme);
    }
    return buildHtmlPreviewSrcDoc(htmlCode, theme, enableTailwind);
  }, [htmlCode, cssCode, enableTailwind, theme]);

  const frameBg = theme === 'dark' ? '#0f172a' : '#ffffff';
  const frameWidth = viewport === 'mobile' ? '375px' : viewport === 'tablet' ? '768px' : '100%';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: compact ? '140px' : '220px',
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
        style={{
          flex: 1,
          background: showViewportToggle && viewport !== 'desktop' ? '#0f172a' : frameBg,
          position: 'relative',
          minHeight: 0,
          display: 'flex',
          justifyContent: 'center',
          overflow: 'auto',
        }}
      >
        <iframe
          key={reloadKey}
          title={title}
          srcDoc={srcDoc}
          sandbox=""
          style={{
            width: frameWidth,
            maxWidth: '100%',
            height: '100%',
            minHeight: compact ? '140px' : '180px',
            border: showViewportToggle && viewport !== 'desktop' ? '1px solid rgba(56, 189, 248, 0.35)' : 'none',
            background: frameBg,
            display: 'block',
            transition: 'width 0.18s ease',
          }}
        />
      </div>
    </div>
  );
}
