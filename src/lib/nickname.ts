// Nickname & Login ID validation helpers
// Nickname: Korean/English/digits only (no symbols/spaces), max weight 32 (Korean=2 -> 16 chars, English/digit=1 -> 32 chars)
// Login ID: lowercase English/digits only (no symbols), 4-20 chars (aligned with DB profiles_username_format_chk)

export const MAX_NICKNAME_WEIGHT = 32;
export const LOGIN_ID_CREATE_REGEX = /^[a-z0-9]{4,20}$/;
export const NICKNAME_SUBMIT_REGEX = /^[가-힣a-zA-Z0-9]+$/;

export function getNicknameWeight(value: string): number {
  let weight = 0;
  for (const ch of value) {
    weight += /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch) ? 2 : 1;
  }
  return weight;
}

export function sanitizeNicknameInput(value: string): string {
  const cleaned = value.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]/g, '');
  let weight = 0;
  let result = '';
  for (const ch of cleaned) {
    const w = /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch) ? 2 : 1;
    if (weight + w > MAX_NICKNAME_WEIGHT) break;
    weight += w;
    result += ch;
  }
  return result;
}
