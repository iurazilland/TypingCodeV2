'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { useAuth } from '@/lib/AuthContext';
import {
  B2B_MIN_SEATS,
  BILLING_PLANS,
  DEFAULT_ENTITLEMENT,
  calculatePlanAmount,
  formatAmount,
  type BillingCurrency,
  type PlanCode,
  type UserEntitlement,
} from '@/lib/billing/plans';

export default function PricingPage() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const isEn = language === 'en';

  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [currency, setCurrency] = useState<BillingCurrency>(isEn ? 'USD' : 'KRW');
  const [b2bSeats, setB2bSeats] = useState<number>(B2B_MIN_SEATS);
  const [entitlement, setEntitlement] = useState<UserEntitlement>(DEFAULT_ENTITLEMENT);
  const [schemaReady, setSchemaReady] = useState<boolean>(true);
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // B2B Inquiry modal state
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState<'academy' | 'school' | 'company' | 'government'>('academy');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  useEffect(() => {
    setCurrency(isEn ? 'USD' : 'KRW');
  }, [isEn]);

  useEffect(() => {
    if (user?.email && !contactEmail) {
      setContactEmail(user.email);
    }
  }, [user, contactEmail]);

  const loadEntitlement = async () => {
    try {
      const res = await fetch('/api/billing/entitlement', { cache: 'no-store' });
      const data = await res.json();
      if (data?.entitlement) setEntitlement(data.entitlement);
      if (typeof data?.schemaReady === 'boolean') setSchemaReady(data.schemaReady);
    } catch {
      // Keep default test-open entitlement
    }
  };

  useEffect(() => {
    void loadEntitlement();
  }, [user?.id]);

  const proPlanCode: PlanCode = cycle === 'yearly' ? 'pro_yearly' : 'pro_monthly';
  const b2bPlanCode: PlanCode = cycle === 'yearly' ? 'b2b_yearly' : 'b2b_monthly';

  const proCalc = calculatePlanAmount(proPlanCode, currency, 1);
  const b2bCalc = calculatePlanAmount(b2bPlanCode, currency, b2bSeats);

  const proEffectiveMonthly =
    cycle === 'yearly' ? Math.round(proCalc.amount / 12) : proCalc.amount;
  const b2bPerSeatMonthly =
    cycle === 'yearly'
      ? Math.round(b2bCalc.amount / 12 / b2bCalc.seats)
      : Math.round(b2bCalc.amount / b2bCalc.seats);

  const handleTestCheckout = async (planCode: PlanCode) => {
    if (!user) {
      setBanner({
        type: 'error',
        text: isEn
          ? 'Please sign in first to test checkout.'
          : '결제 테스트를 진행하려면 먼저 로그인해주세요.',
      });
      return;
    }

    setIsPaying(true);
    setBanner(null);
    try {
      const checkoutRes = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planCode, currency, seats: 1 }),
      });
      const checkoutData = await checkoutRes.json();
      if (!checkoutRes.ok) {
        throw new Error(checkoutData?.error || 'Checkout failed');
      }

      const session = checkoutData.session;
      if (session?.mode === 'mock') {
        const confirmRes = await fetch('/api/payments/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: session.orderId,
            paymentKey: session.clientPayload?.mockPaymentKey || `mock_${session.orderId}`,
            amount: session.amount,
          }),
        });
        const confirmData = await confirmRes.json();
        if (!confirmRes.ok) {
          throw new Error(confirmData?.error || 'Payment confirmation failed');
        }
        await loadEntitlement();
        setBanner({
          type: 'success',
          text: isEn
            ? `Test checkout completed (${BILLING_PLANS[planCode].nameEn}). Your Pro subscription is now active!`
            : `테스트 결제가 완료되었습니다 (${BILLING_PLANS[planCode].nameKo}). Pro 구독이 활성화되었습니다!`,
        });
      }
    } catch (err: any) {
      setBanner({
        type: 'error',
        text: err?.message || (isEn ? 'Checkout failed.' : '결제 처리 중 오류가 발생했습니다.'),
      });
    } finally {
      setIsPaying(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingInquiry(true);
    setBanner(null);
    try {
      const res = await fetch('/api/billing/b2b-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orgName,
          orgType,
          contactName,
          contactEmail,
          contactPhone,
          seats: b2bSeats,
          billingCycle: cycle,
          message: inquiryMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to submit inquiry');
      setIsInquiryOpen(false);
      setOrgName('');
      setContactName('');
      setContactPhone('');
      setInquiryMessage('');
      setBanner({
        type: 'success',
        text: isEn
          ? 'Your B2B inquiry has been submitted. Our team will reach out shortly.'
          : 'B2B 기관 도입 문의가 접수되었습니다. 담당자가 빠르게 연락드리겠습니다.',
      });
    } catch (err: any) {
      setBanner({
        type: 'error',
        text: err?.message || (isEn ? 'Failed to submit inquiry.' : '문의 접수에 실패했습니다.'),
      });
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'transparent', padding: '44px 20px 80px' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        {/* Test Period Open Banner */}
        {!entitlement.paywall_enabled && (
          <div
            style={{
              marginBottom: '26px',
              padding: '13px 18px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #ecfeff 0%, #eff6ff 100%)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#bae6fd', fontSize: '0.9rem', fontWeight: 700 }}>
              <Sparkles size={18} color="#0284c7" />
              <span>
                {isEn
                  ? 'Open Beta / Test Period: All courses and coding problems are currently open for free!'
                  : '현재 테스트 기간으로 모든 강좌와 코딩 문제풀이가 무료 오픈되어 있습니다. (정식 오픈 시 아래 요금제 적용)'}
              </span>
            </div>
            {entitlement.subscription && (
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#34d399',
                  background: '#d1fae5',
                  padding: '4px 10px',
                  borderRadius: '999px',
                }}
              >
                {isEn ? 'Active Pro Subscription' : 'Pro 구독 활성 중'}
              </span>
            )}
          </div>
        )}

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '34px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '999px',
              background: '#e0f2fe',
              color: '#38bdf8',
              fontSize: '0.78rem',
              fontWeight: 800,
              marginBottom: '12px',
            }}
          >
            <CreditCard size={14} />
            {isEn ? 'B2C & B2B Pricing' : '개인 · 기관 요금제'}
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', fontWeight: 900, color: '#f8fafc', margin: '0 0 12px', letterSpacing: '-0.03em' }}>
            {isEn ? 'Start Python Free, Upgrade Anytime' : '파이썬 기본과 문제풀이는 무료, 전체 강좌는 합리적으로'}
          </h1>
          <p style={{ fontSize: '0.98rem', color: '#94a3b8', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn
              ? 'Python Basic (113 levels) and 212 Coding Problems are always free. Save 20% with annual billing, or equip your school/academy starting at 20 seats.'
              : '파이썬 기본과정(113레벨)과 코딩 문제풀이(212문항)는 무료로 오픈됩니다. 연간 결제 시 20% 할인되며, 학원·학교 B2B는 기본 20인부터 시작합니다.'}
          </p>

          {/* Controls: Billing Cycle + Currency */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '24px' }}>
            <div style={{ display: 'inline-flex', padding: '4px', borderRadius: '12px', background: 'rgba(51, 65, 85, 0.65)', gap: '4px' }}>
              <button
                type="button"
                onClick={() => setCycle('monthly')}
                style={{
                  padding: '8px 18px',
                  borderRadius: '9px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  background: cycle === 'monthly' ? 'rgba(15, 23, 42, 0.88)' : 'transparent',
                  color: cycle === 'monthly' ? '#f8fafc' : '#94a3b8',
                  boxShadow: cycle === 'monthly' ? '0 2px 6px rgba(15,23,42,0.08)' : 'none',
                }}
              >
                {isEn ? 'Monthly' : '월간 결제'}
              </button>
              <button
                type="button"
                onClick={() => setCycle('yearly')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 18px',
                  borderRadius: '9px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  background: cycle === 'yearly' ? 'rgba(15, 23, 42, 0.88)' : 'transparent',
                  color: cycle === 'yearly' ? '#f8fafc' : '#94a3b8',
                  boxShadow: cycle === 'yearly' ? '0 2px 6px rgba(15,23,42,0.08)' : 'none',
                }}
              >
                <span>{isEn ? 'Yearly' : '연간 결제'}</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#34d399', background: '#d1fae5', padding: '2px 7px', borderRadius: '999px' }}>
                  -20%
                </span>
              </button>
            </div>

            <div style={{ display: 'inline-flex', padding: '4px', borderRadius: '12px', background: 'rgba(51, 65, 85, 0.65)', gap: '4px' }}>
              {(['KRW', 'USD'] as BillingCurrency[]).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '9px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    background: currency === cur ? '#0ea5e9' : 'transparent',
                    color: currency === cur ? '#ffffff' : '#94a3b8',
                  }}
                >
                  {cur === 'KRW' ? 'KRW (₩)' : 'USD ($)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {banner && (
          <div
            style={{
              marginBottom: '22px',
              padding: '13px 16px',
              borderRadius: '12px',
              background: banner.type === 'success' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
              border: `1px solid ${banner.type === 'success' ? 'rgba(52, 211, 153, 0.42)' : '#fca5a5'}`,
              color: banner.type === 'success' ? '#6ee7b7' : '#991b1b',
              fontSize: '0.88rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>{banner.text}</span>
            <button type="button" onClick={() => setBanner(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}>
              <X size={16} />
            </button>
          </div>
        )}

        {/* 3 Pricing Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '22px',
            alignItems: 'stretch',
          }}
        >
          {/* 1. Free Plan */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.88)',
              borderRadius: '20px',
              border: '1.5px solid rgba(148, 163, 184, 0.2)',
              padding: '28px 26px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 4px 18px rgba(15, 23, 42, 0.04)',
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#94a3b8', marginBottom: '6px' }}>
              {isEn ? 'STARTER' : '무료 시작'}
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#f8fafc', margin: '0 0 8px' }}>
              {isEn ? 'Free' : '무료 플랜'}
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#94a3b8', margin: '0 0 20px', minHeight: '40px' }}>
              {isEn
                ? 'Core Python foundation and full coding problem practice at zero cost.'
                : '파이썬 기초 입문부터 실전 코딩 문제풀이까지 무료로 시작하세요.'}
            </p>
            <div style={{ marginBottom: '22px' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#f8fafc' }}>
                {currency === 'KRW' ? '₩0' : '$0'}
              </span>
              <span style={{ fontSize: '0.88rem', color: '#94a3b8', marginLeft: '6px' }}>
                / {isEn ? 'forever' : '영구 무료'}
              </span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: '11px', flex: 1 }}>
              {(isEn
                ? [
                    'Python Basic Curriculum (113 Levels · 1,625 Steps)',
                    'Coding Problems Studio (212 Problems · 5,033 Test Cases)',
                    'Block Mode + Typing Mode + Step Debugger',
                    'Code Typing Speed Arena & Leaderboard',
                  ]
                : [
                    '파이썬 기본과정 전체 무료 (113레벨 · 1,625문항)',
                    '코딩 문제풀이 전체 무료 (212문항 · 5,033 테스트케이스)',
                    '블록 모드 + 타이핑 모드 + 단계별 메모리 디버거',
                    '코드타자 속도 연습 및 리더보드 참여',
                  ]
              ).map((feat, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', fontSize: '0.87rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                  <Check size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/languages"
              style={{
                display: 'block',
                textAlign: 'center',
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1.5px solid rgba(148, 163, 184, 0.26)',
                background: 'rgba(30, 41, 59, 0.72)',
                color: '#f8fafc',
                fontWeight: 800,
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              {isEn ? 'Start Learning Free' : '무료로 학습 시작하기'}
            </Link>
          </div>

          {/* 2. Pro B2C Plan */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.88)',
              borderRadius: '20px',
              border: '2px solid #0284c7',
              padding: '28px 26px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              boxShadow: '0 14px 36px rgba(2, 132, 199, 0.14)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-13px',
                right: '22px',
                background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                color: '#ffffff',
                fontSize: '0.73rem',
                fontWeight: 900,
                padding: '4px 12px',
                borderRadius: '999px',
              }}
            >
              {isEn ? 'RECOMMENDED · B2C' : '추천 · 개인 Pro'}
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#38bdf8', marginBottom: '6px' }}>
              {isEn ? 'INDIVIDUAL ALL-ACCESS' : '개인 전체 강좌 구독'}
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#f8fafc', margin: '0 0 8px' }}>
              Pro
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#94a3b8', margin: '0 0 20px', minHeight: '40px' }}>
              {isEn
                ? 'Unlock every language track, advanced curriculum, and upcoming multi-language block modes.'
                : '파이썬 심화부터 C · C++ · Java · Web · SQL 등 모든 언어 강좌를 무제한으로 수강합니다.'}
            </p>
            <div style={{ marginBottom: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#f8fafc' }}>
                  {formatAmount(proEffectiveMonthly, currency)}
                </span>
                <span style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
                  / {isEn ? 'mo' : '월'}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: cycle === 'yearly' ? '#34d399' : '#94a3b8', fontWeight: 700, marginTop: '4px' }}>
                {cycle === 'yearly'
                  ? isEn
                    ? `Billed annually at ${formatAmount(proCalc.amount, currency)} (20% off)`
                    : `연간 결제 ${formatAmount(proCalc.amount, currency)}/년 (20% 할인 적용)`
                  : isEn
                    ? 'Switch to yearly billing to save 20%'
                    : '연간 결제 전환 시 20% 할인 (월 ₩7,920)'}
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: '11px', flex: 1 }}>
              {(isEn
                ? [
                    'Everything in Free',
                    'Full access to all paid tracks (C, C++, Java, JS, SQL, Advanced Python)',
                    'Upcoming multi-language Block Mode support',
                    'Cloud progress sync & unlimited personal snippets',
                    'Cancel anytime before next billing date',
                  ]
                : [
                    '무료 플랜의 모든 기능 포함',
                    '전 언어 유료 커리큘럼 무제한 (C · C++ · Java · Web · SQL · 심화)',
                    '향후 추가되는 다국어 블록 모드 자동 이용',
                    '클라우드 학습 기록 동기화 및 스니펫 무제한 저장',
                    '다음 결제일 전 언제든 간편 해지 가능',
                  ]
              ).map((feat, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', fontSize: '0.87rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                  <Check size={16} color="#0284c7" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              disabled={isPaying || !schemaReady}
              onClick={() => void handleTestCheckout(proPlanCode)}
              style={{
                width: '100%',
                padding: '13px 16px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.92rem',
                cursor: isPaying || !schemaReady ? 'not-allowed' : 'pointer',
                opacity: isPaying || !schemaReady ? 0.65 : 1,
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.28)',
              }}
            >
              {isPaying
                ? isEn
                  ? 'Processing...'
                  : '처리 중...'
                : !schemaReady
                  ? isEn
                    ? 'DB Migration Pending (Test Open)'
                    : 'DB 마이그레이션 대기 중 (테스트 무료 오픈)'
                  : isEn
                    ? `Subscribe Pro (${cycle === 'yearly' ? 'Test Mode' : 'Test Mode'})`
                    : `Pro 구독 시작하기 (PG 연동 전 테스트 결제)`}
            </button>
          </div>

          {/* 3. B2B Organization Plan */}
          <div
            style={{
              background: '#0f172a',
              color: '#f8fafc',
              borderRadius: '20px',
              border: '1.5px solid #334155',
              padding: '28px 26px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 14px 36px rgba(15, 23, 42, 0.18)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 800, color: '#38bdf8', marginBottom: '6px' }}>
              <Building2 size={14} />
              <span>{isEn ? 'SCHOOLS · ACADEMIES · TEAMS' : '학원 · 학교 · 기관 B2B'}</span>
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: '0 0 8px' }}>
              {isEn ? 'B2B Group' : 'B2B 기관 플랜'}
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#94a3b8', margin: '0 0 18px', minHeight: '40px' }}>
              {isEn
                ? 'Starts at 20 seats with Instructor LMS dashboard, student progress control, and IP protection.'
                : '기본 20인부터 시작하는 학원·학교 전용 단체 플랜. 강사 LMS와 학생 진도 관리를 제공합니다.'}
            </p>

            {/* Interactive Seat Estimator (min 20 seats) */}
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(30, 41, 59, 0.85)',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                marginBottom: '18px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Users size={14} color="#38bdf8" />
                  {isEn ? 'Seat Count (Min 20)' : '이용 인원 (기본 20인)'}
                </span>
                <input
                  type="number"
                  min={B2B_MIN_SEATS}
                  max={1000}
                  step={5}
                  value={b2bSeats}
                  onChange={(e) => setB2bSeats(Math.max(B2B_MIN_SEATS, Number(e.target.value) || B2B_MIN_SEATS))}
                  style={{
                    width: '78px',
                    padding: '4px 8px',
                    borderRadius: '7px',
                    border: '1px solid #475569',
                    background: '#0f172a',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    textAlign: 'right',
                  }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#ffffff' }}>
                  {formatAmount(b2bCalc.amount, currency)}
                </span>
                <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  / {cycle === 'yearly' ? (isEn ? 'yr' : '년') : (isEn ? 'mo' : '월')}
                </span>
              </div>
              <div style={{ fontSize: '0.76rem', color: '#38bdf8', fontWeight: 700, marginTop: '3px' }}>
                {isEn
                  ? `${b2bCalc.seats} seats · ${formatAmount(b2bPerSeatMonthly, currency)}/seat/mo`
                  : `${b2bCalc.seats}인 기준 · 인당 월 ${formatAmount(b2bPerSeatMonthly, currency)}`}
              </div>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: '11px', flex: 1 }}>
              {(isEn
                ? [
                    'Base 20 seats (scalable anytime)',
                    'All language tracks & coding problems unlocked for members',
                    'Instructor LMS: classrooms, invite codes & student level control',
                    'B2B same-IP concurrent access protection policy ready',
                    'Invoice / bank transfer & annual 20% discount supported',
                  ]
                : [
                    '기본 20인 좌석 제공 (필요 시 인원 자유 증설)',
                    '소속 학생 전원 모든 강좌 및 문제풀이 오픈',
                    '강사 전용 LMS (클래스룸 · 초대코드 · 학생 레벨 제어)',
                    'B2B 동일 IP 중복 접속 차단 보안 정책 지원',
                    '세금계산서 · 계좌이체 · 연간 20% 할인 지원',
                  ]
              ).map((feat, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', fontSize: '0.87rem', color: '#e2e8f0', lineHeight: 1.45 }}>
                  <Check size={16} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setIsInquiryOpen(true)}
              style={{
                width: '100%',
                padding: '13px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(56, 189, 248, 0.5)',
                background: 'rgba(56, 189, 248, 0.16)',
                color: '#38bdf8',
                fontWeight: 800,
                fontSize: '0.92rem',
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Request B2B Quote / Onboarding' : 'B2B 도입 · 견적 문의하기'}
            </button>
          </div>
        </div>

        {/* Policy Footer Note */}
        <div
          style={{
            marginTop: '34px',
            padding: '18px 22px',
            borderRadius: '16px',
            background: 'rgba(15, 23, 42, 0.88)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            fontSize: '0.83rem',
            color: '#94a3b8',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <ShieldCheck size={18} color="#0284c7" />
            <span>
              {isEn
                ? '7-day refund policy applies to unused subscriptions. See our legal policies for full terms.'
                : '결제 후 7일 이내 미사용 시 전액 청약철회 가능합니다. 자세한 기준은 약관 및 환불정책을 확인해주세요.'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '14px', fontWeight: 700 }}>
            <Link href="/terms" style={{ color: '#38bdf8', textDecoration: 'none' }}>
              {isEn ? 'Terms' : '이용약관'}
            </Link>
            <Link href="/privacy" style={{ color: '#38bdf8', textDecoration: 'none' }}>
              {isEn ? 'Privacy' : '개인정보처리방침'}
            </Link>
            <Link href="/refund" style={{ color: '#38bdf8', textDecoration: 'none' }}>
              {isEn ? 'Refund Policy' : '환불정책'}
            </Link>
          </div>
        </div>
      </div>

      {/* B2B Inquiry Modal */}
      {isInquiryOpen && (
        <div
          onClick={() => setIsInquiryOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9000,
            background: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '480px',
              background: 'rgba(15, 23, 42, 0.88)',
              borderRadius: '20px',
              padding: '26px 24px',
              boxShadow: '0 24px 60px rgba(15, 23, 42, 0.28)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 900, color: '#f8fafc' }}>
                {isEn ? 'B2B Group Inquiry (20+ Seats)' : 'B2B 기관 도입 문의 (기본 20인+)'}
              </h3>
              <button type="button" onClick={() => setIsInquiryOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                required
                placeholder={isEn ? 'Organization / Academy Name *' : '기관 / 학원 / 학교명 *'}
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <select
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value as any)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem' }}
                >
                  <option value="academy">{isEn ? 'Academy' : '코딩 학원'}</option>
                  <option value="school">{isEn ? 'School / Univ' : '초·중·고 / 대학'}</option>
                  <option value="company">{isEn ? 'Company' : '기업 교육'}</option>
                  <option value="government">{isEn ? 'Public / Gov' : '공공기관'}</option>
                </select>
                <input
                  type="number"
                  min={B2B_MIN_SEATS}
                  max={10000}
                  value={b2bSeats}
                  onChange={(e) => setB2bSeats(Math.max(B2B_MIN_SEATS, Number(e.target.value) || B2B_MIN_SEATS))}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input
                  required
                  placeholder={isEn ? 'Contact Name *' : '담당자 성함 *'}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem' }}
                />
                <input
                  placeholder={isEn ? 'Phone (Optional)' : '연락처 (선택)'}
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem' }}
                />
              </div>
              <input
                required
                type="email"
                placeholder={isEn ? 'Contact Email *' : '담당자 이메일 *'}
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem' }}
              />
              <textarea
                rows={3}
                placeholder={isEn ? 'Expected start date, billing preference (invoice/card), or questions...' : '도입 희망 시기, 결제 방식(세금계산서/카드), 요청사항 등을 남겨주세요.'}
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.88rem', resize: 'vertical' }}
              />
              <button
                type="submit"
                disabled={isSubmittingInquiry}
                style={{
                  marginTop: '4px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#0f172a',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: isSubmittingInquiry ? 'not-allowed' : 'pointer',
                }}
              >
                {isSubmittingInquiry
                  ? isEn
                    ? 'Submitting...'
                    : '접수 중...'
                  : isEn
                    ? 'Submit Inquiry'
                    : '도입 문의 접수하기'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
