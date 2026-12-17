import type { ComponentChildren } from 'preact';
import { Icon, type IconName } from './Icon';
import type { Tone } from './tone';

/** Hộp ghi chú: một tiêu đề ngắn, một đoạn giải thích. */
export function Notice({ tone, icon = 'info', title, children }: {
  tone: Tone;
  icon?: IconName;
  title: string;
  children?: ComponentChildren;
}) {
  return (
    <div class={`t-notice t-tone-${tone}`} role={tone === 'negative' || tone === 'caution' ? 'note' : undefined}>
      <Icon name={icon} />
      <div>
        <p class="t-notice-title">{title}</p>
        {children && <div class="t-notice-body">{children}</div>}
      </div>
    </div>
  );
}
