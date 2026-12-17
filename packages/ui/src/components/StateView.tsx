import type { ComponentChildren } from 'preact';
import { Icon, type IconName } from './Icon';

/** Màn trạng thái (lỗi, không tìm thấy): nói chuyện gì xảy ra và làm gì tiếp. */
export function StateView({ icon, title, children, action }: {
  icon: IconName;
  title: string;
  children: ComponentChildren;
  action?: ComponentChildren;
}) {
  return (
    <section class="t-state" aria-labelledby="t-state-title">
      <span class="t-state-icon"><Icon name={icon} size={28} /></span>
      <h1 id="t-state-title" class="t-state-title">{title}</h1>
      <div class="t-state-body">{children}</div>
      {action && <div class="t-state-action">{action}</div>}
    </section>
  );
}
