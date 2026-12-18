import { Card } from '@trace/ui';
import { HowItWorks } from '../components/home/HowItWorks';
import { LookupForm } from '../components/home/LookupForm';
import { ProductLabelArt } from '../components/home/ProductLabelArt';
import { SampleLots } from '../components/home/SampleLots';
import { Link, useTitle } from '../nav';

/** Trang chủ: tra cứu bằng mã chữ khi không quét được mã QR. */
export function HomePage({ typed }: { typed: string | null }) {
  useTitle(null);
  return (
    <>
      <div class="q-hero q-home-hero">
        <div class="q-wrap q-home-grid">
          <div class="q-home-lead">
            <h1 class="q-home-title">Xem sản phẩm của bạn đến từ đâu</h1>
            <p class="q-home-sub">Quét mã QR trên nhãn sản phẩm, hoặc nhập mã lô in ngay dưới mã QR.</p>
            <Card class="q-lookup-card">
              <LookupForm typed={typed} />
            </Card>
          </div>
          <ProductLabelArt />
        </div>
      </div>
      <div class="q-wrap q-body q-home-body">
        <SampleLots />
        <HowItWorks />
        <p class="q-more">
          <Link to="/gioi-thieu">Trang cho biết gì và không cho biết gì</Link>
        </p>
      </div>
    </>
  );
}
