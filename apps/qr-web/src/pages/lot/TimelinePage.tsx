import type { LotBundle } from '@trace/contracts';
import { LabelLegend } from '../../components/lot/LabelLegend';
import { TimelineView } from '../../components/lot/TimelineView';

export function TimelinePage({ data }: { data: LotBundle }) {
  return (
    <div class="q-page q-timeline-page">
      <div class="q-page-head">
        <h2 class="q-page-title">Nhật ký lô hàng</h2>
        <p class="q-page-intro">Mọi việc đã ghi lại cho lô này, từ lúc gieo trồng tới khi đóng gói.</p>
      </div>
      <LabelLegend timeline={data.timeline} withUnlabeled />
      <TimelineView timeline={data.timeline} sources={data.sources} />
    </div>
  );
}
