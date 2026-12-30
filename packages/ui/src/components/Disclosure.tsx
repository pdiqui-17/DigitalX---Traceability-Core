import type { ComponentChildren } from 'preact';
import { Icon } from './Icon';

/** Phần mở rộng bằng <details>: bàn phím và trình đọc màn hình dùng được sẵn, không cần script. */
export function Disclosure({ summary, open = false, class: cls, children }: {
  summary: ComponentChildren;
  open?: boolean;
  class?: string;
  children: ComponentChildren;
}) {
  return (
    <details class={cls ? `t-disclosure ${cls}` : 't-disclosure'} open={open}>
      <summary>
        <span>{summary}</span>
        <Icon name="chevron" size={18} />
      </summary>
      <div class="t-disclosure-body">{children}</div>
    </details>
  );
}
