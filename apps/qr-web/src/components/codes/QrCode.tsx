import { useEffect, useState } from 'preact/hooks';
import { qrPath } from '../../format/qr';

/**
 * Mã QR vẽ bằng SVG. Thư viện uqr chỉ tải khi trang có mã QR, nên các trang khác không nặng thêm.
 * Mức chịu hỏng M, mã hóa cả chuỗi một kiểu: giống hệt từng ô với mã in của tools/make_codes.py.
 * SVG không có viền trắng, để mã thẳng hàng với chữ; vùng trắng 4 ô theo chuẩn QR lấy bằng khoảng cách (app.css, --n).
 */
export function QrCode({ text, label }: { text: string; label: string }) {
  const [qr, setQr] = useState<{ d: string; n: number } | 'failed' | null>(null);
  useEffect(() => {
    let alive = true;
    import('uqr')
      .then(({ encode }) => {
        const r = encode(text, { ecc: 'M', border: 0 });
        if (alive) setQr({ d: qrPath(r.data), n: r.size });
      })
      .catch(() => alive && setQr('failed'));
    return () => {
      alive = false;
    };
  }, [text]);

  if (qr === 'failed') return <p class="q-qr-failed">Không vẽ được mã QR. Hãy tải lại trang.</p>;
  if (!qr) return <span class="q-qr t-skeleton" role="img" aria-label={label} />;
  return (
    <svg class="q-qr" viewBox={`0 0 ${qr.n} ${qr.n}`} role="img" aria-label={label} style={`--n: ${qr.n}`}>
      <path d={qr.d} fill="currentColor" shape-rendering="crispEdges" />
    </svg>
  );
}
