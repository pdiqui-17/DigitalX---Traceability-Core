import type { LotSource } from '@trace/contracts';
import { place } from '../../format/location';
import { Icon } from '@trace/ui';
import { percent } from '../../format/number';

/** Lớp màu của nguồn thứ i (vàng đậm → nhạt theo thứ tự góp); nguồn không truy được dùng vạch chéo. */
export function srcClass(s: LotSource, i: number): string {
  return s.source_status === 'untraceable' ? 'q-src-unknown' : `q-src-${(i % 4) + 1}`;
}

/** Tên ngắn của một nguồn để đọc to và chú thích. */
export function sourceName(s: LotSource): string {
  return s.source_status === 'untraceable' ? 'Không rõ nguồn' : (place(s) ?? 'Nơi trồng chưa ghi địa chỉ');
}

/** Gắn chỉ số màu cho từng nguồn: chỉ nguồn truy được mới đếm. */
export function indexed(sources: LotSource[]): { s: LotSource; cls: string }[] {
  let h = 0;
  return sources.map((s) => ({ s, cls: srcClass(s, s.source_status === 'harvest' ? h++ : 0) }));
}

/**
 * Thanh tỷ lệ nguồn gốc: một thanh chia theo phần góp của từng nguồn.
 * Hình ảnh chính của trang: nhìn một lần là biết sản phẩm đến từ mấy nơi, phần nào không rõ.
 */
export function SourceBar({ sources }: { sources: LotSource[] }) {
  const parts = indexed(sources);
  const spoken = parts.map(({ s }) => `${percent(s.share)} ${sourceName(s)}`).join('; ');
  return (
    <div class="q-bar" role="img" aria-label={`Tỷ lệ nguyên liệu: ${spoken}`}>
      {parts.map(({ s, cls }, i) => (
        <span key={i} class={`q-bar-seg ${cls}`} style={{ flexGrow: s.share }}>
          {s.share >= 0.12 && <span class="q-bar-pct t-num">{percent(s.share)}</span>}
        </span>
      ))}
    </div>
  );
}

/** Chú thích dưới thanh. Mọi nơi trồng cùng địa chỉ thì gom thành một câu. */
export function SourceLegend({ sources }: { sources: LotSource[] }) {
  const harvest = sources.filter((s) => s.source_status === 'harvest');
  const places = new Set(harvest.map((s) => place(s)));
  const samePlace = harvest.length > 1 && places.size === 1 ? [...places][0] : null;
  const shown = indexed(sources).filter(({ s }) => !samePlace || s.source_status !== 'harvest');
  return (
    <>
      {samePlace && (
        <p class="q-legend-same">
          <Icon name="pin" size={16} />
          <span>Cả {harvest.length} nơi trồng đều ở {samePlace}</span>
        </p>
      )}
      {shown.length > 0 && (
        <ul class="q-legend">
          {shown.map(({ s, cls }, i) => (
            <li key={i} class="q-legend-item">
              <span class={`q-swatch ${cls}`} aria-hidden="true" />
              <span class="q-legend-pct t-num">{percent(s.share)}</span>
              <span class="q-legend-name">{sourceName(s)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
