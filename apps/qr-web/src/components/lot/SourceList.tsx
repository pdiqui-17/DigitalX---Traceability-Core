import type { LotSource } from '@trace/contracts';
import { Icon, Meter } from '@trace/ui';
import { place } from '../../format/location';
import { percent } from '../../format/number';
import { sharedPlace } from '../../format/summary';
import { CYCLE } from '../../format/vocab';
import { indexed, sourceName } from './SourceBar';

/** Câu về bằng chứng canh tác của một nguồn: tỷ lệ việc canh tác bắt buộc của vụ đã đủ ảnh, phiếu. */
function evidenceText(s: LotSource): string | null {
  if (s.completeness_ratio !== null) return `${percent(s.completeness_ratio)} việc canh tác bắt buộc của vụ đã có đủ ảnh, phiếu`;
  return s.cycle_state ? CYCLE[s.cycle_state].text : null;
}

/**
 * Danh sách nguồn, mỗi nguồn một hàng ngăn bằng đường kẻ (không thẻ).
 * compact: bản rút gọn ở màn tóm tắt, bỏ thanh mức độ và địa chỉ trùng nhau.
 */
export function SourceList({ sources, compact = false }: { sources: LotSource[]; compact?: boolean }) {
  const same = compact ? sharedPlace(sources) : null;
  return (
    <ul class={compact ? 'q-sources q-sources-compact' : 'q-sources'}>
      {indexed(sources).map((p, i) => {
        const { s } = p;
        const where = s.source_status === 'harvest' && !same ? place(s) : null;
        const evidence = s.source_status === 'harvest' ? evidenceText(s) : null;
        return (
          <li key={i} class="q-source">
            <span class={`q-swatch ${p.cls}`} aria-hidden="true" />
            <div class="q-source-main">
              <p class="q-source-name">{sourceName(p)}</p>
              {where && <p class="q-source-place">{where}</p>}
            </div>
            <span class="q-source-share t-num">{percent(s.share)}</span>
            <div class="q-source-detail">
              {s.source_status === 'untraceable' ? (
                <p class="q-source-note">Không có ghi chép vụ trồng cho phần nguyên liệu này.</p>
              ) : (
                <>
                  {!compact && s.completeness_ratio !== null && (
                    <Meter value={s.completeness_ratio} tone={s.completeness_ratio >= 1 ? 'positive' : 'plain'} />
                  )}
                  {evidence && (
                    <p class="q-source-note">
                      {s.cycle_state === 'undetermined' && <Icon name="dash" size={16} />}
                      {evidence}
                    </p>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
