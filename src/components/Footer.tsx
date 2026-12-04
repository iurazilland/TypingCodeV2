'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Keyboard } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export default function Footer() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isEn = language === 'en';

  // Do not render footer inside fullscreen practice/coding studio or code-typing arena
  const pathSegments = pathname?.split('/').filter(Boolean) || [];
  if (
    (pathSegments[0] === 'practice' && pathSegments.length >= 3) ||
    pathSegments[0] === 'code-typing'
  ) {
    return null;
  }

  const isHomeLanding =
    pathname === '/' ||
    pathname.startsWith('/ranking') ||
    pathname.startsWith('/code-typing');
  const linkColor = isHomeLanding ? '#525252' : '#475569';
  const copyrightColor = isHomeLanding ? '#737373' : '#94a3b8';
  const borderColor = isHomeLanding ? 'rgba(0, 0, 0, 0.08)' : '#cbd5e1';
  const bgColor = isHomeLanding ? '#ffffff' : '#e2eff6';

  return (
    <footer style={{
      background: bgColor,
      borderTop: `1px solid ${borderColor}`,
      padding: '28px 24px',
      transition: 'background-color 0.2s ease, border-color 0.2s ease',
    }}>
      <div style={{
        maxWidth: '1240px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div style={
            isHomeLanding
              ? {
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  background: '#06b6d4',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }
              : {
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  flexShrink: 0,
                }
          }>
            {isHomeLanding ? <Keyboard size={14} color="#ffffff" strokeWidth={2.2} /> : '⌨️'}
          </div>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: 800,
            letterSpacing: '-0.4px',
            color: '#0f172a',
          }}>
            Typing<span style={{ color: isHomeLanding ? '#06b6d4' : '#0891b2' }}>Code</span>
          </span>
        </Link>

        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          flexWrap: 'wrap',
        }}>
          {[
            { href: '/languages', ko: '언어학습', en: 'Learn' },
            { href: '/code-typing', ko: '코드타자', en: 'Code Typing' },
            { href: '/problems', ko: '문제풀이', en: 'Problems' },
            { href: '/ranking', ko: '리더보드', en: 'Leaderboard' },
            { href: '/pricing', ko: '요금제', en: 'Pricing' },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              style={{
                color: linkColor,
                textDecoration: 'none',
                fontSize: '0.86rem',
                fontWeight: 600,
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#0891b2'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = linkColor; }}
            >
              {isEn ? item.en : item.ko}
            </Link>
          ))}
        </nav>

        <div style={{ fontSize: '0.8rem', color: copyrightColor }}>
          &copy; 2026 TypingCode
        </div>
      </div>

      {/* Legal & Merchant Info Row (PG Review Ready) */}
      <div style={{
        maxWidth: '1240px',
        margin: '16px auto 0',
        paddingTop: '14px',
        borderTop: '1px solid rgba(148, 163, 184, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        fontSize: '0.76rem',
        color: '#64748b',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <Link href="/terms" style={{ color: '#475569', textDecoration: 'none', fontWeight: 700 }}>
            {isEn ? 'Terms of Service' : '이용약관'}
          </Link>
          <Link href="/privacy" style={{ color: '#475569', textDecoration: 'none', fontWeight: 700 }}>
            {isEn ? 'Privacy Policy' : '개인정보처리방침'}
          </Link>
          <Link href="/refund" style={{ color: '#475569', textDecoration: 'none', fontWeight: 700 }}>
            {isEn ? 'Refund Policy' : '결제·환불정책'}
          </Link>
        </div>
        <div>
          {isEn
            ? 'TypingCode · Contact: support@typingcode.kr'
            : '상호명: TypingCode | 문의: support@typingcode.kr (PG 심사 전 사업자정보 입력 예정)'}
        </div>
      </div>
    </footer>
  );
}
