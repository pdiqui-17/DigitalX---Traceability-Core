import { useState } from 'preact/hooks';
import { usingSampleData } from '../api/client';
import { APP_NAME } from '../brand';
import { Link, useNav } from '../nav';
import { isValidCode, lotPath, normalizeCode, type Route } from '../router';
import { BrandMark } from './BrandMark';

/**
 * Đầu trang chung. Nền trắng tách biệt với vùng nội dung.
 * Ở các trang ngoài Trang chủ, hiển thị thêm ô tra cứu nhanh trên máy tính bảng/máy tính.
 */
export function SiteHeader({ route }: { route: Route }) {
  const { to, navigate } = useNav();
  const [quickCode, setQuickCode] = useState('');

  const submitQuick = (e: Event) => {
    e.preventDefault();
    const code = normalizeCode(quickCode);
    if (!code) return;
    if (isValidCode(code)) {
      setQuickCode('');
      navigate(to(lotPath(code)));
      return;
    }
    navigate(to(`/?ma=${encodeURIComponent(code)}`));
  };

  return (
    <header class="q-site-header">
      <div class="q-wrap q-site-header-row">
        <Link to="/" class="q-brand">
          <BrandMark />
          <span>{APP_NAME}</span>
        </Link>
        {route.name !== 'home' && (
          <form class="q-header-search" action="/tra-cuu" method="get" onSubmit={submitQuick} role="search" aria-label="Tra cứu mã lô khác">
            <label class="t-visually-hidden" for="header-lot-code">Tra cứu mã lô khác</label>
            <input
              id="header-lot-code"
              name="ma"
              type="search"
              class="q-header-input"
              placeholder="Tra mã lô (vd: QR-80)"
              value={quickCode}
              autocomplete="off"
              autocapitalize="characters"
              spellcheck={false}
              onInput={(e) => setQuickCode(e.currentTarget.value)}
            />
            <button type="submit" class="q-header-submit">Tìm</button>
          </form>
        )}
        <nav aria-label="Trang chính">
          <ul class="q-site-nav">
            <li><Link to="/" class="q-site-link" current={route.name === 'home'}>Tra cứu</Link></li>
            {usingSampleData() && (
              <li class="q-site-nav-wide">
                <Link to="/ma-qr" class="q-site-link" current={route.name === 'codes'}>Mã QR mẫu</Link>
              </li>
            )}
            <li><Link to="/gioi-thieu" class="q-site-link" current={route.name === 'about'}>Giới thiệu</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
