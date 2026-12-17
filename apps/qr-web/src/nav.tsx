import { createContext, type ComponentChildren } from 'preact';
import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { APP_NAME } from './brand';
import { keepParams, parse, type Route } from './router';

/*
 * Điều hướng tại chỗ cho cả website: một nguồn sự thật là window.location.
 * Mọi liên kết nội bộ vẫn là <a href> thật (mở tab mới, chép link được); bấm thường thì chuyển tại chỗ.
 */

interface Loc {
  route: Route;
  search: string;
  hash: string;
}

interface Nav {
  route: Route;
  /** Đường dẫn nội bộ → href đầy đủ, giữ ?mock=… */
  to: (path: string) => string;
  navigate: (href: string, opts?: { replace?: boolean }) => void;
}

const NavContext = createContext<Nav | null>(null);

function read(): Loc {
  return { route: parse(location.pathname, location.search), search: location.search, hash: location.hash };
}

/** Cùng một lô, chỉ đổi tab: không chuyển focus (người dùng bàn phím vẫn đứng ở thanh tab). */
function sameLot(a: Route, b: Route): boolean {
  return a.name === 'lot' && b.name === 'lot' && a.code === b.code;
}

/** Đưa focus tới tiêu đề chính để trình đọc màn hình đọc trang mới; chưa có tiêu đề thì tới vùng nội dung. */
export function focusPageStart() {
  const target = document.querySelector<HTMLElement>('main h1') ?? document.getElementById('main');
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

export function NavProvider({ children }: { children: ComponentChildren }) {
  const [loc, setLoc] = useState<Loc>(read);
  const pending = useRef<{ focus: boolean } | null>(null);

  useEffect(() => {
    const onPop = () => setLoc(read());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((href: string, opts: { replace?: boolean } = {}) => {
    const before = parse(location.pathname, location.search);
    if (opts.replace) history.replaceState(null, '', href);
    else history.pushState(null, '', href);
    const next = read();
    pending.current = opts.replace ? null : { focus: !sameLot(before, next.route) };
    setLoc(next);
  }, []);

  // Sau khi trang mới đã vẽ: cuộn tới mốc #… nếu có, không thì về đầu trang; rồi chuyển focus.
  useLayoutEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    const anchor = loc.hash ? document.getElementById(decodeURIComponent(loc.hash.slice(1))) : null;
    if (anchor) {
      anchor.scrollIntoView();
      if (!anchor.hasAttribute('tabindex')) anchor.setAttribute('tabindex', '-1');
      anchor.focus({ preventScroll: true });
      return;
    }
    window.scrollTo(0, 0);
    if (p.focus) focusPageStart();
  }, [loc]);

  const to = useCallback((path: string) => keepParams(path, loc.search), [loc.search]);
  const value = useMemo<Nav>(() => ({ route: loc.route, to, navigate }), [loc.route, to, navigate]);
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav(): Nav {
  const nav = useContext(NavContext);
  if (!nav) throw new Error('useNav phải nằm trong NavProvider');
  return nav;
}

/** Bấm thường thì chuyển tại chỗ; giữ Ctrl/Cmd/Shift hoặc chuột giữa thì để trình duyệt tự xử lý. */
export function onLinkClick(navigate: Nav['navigate'], href: string) {
  return (e: MouseEvent) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
}

/** Liên kết nội bộ. `to` là đường dẫn trong website, ví dụ "/gioi-thieu#du-lieu". */
export function Link({ to, class: cls, current, children }: {
  to: string;
  class?: string;
  current?: boolean;
  children: ComponentChildren;
}) {
  const nav = useNav();
  const href = nav.to(to);
  return (
    <a href={href} class={cls} aria-current={current ? 'page' : undefined} onClick={onLinkClick(nav.navigate, href)}>
      {children}
    </a>
  );
}

/** Tiêu đề tab trình duyệt: "{title} | TerraTrace". */
export function useTitle(title: string | null) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME;
  }, [title]);
}
