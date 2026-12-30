import type { LotSource } from '@trace/contracts';
import { integer, percent } from '../../format/number';

export interface IndexedSource {
  s: LotSource;
  /** Lớp màu: q-src-1..4 theo số thứ tự nguồn, q-src-unknown cho phần không rõ nguồn */
  cls: string;
}

/**
 * Gắn màu cho từng nguồn theo source_no của lõi (cùng số với nhật ký), không tự đếm lại.
 * Dữ liệu đã sắp theo phần góp giảm dần.
 */
export function indexed(sources: LotSource[]): IndexedSource[] {
  return sources.map((s) => ({
    s,
    cls: s.source_no === null ? 'q-src-unknown' : `q-src-${((s.source_no - 1) % 4) + 1}`,
  }));
}

/** Tên một nguồn: "Nơi trồng 1"; không hiện tên nông hộ. */
export function sourceName({ s }: IndexedSource): string {
  return s.source_no === null ? 'Không rõ nguồn' : `Nơi trồng ${integer(s.source_no)}`;
}

/** Thanh tỷ lệ nguồn gốc: mỗi đoạn dài theo phần góp, ghi phần trăm khi đoạn đủ rộng. */
export function SourceBar({ sources, size = 'm' }: { sources: LotSource[]; size?: 'm' | 'l' }) {
  const parts = indexed(sources);
  const spoken = parts.map((p) => `${sourceName(p)} ${percent(p.s.share)}`).join('; ');
  return (
    <div class={`q-bar q-bar-${size}`} role="img" aria-label={`Tỷ lệ nguyên liệu: ${spoken}`}>
      {parts.map((p, i) => (
        <span key={i} class={`q-bar-seg ${p.cls}`} style={{ flexGrow: p.s.share }}>
          {p.s.share >= 0.12 && <span class="q-bar-pct t-num">{percent(p.s.share)}</span>}
        </span>
      ))}
    </div>
  );
}
