import { APP_NAME } from '../brand';
import { Link } from '../nav';
import type { Route } from '../router';
import { BrandMark } from './BrandMark';

/**
 * Đầu trang chung. Nằm trên nền xanh, liền với khối xanh của từng trang.
 * Không dính khi cuộn: ở trang lô, thanh tab mới là thứ dính để điện thoại không bị hai thanh chiếm chỗ.
 */
export function SiteHeader({ route }: { route: Route }) {
  return (
    <header class="q-site-header">
      <div class="q-wrap q-site-header-row">
        <Link to="/" class="q-brand">
          <BrandMark />
          <span>{APP_NAME}</span>
        </Link>
        <nav aria-label="Trang chính">
          <ul class="q-site-nav">
            <li><Link to="/" class="q-site-link" current={route.name === 'home'}>Tra cứu</Link></li>
            <li><Link to="/gioi-thieu" class="q-site-link" current={route.name === 'about'}>Giới thiệu</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
