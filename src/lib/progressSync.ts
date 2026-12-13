import type { User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { decodeAvatarPresetAndBadge } from '@/lib/avatarPresets';
import type {
  ActiveCurriculumType,
  AdminSectionFeedbackRow,
  SectionDifficultyRating,
  SectionFeedbackRow,
  UserProfile,
  UserRole,
  UserSavedSnippetRow,
  UserSpeedRecordRow,
} from '@/lib/supabase/types';

export const PROGRESS_SYNCED_EVENT = 'typingcode-progress-synced';

/**
 * Generates an uppercase alphanumeric invite code (6-10 chars) that strictly
 * guarantees BOTH letters (A-Z excluding I, O) and digits (2-9).
 */
export function generateAlphanumericInviteCode(length = 8): string {
  const safeLen = Math.max(6, Math.min(10, Math.round(length)));
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const digits = '23456789';
  const all = letters + digits;

  const chars: string[] = [
    letters.charAt(Math.floor(Math.random() * letters.length)),
    letters.charAt(Math.floor(Math.random() * letters.length)),
    letters.charAt(Math.floor(Math.random() * letters.length)),
    digits.charAt(Math.floor(Math.random() * digits.length)),
    digits.charAt(Math.floor(Math.random() * digits.length)),
    digits.charAt(Math.floor(Math.random() * digits.length)),
  ];

  while (chars.length < safeLen) {
    chars.push(all.charAt(Math.floor(Math.random() * all.length)));
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  return chars.join('');
}

function dispatchProgressSynced() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(PROGRESS_SYNCED_EVENT));
  }
}

export function normalizeTrackKey(rawLang: string): string {
  const clean = rawLang.trim().toLowerCase();
  if (clean === 'python' || clean === 'python_basic') return 'py-basic';
  if (clean === 'py-bigdata' || clean === 'py_bigdata' || clean === 'python-bigdata' || clean === 'python_bigdata') return 'py-bigdata';
  if (clean === 'py-ai' || clean === 'py_ai' || clean === 'python-ai' || clean === 'python_ai') return 'py-ai';
  if (
    clean === 'py-deeplearning' ||
    clean === 'py_deeplearning' ||
    clean === 'python-deeplearning' ||
    clean === 'python_deeplearning' ||
    clean === 'deeplearning'
  ) {
    return 'py-deeplearning';
  }
  if (clean === 'c' || clean === 'c-basic' || clean === 'c_basic') return 'c-basic';
  if (clean === 'web' || clean === 'html' || clean === 'web_html' || clean === 'web-html') return 'web-html';
  if (clean === 'css' || clean === 'web_css' || clean === 'web-css') return 'web-css';
  if (clean === 'responsive' || clean === 'web_responsive' || clean === 'web-responsive') return 'web-responsive';
  if (clean === 'tailwind' || clean === 'web_tailwind' || clean === 'web-tailwind') return 'web-tailwind';
  if (clean === 'js' || clean === 'javascript' || clean === 'js_basic' || clean === 'js-basic') return 'js-basic';
  return clean;
}

function getTodayKstDateString(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value || '2026';
  const m = parts.find((p) => p.type === 'month')?.value || '01';
  const d = parts.find((p) => p.type === 'day')?.value || '01';
  return `${y}-${m}-${d}`;
}

const STREAK_EXPIRY_DAYS = 7;

function isAttendanceStreakExpired(lastAttendedDate: string | null): boolean {
  if (!lastAttendedDate) return true;
  const m1 = /^(\d{4})-(\d{2})-(\d{2})/.exec(lastAttendedDate.trim());
  const m2 = /^(\d{4})-(\d{2})-(\d{2})/.exec(getTodayKstDateString());
  if (!m1 || !m2) return false;
  const lastUtc = Date.UTC(Number(m1[1]), Number(m1[2]) - 1, Number(m1[3]));
  const todayUtc = Date.UTC(Number(m2[1]), Number(m2[2]) - 1, Number(m2[3]));
  const diffDays = Math.round((todayUtc - lastUtc) / 86400000);
  return diffDays > STREAK_EXPIRY_DAYS;
}

export function deriveDisplayName(user: User): string {
  const meta = user.user_metadata || {};
  const raw =
    (typeof meta.name === 'string' && meta.name.trim()) ||
    (typeof meta.full_name === 'string' && meta.full_name.trim()) ||
    (typeof meta.user_name === 'string' && meta.user_name.trim()) ||
    (user.email ? user.email.split('@')[0] : '') ||
    'Coder';
  return raw.slice(0, 40);
}

function parseClearedLevelsJsonb(raw: unknown): Record<string, number[]> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, number[]> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const trackKey = normalizeTrackKey(k);
    if (!trackKey || !Array.isArray(v)) continue;
    const nums = Array.from(
      new Set(
        v
          .map((n) => Number(n))
          .filter((n) => Number.isInteger(n) && n >= 1 && n <= 500)
      )
    ).sort((a, b) => a - b);
    if (nums.length > 0) {
      result[trackKey] = nums;
    }
  }
  return result;
}

