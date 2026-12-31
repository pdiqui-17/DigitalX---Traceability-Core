import { HowItWorks } from '../components/home/HowItWorks';
import { LookupForm } from '../components/home/LookupForm';
import { ProductLabelArt } from '../components/home/ProductLabelArt';
import { SampleLots } from '../components/home/SampleLots';
import { Link, useTitle } from '../nav';

/** Trang chủ: tra cứu bằng mã chữ khi không quét được mã QR. Ô tra cứu và danh sách lô mẫu là hai tờ trắng. */
export function HomePage({ typed }: { typed: string | null }) {
  useTitle(null);
  return (
    <div class="q-wrap q-home">
      <div class="q-home-hero">
        <div class="q-home-lead">
          <h1 class="q-home-title">Xem sản phẩm của bạn đến từ đâu</h1>
          <p class="q-home-sub">Quét mã QR trên nhãn sản phẩm, hoặc nhập mã lô in ngay dưới mã QR.</p>
          <div class="q-answer q-lookup-panel">
            <LookupForm typed={typed} />
          </div>
        </div>
        <ProductLabelArt />
      </div>
      <SampleLots />
      <HowItWorks />
      <p><Link to="/gioi-thieu" class="q-more">Trang cho biết gì và không cho biết gì</Link></p>
    </div>
  );
}
