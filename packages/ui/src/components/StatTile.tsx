import { Meter } from './Meter';
import type { Tone } from './tone';

/** Một con số lớn, tên ngắn bên dưới, thanh tỷ lệ mảnh. Đặt trong <dl>. Chỉ nhận giá trị hiển thị. */
export function StatTile({ value, label, ratio, tone = 'plain' }: {
  value: string;
  label: string;
  ratio: number;
  tone?: Tone;
}) {
  return (
    <div class="t-stat">
      {/* dt phải đứng trước dd trong <dl>; CSS đảo thứ tự để số lớn nằm trên */}
      <dt class="t-stat-label">{label}</dt>
      <dd class="t-stat-value t-num">{value}</dd>
      <dd class="t-stat-meter"><Meter value={ratio} tone={tone} /></dd>
    </div>
  );
}