function hydrateLocalClearedLevelsFromMap(
  clearedMap: Record<string, number[]>,
  forceReplaceAll = false
): void {
  if (typeof window === 'undefined') return;

  if (forceReplaceAll) {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('cleared_levels_')) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  }

  for (const [trackId, levels] of Object.entries(clearedMap)) {
    const existing = forceReplaceAll ? [] : getClearedLevelsLocal(trackId);
    const merged = Array.from(new Set([...existing, ...levels])).sort((a, b) => a - b);
    setClearedLevelsLocal(trackId, merged);
  }
}

function syncLocalLearningStateFromProfile(profile: UserProfile): void {
  if (typeof window === 'undefined') return;

  const ackKey = `progress_reset_ack_${profile.id}`;
  const prevAck = localStorage.getItem(ackKey);
  const wasResetByInstructor = Boolean(
    profile.progress_reset_at && profile.progress_reset_at !== prevAck
  );

  hydrateLocalClearedLevelsFromMap(profile.cleared_levels, wasResetByInstructor);

  if (profile.progress_reset_at) {
    localStorage.setItem(ackKey, profile.progress_reset_at);
  }

  if (profile.active_curriculum_type && profile.active_curriculum_id) {
    localStorage.setItem('active_curriculum_type', profile.active_curriculum_type);
    localStorage.setItem('active_curriculum_id', profile.active_curriculum_id);
  }

  if (profile.current_track_id) {
    localStorage.setItem('current_learning_track', profile.current_track_id);
  }
  if (profile.current_level >= 1) {
    localStorage.setItem('current_learning_level', String(profile.current_level));
  }
}

export function normalizeProfileRow(
  raw: Record<string, unknown>,
  fallbackUser?: User
): UserProfile {
  const clearedMap = parseClearedLevelsJsonb(raw.cleared_levels);
  const mapCount = Object.values(clearedMap).reduce((acc, arr) => acc + arr.length, 0);
  const cleared = Math.max(Number(raw.cleared_levels_count ?? 0) || 0, mapCount);
  const solved = Number(raw.solved_problems_count ?? 0) || 0;
  const totalDays = Number(raw.total_attendance_days ?? 0) || 0;
  const longestStreak = Number(raw.longest_streak ?? 0) || 0;
  const lastAttendedDate =
    typeof raw.last_attended_date === 'string' && raw.last_attended_date.trim()
      ? raw.last_attended_date.trim()
      : null;
  const rawCurrentStreak = Number(raw.current_streak ?? 0) || 0;
  const activeCurrentStreak = isAttendanceStreakExpired(lastAttendedDate)
    ? 0
    : rawCurrentStreak;
  const computedScore =
    cleared * 100 + solved * 100 + totalDays * 20 + activeCurrentStreak * 10;

  const rawRole = typeof raw.role === 'string' ? raw.role : 'student';
  const metaRole =
    typeof fallbackUser?.user_metadata?.account_role === 'string'
      ? fallbackUser.user_metadata.account_role
      : null;
  const role: UserRole =
    rawRole === 'instructor' || rawRole === 'org_admin' || rawRole === 'super_admin'
      ? rawRole
      : metaRole === 'instructor' || metaRole === 'org_admin'
      ? metaRole
      : 'student';

  const normalizedEmail =
    typeof raw.email === 'string' && raw.email.trim()
      ? raw.email.trim().toLowerCase()
      : fallbackUser?.email
      ? fallbackUser.email.trim().toLowerCase()
      : null;

  const activeCurrType: ActiveCurriculumType =
    raw.active_curriculum_type === 'language' ? 'language' : 'roadmap';
  const activeCurrId =
    typeof raw.active_curriculum_id === 'string' && raw.active_curriculum_id.trim()
      ? raw.active_curriculum_id.trim()
      : 'starter';

  const currentTrackId =
    typeof raw.current_track_id === 'string' && raw.current_track_id.trim()
      ? normalizeTrackKey(raw.current_track_id)
      : 'py-basic';
  const rawCurrentLevel = Math.min(
    500,
    Math.max(1, Number(raw.current_level ?? 1) || 1)
  );
  const trackCleared = clearedMap[currentTrackId] || [];
  let currentLevel = rawCurrentLevel;
  if (rawCurrentLevel === 1 && trackCleared.length > 0) {
    const clearedSet = new Set(trackCleared);
    let nextUncleared = 1;
    while (clearedSet.has(nextUncleared) && nextUncleared < 500) {
      nextUncleared++;
    }
    currentLevel = nextUncleared;
  }

  const completedTracks = Array.isArray(raw.completed_tracks)
    ? raw.completed_tracks.filter((t): t is string => typeof t === 'string')
    : (clearedMap['py-basic']?.length ?? 0) >= 115
    ? ['py-basic']
    : [];

  const decodedAvatar = decodeAvatarPresetAndBadge(
    typeof raw.avatar_preset === 'string' ? raw.avatar_preset : 'fox'
  );
  const selectedBadge =
    typeof raw.selected_badge === 'string' && raw.selected_badge.trim()
      ? raw.selected_badge.trim()
      : decodedAvatar.selectedBadge;

  return {
    id: String(raw.id || fallbackUser?.id || ''),
    email: normalizedEmail,
    username: typeof raw.username === 'string' ? raw.username : null,
    display_name:
      typeof raw.display_name === 'string' && raw.display_name.trim()
        ? raw.display_name
        : fallbackUser
        ? deriveDisplayName(fallbackUser)
        : 'Coder',
    role,
    avatar_preset: decodedAvatar.avatarPreset,
    selected_badge: selectedBadge,
    avatar_url: typeof raw.avatar_url === 'string' ? raw.avatar_url : null,
    primary_language:
      typeof raw.primary_language === 'string' && raw.primary_language.trim()
        ? raw.primary_language
        : 'Python',
    active_curriculum_type: activeCurrType,
    active_curriculum_id: activeCurrId,
    current_track_id: currentTrackId,
    current_level: currentLevel,
    cleared_levels: clearedMap,
    completed_tracks: completedTracks,
    cleared_levels_count: cleared,
    solved_problems_count: solved,
    current_streak: activeCurrentStreak,
    longest_streak: longestStreak,
    total_attendance_days: totalDays,
    last_attended_date: lastAttendedDate,
    activity_score: computedScore,
    best_typing_cpm: Number(raw.best_typing_cpm ?? raw.best_cpm ?? 0) || 0,
    best_typing_accuracy: Number(raw.best_typing_accuracy ?? raw.avg_accuracy ?? 0) || 0,
    best_typing_language:
      typeof raw.best_typing_language === 'string' && raw.best_typing_language.trim()
        ? raw.best_typing_language
        : undefined,
    progress_reset_at:
      typeof raw.progress_reset_at === 'string' ? raw.progress_reset_at : null,
    created_at:
      typeof raw.created_at === 'string'
        ? raw.created_at
        : fallbackUser?.created_at || new Date().toISOString(),
    updated_at:
      typeof raw.updated_at === 'string' ? raw.updated_at : new Date().toISOString(),
  };
}

