import { useEffect } from 'preact/hooks';
import { usingSampleData } from './api/client';
import { Layout } from './layout/Layout';
import { NavProvider, useNav } from './nav';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { LotPage } from './pages/lot/LotPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SampleCodesPage } from './pages/SampleCodesPage';
import { isValidCode, lotPath, normalizeCode } from './router';

export function App() {
  return (
    <NavProvider>
      <Site />
    </NavProvider>
  );
}

function Site() {
  const { route, to, navigate } = useNav();

  // /tra-cuu?ma=… không có giao diện: chuẩn hóa mã rồi thay địa chỉ (không để lại mục trong lịch sử).
  useEffect(() => {
    if (route.name !== 'lookup') return;
    const code = normalizeCode(route.typed);
    navigate(isValidCode(code) ? to(lotPath(code)) : to(`/?ma=${encodeURIComponent(route.typed)}`), { replace: true });
  }, [route]);

  let page = null;
  switch (route.name) {
    case 'home':
      page = <HomePage typed={route.typed} />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    case 'codes':
      // Trang để quét thử khi trình bày: chỉ có khi chạy dữ liệu mẫu, nối hệ thống thật thì thành không có trang này.
      page = usingSampleData() ? <SampleCodesPage /> : <NotFoundPage />;
      break;
    case 'lot':
      page = <LotPage key={route.code} code={route.code} view={route.view} />;
      break;
    case 'notFound':
      page = <NotFoundPage />;
      break;
    case 'lookup':
      break;
  }
  return <Layout route={route}>{page}</Layout>;
}
