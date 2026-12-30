import { PUBLIC_CODE_RE } from '@trace/contracts';

/*
 * Bản đồ trang của website công khai. Hàm thuần: không đụng history, không đụng DOM.
 *   /                       trang chủ tra cứu (?ma=… : mã vừa nhập sai dạng, hiện lại kèm lỗi)
 *   /tra-cuu?ma=…           chuẩn hóa mã rồi chuyển sang trang lô
 *   /q/{mã}[/nguon|/nhat-ky] ba màn của một lô
 *   /gioi-thieu             giới thiệu
 *   /ma-qr                  mã QR của các lô mẫu (chỉ hiện khi chạy dữ liệu mẫu, xem app.tsx)
 *   còn lại                 không có trang này
 */

export type LotView = 'tom-tat' | 'nguon' | 'nhat-ky';
export const LOT_VIEWS: LotView[] = ['tom-tat', 'nguon', 'nhat-ky'];
export const VIEW_TITLES: Record<LotView, string> = { 'tom-tat': 'Tóm tắt', nguon: 'Nguồn', 'nhat-ky': 'Nhật ký' };

export type Route =
  | { name: 'home'; typed: string | null }
  | { name: 'about' }
  | { name: 'codes' }
  | { name: 'lookup'; typed: string }
  | { name: 'lot'; code: string; view: LotView }
  | { name: 'notFound' };

/** Mã người dùng gõ: bỏ khoảng trắng, viết hoa ("qr 80" → "QR80", " qr-80 " → "QR-80"). */
export function normalizeCode(raw: string): string {
  return raw.replace(/\s+/g, '').toUpperCase();
}

export function isValidCode(code: string): boolean {
  return PUBLIC_CODE_RE.test(code);
}

export function parse(pathname: string, search: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  const q = new URLSearchParams(search);
  if (path === '/') return { name: 'home', typed: q.get('ma') };
  if (path === '/gioi-thieu') return { name: 'about' };
  if (path === '/ma-qr') return { name: 'codes' };
  if (path === '/tra-cuu') return { name: 'lookup', typed: q.get('ma') ?? '' };
  const m = path.match(/^\/q\/([^/]+)(?:\/(nguon|nhat-ky))?$/);
  if (m) {
    try {
      return { name: 'lot', code: decodeURIComponent(m[1]!), view: (m[2] as LotView | undefined) ?? 'tom-tat' };
    } catch {
      return { name: 'notFound' };
    }
  }
  return { name: 'notFound' };
}

export function lotPath(code: string, view: LotView = 'tom-tat'): string {
  return `/q/${encodeURIComponent(code)}${view === 'tom-tat' ? '' : `/${view}`}`;
}

/** Giữ tham số ?mock=… của địa chỉ hiện tại khi chuyển trang (chế độ dữ liệu mẫu). */
export function keepParams(path: string, currentSearch: string): string {
  const mock = new URLSearchParams(currentSearch).get('mock');
  if (mock === null) return path;
  const hashAt = path.indexOf('#');
  const base = hashAt < 0 ? path : path.slice(0, hashAt);
  const hash = hashAt < 0 ? '' : path.slice(hashAt);
  return `${base}${base.includes('?') ? '&' : '?'}mock=${encodeURIComponent(mock)}${hash}`;
}
