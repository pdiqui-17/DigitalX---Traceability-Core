import type { ComponentChildren } from 'preact';

/**
 * Nút. Có href thì là liên kết trông như nút (chuyển trang không dùng <button>);
 * onNavigate cho phép app chuyển trang tại chỗ khi bấm thường, như Tabs.
 */
export function Button({ href, onClick, onNavigate, type = 'button', variant = 'primary', children }: {
  href?: string;
  onClick?: () => void;
  onNavigate?: (href: string) => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'quiet' | 'gold';
  children: ComponentChildren;
}) {
  const cls = `t-button t-button-${variant}`;
  if (href) {
    return (
      <a
        class={cls}
        href={href}
        onClick={(e) => {
          if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          onNavigate(href);
        }}
      >
        {children}
      </a>
    );
  }
  return <button type={type} class={cls} onClick={onClick}>{children}</button>;
}
