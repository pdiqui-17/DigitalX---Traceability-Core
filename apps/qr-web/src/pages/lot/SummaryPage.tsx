import type { LotBundle } from '@trace/contracts';
import type { ComponentChildren } from 'preact';
import { ChainSummary } from '../../components/lot/ChainSummary';
import { JourneyCard } from '../../components/lot/JourneyCard';
import { TrustStats } from '../../components/lot/TrustStats';
import { UntraceableNotice } from '../../components/lot/UntraceableNotice';

export function SummaryPage({ data, link }: {
  data: LotBundle;
  link: (view: 'nguon' | 'nhat-ky') => ComponentChildren;
}) {
  const { lot, timeline } = data;
  const verifiedRows = timeline.filter(
    (r) => r.kind !== 'private' && r.kind !== 'observation' && r.label_code === 'verified',
  ).length;

  return (
    <div class="q-summary">
      {lot.untraceable_share > 0 && (
        <div class="q-summary-wide">
          <UntraceableNotice lot={lot} />
          <p class="q-more q-more-after">{link('nguon')}</p>
        </div>
      )}
      <div class="q-area-trust"><TrustStats lot={lot} verifiedRows={verifiedRows} /></div>
      <div class="q-area-chain"><ChainSummary lot={lot} timeline={timeline} more={link('nhat-ky')} /></div>
      <div class="q-area-journey"><JourneyCard timeline={timeline} /></div>
    </div>
  );
}
