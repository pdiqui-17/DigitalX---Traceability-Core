import { usingSampleData } from '../api/client';
import { APP_NAME } from '../brand';
import { Link } from '../nav';
import { BrandMark } from './BrandMark';

/** Chân trang chung. Chỉ ghi tên đồ án, không ghi tên người (chốt 17/12). */
export function SiteFooter() {
  return (
    <footer class="q-site-footer">
      <div class="q-wrap">
        <div class="q-footer-grid">
          <div class="q-footer-about">
            <p class="q-brand q-footer-brand">
              <BrandMark />
              <span>{APP_NAME}</span>
            </p>
            <p class="q-footer-text">
              Xem một lô nông sản đến từ những nơi trồng nào, qua những khâu nào, và mỗi ghi chép đáng tin tới đâu.
            </p>
          </div>
          <nav class="q-footer-col" aria-labelledby="footer-pages">
            <h2 id="footer-pages" class="q-footer-head">Trang</h2>
            <ul class="q-footer-links">
              <li><Link to="/">Tra cứu mã lô</Link></li>
              {usingSampleData() && <li><Link to="/ma-qr">Mã QR mẫu</Link></li>}
              <li><Link to="/gioi-thieu">Giới thiệu</Link></li>
              <li><Link to="/gioi-thieu#du-lieu">Dữ liệu và quyền riêng tư</Link></li>
            </ul>
          </nav>
          <div class="q-footer-col">
            <h2 class="q-footer-head">Quyền riêng tư</h2>
            <p class="q-footer-text">Trang không đặt cookie và không gửi thông tin của bạn cho bên thứ ba.</p>
          </div>
        </div>
        <div class="q-footer-base">
          <p>Đồ án chuyên ngành về truy xuất nguồn gốc nông sản, 2026.</p>
          {usingSampleData() && <p>Trang đang hiển thị dữ liệu mẫu để chạy thử, chưa nối hệ thống thật.</p>}
        </div>
      </div>
    </footer>
  );
}
