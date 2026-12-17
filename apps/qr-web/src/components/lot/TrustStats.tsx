import type { LotSummary } from '@trace/contracts';
import { Section, StatTile } from '@trace/ui';
import { percent } from '../../format/number';

/** Ba (hoặc bốn) tỷ lệ của lô thành một hàng ô số; câu giải thích để trong phần mở rộng. */
export function TrustStats({ lot, verifiedRows }: { lot: LotSummary; verifiedRows: number }) {
  const stats = [
    { label: 'Truy được nguồn', value: lot.traced_share, meaning: 'Phần nguyên liệu biết rõ đến từ vụ trồng nào.' },
    { label: 'Đủ bằng chứng', value: lot.complete_share, meaning: 'Phần nguyên liệu mà mọi việc bắt buộc khi trồng đều có đủ ảnh, phiếu.' },
    { label: 'Được xác minh', value: lot.verified_share, meaning: 'Phần nguyên liệu mà mọi việc bắt buộc đều đã có người kiểm tra.' },
  ];
  if (lot.undetermined_share > 0) {
    stats.push({
      label: 'Chưa kết luận',
      value: lot.undetermined_share,
      meaning: 'Phần nguyên liệu chưa đủ thông tin lịch trồng để đánh giá.',
    });
  }
  return (
    <Section id="s-trust" title="Dữ liệu tin được tới đâu">
      <dl class={`q-stats q-stats-${stats.length}`}>
        {stats.map((s) => <StatTile key={s.label} label={s.label} value={percent(s.value)} ratio={s.value} />)}
      </dl>
      {lot.verified_share < 1 && verifiedRows > 0 && (
        <p class="q-note">Hiện có <span class="t-num">{verifiedRows}</span> việc được kiểm tra riêng lẻ, xem trong nhật ký.</p>
      )}
      <details class="q-disclosure">
        <summary class="q-disclosure-summary">Các con số này đếm gì</summary>
        <dl class="q-meanings">
          {stats.map((s) => (
            <div key={s.label} class="q-meaning">
              <dt>{s.label}</dt>
              <dd>{s.meaning}</dd>
            </div>
          ))}
        </dl>
      </details>
    </Section>
  );
}