export function buildFallbackProfile(user: User): UserProfile {
  const meta = user.user_metadata || {};
  return normalizeProfileRow(
    {
      id: user.id,
      email: user.email ? user.email.trim().toLowerCase() : null,
      username: typeof meta.login_id === 'string' ? meta.login_id : null,
      display_name: deriveDisplayName(user),
      avatar_preset: typeof meta.avatar_preset === 'string' ? meta.avatar_preset : 'fox',
      avatar_url: typeof meta.avatar_url === 'string' ? meta.avatar_url : null,
    },
    user
  );
}

async function provisionInstructorClassroomOrStudentJoin(
  user: User,
  profile: UserProfile
): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const meta = user.user_metadata || {};

  try {
    const supabase = createClient();

    // 1) Instructor sign-up: auto-provision organization + initial classroom with assigned invite code
    if (profile.role === 'instructor' || meta.account_role === 'instructor') {
      const { data: existingCls } = await supabase
        .from('classrooms')
        .select('id')
        .eq('instructor_id', user.id)
        .limit(1)
        .maybeSingle();

      if (!existingCls) {
        let orgId: string | null = null;
        const rawOrgName =
          typeof meta.instructor_org_name === 'string'
            ? meta.instructor_org_name.trim()
            : '';

        if (rawOrgName) {
          const { data: createdOrg } = await supabase
            .from('organizations')
            .insert({
              name: rawOrgName.slice(0, 80),
              org_type:
                meta.instructor_org_type === 'academy' ||
                meta.instructor_org_type === 'company' ||
                meta.instructor_org_type === 'government'
                  ? meta.instructor_org_type
                  : 'school',
              owner_id: user.id,
              max_seats: Number(meta.instructor_plan_seats) || 30,
            })
            .select('id')
            .maybeSingle();
          orgId = (createdOrg as { id?: string } | null)?.id || null;
        }

        const rawInvite =
          typeof meta.instructor_invite_code === 'string' &&
          /^[A-Z0-9]{6,10}$/.test(meta.instructor_invite_code.trim().toUpperCase())
            ? meta.instructor_invite_code.trim().toUpperCase()
            : generateAlphanumericInviteCode(8);

        const className =
          (typeof meta.instructor_class_name === 'string' &&
            meta.instructor_class_name.trim()) ||
          `${profile.display_name} 강사님의 기본 학습반`;

        await supabase.from('classrooms').insert({
          org_id: orgId,
          instructor_id: user.id,
          name: className.slice(0, 80),
          description: rawOrgName
            ? `${rawOrgName} 단체 구독 학습반`
            : '강사 가입 시 자동 개설된 기본 학습반',
          invite_code: rawInvite,
          assigned_tracks: ['py-basic'],
        });
      }
    }

    // 2) Student sign-up with optional classroom invite code
    if (
      typeof meta.student_invite_code === 'string' &&
      meta.student_invite_code.trim()
    ) {
      const cleanCode = meta.student_invite_code.trim().toUpperCase();
      const { data: targetCls } = await supabase
        .from('classrooms')
        .select('id')
        .eq('invite_code', cleanCode)
        .maybeSingle();

      const clsId = (targetCls as { id?: string } | null)?.id;
      if (clsId) {
        await supabase.from('classroom_members').upsert(
          {
            classroom_id: clsId,
            student_id: user.id,
            student_label: profile.display_name,
          },
          { onConflict: 'classroom_id,student_id' }
        );
      }
    }
  } catch {
    // Non-fatal
  }
}

