import type { TimePrecision } from '@trace/contracts';

/*
 * Ngày giờ trong dữ liệu là chuỗi ISO. Định dạng thẳng từ chuỗi, không qua Date,
 * để không bị đổi múi giờ: ngày ghi ở trang trại là ngày người mua thấy.
 */

/** "2026-02-10T08:00:00" → "10/02/2026" */
export function day(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

/** Ngày dùng làm khóa nhóm: "2026-02-10" */
export function dayKey(iso: string): string {
  return iso.slice(0, 10);
}

/** Giờ, chỉ khi dữ liệu ghi tới giờ hoặc phút: "09:00". Ghi theo ngày thì trả null. */
export function time(iso: string, precision: TimePrecision): string | null {
  if (precision === 'day' || iso.length < 16) return null;
  return precision === 'hour' ? `${iso.slice(11, 13)} giờ` : iso.slice(11, 16);
}

/** Thẻ <time datetime> cần chuỗi hợp lệ. */
export function machine(iso: string): string {
  return iso.length <= 10 ? iso : iso.slice(0, 16);
}
