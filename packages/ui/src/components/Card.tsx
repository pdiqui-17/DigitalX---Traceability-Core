import type { ComponentChildren } from 'preact';

/** Thẻ trắng trên nền trang. `as` đổi thẻ HTML khi cần ngữ nghĩa (section, article, li). */
export function Card({ as: Tag = 'div', class: cls, children, ...rest }: {
  as?: 'div' | 'section' | 'article' | 'li' | 'aside';
  class?: string;
  children: ComponentChildren;
  'aria-labelledby'?: string;
}) {
  return <Tag class={cls ? `t-card ${cls}` : 't-card'} {...rest}>{children}</Tag>;
}
