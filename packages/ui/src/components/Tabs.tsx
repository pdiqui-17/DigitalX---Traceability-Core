export interface TabItem {
  href: string;
  label: string;
  current: boolean;
  /** Số mục trong màn đó (vd số nguồn); không có thì không hiện. */
  count?: number;
}

/**
 * Thanh chuyển màn. Là các liên kết thật (mở tab mới, chép link được);
 * onNavigate cho phép app chuyển màn tại chỗ khi bấm thường.
 */
export function Tabs({ items, label, onNavigate }: {
  items: TabItem[];
  label: string;
  onNavigate?: (href: string) => void;
}) {
  return (
    <nav class="t-tabs" aria-label={label}>
      {items.map((it) => (
        <a
          key={it.href}
          href={it.href}
          class="t-tab"
          aria-current={it.current ? 'page' : undefined}
          onClick={(e) => {
            if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            onNavigate(it.href);
          }}
        >
          {it.label}
          {it.count !== undefined && <span class="t-tab-count t-num">{it.count}</span>}
        </a>
      ))}
    </nav>
  );
}
