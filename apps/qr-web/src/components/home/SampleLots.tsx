import { Badge, Card } from '@trace/ui';
import { useEffect, useState } from 'preact/hooks';
import { listSamples, type SampleLot } from '../../api/client';
import { integer } from '../../format/number';
import { TRACE, UNIT } from '../../format/vocab';
import { Link } from '../../nav';
import { lotPath } from '../../router';

/** Các lô mẫu để bấm thử. Không có lô nào (khi đã nối dữ liệu thật) thì cả phần này không hiện. */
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
    <section class="q-samples" aria-labelledby="samples-title">
      <h2 id="samples-title" class="q-block-title">Thử với lô mẫu</h2>
      <p class="q-block-intro">Các lô dưới đây dùng dữ liệu mẫu dựng để chạy thử.</p>
      <ul class="q-sample-list">
        {lots.map(({ code, lot, sourceCount }) => {
          const trace = TRACE[lot.trace_state];
          return (
            <Card as="li" key={code} class="q-sample">
              <h3 class="q-sample-name">
                <Link to={lotPath(code)} class="q-sample-link">{lot.product_name}</Link>
              </h3>
              <p class="q-sample-spec">
                {lot.packaging_spec ?? `Lô ${integer(lot.quantity)} ${UNIT[lot.unit]}`}, {sourceCount > 0 ? `${integer(sourceCount)} nơi trồng` : 'chưa rõ nơi trồng'}
              </p>
              <div class="q-sample-foot">
                <Badge tone={trace.tone} icon={trace.icon}>{trace.text}</Badge>
                <span class="q-sample-code t-num">{code}</span>
              </div>
            </Card>
          );
        })}
      </ul>
    </section>
  );
}
