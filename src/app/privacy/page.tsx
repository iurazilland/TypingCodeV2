'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';

export default function PrivacyPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'transparent', padding: '48px 20px 80px' }}>
      <article style={{ maxWidth: '820px', margin: '0 auto', background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1px solid rgba(148, 163, 184, 0.2)', padding: '36px 32px', color: '#cbd5e1', lineHeight: 1.75 }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#f8fafc', marginTop: 0 }}>
          {isEn ? 'Privacy Policy' : '개인정보처리방침'}
        </h1>
        <p style={{ fontSize: '0.84rem', color: '#94a3b8', marginBottom: '28px' }}>
          {isEn ? 'Effective Date: December 1, 2026' : '시행일: 2026년 12월 1일'}
        </p>

        <section style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '1. Data We Collect' : '1. 수집하는 개인정보 항목'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'Account info (email, username, display name), learning progress (cleared levels, problem submissions, typing speed records), billing ledger records (order ID, payment status, receipt URL), and connection IP logs for security/B2B access control.'
              : '회원가입·로그인 정보(이메일, 아이디, 닉네임), 학습 기록(레벨 진도, 문제풀이 제출 기록, 타자 기록), 결제·구독 이력(주문번호, 결제상태, 영수증 URL), 부정 이용 방지 및 B2B 접속 정책 확인을 위한 접속 IP 정보를 수집할 수 있습니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '2. Payment Information Security' : '2. 결제 정보 보관 및 보안'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'TypingCode never stores raw credit card numbers or CVV codes. All card billing is processed directly by certified payment gateway (PG) providers.'
              : 'TypingCode는 회원의 신용카드 번호·CVC 등 민감 결제정보를 직접 저장하지 않으며, 모든 카드 결제는 공인 결제대행사(PG)의 보안 모듈을 통해 처리됩니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '3. Retention & Deletion' : '3. 보유 기간 및 파기'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'Personal data is deleted upon account withdrawal, except where retention is required by law (e.g., 5 years for e-commerce payment records under Korean law).'
              : '회원 탈퇴 시 개인정보는 지체 없이 파기합니다. 단, 전자상거래 등에서의 소비자보호에 관한 법률에 따라 대금결제 및 재화 등의 공급에 관한 기록은 5년간 보관합니다.'}
          </p>
        </section>
      </article>
    </div>
  );
}
