import type { LotSource, LotSummary, TimelineRow } from '@trace/contracts';
import { Icon } from '@trace/ui';
import { usingSampleData } from '../../api/client';
import { day, dayKey } from '../../format/date';
import { integer, percent } from '../../format/number';
import { daysBetween, journeySpan, originFact } from '../../format/summary';
import { UNIT } from '../../format/vocab';

/** Tiêu đề phần nguồn gốc: không được nói "từ 1 nơi trồng" khi phần lớn không rõ nguồn. */
export function originTitle(lot: LotSummary, sources: LotSource[]): string {
  const n = sources.filter((s) => s.source_status === 'harvest').length;
  if (n === 0) return 'Chưa truy được nơi trồng';
  if (lot.untraceable_share > 0) return `Từ ${integer(n)} nơi trồng, ${percent(lot.untraceable_share)} không rõ nguồn`;
  return `Nguyên liệu đến từ ${integer(n)} nơi trồng`;
}

/** Đầu trang lô khi đang tải hoặc lỗi: chỉ có mã lô. */
export function HeroSlim({ code }: { code: string }) {
  return (
    <div class="q-lot-head q-lot-head-slim">
      <p class="q-lot-code">Mã lô <span class="t-num">{code}</span></p>
    </div>
  );
}

/** Gieo 20/11/2025, đóng gói 22/02/2026 (94 ngày). Thiếu mốc nào thì bỏ mốc đó. */
function spanText(sown: string | null, packed: string | null) {
  if (sown && packed) {
    return (
      <>
        Gieo <time dateTime={dayKey(sown)}>{day(sown)}</time>, đóng gói{' '}
        <time dateTime={dayKey(packed)}>{day(packed)}</time>{' '}
        <span class="q-fact-soft">({integer(daysBetween(sown, packed))} ngày)</span>
      </>
    );
  }
  if (sown) return <>Gieo <time dateTime={dayKey(sown)}>{day(sown)}</time></>;
  if (packed) return <>Đóng gói <time dateTime={dayKey(packed)}>{day(packed)}</time></>;
  return null;
}

/**
 * Danh tính lô: mã, tên sản phẩm, quy cách và hai thông tin gốc (nơi trồng, mốc thời gian); ảnh sản phẩm bên phải
 * khi dữ liệu có ảnh (dữ liệu mẫu: ảnh minh họa, có ghi chú dưới ảnh).
 * Đứng trực tiếp trên nền trang, không đặt trong tờ: phần được nhấn là tờ trả lời ngay bên dưới.
 */
export function Hero({ lot, sources, timeline, code }: {
  lot: LotSummary;
  sources: LotSource[];
  timeline: TimelineRow[];
  code: string;
}) {
  const amount = `${integer(lot.quantity)} ${UNIT[lot.unit]}`;
  const origin = originFact(sources);
  const { sown, packed } = journeySpan(timeline);
  const span = spanText(sown, packed);
  return (
    <header class="q-lot-head">
      <div class="q-lot-id">
        <p class="q-lot-code">Mã lô <span class="t-num">{code}</span></p>
        <h1 class="q-lot-name">{lot.product_name}</h1>
        <p class="q-lot-spec">{lot.packaging_spec ? `${lot.packaging_spec}, lô gồm ${amount}` : `Lô gồm ${amount}`}</p>
        {(origin || span) && (
          <ul class="q-facts">
            {origin && <li><Icon name="pin" size={18} /><span>{origin}</span></li>}
            {span && <li><Icon name="calendar" size={18} /><span>{span}</span></li>}
          </ul>
        )}
      </div>
      {lot.product_image && (
        <figure class="q-lot-photo">
          <img src={lot.product_image} alt="" />
          {usingSampleData() && <figcaption>Ảnh minh họa</figcaption>}
        </figure>
      )}
    </header>
  );
}
