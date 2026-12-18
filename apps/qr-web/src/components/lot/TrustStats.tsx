import type { LotSummary } from '@trace/contracts';
import { Section, StatTile } from '@trace/ui';
import { percent } from '../../format/number';

/**
 * Trọng tâm là hai chỉ số phân biệt các lô với nhau: Đủ bằng chứng và Được xác minh.
 * Tỷ lệ truy được nguồn (thường đã hiện ở khối hồ sơ hoặc cảnh báo) đặt gọn thành dòng phụ để không lặp.
 */
export function TrustStats({ lot, verifiedRows }: { lot: LotSummary; verifiedRows: number }) {
  const primary = [
    {
      label: 'Đủ bằng chứng',
      value: lot.complete_share,
      tone: lot.complete_share >= 1 ? ('positive' as const) : ('plain' as const),
      meaning: 'Phần nguyên liệu mà mọi việc bắt buộc khi trồng đều có đủ ảnh, phiếu.',
    },
    {
      label: 'Được xác minh',
      value: lot.verified_share,
      tone: lot.verified_share >= 1 ? ('positive' as const) : lot.verified_share > 0 ? ('plain' as const) : ('neutral' as const),
      meaning: 'Phần nguyên liệu mà mọi việc bắt buộc đều đã có người kiểm tra.',
    },
  ];
  if (lot.undetermined_share > 0) {
    primary.push({
      label: 'Chưa kết luận',
      value: lot.undetermined_share,
      tone: 'plain' as const,
      meaning: 'Phần nguyên liệu chưa đủ thông tin lịch trồng để đánh giá.',
    });
  }
  const meanings = [
    ...primary,
    {
      label: 'Truy được nguồn',
      value: lot.traced_share,
      tone: 'plain' as const,
      meaning: 'Phần nguyên liệu biết rõ đến từ vụ trồng nào.',
    },
  ];

  return (
    <Section id="s-trust" title="Dữ liệu tin được tới đâu">
      <dl class={`q-stats q-stats-${primary.length}`}>
        {primary.map((s) => (
          <StatTile key={s.label} label={s.label} value={percent(s.value)} ratio={s.value} tone={s.tone} />
        ))}
      </dl>
      {lot.verified_share < 1 && verifiedRows > 0 && (
        <p class="q-note">Hiện có <span class="t-num">{verifiedRows}</span> việc được kiểm tra riêng lẻ, xem trong nhật ký.</p>
      )}
      <p class="q-note">
        Truy được nguồn: <span class="t-num">{percent(lot.traced_share)}</span> nguyên liệu biết rõ vụ trồng.
      </p>
      <details class="q-disclosure">
        <summary class="q-disclosure-summary">Các con số này đếm gì</summary>
        <dl class="q-meanings">
          {meanings.map((s) => (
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
