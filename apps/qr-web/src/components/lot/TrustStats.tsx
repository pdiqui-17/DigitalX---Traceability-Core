import type { LotSummary } from '@trace/contracts';
import { integer, percent } from '../../format/number';
import { verdict } from '../../format/summary';

/**
 * Phần trả lời của màn tóm tắt, tờ đầu tiên của màn: một câu kết luận bằng lời thường, các tỷ lệ
 * (mỗi tỷ lệ một dòng một nghĩa riêng, cùng cỡ chữ, 0% không bị làm mờ) và ghi chú cách tính.
 * Không cộng thành điểm tổng.
 */
export function TrustStats({ lot, verifiedRows }: { lot: LotSummary; verifiedRows: number }) {
  const items = [
    { label: 'Biết nguồn', value: lot.traced_share, meaning: 'Phần khối lượng truy được đến vụ trồng.' },
    {
      label: 'Đủ bằng chứng',
      value: lot.complete_share,
      meaning: 'Phần khối lượng từ vụ trồng có đủ ảnh, phiếu cho mọi việc canh tác bắt buộc.',
    },
    {
      label: 'Xác minh trọn vụ',
      value: lot.verified_share,
      meaning: 'Phần khối lượng từ vụ trồng có mọi việc canh tác bắt buộc được người khác kiểm tra.',
    },
  ];
  if (lot.undetermined_share > 0) {
    items.push({
      label: 'Chưa kết luận',
      value: lot.undetermined_share,
      meaning: 'Phần khối lượng từ vụ trồng chưa đủ thông tin lịch trồng để đánh giá.',
    });
  }
  return (
    <section class="q-answer" aria-labelledby="answer-title">
      <h2 id="answer-title" class="t-visually-hidden">Dữ liệu của lô tin được tới đâu</h2>
      <div class="q-answer-grid">
        <p class="q-answer-lead">{verdict(lot)}</p>
        <dl class="q-measures">
        {items.map((m) => (
          <div key={m.label} class="q-measure">
            <dt class="q-measure-label">{m.label}</dt>
            <dd class="q-measure-num t-num">{percent(m.value)}</dd>
            <dd class="q-measure-desc">{m.meaning}</dd>
          </div>
        ))}
        </dl>
        <p class="q-answer-note">
          Các tỷ lệ tính trên tổng khối lượng nguyên liệu của lô.
          {lot.verified_share < 1 && verifiedRows > 0 && (
            <> Đã có <span class="t-num">{integer(verifiedRows)}</span> việc được kiểm tra riêng lẻ, nhưng chưa đủ để tính là xác minh trọn vụ.</>
          )}
        </p>
      </div>
    </section>
  );
}
