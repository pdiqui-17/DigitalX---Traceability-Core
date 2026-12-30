import type { ComponentChildren } from 'preact';
import { Icon, type IconName } from './Icon';
import type { Tone } from './tone';

/** Huy hiệu nhãn: màu theo tone, kèm icon để không chỉ dựa vào màu. */
export function Badge({ tone, icon, children }: {
  tone: Tone;
  icon?: IconName;
  children: ComponentChildren;
}) {
  return (
    <span class={`t-badge t-tone-${tone}`}>
      {icon && <Icon name={icon} size={15} />}
      <span>{children}</span>
    </span>
  );
}
