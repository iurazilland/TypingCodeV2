export type PlanCode = 'free' | 'pro_monthly' | 'pro_yearly' | 'b2b_monthly' | 'b2b_yearly';
export type PlanAudience = 'b2c' | 'b2b';
export type BillingCycle = 'none' | 'monthly' | 'yearly';
export type BillingCurrency = 'KRW' | 'USD';
export type SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'canceled' | 'expired';
export type PaymentProviderId =
  | 'manual'
  | 'mock'
  | 'toss'
  | 'portone'
  | 'stripe'
  | 'paddle'
  | 'lemonsqueezy';

export interface BillingPlan {
  code: PlanCode;
  audience: PlanAudience;
  nameKo: string;
  nameEn: string;
  billingCycle: BillingCycle;
  priceKrw: number;
  priceUsdCents: number;
  discountPercent: number;
  baseSeats: number;
  extraSeatKrw: number;
  extraSeatUsdCents: number;
  periodDays: number;
}

export interface BillingSettings {
  paywall_enabled: boolean;
  b2b_block_same_ip_enabled: boolean;
  free_tracks: string[];
  problems_free: boolean;
}

export interface UserSubscriptionSummary {
  id: string;
  plan_code: PlanCode;
  status: SubscriptionStatus;
  seats: number;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  provider: PaymentProviderId;
}

export interface OrgSubscriptionSummary {
  id: string;
  org_id: string;
  org_name?: string;
  block_same_ip?: boolean;
  plan_code: PlanCode;
  status: SubscriptionStatus;
  seats: number;
  current_period_start: string;
  current_period_end: string;
}

export interface UserEntitlement {
  paywall_enabled: boolean;
  b2b_block_same_ip_enabled: boolean;
  free_tracks: string[];
  problems_free: boolean;
  has_pro_access: boolean;
  access_source: 'test_open' | 'admin' | 'b2c_sub' | 'b2b_org' | 'free';
  subscription: UserSubscriptionSummary | null;
  org_subscription: OrgSubscriptionSummary | null;
}

export const DEFAULT_FREE_TRACKS = ['py-basic', 'python-basic', 'python', 'python_basic'];
export const B2B_MIN_SEATS = 20;

export const DEFAULT_ENTITLEMENT: UserEntitlement = {
  paywall_enabled: false,
  b2b_block_same_ip_enabled: false,
  free_tracks: DEFAULT_FREE_TRACKS,
  problems_free: true,
  has_pro_access: true,
  access_source: 'test_open',
  subscription: null,
  org_subscription: null,
};

/**
 * Single source of truth for TypingCode V2 B2C & B2B pricing:
 * - B2C Monthly: ₩9,900 / $9.90
 * - B2C Yearly (20% off): ₩95,040 ($95.04) — effective ₩7,920/mo ($7.92/mo)
 * - B2B Base 20 seats: ₩9,900 * 20 = ₩198,000/mo ($198.00/mo), Yearly 20% off = ₩1,900,800/yr ($1,900.80/yr)
 */
export const BILLING_PLANS: Record<PlanCode, BillingPlan> = {
  free: {
    code: 'free',
    audience: 'b2c',
    nameKo: '무료 플랜',
    nameEn: 'Free',
    billingCycle: 'none',
    priceKrw: 0,
    priceUsdCents: 0,
    discountPercent: 0,
    baseSeats: 1,
    extraSeatKrw: 0,
    extraSeatUsdCents: 0,
    periodDays: 0,
  },
  pro_monthly: {
    code: 'pro_monthly',
    audience: 'b2c',
    nameKo: 'Pro 월간',
    nameEn: 'Pro Monthly',
    billingCycle: 'monthly',
    priceKrw: 9900,
    priceUsdCents: 990,
    discountPercent: 0,
    baseSeats: 1,
    extraSeatKrw: 0,
    extraSeatUsdCents: 0,
    periodDays: 30,
  },
  pro_yearly: {
    code: 'pro_yearly',
    audience: 'b2c',
    nameKo: 'Pro 연간 (20% 할인)',
    nameEn: 'Pro Yearly (20% Off)',
    billingCycle: 'yearly',
    priceKrw: 95040,
    priceUsdCents: 9504,
    discountPercent: 20,
    baseSeats: 1,
    extraSeatKrw: 0,
    extraSeatUsdCents: 0,
    periodDays: 365,
  },
  b2b_monthly: {
    code: 'b2b_monthly',
    audience: 'b2b',
    nameKo: 'B2B 기관 월간 (기본 20인)',
    nameEn: 'B2B Group Monthly (20 Seats)',
    billingCycle: 'monthly',
    priceKrw: 198000,
    priceUsdCents: 19800,
    discountPercent: 0,
    baseSeats: 20,
    extraSeatKrw: 9900,
    extraSeatUsdCents: 990,
    periodDays: 30,
  },
  b2b_yearly: {
    code: 'b2b_yearly',
    audience: 'b2b',
    nameKo: 'B2B 기관 연간 (기본 20인 · 20% 할인)',
    nameEn: 'B2B Group Yearly (20 Seats · 20% Off)',
    billingCycle: 'yearly',
    priceKrw: 1900800,
    priceUsdCents: 190080,
    discountPercent: 20,
    baseSeats: 20,
    extraSeatKrw: 95040,
    extraSeatUsdCents: 9504,
    periodDays: 365,
  },
};

export function calculatePlanAmount(
  planCode: PlanCode,
  currency: BillingCurrency,
  requestedSeats: number = 1
): { amount: number; seats: number; plan: BillingPlan } {
  const plan = BILLING_PLANS[planCode];
  if (!plan) {
    throw new Error(`Unknown plan code: ${planCode}`);
  }
  const seats =
    plan.audience === 'b2b'
      ? Math.max(plan.baseSeats, Math.min(10000, Math.floor(requestedSeats || plan.baseSeats)))
      : 1;
  const extraSeats = Math.max(0, seats - plan.baseSeats);
  const amount =
    currency === 'KRW'
      ? plan.priceKrw + extraSeats * plan.extraSeatKrw
      : plan.priceUsdCents + extraSeats * plan.extraSeatUsdCents;

  return { amount, seats, plan };
}

export function formatAmount(amount: number, currency: BillingCurrency): string {
  if (currency === 'KRW') {
    return `₩${amount.toLocaleString('ko-KR')}`;
  }
  return `$${(amount / 100).toFixed(2)}`;
}

export function isTrackFreeByDefault(
  trackId: string,
  freeTracks: string[] = DEFAULT_FREE_TRACKS
): boolean {
  const norm = trackId.trim().toLowerCase().replace(/_/g, '-');
  return freeTracks.some((ft) => ft.trim().toLowerCase().replace(/_/g, '-') === norm);
}

export function canAccessTrack(trackId: string, entitlement: UserEntitlement): boolean {
  if (!entitlement.paywall_enabled) return true;
  if (entitlement.has_pro_access) return true;
  return isTrackFreeByDefault(trackId, entitlement.free_tracks);
}

export function canAccessProblems(entitlement: UserEntitlement): boolean {
  if (!entitlement.paywall_enabled) return true;
  if (entitlement.problems_free) return true;
  return entitlement.has_pro_access;
}

export function getPlanLabel(planCode: string, isEn: boolean): string {
  const plan = BILLING_PLANS[planCode as PlanCode];
  if (!plan) return planCode;
  return isEn ? plan.nameEn : plan.nameKo;
}
