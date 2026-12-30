import type { LotEventRow, LotSource, LotSummary, TimelineRow } from '@trace/contracts';
import { dayKey } from './date';
import { place } from './location';
import { integer, percent } from './number';

/*
 * Các câu tóm tắt của một lô, ghép hoàn toàn từ dữ liệu. Hàm thuần, không có điểm tổng:
 * ba tỷ lệ đo ba điều khác nhau và được nói riêng từng cái.
 */

/**
 * Câu kết luận bằng lời thường cho khối trả lời ở màn tóm tắt.
 *  - Vế bằng chứng nói rõ phạm vi là việc canh tác của vụ trồng, để không lẫn với các khâu sau thu hoạch.
 *  - Vế xác minh nói về vụ trồng chứ không về từng việc, để 0% không bị đọc thành "không việc nào được kiểm tra".
 *  - Lô có phần không rõ nguồn: chỉ nêu phần không rõ (phần biết nguồn có ngay ở tỷ lệ bên dưới), và thêm
 *    "Trên toàn lô" để hai con số liền nhau không bị đọc như cùng một mẫu số.
 */
export function verdict(lot: LotSummary): string {
  if (lot.traced_share <= 0) {
    return 'Chưa truy được nguyên liệu nào đến vụ trồng, nên chưa có vụ trồng nào để xét bằng chứng hay xác minh.';
  }
  const partial = lot.untraceable_share > 0;
  const traced =
    lot.traced_share >= 1
      ? 'Toàn bộ nguyên liệu truy được đến vụ trồng.'
      : partial
        ? `${percent(lot.untraceable_share)} khối lượng không rõ nguồn.`
        : `${percent(lot.traced_share)} khối lượng truy được đến vụ trồng.`;
  const scope = 'có đủ ảnh, phiếu cho mọi việc canh tác bắt buộc';
  const complete =
    lot.complete_share >= 1
      ? `Toàn bộ khối lượng thuộc các vụ trồng ${scope}`
      : lot.complete_share > 0
        ? `${partial ? 'Trên toàn lô, ' : ''}${percent(lot.complete_share)} khối lượng thuộc các vụ trồng ${scope}`
        : `Chưa vụ trồng nào ${scope}`;
  const verified =
    lot.verified_share >= 1
      ? 'mọi vụ trồng đều được xác minh trọn vẹn'
      : lot.verified_share > 0
        ? `${percent(lot.verified_share)} khối lượng thuộc các vụ trồng được xác minh trọn vẹn`
        : 'chưa vụ trồng nào được xác minh trọn vẹn';
  if (lot.complete_share <= 0 && lot.verified_share <= 0) {
    return `${traced} Chưa vụ trồng nào ${scope}, và cũng chưa vụ nào được xác minh trọn vẹn.`;
  }
  return `${traced} ${complete}; ${verified}.`;
}

/** Nơi trồng giống nhau ở mọi nguồn truy được thì trả địa chỉ chung, không thì null. */
export function sharedPlace(sources: LotSource[]): string | null {
  const harvest = sources.filter((s) => s.source_status === 'harvest');
  const places = new Set(harvest.map((s) => place(s)));
  return harvest.length > 1 && places.size === 1 ? [...places][0] ?? null : null;
}

/** "3 nơi trồng ở xã Lương Hòa, Tây Ninh"; khác xã nhưng cùng tỉnh thì chỉ nêu tỉnh. */
export function originFact(sources: LotSource[]): string | null {
  const harvest = sources.filter((s) => s.source_status === 'harvest');
  if (harvest.length === 0) return null;
  const n = `${integer(harvest.length)} nơi trồng`;
  const p = harvest.length === 1 ? place(harvest[0]!) : sharedPlace(sources);
  if (p) return `${n} ở ${p.charAt(0).toLowerCase()}${p.slice(1)}`;
  const provinces = new Set(harvest.map((s) => s.province));
  const province = provinces.size === 1 ? [...provinces][0] : null;
  return province ? `${n} ở ${province}` : n;
}

/** Số ngày giữa hai ngày ISO (chỉ phần ngày, tính theo UTC để không lệch múi giờ). */
export function daysBetween(a: string, b: string): number {
  const t = (s: string) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
  return Math.round((t(dayKey(b)) - t(dayKey(a))) / 86_400_000);
}

/** Mốc gieo sớm nhất và khâu đóng gói muộn nhất trong nhật ký; thiếu mốc nào thì mốc đó là null. */
export function journeySpan(timeline: TimelineRow[]): { sown: string | null; packed: string | null } {
  const sown = timeline.flatMap((r) => (r.kind === 'cycle_anchor' ? [r.at] : [])).sort()[0] ?? null;
  const packed =
    timeline.flatMap((r) => (r.kind === 'lot_event' && r.detail === 'packaging' ? [r.at] : [])).sort().at(-1) ?? null;
  return { sown, packed };
}

/** Các khâu sau thu hoạch theo thứ tự thời gian. */
export function postHarvestEvents(timeline: TimelineRow[]): LotEventRow[] {
  return timeline
    .filter((r): r is LotEventRow => r.kind === 'lot_event')
    .sort((a, b) => a.at.localeCompare(b.at));
}

/** Số dòng nhật ký công khai đang mang nhãn "đã xác minh" (theo mã nhãn, không theo chữ). */
export function verifiedRowCount(timeline: TimelineRow[]): number {
  return timeline.filter((r) => r.kind !== 'private' && r.kind !== 'observation' && r.label_code === 'verified').length;
}
