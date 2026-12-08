'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';

export default function RefundPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'transparent', padding: '48px 20px 80px' }}>
      <article style={{ maxWidth: '820px', margin: '0 auto', background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1px solid rgba(148, 163, 184, 0.2)', padding: '36px 32px', color: '#cbd5e1', lineHeight: 1.75 }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#f8fafc', marginTop: 0 }}>
          {isEn ? 'Refund & Cancellation Policy' : '결제 및 환불·청약철회 정책'}
        </h1>
        <p style={{ fontSize: '0.84rem', color: '#94a3b8', marginBottom: '28px' }}>
          {isEn ? 'Effective Date: December 1, 2026' : '시행일: 2026년 12월 1일'}
        </p>

        <section style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '1. Subscription Cancellation' : '1. 정기구독 해지'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'You may cancel renewal at any time from Profile > Subscription. You retain full access until the end of your current paid billing period, with no further charges.'
              : '프로필 > 내 구독 관리에서 언제든지 다음 결제 해지를 예약할 수 있으며, 이미 결제된 이용 기간 종료일까지 정상적으로 서비스를 이용할 수 있습니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '2. Full Refund (Within 7 Days)' : '2. 전액 환불 (결제 후 7일 이내)'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'A 100% refund is available within 7 days of payment if paid-tier content has not been accessed or used.'
              : '결제일로부터 7일 이내에 유료 강좌 이용 이력이 없는 경우 전액 환불(청약철회)이 가능합니다.'}
          </p>
        </section>

        <section style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#f8fafc' }}>
            {isEn ? '3. Annual & B2B Partial Refunds' : '3. 연간 결제 및 B2B 기관 중도 해지 환불'}
          </h2>
          <p style={{ fontSize: '0.92rem' }}>
            {isEn
              ? 'For annual plans or B2B group contracts canceled mid-term after 7 days, refunds are calculated by deducting the regular monthly fee for used months (or days) and statutory processing fees from the paid amount.'
              : '결제 후 7일이 경과하였거나 유료 강좌를 이용한 후 연간 구독 또는 B2B 기관 이용권을 중도 해지하는 경우, 결제 금액에서 이용 기간에 해당하는 정상 월 이용료 및 결제 수수료를 공제한 잔액을 환불합니다.'}
          </p>
        </section>
      </article>
    </div>
  );
}
