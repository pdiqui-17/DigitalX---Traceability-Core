import { Tabs } from '@trace/ui';
import { useEffect, useState } from 'preact/hooks';
import { loadLot } from '../../api/client';
import type { LoadResult } from '../../api/types';
import { Hero, HeroSlim } from '../../components/lot/Hero';
import { Link, useNav, useTitle } from '../../nav';
import { LOT_VIEWS, lotPath, VIEW_TITLES, type LotView } from '../../router';
import { ErrorPage } from './ErrorPage';
import { LoadingPage } from './LoadingPage';
import { SourcesPage } from './SourcesPage';
import { SummaryPage } from './SummaryPage';
import { TimelinePage } from './TimelinePage';

/** Ba màn của một lô: tải dữ liệu một lần theo mã, khối xanh, thanh tab dính, rồi màn đang chọn. */
export function LotPage({ code, view }: { code: string; view: LotView }) {
  const { to, navigate } = useNav();
  const [result, setResult] = useState<LoadResult | null>(null);
  const [attempt, setAttempt] = useState(0);
  const mockFlag = new URLSearchParams(location.search).get('mock');

  useEffect(() => {
    let alive = true;
    setResult(null);
    loadLot(code, mockFlag).then((r) => alive && setResult(r));
    return () => {
      alive = false;
    };
  }, [code, mockFlag, attempt]);

  const data = result?.ok ? result.data : null;
  useTitle(data ? `${VIEW_TITLES[view]}: ${data.lot.product_name}, lô ${code}` : `Lô ${code}`);

  if (!result) {
    return (
      <>
        <HeroSlim code={code} />
        <div class="q-wrap q-body"><LoadingPage /></div>
      </>
    );
  }
  if (!result.ok) {
    return (
      <>
        <HeroSlim code={code} />
        <div class="q-wrap q-body">
          <ErrorPage error={result.error} code={result.code} onRetry={() => setAttempt((n) => n + 1)} />
        </div>
      </>
    );
  }

  const link = (v: 'nguon' | 'nhat-ky') => (
    <Link to={lotPath(code, v)}>{v === 'nguon' ? 'Xem từng nguồn nguyên liệu' : 'Xem toàn bộ nhật ký'}</Link>
  );

  return (
    <div class="q-wrap q-lot-shell">
      <aside class="q-lot-rail">
        <Hero lot={result.data.lot} sources={result.data.sources} code={code} compact={view !== 'tom-tat'} />
        <div class="q-tabstrip">
          <Tabs
            label="Thông tin lô hàng"
            onNavigate={navigate}
            items={LOT_VIEWS.map((v) => ({ href: to(lotPath(code, v)), label: VIEW_TITLES[v], current: v === view }))}
          />
        </div>
      </aside>
      <div class="q-lot-main">
        {view === 'nguon' ? (
          <SourcesPage data={result.data} />
        ) : view === 'nhat-ky' ? (
          <TimelinePage data={result.data} />
        ) : (
          <SummaryPage data={result.data} link={link} />
        )}
      </div>
    </div>
  );
}
