'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  B2B_MIN_SEATS,
  BILLING_PLANS,
  formatAmount,
  getPlanLabel,
  type BillingCurrency,
  type BillingSettings,
  type PlanCode,
} from '@/lib/billing/plans';
import type { OrganizationRow, UserProfile } from '@/lib/supabase/types';

interface AdminBillingPanelProps {
  users: UserProfile[];
  organizations: OrganizationRow[];
  onRefreshParent?: () => void;
}

interface SubRow {
  id: string;
  user_id: string | null;
  org_id: string | null;
  plan_code: PlanCode;
  status: string;
  seats: number;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  provider: string;
  note: string | null;
}

interface PaymentRow {
  id: string;
  order_id: string;
  user_id: string | null;
  org_id: string | null;
  plan_code: PlanCode;
  seats: number;
  amount: number;
  currency: BillingCurrency;
  status: string;
  provider: string;
  paid_at: string | null;
  created_at: string;
}

interface InquiryRow {
  id: string;
  org_name: string;
  org_type: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  seats: number;
  billing_cycle: string;
  message: string | null;
  status: 'new' | 'contacted' | 'approved' | 'closed';
  created_at: string;
}

export default function AdminBillingPanel({
  users,
  organizations,
  onRefreshParent,
}: AdminBillingPanelProps) {
  const [settings, setSettings] = useState<BillingSettings>({
    paywall_enabled: false,
    b2b_block_same_ip_enabled: false,
    free_tracks: ['py-basic', 'python-basic', 'python'],
    problems_free: true,
  });
  const [subs, setSubs] = useState<SubRow[]>([]);
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [schemaMissing, setSchemaMissing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Manual Grant Form (B2C / B2B)
  const [grantMode, setGrantMode] = useState<'b2c' | 'b2b'>('b2c');
  const [targetUserId, setTargetUserId] = useState<string>('');
  const [targetOrgId, setTargetOrgId] = useState<string>('');
  const [grantPlan, setGrantPlan] = useState<PlanCode>('pro_monthly');
  const [grantSeats, setGrantSeats] = useState<number>(B2B_MIN_SEATS);
  const [grantDays, setGrantDays] = useState<number>(30);
  const [grantNote, setGrantNote] = useState<string>('');
  const [isGranting, setIsGranting] = useState(false);

  const loadBillingData = useCallback(async () => {
    setIsLoading(true);
    try {
      const supabase = createClient();
      const [settingsRes, subsRes, payRes, inqRes] = await Promise.all([
        supabase.from('billing_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('subscriptions').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('payments').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('b2b_inquiries').select('*').order('created_at', { ascending: false }).limit(50),
      ]);

      if (settingsRes.error && settingsRes.error.code === '42P01') {
        setSchemaMissing(true);
        return;
      }
      if (settingsRes.error && settingsRes.error.message.includes('billing_settings')) {
        setSchemaMissing(true);
        return;
      }

      setSchemaMissing(false);
      if (settingsRes.data) {
        setSettings({
          paywall_enabled: Boolean(settingsRes.data.paywall_enabled),
          b2b_block_same_ip_enabled: Boolean(settingsRes.data.b2b_block_same_ip_enabled),
          free_tracks: Array.isArray(settingsRes.data.free_tracks)
            ? settingsRes.data.free_tracks
            : ['py-basic', 'python-basic', 'python'],
          problems_free: settingsRes.data.problems_free !== false,
        });
      }
      setSubs((subsRes.data || []) as SubRow[]);
      setPayments((payRes.data || []) as PaymentRow[]);
      setInquiries((inqRes.data || []) as InquiryRow[]);
    } catch {
      setSchemaMissing(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBillingData();
  }, [loadBillingData]);

  const toggleSetting = async (
    field: 'paywall_enabled' | 'b2b_block_same_ip_enabled' | 'problems_free'
  ) => {
    setIsSavingSettings(true);
    setNotice(null);
    const nextVal = !settings[field];
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('billing_settings')
        .update({ [field]: nextVal })
        .eq('id', 1);
      if (error) throw error;
      setSettings((prev) => ({ ...prev, [field]: nextVal }));
      setNotice({ type: 'success', text: '전역 결제·접근 정책이 즉시 반영되었습니다.' });
    } catch (err: any) {
      setNotice({ type: 'error', text: err?.message || '정책 저장에 실패했습니다.' });
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleManualGrant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (grantMode === 'b2c' && !targetUserId) {
      setNotice({ type: 'error', text: '이용권을 부여할 회원을 선택해주세요.' });
      return;
    }
    if (grantMode === 'b2b' && !targetOrgId) {
      setNotice({ type: 'error', text: '이용권을 부여할 기관(Organization)을 선택해주세요.' });
      return;
    }

    setIsGranting(true);
    setNotice(null);
    try {
      const supabase = createClient();
      const now = new Date();
      const periodEnd = new Date(now.getTime() + Math.max(1, grantDays) * 24 * 60 * 60 * 1000);
      const seats = grantMode === 'b2b' ? Math.max(B2B_MIN_SEATS, grantSeats) : 1;

      const { error: subErr } = await supabase.from('subscriptions').insert({
        user_id: grantMode === 'b2c' ? targetUserId : null,
        org_id: grantMode === 'b2b' ? targetOrgId : null,
        plan_code: grantPlan,
        status: 'active',
        seats,
        current_period_start: now.toISOString(),
        current_period_end: periodEnd.toISOString(),
        cancel_at_period_end: false,
        provider: 'manual',
        note: grantNote.trim() || '관리자 수동 부여',
      });
      if (subErr) throw subErr;

      if (grantMode === 'b2b' && targetOrgId) {
        await supabase
          .from('organizations')
          .update({ max_seats: seats, is_active: true })
          .eq('id', targetOrgId);
        onRefreshParent?.();
      }

      setGrantNote('');
      await loadBillingData();
      setNotice({
        type: 'success',
        text: `${grantMode === 'b2b' ? `B2B 기관(${seats}인)` : '개인 Pro'} 이용권이 ${grantDays}일간 부여되었습니다.`,
      });
    } catch (err: any) {
      setNotice({ type: 'error', text: err?.message || '이용권 부여 실패' });
    } finally {
      setIsGranting(false);
    }
  };

  const handleUpdateSubStatus = async (subId: string, nextStatus: 'active' | 'canceled' | 'expired') => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('subscriptions')
        .update({ status: nextStatus })
        .eq('id', subId);
      if (error) throw error;
      await loadBillingData();
      setNotice({ type: 'success', text: `구독 상태가 '${nextStatus}'로 변경되었습니다.` });
    } catch (err: any) {
      setNotice({ type: 'error', text: err?.message || '상태 변경 실패' });
    }
  };

  const handleUpdateInquiryStatus = async (id: string, status: InquiryRow['status']) => {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('b2b_inquiries').update({ status }).eq('id', id);
      if (error) throw error;
      setInquiries((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    } catch (err: any) {
      setNotice({ type: 'error', text: err?.message || '문의 상태 변경 실패' });
    }
  };

  const userNameById = new Map(
    users.map((u) => [u.id, `${u.display_name} (${u.email || u.username || u.id.slice(0, 6)})`])
  );
  const orgNameById = new Map(organizations.map((o) => [o.id, o.name]));

  if (schemaMissing) {
    return (
      <div style={{ background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1.5px solid rgba(251, 191, 36, 0.38)', padding: '28px', color: '#fde68a' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.05rem', fontWeight: 900, marginBottom: '10px' }}>
          <ShieldAlert size={22} color="#d97706" />
          <span>결제·구독 DB 마이그레이션 SQL 실행이 필요합니다</span>
        </div>
        <p style={{ margin: '0 0 12px', fontSize: '0.88rem', lineHeight: 1.65 }}>
          Supabase Dashboard → <strong>SQL Editor</strong>에서 아래 마이그레이션 파일을 1회 실행하면
          B2C/B2B 구독 관리, 전역 정책 스위치(테스트 기간 전체 오픈 · B2B 동일 IP 차단), 결제 원장, 도입 문의 관리가 즉시 활성화됩니다.
        </p>
        <code style={{ display: 'inline-block', padding: '6px 12px', borderRadius: '8px', background: '#fef3c7', fontSize: '0.82rem', fontWeight: 700 }}>
          supabase/migrations/20261202000000_billing_and_entitlements.sql
        </code>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {notice && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '12px',
            background: notice.type === 'success' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
            border: `1px solid ${notice.type === 'success' ? 'rgba(52, 211, 153, 0.42)' : '#fca5a5'}`,
            color: notice.type === 'success' ? '#6ee7b7' : '#991b1b',
            fontSize: '0.86rem',
            fontWeight: 700,
          }}
        >
          {notice.text}
        </div>
      )}

      {/* 1. Global Billing & IP Policy Toggles */}
      <div style={{ background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1.5px solid rgba(148, 163, 184, 0.26)', padding: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={20} color="#0284c7" />
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#f8fafc' }}>
              전역 유료화 · B2B 보안 스위치
            </h3>
          </div>
          <button
            type="button"
            onClick={() => void loadBillingData()}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(148, 163, 184, 0.26)', background: 'rgba(30, 41, 59, 0.72)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
          >
            <RefreshCw size={13} />
            새로고침
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
          {[
            {
              key: 'paywall_enabled' as const,
              title: '유료 결제 잠금 (Paywall)',
              desc: settings.paywall_enabled
                ? 'ON: 파이썬 기본 + 문제풀이 외 유료 강좌는 구독자만 이용 가능'
                : 'OFF (현재 테스트 기간): 모든 강좌와 문제풀이 전체 무료 오픈',
              active: settings.paywall_enabled,
            },
            {
              key: 'b2b_block_same_ip_enabled' as const,
              title: 'B2B 동일 IP 접속 차단',
              desc: settings.b2b_block_same_ip_enabled
                ? 'ON: B2B 기관 내 동일 IP 동시 다중 접속 차단 활성화'
                : 'OFF (현재 미차단): 동일 IP 접속 제한 비활성화 상태',
              active: settings.b2b_block_same_ip_enabled,
            },
            {
              key: 'problems_free' as const,
              title: '코딩 문제풀이 무료 공개',
              desc: settings.problems_free
                ? 'ON: 212문항 코딩 문제풀이 전체 무료 오픈 유지'
                : 'OFF: 코딩 문제풀이도 유료 구독자 전용으로 전환',
              active: settings.problems_free,
            },
          ].map((item) => (
            <div
              key={item.key}
              style={{
                padding: '15px',
                borderRadius: '14px',
                border: `1.5px solid ${item.active ? '#0284c7' : 'rgba(148, 163, 184, 0.2)'}`,
                background: item.active ? 'rgba(14, 165, 233, 0.14)' : 'rgba(30, 41, 59, 0.72)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f8fafc', marginBottom: '4px' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.5 }}>{item.desc}</div>
              </div>
              <button
                type="button"
                disabled={isSavingSettings}
                onClick={() => void toggleSetting(item.key)}
                style={{
                  alignSelf: 'flex-start',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: item.active ? '#0284c7' : '#334155',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: isSavingSettings ? 'wait' : 'pointer',
                }}
              >
                {item.active ? '현재 ON (끄기)' : '현재 OFF (켜기)'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Manual Grant (B2C & B2B 20+ seats) */}
      <div style={{ background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1.5px solid rgba(148, 163, 184, 0.26)', padding: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Plus size={19} color="#059669" />
          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#f8fafc' }}>
            B2C · B2B 이용권 수동 부여 (계좌이체 / 세금계산서 / 체험권)
          </h3>
        </div>

        <form onSubmit={handleManualGrant} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '5px' }}>대상 구분</label>
            <select
              value={grantMode}
              onChange={(e) => {
                const next = e.target.value as 'b2c' | 'b2b';
                setGrantMode(next);
                setGrantPlan(next === 'b2b' ? 'b2b_yearly' : 'pro_monthly');
                setGrantDays(next === 'b2b' ? 365 : 30);
              }}
              style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem', fontWeight: 700 }}
            >
              <option value="b2c">개인 회원 (B2C)</option>
              <option value="b2b">기관 / 학원 (B2B 20인+)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '5px' }}>
              {grantMode === 'b2c' ? '회원 선택' : '기관 선택'}
            </label>
            {grantMode === 'b2c' ? (
              <select
                value={targetUserId}
                onChange={(e) => setTargetUserId(e.target.value)}
                style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem' }}
              >
                <option value="">-- 회원 선택 --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.display_name} ({u.email || u.username})
                  </option>
                ))}
              </select>
            ) : (
              <select
                value={targetOrgId}
                onChange={(e) => setTargetOrgId(e.target.value)}
                style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem' }}
              >
                <option value="">-- 기관 선택 --</option>
                {organizations.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} (현재 {o.max_seats}석)
                  </option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '5px' }}>요금제</label>
            <select
              value={grantPlan}
              onChange={(e) => {
                const code = e.target.value as PlanCode;
                setGrantPlan(code);
                setGrantDays(BILLING_PLANS[code]?.periodDays || 30);
              }}
              style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem' }}
            >
              {grantMode === 'b2c' ? (
                <>
                  <option value="pro_monthly">Pro 월간 (₩9,900)</option>
                  <option value="pro_yearly">Pro 연간 20%할인 (₩95,040)</option>
                </>
              ) : (
                <>
                  <option value="b2b_monthly">B2B 월간 (기본 20인)</option>
                  <option value="b2b_yearly">B2B 연간 20%할인 (기본 20인)</option>
                </>
              )}
            </select>
          </div>

          {grantMode === 'b2b' && (
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '5px' }}>좌석 수 (최소 20)</label>
              <input
                type="number"
                min={B2B_MIN_SEATS}
                max={10000}
                value={grantSeats}
                onChange={(e) => setGrantSeats(Math.max(B2B_MIN_SEATS, Number(e.target.value) || B2B_MIN_SEATS))}
                style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem' }}
              />
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '5px' }}>이용 일수</label>
            <input
              type="number"
              min={1}
              max={3650}
              value={grantDays}
              onChange={(e) => setGrantDays(Math.max(1, Number(e.target.value) || 30))}
              style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '5px' }}>메모 (선택)</label>
            <input
              placeholder="예: 세금계산서 입금 확인"
              value={grantNote}
              onChange={(e) => setGrantNote(e.target.value)}
              style={{ width: '100%', padding: '9px 10px', borderRadius: '9px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.84rem' }}
            />
          </div>

          <button
            type="submit"
            disabled={isGranting}
            style={{
              padding: '10px 16px',
              borderRadius: '10px',
              border: 'none',
              background: '#059669',
              color: '#ffffff',
              fontSize: '0.86rem',
              fontWeight: 800,
              cursor: isGranting ? 'wait' : 'pointer',
            }}
          >
            {isGranting ? '부여 중...' : '이용권 부여'}
          </button>
        </form>
      </div>

      {/* 3. Active Subscriptions & Recent Payments */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '18px' }}>
        <div style={{ background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1.5px solid rgba(148, 163, 184, 0.26)', padding: '20px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Users size={18} color="#0284c7" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#f8fafc' }}>
              구독 / 이용권 현황 ({subs.length})
            </h3>
          </div>
          {isLoading ? (
            <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>불러오는 중...</div>
          ) : subs.length === 0 ? (
            <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>아직 등록된 구독이 없습니다.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.2)', color: '#94a3b8', textAlign: 'left' }}>
                  <th style={{ padding: '8px 6px' }}>대상</th>
                  <th style={{ padding: '8px 6px' }}>플랜</th>
                  <th style={{ padding: '8px 6px' }}>만료일</th>
                  <th style={{ padding: '8px 6px' }}>상태</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}>
                    <td style={{ padding: '8px 6px', fontWeight: 700, color: '#f8fafc' }}>
                      {s.org_id ? `🏢 ${orgNameById.get(s.org_id) || s.org_id.slice(0, 6)} (${s.seats}석)` : `👤 ${userNameById.get(s.user_id || '') || s.user_id?.slice(0, 6)}`}
                    </td>
                    <td style={{ padding: '8px 6px' }}>{getPlanLabel(s.plan_code, false)}</td>
                    <td style={{ padding: '8px 6px' }}>{s.current_period_end.slice(0, 10)}</td>
                    <td style={{ padding: '8px 6px' }}>
                      <select
                        value={s.status}
                        onChange={(e) => void handleUpdateSubStatus(s.id, e.target.value as any)}
                        style={{ padding: '3px 6px', borderRadius: '6px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.76rem', fontWeight: 700 }}
                      >
                        <option value="active">active</option>
                        <option value="canceled">canceled</option>
                        <option value="expired">expired</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div style={{ background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1.5px solid rgba(148, 163, 184, 0.26)', padding: '20px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <CreditCard size={18} color="#4f46e5" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#f8fafc' }}>
              결제 원장 ({payments.length})
            </h3>
          </div>
          {isLoading ? (
            <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>불러오는 중...</div>
          ) : payments.length === 0 ? (
            <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>아직 결제 내역이 없습니다.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.2)', color: '#94a3b8', textAlign: 'left' }}>
                  <th style={{ padding: '8px 6px' }}>주문번호</th>
                  <th style={{ padding: '8px 6px' }}>금액</th>
                  <th style={{ padding: '8px 6px' }}>PG</th>
                  <th style={{ padding: '8px 6px' }}>상태</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}>
                    <td style={{ padding: '8px 6px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>{p.order_id}</td>
                    <td style={{ padding: '8px 6px', fontWeight: 800 }}>{formatAmount(p.amount, p.currency)}</td>
                    <td style={{ padding: '8px 6px' }}>{p.provider}</td>
                    <td style={{ padding: '8px 6px', fontWeight: 800, color: p.status === 'paid' ? '#34d399' : '#94a3b8' }}>{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* 4. B2B Inquiries */}
      <div style={{ background: 'rgba(15, 23, 42, 0.88)', borderRadius: '20px', border: '1.5px solid rgba(148, 163, 184, 0.26)', padding: '20px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Building2 size={18} color="#d97706" />
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#f8fafc' }}>
            B2B 기관 도입 문의 ({inquiries.length})
          </h3>
        </div>
        {inquiries.length === 0 ? (
          <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>접수된 B2B 도입 문의가 없습니다.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.2)', color: '#94a3b8', textAlign: 'left' }}>
                <th style={{ padding: '8px 6px' }}>기관명</th>
                <th style={{ padding: '8px 6px' }}>담당자 / 이메일</th>
                <th style={{ padding: '8px 6px' }}>인원 / 주기</th>
                <th style={{ padding: '8px 6px' }}>문의 내용</th>
                <th style={{ padding: '8px 6px' }}>상태</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((q) => (
                <tr key={q.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}>
                  <td style={{ padding: '8px 6px', fontWeight: 800, color: '#f8fafc' }}>
                    {q.org_name} <span style={{ color: '#94a3b8', fontWeight: 600 }}>({q.org_type})</span>
                  </td>
                  <td style={{ padding: '8px 6px' }}>
                    {q.contact_name} · {q.contact_email}
                    {q.contact_phone ? ` (${q.contact_phone})` : ''}
                  </td>
                  <td style={{ padding: '8px 6px', fontWeight: 700 }}>
                    {q.seats}인 / {q.billing_cycle === 'yearly' ? '연간(20%↓)' : '월간'}
                  </td>
                  <td style={{ padding: '8px 6px', color: '#94a3b8', maxWidth: '280px' }}>{q.message || '-'}</td>
                  <td style={{ padding: '8px 6px' }}>
                    <select
                      value={q.status}
                      onChange={(e) => void handleUpdateInquiryStatus(q.id, e.target.value as InquiryRow['status'])}
                      style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid rgba(148, 163, 184, 0.26)', fontSize: '0.78rem', fontWeight: 700 }}
                    >
                      <option value="new">신규</option>
                      <option value="contacted">연락 완료</option>
                      <option value="approved">승인 완료</option>
                      <option value="closed">종료</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
