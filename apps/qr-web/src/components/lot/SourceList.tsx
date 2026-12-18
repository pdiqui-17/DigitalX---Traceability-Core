import type { LotSource } from '@trace/contracts';
import { Card, Meter } from '@trace/ui';
import { percent } from '../../format/number';
import { CYCLE } from '../../format/vocab';
import { indexed, sourceName } from './SourceBar';
import { StateBadge } from './StateBadge';

/** Mỗi nguồn một thẻ dữ liệu gọn: chấm màu gắn với thanh tỷ lệ, phần trăm rõ nét, trạng thái và thanh mức độ. */
export function SourceList({ sources }: { sources: LotSource[] }) {
  return (
    <ul class="q-sources">
      {indexed(sources).map(({ s, cls }, i) => (
        <Card as="li" key={i} class="q-source">
          <div class="q-source-head">
            <div class="q-source-title-wrap">
              <span class={`q-swatch ${cls}`} aria-hidden="true" />
              <p class="q-source-name">{sourceName(s)}</p>
            </div>
            <span class="q-source-share t-num">{percent(s.share)}</span>
          </div>
          {s.source_status === 'untraceable' ? (
            <p class="q-source-note">Không có ghi chép vụ trồng cho phần nguyên liệu này.</p>
          ) : (
            <>
              {s.cycle_state && <div class="q-source-state"><StateBadge state={CYCLE[s.cycle_state]} /></div>}
              {s.completeness_ratio !== null && (
                <div class="q-source-meter">
                  <Meter value={s.completeness_ratio} tone={s.completeness_ratio >= 1 ? 'positive' : 'plain'} />
                  <p class="q-source-note">
                    <span class="t-num">{percent(s.completeness_ratio)}</span> việc bắt buộc đã có đủ ảnh, phiếu
                  </p>
                </div>
              )}
            </>
          )}
        </Card>
      ))}
    </ul>
  );
}
