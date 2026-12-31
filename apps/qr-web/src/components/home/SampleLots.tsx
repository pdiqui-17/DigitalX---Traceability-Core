import { useEffect, useState } from 'preact/hooks';
import { listSamples, type SampleLot } from '../../api/client';
import { sampleLine } from '../../format/sample';
import { Link } from '../../nav';
import { lotPath } from '../../router';

/**
 * Các lô mẫu để bấm thử, mỗi lô một hàng (có ảnh sản phẩm nhỏ khi dữ liệu có ảnh).
 * Không có lô nào (khi đã nối dữ liệu thật) thì cả phần này không hiện.
 */
export function SampleLots() {
  const [lots, setLots] = useState<SampleLot[]>([]);
  useEffect(() => {
    let alive = true;
    listSamples().then((l) => alive && setLots(l));
    return () => {
      alive = false;
    };
  }, []);
  if (lots.length === 0) return null;

  return (
    <section class="q-home-part" aria-labelledby="samples-title">
      <h2 id="samples-title" class="q-block-title">Thử với lô mẫu</h2>
      <p class="q-block-intro">Các lô dưới đây dùng dữ liệu mẫu dựng để chạy thử.</p>
      <ul class="q-samples">
        {lots.map(({ code, lot, sourceCount }) => (
          <li key={code} class="q-sample">
            <Link to={lotPath(code)} class={lot.product_image ? 'q-sample-link q-sample-link-photo' : 'q-sample-link'}>
              {lot.product_image && <img class="q-sample-photo" src={lot.product_image} alt="" />}
              <span class="q-sample-name">{lot.product_name}</span>
              <span class="q-sample-spec">{sampleLine(lot, sourceCount)}</span>
              <span class="q-sample-code t-num">{code}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
