import type { LotBundle } from '@trace/contracts';
import { Section } from '@trace/ui';
import type { ComponentChildren } from 'preact';
import { originTitle } from '../../components/lot/Hero';
import { LabelLegend } from '../../components/lot/LabelLegend';
import { PostHarvest } from '../../components/lot/PostHarvest';
import { SourceBar } from '../../components/lot/SourceBar';
import { SourceList } from '../../components/lot/SourceList';
import { TrustStats } from '../../components/lot/TrustStats';
import { UntraceableNotice } from '../../components/lot/UntraceableNotice';
import { verifiedRowCount } from '../../format/summary';

/**
 * Màn tóm tắt, ba mức nhấn:
 *  1. khối trả lời (câu kết luận và các tỷ lệ), phần duy nhất được tô nền;
 *  2. nguyên liệu (thanh tỷ lệ) và các khâu sau thu hoạch (nhãn từng ghi chép);
 *  3. giải thích nhãn, thu gọn sẵn.
 */
export function SummaryPage({ data, link }: {
  data: LotBundle;
  link: (view: 'nguon' | 'nhat-ky') => ComponentChildren;
}) {
  const { lot, sources, timeline } = data;
  return (
    <div class="q-summary">
      <UntraceableNotice lot={lot} />
      <TrustStats lot={lot} verifiedRows={verifiedRowCount(timeline)} />

      <Section id="s-flow" title="Từ nơi trồng đến sản phẩm" class="q-flow">
        <div class="q-flow-cols">
          <section class="q-flow-col" aria-labelledby="s-origin">
            <h3 id="s-origin" class="q-col-title">{originTitle(lot, sources)}</h3>
            <SourceBar sources={sources} />
            <SourceList sources={sources} compact />
            {link('nguon')}
          </section>
          <section class="q-flow-col" aria-labelledby="s-post">
            <h3 id="s-post" class="q-col-title">Sau thu hoạch</h3>
            <PostHarvest lot={lot} timeline={timeline} />
            {link('nhat-ky')}
          </section>
        </div>
        <p class="q-note">
          Mỗi nhãn chỉ nói về đúng một ghi chép. Một khâu đã được kiểm tra không có nghĩa là các nơi trồng hay các
          khâu khác cũng đã được kiểm tra.
        </p>
      </Section>

      <LabelLegend timeline={timeline} />
    </div>
  );
}
