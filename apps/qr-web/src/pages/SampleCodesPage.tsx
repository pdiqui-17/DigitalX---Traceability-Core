import { useEffect, useState } from 'preact/hooks';
import { listSamples, type SampleLot } from '../api/client';
import { QrCode } from '../components/codes/QrCode';
import { sampleLine } from '../format/sample';
import { Link, useTitle } from '../nav';
import { lotPath } from '../router';

/**
 * Mã QR của các lô mẫu, để quét thử khi trình bày. Chỉ có khi trang chạy dữ liệu mẫu (app.tsx, SiteHeader).
 * Mã chứa địa chỉ đang mở trang: mở trang bằng địa chỉ điện thoại vào được (IP của máy, npm run preview in ra
 * ở dòng Network), không phải localhost.
 */
export function SampleCodesPage() {
  useTitle('Mã QR mẫu');
  const [lots, setLots] = useState<SampleLot[] | null>(null);
  useEffect(() => {
    let alive = true;
    listSamples().then((l) => alive && setLots(l));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div class="q-wrap">
      <header class="q-head">
        <h1 class="q-head-title">Mã QR mẫu</h1>
        <p class="q-head-sub">Quét bằng camera điện thoại để mở trang của lô. Các lô này dùng dữ liệu mẫu dựng để chạy thử.</p>
      </header>
      {lots && (
        <ul class="q-codes">
          {lots.map(({ code, lot, sourceCount }) => (
            <li key={code}>
              <QrCode text={location.origin + lotPath(code)} label={`Mã QR mở trang lô ${code}`} />
              <p class="q-code-text t-num">{code}</p>
              <h2 class="q-code-name">{lot.product_name}</h2>
              <p class="q-code-spec">{sampleLine(lot, sourceCount)}</p>
              <Link to={lotPath(code)} class="q-more">Mở trang lô</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
