'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

export default function TermsPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'transparent', padding: '48px 20px 80px' }}>
      <article style={{ maxWidth: '820px', margin: '0 auto', background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1px solid rgba(148, 163, 184, 0.2)', padding: '36px 32px', color: '#cbd5e1', lineHeight: 1.75 }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#f8fafc', marginTop: 0 }}>
          {isEn ? 'Terms of Service' : '이용약관'}
        </h1>
        <p style={{ fontSize: '0.84rem', color: '#94a3b8', marginBottom: '28px' }}>
          {isEn ? 'Effective Date: December 1, 2026' : '시행일: 2026년 12월 1일'}
        </p>

        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '1. Service Scope' : '제1조 (서비스 내용)'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'TypingCode provides interactive programming curricula (Block & Typing modes), coding problem practice, an online sandbox compiler, and B2B classroom management tools.'
              : 'TypingCode(이하 "서비스")는 인터랙티브 코딩 커리큘럼(블록·타이핑 모드), 코딩 문제풀이, 온라인 샌드박스 컴파일러 및 기관(B2B)용 학습 관리(LMS) 기능을 제공합니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '2. Free & Paid Subscriptions (B2C / B2B)' : '제2조 (무료 및 유료 이용권)'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'Python Basic and Coding Problems are offered free of charge. Paid Pro subscriptions (KRW 9,900/mo or USD 9.90/mo; 20% discount for annual plans) and B2B group plans (starting at 20 seats) grant access to all additional tracks and LMS features.'
              : '파이썬 기본과정과 코딩 문제풀이는 무료로 제공됩니다. 개인 Pro 유료 구독(월 9,900원 / 해외 $9.90, 연간 결제 시 20% 할인) 및 기관 B2B 플랜(기본 20인)을 통해 전체 유료 강좌 및 강사 관리 기능을 이용할 수 있습니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '3. Account Sharing & B2B IP Policy' : '제3조 (계정 공유 금지 및 B2B 접속 정책)'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'Accounts are licensed to individual learners. Unauthorized sharing, automated scraping of curriculum content, or exceeding contracted B2B seats is prohibited. B2B plans may enforce same-IP concurrent access controls.'
              : '회원 계정은 본인 1인 사용을 원칙으로 하며, 무단 계정 공유·커리큘럼 자동 수집(스크래핑)·계약 좌석 초과 이용은 금지됩니다. B2B 기관 플랜에서는 운영 정책에 따라 동일 IP 중복 접속 제한이 적용될 수 있습니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '4. Cancellation & Refunds' : '제4조 (청약철회 및 환불)'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn ? (
              <>Detailed cancellation and refund rules are governed by our <Link href="/refund" style={{ color: '#38bdf8', fontWeight: 700 }}>Refund Policy</Link>.</>
            ) : (
              <>구독 해지, 청약철회 및 환불 기준은 별도의 <Link href="/refund" style={{ color: '#38bdf8', fontWeight: 700 }}>환불정책</Link>에 따릅니다.</>
            )}
          </p>
        </section>
      </article>
    </div>
  );
}
