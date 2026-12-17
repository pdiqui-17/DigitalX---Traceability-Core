import type { LotBundle } from '@trace/contracts';

/*
 * Chế độ dữ liệu mẫu (?mock=…). File trong mocks/ do tools/make_mocks.py sinh từ view; không sửa tay.
 *   ?mock=1            dữ liệu theo mã trên đường dẫn
 *   ?mock=k4           bộ kiểm thử: có một việc mang nhãn bị từ chối
 *   ?mock=untraceable  bộ kiểm thử: 60% nguyên liệu không rõ nguồn
 *   ?mock=busy | offline | slow   giả lập hệ thống bận, mất mạng, tải chậm
 */
const files = import.meta.glob<LotBundle>('../mocks/**/*.json', { import: 'default' });

export type MockFlag = '1' | 'busy' | 'offline' | 'slow' | string;

export async function loadMock(code: string, flag: MockFlag): Promise<LotBundle | 'not_found' | 'busy' | 'offline'> {
  if (flag === 'busy') return 'busy';
  if (flag === 'offline') return 'offline';
  if (flag === 'slow') await new Promise((r) => setTimeout(r, 1500));
  const isVariant = !['1', 'slow', 'true', ''].includes(flag);
  const path = isVariant ? `../mocks/test/${flag}.json` : `../mocks/${code}.json`;
  const load = files[path];
  return load ? load() : 'not_found';
}

/** Danh sách mã có dữ liệu mẫu (không gồm bộ kiểm thử trong mocks/test/). */
export function mockCodes(): string[] {
  return Object.keys(files)
    .filter((p) => !p.includes('/test/'))
    .map((p) => p.replace('../mocks/', '').replace('.json', ''))
    .sort();
}
