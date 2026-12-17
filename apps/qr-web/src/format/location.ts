import type { LotSource } from '@trace/contracts';

/** "Xã Lương Hòa, Tây Ninh". Thiếu xã thì chỉ còn tỉnh. */
export function place(s: Pick<LotSource, 'province' | 'commune'>): string | null {
  if (s.commune && s.province) return `Xã ${s.commune}, ${s.province}`;
  return s.province ?? s.commune ?? null;
}
