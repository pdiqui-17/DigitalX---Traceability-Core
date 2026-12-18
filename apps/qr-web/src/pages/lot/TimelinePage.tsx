import type { LotBundle } from '@trace/contracts';
import { LabelLegend } from '../../components/lot/LabelLegend';
import { TimelineView } from '../../components/lot/TimelineView';
import { useWide } from '../../useWide';

export function TimelinePage({ data }: { data: LotBundle }) {
  const wide = useWide(64);
  return (
    <div class="q-timeline-page">
      <div class="q-timeline-main">
        <div class="q-page-head">
          <h2 class="q-page-title">Nhật ký lô hàng</h2>
          <p class="q-page-intro">Mọi việc đã ghi lại cho lô này, từ lúc gieo trồng tới khi đóng gói.</p>
        </div>
        <TimelineView timeline={data.timeline} />
      </div>
      <aside class="q-timeline-aside">
        <LabelLegend timeline={data.timeline} open={wide} />
      </aside>
    </div>
  );
}
