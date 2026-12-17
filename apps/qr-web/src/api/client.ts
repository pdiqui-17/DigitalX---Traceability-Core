import { PUBLIC_CODE_RE, type LotSummary } from '@trace/contracts';
import { loadMock, mockCodes } from './mock';
import type { LoadResult } from './types';

/**
 * Lấy dữ liệu một lô. Chỉ tầng trang (pages/) gọi các hàm ở file này.
 * Mốc 2 chưa có backend: luôn dùng dữ liệu mẫu. ĐATN: khi có VITE_API_BASE thì gọi
 * GET /v1/lots/{mã}, /sources, /timeline và đổi mã HTTP 400/404/503 thành ApiErrorCode.
 */
export async function loadLot(code: string, mockFlag: string | null): Promise<LoadResult> {
  if (!PUBLIC_CODE_RE.test(code)) return { ok: false, error: 'INVALID_CODE', code };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return { ok: false, error: 'OFFLINE', code };

  const r = await loadMock(code, mockFlag ?? '1');
  if (r === 'not_found') return { ok: false, error: 'LOT_NOT_FOUND', code };
  if (r === 'busy') return { ok: false, error: 'UNAVAILABLE', code };
  if (r === 'offline') return { ok: false, error: 'OFFLINE', code };
  return { ok: true, data: r, mock: true };
}

/**
 * Trang đang chạy trên dữ liệu mẫu hay không. Mốc 2 chưa có backend nên luôn đúng;
 * ĐATN: sai khi có VITE_API_BASE.
 */
export function usingSampleData(): boolean {
  return true;
}

export interface SampleLot {
  code: string;
  lot: LotSummary;
  sourceCount: number;
}

/**
 * Các lô để người xem bấm thử ở trang chủ. Chỉ có khi chạy dữ liệu mẫu;
 * khi có API thật thì trả danh sách rỗng và phần "Thử với lô mẫu" tự ẩn.
 */
export async function listSamples(): Promise<SampleLot[]> {
  if (!usingSampleData()) return [];
  const bundles = await Promise.all(mockCodes().map((c) => loadMock(c, '1')));
  return bundles.flatMap((b) =>
    typeof b === 'object'
      ? [{ code: b.code, lot: b.lot, sourceCount: b.sources.filter((s) => s.source_status === 'harvest').length }]
      : [],
  );
}