export async function ensureUserProfile(user: User): Promise<UserProfile> {
  if (!isSupabaseConfigured()) {
    return buildFallbackProfile(user);
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (!error && data) {
    const rawRow = data as Record<string, unknown>;
    const normalized = normalizeProfileRow(rawRow, user);
    syncLocalLearningStateFromProfile(normalized);

    // Backfill email if missing on legacy profile row
    if (!rawRow.email && user.email) {
      void supabase
        .from('profiles')
        .update({ email: user.email.trim().toLowerCase() })
        .eq('id', user.id);
    }
    void provisionInstructorClassroomOrStudentJoin(user, normalized);
    return normalized;
  }

  const fallback = buildFallbackProfile(user);
  const { data: inserted, error: insertError } = await supabase
    .from('profiles')
    .upsert(
      {
        id: user.id,
        email: fallback.email,
        display_name: fallback.display_name,
        avatar_url: fallback.avatar_url,
      },
      { onConflict: 'id' }
    )
    .select('*')
    .maybeSingle();

  if (!insertError && inserted) {
    const normalized = normalizeProfileRow(inserted as Record<string, unknown>, user);
    syncLocalLearningStateFromProfile(normalized);
    void provisionInstructorClassroomOrStudentJoin(user, normalized);
    return normalized;
  }

  return fallback;
}

/**
 * Records today's attendance (KST) once per day in-place on `public.profiles` (0 new rows).
 */
export async function recordDailyAttendance(userId: string): Promise<void> {
  if (typeof window === 'undefined' || !isSupabaseConfigured()) return;

  const todayKst = getTodayKstDateString();
  const cacheKey = `attendance_checked_${userId}_${todayKst}`;
  if (localStorage.getItem(cacheKey) === '1') return;

  try {
    const supabase = createClient();
    const { error: rpcErr } = await supabase.rpc('record_daily_attendance');
    if (!rpcErr) {
      localStorage.setItem(cacheKey, '1');
    }
  } catch {
    // Non-fatal
  }
}

export function getClearedLevelsLocal(rawLang: string): number[] {
  if (typeof window === 'undefined') return [];
  const trackId = normalizeTrackKey(rawLang);
  try {
    const raw = localStorage.getItem(`cleared_levels_${trackId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((n) => Number(n))
      .filter((n) => Number.isInteger(n) && n >= 1)
      .sort((a, b) => a - b);
  } catch {
    return [];
  }
}

function setClearedLevelsLocal(trackId: string, levels: Iterable<number>): void {
  if (typeof window === 'undefined') return;
  const uniqueSorted = Array.from(new Set(levels))
    .filter((n) => Number.isInteger(n) && n >= 1)
    .sort((a, b) => a - b);
  localStorage.setItem(`cleared_levels_${trackId}`, JSON.stringify(uniqueSorted));
}

export function isLevelClearedLocal(rawLang: string, levelNum: number): boolean {
  return getClearedLevelsLocal(rawLang).includes(levelNum);
}

function purgeLegacyStepKeys(): void {
  if (typeof window === 'undefined') return;
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (
      key.startsWith('unlocked_step_') ||
      key.startsWith('hearts_') ||
      key.startsWith('unlocked_level_')
    ) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((k) => localStorage.removeItem(k));
}

/**
 * Syncs `profiles.cleared_levels` (JSONB), `section_feedbacks`, and today's attendance on login.
 */
export async function syncProgressOnLogin(user: User): Promise<void> {
  if (typeof window === 'undefined' || !isSupabaseConfigured()) return;

  try {
    purgeLegacyStepKeys();

    const supabase = createClient();

    // Collect local cleared levels across all tracks
    const clientLevelsMap: Record<string, number[]> = {};
    const prefix = 'cleared_levels_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(prefix)) continue;
      const trackId = normalizeTrackKey(key.slice(prefix.length));
      const localNums = getClearedLevelsLocal(trackId);
      if (localNums.length > 0) {
        clientLevelsMap[trackId] = localNums;
      }
    }

    const ackResetAt = localStorage.getItem(`progress_reset_ack_${user.id}`);

    // 1) Non-Accumulating Sync via `sync_cleared_levels` RPC (syncs cleared levels only; attendance requires clearing a level or solving a problem)
    const { data: syncedProfile, error: syncRpcErr } = await supabase.rpc(
      'sync_cleared_levels',
      {
        p_client_levels: clientLevelsMap,
        p_ack_reset_at: ackResetAt || null,
      }
    );

    if (!syncRpcErr && syncedProfile) {
      const normalized = normalizeProfileRow(syncedProfile as Record<string, unknown>, user);
      syncLocalLearningStateFromProfile(normalized);
    } else {
      await ensureUserProfile(user);
    }

    // 2) Cache which section surveys this user already submitted so we never re-prompt
    const { data: feedbackRows } = await supabase
      .from('section_feedbacks')
      .select('track_id, section_number')
      .eq('user_id', user.id);

    if (feedbackRows) {
      for (const fb of feedbackRows as Array<{ track_id: string; section_number: number }>) {
        const tKey = normalizeTrackKey(fb.track_id);
        localStorage.setItem(`section_feedback_${tKey}_${fb.section_number}`, '1');
      }
    }

    dispatchProgressSynced();
  } catch {
    // Non-fatal background sync
  }
}

/**
 * Records a completely cleared level in-place inside `profiles.cleared_levels` (JSONB).
 */
export async function recordLevelCleared(
  rawLang: string,
  levelNum: number
): Promise<void> {
  const trackId = normalizeTrackKey(rawLang);
  if (levelNum < 1) return;

  if (typeof window !== 'undefined') {
    const existing = getClearedLevelsLocal(trackId);
    if (!existing.includes(levelNum)) {
      setClearedLevelsLocal(trackId, [...existing, levelNum]);
    }
    localStorage.setItem('current_learning_track', trackId);
    localStorage.setItem('current_learning_level', String(levelNum + 1));
    dispatchProgressSynced();
  }

  if (!isSupabaseConfigured()) return;

  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    // In-Place JSONB update on `profiles` (also updates current_level & today's attendance in 1 query)
    const { data: updatedProfile, error: rpcErr } = await supabase.rpc(
      'record_level_cleared',
      {
        p_track_id: trackId,
        p_level_number: levelNum,
      }
    );

    if (!rpcErr && updatedProfile) {
      const normalized = normalizeProfileRow(updatedProfile as Record<string, unknown>, user);
      syncLocalLearningStateFromProfile(normalized);
      const todayKst = getTodayKstDateString();
      localStorage.setItem(`attendance_checked_${user.id}_${todayKst}`, '1');
      dispatchProgressSynced();
    } else {
      await recordDailyAttendance(user.id);
      dispatchProgressSynced();
    }
  } catch {
    // Non-fatal
  }
}

export function getActiveCurriculumLocal(): {
  type: ActiveCurriculumType;
  id: string;
} {
  if (typeof window === 'undefined') {
    return { type: 'roadmap', id: 'starter' };
  }
  const rawType = localStorage.getItem('active_curriculum_type');
  const rawId = localStorage.getItem('active_curriculum_id');
  const type: ActiveCurriculumType = rawType === 'language' ? 'language' : 'roadmap';
  const id = rawId && rawId.trim() ? rawId.trim() : 'starter';
  return { type, id };
}

export async function saveActiveCurriculumSelection(
  type: ActiveCurriculumType,
  id: string
): Promise<void> {
  const cleanId = id.trim() || 'starter';
  if (typeof window !== 'undefined') {
    localStorage.setItem('active_curriculum_type', type);
    localStorage.setItem('active_curriculum_id', cleanId);
  }

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error: rpcErr } = await supabase.rpc('update_learning_context', {
      p_curriculum_type: type,
      p_curriculum_id: cleanId,
      p_track_id: null,
      p_level: null,
    });

    if (rpcErr) {
      await supabase
        .from('profiles')
        .update({
          active_curriculum_type: type,
          active_curriculum_id: cleanId,
        })
        .eq('id', user.id);
    }
  } catch {
    // Non-fatal
  }
}

export function getCurrentLearningPositionLocal(): {
  trackId: string;
  level: number;
} {
  if (typeof window === 'undefined') {
    return { trackId: 'py-basic', level: 1 };
  }
  const trackId = normalizeTrackKey(localStorage.getItem('current_learning_track') || 'py-basic');
  const lvl = Number(localStorage.getItem('current_learning_level') || '1') || 1;
  return {
    trackId: trackId || 'py-basic',
    level: Math.max(1, Math.min(500, lvl)),
  };
}

export async function saveCurrentLearningPosition(
  rawLang: string,
  levelNum: number
): Promise<void> {
  const trackId = normalizeTrackKey(rawLang);
  const safeLevel = Math.max(1, Math.min(500, Math.round(levelNum)));
  if (typeof window !== 'undefined') {
    localStorage.setItem('current_learning_track', trackId);
    localStorage.setItem('current_learning_level', String(safeLevel));
  }

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error: rpcErr } = await supabase.rpc('update_learning_context', {
      p_curriculum_type: null,
      p_curriculum_id: null,
      p_track_id: trackId,
      p_level: safeLevel,
    });

    if (rpcErr) {
      await supabase
        .from('profiles')
        .update({
          current_track_id: trackId,
          current_level: safeLevel,
        })
        .eq('id', user.id);
    }
  } catch {
    // Non-fatal
  }
}

/**
 * LMS / Admin helper: Resets a student's learning progress (`targetLevel = 1`)
 * or sets them to resume from a specific level (`targetLevel > 1`, marking `1..targetLevel-1` cleared).
 */
export async function setStudentLearningLevel(
  studentId: string,
  rawTrackId: string,
  targetLevel = 1
): Promise<UserProfile | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = createClient();
    const trackId = normalizeTrackKey(rawTrackId);
    const safeTarget = Math.max(1, Math.min(500, Math.round(targetLevel)));

    const {
      data: { user },
    } = await supabase.auth.getUser();

    let { data, error } = await supabase.rpc('set_student_learning_level', {
      p_student_id: studentId,
      p_track_id: trackId,
      p_target_level: safeTarget,
    });

    // If the operator is a designated admin/instructor whose DB role is still 'student'
    // and the student is not yet in one of their classrooms, auto-link via an instructor classroom and retry.
    if ((error || !data) && user && user.id !== studentId) {
      const { data: existingCls } = await supabase
        .from('classrooms')
        .select('id')
        .eq('instructor_id', user.id)
        .limit(1)
        .maybeSingle();

      let classroomId: string | null = (existingCls as { id?: string } | null)?.id || null;
      if (!classroomId) {
        const randCode = generateAlphanumericInviteCode(8);
        const { data: createdCls } = await supabase
          .from('classrooms')
          .insert({
            instructor_id: user.id,
            name: '기본 담당 학습반',
            description: '관리자/강사 진도 관리용 기본 학급',
            invite_code: randCode,
            assigned_tracks: [trackId],
          })
          .select('id')
          .maybeSingle();
        classroomId = (createdCls as { id?: string } | null)?.id || null;
      }

      if (classroomId) {
        await supabase.from('classroom_members').upsert(
          {
            classroom_id: classroomId,
            student_id: studentId,
          },
          { onConflict: 'classroom_id,student_id' }
        );

        const retry = await supabase.rpc('set_student_learning_level', {
          p_student_id: studentId,
          p_track_id: trackId,
          p_target_level: safeTarget,
        });
        data = retry.data;
        error = retry.error;
      }
    }

    if (error || !data) return null;
    const updated = normalizeProfileRow(data as Record<string, unknown>);

    // If the operator reset their own account, immediately sync local state too
    if (user && user.id === studentId) {
      syncLocalLearningStateFromProfile(updated);
      dispatchProgressSynced();
    }
    return updated;
  } catch {
    return null;
  }
}

export function hasSubmittedSectionFeedbackLocal(
  rawLang: string,
  sectionNumber: number
): boolean {
  if (typeof window === 'undefined') return false;
  const trackId = normalizeTrackKey(rawLang);
  return localStorage.getItem(`section_feedback_${trackId}_${sectionNumber}`) === '1';
}

export interface SubmitSectionFeedbackInput {
  rawLang: string;
  sectionNumber: number;
  rating: number;
  difficulty: SectionDifficultyRating;
  tags: string[];
  comment?: string;
}

export async function submitSectionFeedback(
  input: SubmitSectionFeedbackInput
): Promise<boolean> {
  const trackId = normalizeTrackKey(input.rawLang);
  if (typeof window !== 'undefined') {
    localStorage.setItem(`section_feedback_${trackId}_${input.sectionNumber}`, '1');
  }

  if (!isSupabaseConfigured()) return true;

  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return false;

    const cleanComment = input.comment?.trim()
      ? input.comment.trim().slice(0, 500)
      : null;

    const { error } = await supabase.from('section_feedbacks').upsert(
      {
        user_id: user.id,
        track_id: trackId,
        section_number: input.sectionNumber,
        rating: Math.min(5, Math.max(1, Math.round(input.rating))),
        difficulty: input.difficulty,
        tags: input.tags,
        comment: cleanComment,
      },
      { onConflict: 'user_id,track_id,section_number' }
    );

    return !error;
  } catch {
    return false;
  }
}

export async function fetchAdminSectionFeedbacks(): Promise<{
  items: AdminSectionFeedbackRow[];
  usedFallback: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { items: [], usedFallback: false };
  }

  try {
    const supabase = createClient();
    const { data: rpcData, error: rpcError } = await supabase.rpc(
      'get_admin_section_feedbacks'
    );

    if (!rpcError && Array.isArray(rpcData)) {
      return {
        items: (rpcData as AdminSectionFeedbackRow[]).map((row) => ({
          ...row,
          rating: Number(row.rating) || 5,
          section_number: Number(row.section_number) || 1,
          tags: Array.isArray(row.tags) ? row.tags : [],
        })),
        usedFallback: false,
      };
    }

    // Fallback: query section_feedbacks directly and merge public profiles
    const { data: fbRows, error: fbError } = await supabase
      .from('section_feedbacks')
      .select('*')
      .order('updated_at', { ascending: false });

    if (fbError || !fbRows) {
      return { items: [], usedFallback: true };
    }

    const typedRows = fbRows as SectionFeedbackRow[];
    const userIds = Array.from(new Set(typedRows.map((r) => r.user_id)));
    const profileMap = new Map<
      string,
      Pick<UserProfile, 'username' | 'display_name' | 'avatar_preset' | 'avatar_url'>
    >();

    if (userIds.length > 0) {
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, username, display_name, avatar_preset, avatar_url')
        .in('id', userIds);

      if (Array.isArray(profilesData)) {
        for (const p of profilesData as Array<
          Pick<
            UserProfile,
            'id' | 'username' | 'display_name' | 'avatar_preset' | 'avatar_url'
          >
        >) {
          profileMap.set(p.id, p);
        }
      }
    }

    const merged: AdminSectionFeedbackRow[] = typedRows.map((row) => {
      const prof = profileMap.get(row.user_id);
      return {
        ...row,
        rating: Number(row.rating) || 5,
        section_number: Number(row.section_number) || 1,
        tags: Array.isArray(row.tags) ? row.tags : [],
        username: prof?.username ?? null,
        display_name: prof?.display_name ?? null,
        avatar_preset: prof?.avatar_preset ?? null,
        avatar_url: prof?.avatar_url ?? null,
      };
    });

    return { items: merged, usedFallback: true };
  } catch {
    return { items: [], usedFallback: true };
  }
}

export async function fetchUserSpeedRecords(): Promise<
  Record<string, UserSpeedRecordRow>
> {
  if (!isSupabaseConfigured()) return {};
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return {};

    const { data, error } = await supabase
      .from('user_speed_records')
      .select('*')
      .eq('user_id', user.id);

    if (error || !data) return {};
    const map: Record<string, UserSpeedRecordRow> = {};
    for (const row of data as UserSpeedRecordRow[]) {
      map[row.snippet_id] = row;
    }
    return map;
  } catch {
    return {};
  }
}

export async function saveSpeedCodingRecord(input: {
  snippetId: string;
  language: string;
  cpm: number;
  accuracy: number;
}): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return false;

    const safeCpm = Math.min(3000, Math.max(0, Math.round(input.cpm)));
    const safeAcc = Math.min(100, Math.max(0, Number(input.accuracy.toFixed(2))));

    const { data: existing } = await supabase
      .from('user_speed_records')
      .select('best_cpm, best_accuracy')
      .eq('user_id', user.id)
      .eq('snippet_id', input.snippetId)
      .maybeSingle();

    const prevCpm = Number(existing?.best_cpm ?? 0);
    const prevAcc = Number(existing?.best_accuracy ?? 0);

    const isNewBest =
      !existing ||
      safeCpm > prevCpm ||
      (safeCpm === prevCpm && safeAcc > prevAcc);

    if (!isNewBest) {
      return false;
    }

    const { error } = await supabase.from('user_speed_records').upsert(
      {
        user_id: user.id,
        snippet_id: input.snippetId,
        language: input.language,
        best_cpm: safeCpm,
        best_accuracy: safeAcc,
      },
      { onConflict: 'user_id,snippet_id' }
    );
    if (error) return false;
    dispatchProgressSynced();
    return true;
  } catch {
    return false;
  }
}

function readLocalProblemSolutions(
  userId: string
): Record<number, Record<string, string>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(`problem_solutions_v2_${userId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalProblemSolutions(
  userId: string,
  map: Record<number, Record<string, string>>
): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`problem_solutions_v2_${userId}`, JSON.stringify(map));
  } catch {
    // Non-fatal storage quota error
  }
}

export interface SolvedProblemsData {
  solvedIds: number[];
  solutionsByProblem: Record<number, Record<string, string>>;
}

export async function fetchSolvedProblemsData(): Promise<SolvedProblemsData> {
  if (!isSupabaseConfigured()) {
    return { solvedIds: [], solutionsByProblem: {} };
  }
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { solvedIds: [], solutionsByProblem: {} };

    const localMap = readLocalProblemSolutions(user.id);
    const { data, error } = await supabase
      .from('user_problem_solves')
      .select('*')
      .eq('user_id', user.id);

    if (error || !data) {
      return {
        solvedIds: Object.keys(localMap).map((k) => Number(k)),
        solutionsByProblem: localMap,
      };
    }

    const mergedMap: Record<number, Record<string, string>> = { ...localMap };
    const solvedIds: number[] = [];

    for (const row of data as Array<Record<string, unknown>>) {
      const pid = Number(row.problem_id);
      if (!Number.isInteger(pid) || pid < 1) continue;
      solvedIds.push(pid);

      const perLang: Record<string, string> = { ...(mergedMap[pid] || {}) };
      if (row.solutions_by_lang && typeof row.solutions_by_lang === 'object') {
        for (const [k, v] of Object.entries(
          row.solutions_by_lang as Record<string, unknown>
        )) {
          if (typeof v === 'string' && v.trim()) {
            perLang[k] = v;
          }
        }
      }
      if (
        typeof row.language === 'string' &&
        typeof row.submitted_code === 'string' &&
        row.submitted_code.trim()
      ) {
        perLang[row.language] = row.submitted_code;
      }
      if (Object.keys(perLang).length > 0) {
        mergedMap[pid] = perLang;
      }
    }

    writeLocalProblemSolutions(user.id, mergedMap);
    return { solvedIds, solutionsByProblem: mergedMap };
  } catch {
    return { solvedIds: [], solutionsByProblem: {} };
  }
}

export async function fetchSolvedProblemIds(): Promise<number[]> {
  const res = await fetchSolvedProblemsData();
  return res.solvedIds;
}

export async function recordProblemSolve(
  problemId: number,
  language = 'python',
  submittedCode?: string,
  executionMs?: number
): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    await recordDailyAttendance(user.id);

    const localMap = readLocalProblemSolutions(user.id);
    const prevPerLang = localMap[problemId] || {};
    const nextPerLang = submittedCode
      ? { ...prevPerLang, [language]: submittedCode.slice(0, 30000) }
      : prevPerLang;
    if (Object.keys(nextPerLang).length > 0) {
      localMap[problemId] = nextPerLang;
      writeLocalProblemSolutions(user.id, localMap);
    }

    const richPayload = {
      user_id: user.id,
      problem_id: problemId,
      language,
      submitted_code: submittedCode ? submittedCode.slice(0, 30000) : null,
      execution_ms:
        typeof executionMs === 'number' && executionMs >= 0
          ? Math.round(executionMs)
          : null,
      solutions_by_lang: nextPerLang,
    };

    const { error } = await supabase
      .from('user_problem_solves')
      .upsert(richPayload, { onConflict: 'user_id,problem_id' });

    if (error) {
      // Pre-migration fallback (when submitted_code / solutions_by_lang / UPDATE policy not yet applied)
      const { error: fallbackError } = await supabase
        .from('user_problem_solves')
        .upsert(
          {
            user_id: user.id,
            problem_id: problemId,
            language,
          },
          { onConflict: 'user_id,problem_id', ignoreDuplicates: true }
        );
      if (!fallbackError) {
        dispatchProgressSynced();
      }
      return;
    }

    dispatchProgressSynced();
  } catch {
    // Non-fatal
  }
}

