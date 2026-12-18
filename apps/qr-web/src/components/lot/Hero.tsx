import type { LotSource, LotSummary } from '@trace/contracts';
import { Badge } from '@trace/ui';
import { integer, percent } from '../../format/number';
import { TRACE, UNIT } from '../../format/vocab';
import { SourceBar, SourceLegend } from './SourceBar';

/** Tiêu đề phần nguồn gốc: không được nói "từ 1 nơi trồng" khi phần lớn không rõ nguồn. */
export function originTitle(lot: LotSummary, sources: LotSource[]): string {
  const n = sources.filter((s) => s.source_status === 'harvest').length;
  if (n === 0) return 'Chưa truy được nơi trồng';
  if (lot.untraceable_share > 0) return `Từ ${integer(n)} nơi trồng, ${percent(lot.untraceable_share)} không rõ nguồn`;
  return `Nguyên liệu đến từ ${integer(n)} nơi trồng`;
}

/** Khối đầu trang mỏng khi lô đang tải hoặc lỗi: chỉ có mã lô. */
export function HeroSlim({ code }: { code: string }) {
  return (
    <div class="q-hero q-hero-slim">
      <div class="q-wrap">
        <span class="q-code q-code-light">Mã lô <span class="t-num">{code}</span></span>
      </div>
    </div>
  );
}

/**
 * Thẻ hồ sơ đầu trang của lô: nền xanh rừng tạo điểm nhấn đặc trưng.
 * Tên sản phẩm đặt đầu tiên, tiếp theo là quy cách, trạng thái truy nguồn và thanh tỷ lệ nguồn gốc.
 */
export function Hero({ lot, sources, code, compact = false }: {
  lot: LotSummary;
  sources: LotSource[];
  code: string;
  compact?: boolean;
}) {
  const amount = `${integer(lot.quantity)} ${UNIT[lot.unit]}`;
  const trace = TRACE[lot.trace_state];
  return (
    <section class={compact ? 'q-dossier-head q-dossier-compact' : 'q-dossier-head'} aria-label="Thông tin chung của lô">
      <h1 class="q-hero-name">{lot.product_name}</h1>
      <p class="q-hero-spec">
        {lot.packaging_spec ? `${lot.packaging_spec}, lô gồm ${amount}` : `Lô gồm ${amount}`}
      </p>
      <div class="q-hero-meta">
        <Badge tone={trace.tone} icon={trace.icon} onDark>{trace.text}</Badge>
        <span class="q-code">Mã lô <span class="t-num">{code}</span></span>
      </div>
      {!compact && (
        <div class="q-hero-origin" aria-labelledby="origin-title">
          <h2 id="origin-title" class="q-hero-origin-title">{originTitle(lot, sources)}</h2>
          <SourceBar sources={sources} />
          <SourceLegend sources={sources} />
        </div>
      )}
    </section>
  );
}
