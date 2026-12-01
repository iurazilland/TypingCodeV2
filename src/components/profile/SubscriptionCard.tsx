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
        background: '#ffffff',
        border: '1.5px solid #cbd5e1',
        borderRadius: '22px',
        padding: '22px 24px',
        marginBottom: '22px',
        boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CreditCard size={19} style={{ color: '#0284c7' }} />
          <h2 style={{ fontSize: '1.06rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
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
                background: '#ecfeff',
                border: '1px solid #a5f3fc',
                color: '#0369a1',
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
            background: '#0f172a',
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
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#f0f9ff', border: '1px solid #bae6fd', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: '#0c4a6e', fontWeight: 700 }}>
              <Building2 size={16} color="#0284c7" />
              <span>
                {isKo
                  ? `소속 기관 이용권: ${orgSub.org_name || 'B2B 기관'} (${getPlanLabel(orgSub.plan_code, false)}, ${orgSub.seats}인)`
                  : `B2B Org Plan: ${orgSub.org_name || 'Organization'} (${getPlanLabel(orgSub.plan_code, true)}, ${orgSub.seats} seats)`}
              </span>
            </div>
            <span style={{ fontSize: '0.78rem', color: '#0369a1', fontWeight: 700 }}>
              {isKo ? `만료일: ${formatDate(orgSub.current_period_end)}` : `Valid until: ${formatDate(orgSub.current_period_end)}`}
            </span>
          </div>
        )}

        {activeSub ? (
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
                {getPlanLabel(activeSub.plan_code, !isKo)}
                {activeSub.cancel_at_period_end && (
                  <span style={{ marginLeft: '8px', fontSize: '0.74rem', color: '#d97706', fontWeight: 800 }}>
                    ({isKo ? '해지 예약됨' : 'Cancels at period end'})
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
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
                  border: '1px solid #fca5a5',
                  background: '#fef2f2',
                  color: '#b91c1c',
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
            <div style={{ fontSize: '0.85rem', color: '#475569' }}>
              {isKo
                ? '현재 무료 플랜(파이썬 기본과정 + 코딩 문제풀이 무료) 이용 중입니다. 테스트 기간 동안에는 전체 강좌도 자유롭게 체험할 수 있습니다.'
                : 'Currently on the Free plan (Python Basic + Coding Problems). All courses are also open during the beta test period.'}
            </div>
          )
        )}

        {notice && (
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1' }}>{notice}</div>
        )}
      </div>
    </section>
  );
}
