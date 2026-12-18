import type { Tone } from './tone';

/** Thanh tỷ lệ mảnh, chỉ để nhìn; con số luôn có ở chữ bên cạnh nên thanh ẩn với trình đọc màn hình. */
export function Meter({ value, tone = 'plain' }: { value: number; tone?: Tone }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <span class={`t-meter t-tone-${tone}`} aria-hidden="true">
      <span class="t-meter-fill" style={{ width: `${pct}%` }} />
    </span>
  );
}
