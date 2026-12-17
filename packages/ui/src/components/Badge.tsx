import type { ComponentChildren } from 'preact';
import { Icon, type IconName } from './Icon';
import type { Tone } from './tone';

/**
 * Huy hiệu trạng thái: màu theo tone, icon tùy chọn để không chỉ dựa vào màu.
 * onDark: đặt trên khối xanh đầu trang (nền trắng trong, chữ sáng).
 */
export function Badge({ tone, icon, onDark = false, children }: {
  tone: Tone;
  icon?: IconName;
  onDark?: boolean;
  children: ComponentChildren;
}) {
  return (
    <span class={`t-badge t-tone-${tone}${onDark ? ' t-badge-on-dark' : ''}`}>
      {icon && <Icon name={icon} size={16} />}
      <span>{children}</span>
    </span>
  );
}