// -----------------------------------------------------------------------------
// Cloud Saved Snippets (Compiler / Free Coding Storage)
// -----------------------------------------------------------------------------

function readLocalSnippets(userId: string): UserSavedSnippetRow[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`saved_snippets_v2_${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalSnippets(userId: string, rows: UserSavedSnippetRow[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`saved_snippets_v2_${userId}`, JSON.stringify(rows));
  } catch {
    // Non-fatal
  }
}

export async function fetchSavedSnippets(): Promise<UserSavedSnippetRow[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return [];

    const localRows = readLocalSnippets(user.id);
    const { data, error } = await supabase
      .from('user_saved_snippets')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .limit(50);

    if (error || !data) {
      return localRows;
    }

    const cloudRows = data as UserSavedSnippetRow[];
    writeLocalSnippets(user.id, cloudRows);
    return cloudRows;
  } catch {
    return [];
  }
}

export async function saveUserSnippet(input: {
  id?: string | null;
  title: string;
  language: string;
  code: string;
  stdin?: string;
}): Promise<UserSavedSnippetRow | null> {
  if (!isSupabaseConfigured()) return null;
  const cleanTitle = input.title.trim().slice(0, 80) || 'Untitled';
  const cleanCode = input.code.slice(0, 50000);
  const cleanStdin = (input.stdin || '').slice(0, 10000);

  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const nowIso = new Date().toISOString();
    const payload: Record<string, unknown> = {
      user_id: user.id,
      title: cleanTitle,
      language: input.language,
      code: cleanCode,
      stdin: cleanStdin,
    };
    if (input.id) {
      payload.id = input.id;
    }

    const { data, error } = await supabase
      .from('user_saved_snippets')
      .upsert(payload, { onConflict: 'id' })
      .select('*')
      .maybeSingle();

    if (!error && data) {
      const saved = data as UserSavedSnippetRow;
      const existing = readLocalSnippets(user.id).filter((s) => s.id !== saved.id);
      writeLocalSnippets(user.id, [saved, ...existing]);
      return saved;
    }

    // Fallback to localStorage mirror if migration SQL hasn't been applied yet
    const fallbackRow: UserSavedSnippetRow = {
      id:
        input.id ||
        (typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `local-${Date.now()}`),
      user_id: user.id,
      title: cleanTitle,
      language: input.language,
      code: cleanCode,
      stdin: cleanStdin,
      created_at: nowIso,
      updated_at: nowIso,
    };
    const existing = readLocalSnippets(user.id).filter(
      (s) => s.id !== fallbackRow.id
    );
    writeLocalSnippets(user.id, [fallbackRow, ...existing]);
    return fallbackRow;
  } catch {
    return null;
  }
}

export async function deleteUserSnippet(snippetId: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return false;

    const remaining = readLocalSnippets(user.id).filter((s) => s.id !== snippetId);
    writeLocalSnippets(user.id, remaining);

    await supabase
      .from('user_saved_snippets')
      .delete()
      .eq('id', snippetId)
      .eq('user_id', user.id);

    return true;
  } catch {
    return false;
  }
}
