'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building2, CreditCard, Sparkles } from 'lucide-react';
import {
  DEFAULT_ENTITLEMENT,
  getPlanLabel,
  type UserEntitlement,
} from '@/lib/billing/plans';

export default function SubscriptionCard({ isKo }: { isKo: boolean }) {
  const [entitlement, setEntitlement] = useState<UserEntitlement>(DEFAULT_ENTITLEMENT);
  const [isCanceling, setIsCanceling] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = async () => {
    try {
      const res = await fetch('/api/billing/entitlement', { cache: 'no-store' });
      const data = await res.json();
      if (data?.entitlement) setEntitlement(data.entitlement);
    } catch {
      // Keep default
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleCancel = async () => {
    if (!entitlement.subscription) return;
    setIsCanceling(true);
    setNotice(null);
    try {
      const res = await fetch('/api/payments/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscriptionId: entitlement.subscription.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Cancel failed');
      await load();
      setNotice(
        isKo
          ? '다음 결제 해지가 예약되었습니다. 만료일까지 계속 이용하실 수 있습니다.'
          : 'Renewal canceled. Your access remains active until period end.'
      );
    } catch (err: any) {
      setNotice(err?.message || (isKo ? '해지 처리 중 오류가 발생했습니다.' : 'Failed to cancel renewal.'));
    } finally {
      setIsCanceling(false);
    }
  };

  const activeSub = entitlement.subscription;
  const orgSub = entitlement.org_subscription;

  const formatDate = (iso?: string) => {
    if (!iso) return '-';
    try {
      return new Intl.DateTimeFormat(isKo ? 'ko-KR' : 'en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <section
      style={{
        background: 'rgba(15, 23, 42, 0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1.5px solid rgba(148, 163, 184, 0.26)',
        borderRadius: '22px',
        padding: '22px 24px',
        marginBottom: '22px',
        boxShadow: '0 12px 30px -6px rgba(2, 6, 23, 0.55)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CreditCard size={19} style={{ color: '#38bdf8' }} />
          <h2 style={{ fontSize: '1.06rem', fontWeight: 800, color: '#f8fafc', margin: 0 }}>
            {isKo ? '구독 및 이용권' : 'Subscription & Plan'}
          </h2>
          {!entitlement.paywall_enabled && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '3px 9px',
                borderRadius: '999px',
                background: 'rgba(14, 165, 233, 0.16)',
                border: '1px solid rgba(56, 189, 248, 0.38)',
                color: '#7dd3fc',
                fontSize: '0.73rem',
                fontWeight: 800,
              }}
            >
              <Sparkles size={12} />
              {isKo ? '테스트 기간 전체 무료 오픈' : 'Open Beta (All Free)'}
            </span>
          )}
        </div>

        <Link
          href="/pricing"
          style={{
            padding: '7px 14px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
            color: '#ffffff',
            textDecoration: 'none',
            fontSize: '0.8rem',
            fontWeight: 800,
          }}
        >
          {isKo ? '요금제 보기' : 'View Plans'}
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {orgSub && (
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(14, 165, 233, 0.14)', border: '1px solid rgba(56, 189, 248, 0.35)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: '#e0f2fe', fontWeight: 700 }}>
              <Building2 size={16} color="#38bdf8" />
              <span>
                {isKo
                  ? `소속 기관 이용권: ${orgSub.org_name || 'B2B 기관'} (${getPlanLabel(orgSub.plan_code, false)}, ${orgSub.seats}인)`
                  : `B2B Org Plan: ${orgSub.org_name || 'Organization'} (${getPlanLabel(orgSub.plan_code, true)}, ${orgSub.seats} seats)`}
              </span>
            </div>
            <span style={{ fontSize: '0.78rem', color: '#7dd3fc', fontWeight: 700 }}>
              {isKo ? `만료일: ${formatDate(orgSub.current_period_end)}` : `Valid until: ${formatDate(orgSub.current_period_end)}`}
            </span>
          </div>
        )}

        {activeSub ? (
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(30, 41, 59, 0.72)', border: '1px solid rgba(148, 163, 184, 0.22)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f8fafc' }}>
                {getPlanLabel(activeSub.plan_code, !isKo)}
                {activeSub.cancel_at_period_end && (
                  <span style={{ marginLeft: '8px', fontSize: '0.74rem', color: '#fbbf24', fontWeight: 800 }}>
                    ({isKo ? '해지 예약됨' : 'Cancels at period end'})
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '2px' }}>
                {isKo
                  ? `이용 기간 만료일: ${formatDate(activeSub.current_period_end)}`
                  : `Current period ends: ${formatDate(activeSub.current_period_end)}`}
              </div>
            </div>
            {!activeSub.cancel_at_period_end && (
              <button
                type="button"
                disabled={isCanceling}
                onClick={() => void handleCancel()}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(248, 113, 113, 0.42)',
                  background: 'rgba(239, 68, 68, 0.16)',
                  color: '#fca5a5',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: isCanceling ? 'not-allowed' : 'pointer',
                }}
              >
                {isCanceling ? (isKo ? '처리 중...' : 'Processing...') : isKo ? '구독 해지 예약' : 'Cancel Renewal'}
              </button>
            )}
          </div>
        ) : (
          !orgSub && (
            <div style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
              {isKo
                ? '현재 무료 플랜(파이썬 기본과정 + 코딩 문제풀이 무료) 이용 중입니다. 테스트 기간 동안에는 전체 강좌도 자유롭게 체험할 수 있습니다.'
                : 'Currently on the Free plan (Python Basic + Coding Problems). All courses are also open during the beta test period.'}
            </div>
          )
        )}

        {notice && (
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#7dd3fc' }}>{notice}</div>
        )}
      </div>
    </section>
  );
}
