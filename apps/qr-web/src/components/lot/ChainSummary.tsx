import type { LotSummary, TimelineRow } from '@trace/contracts';
import { Section, Stepper, type Step } from '@trace/ui';
import type { ComponentChildren } from 'preact';
import { CHAIN, EVENT_SHORT, LABEL_STYLE } from '../../format/vocab';
import { StateBadge } from './StateBadge';

/**
 * Các khâu sau thu hoạch theo thứ tự trong nhật ký. Màu mỗi chấm lấy theo nhãn thật của khâu đó,
 * nên nhìn dải bước là biết khâu nào đã được kiểm tra, khâu nào còn thiếu.
 */
export function ChainSummary({ lot, timeline, more }: { lot: LotSummary; timeline: TimelineRow[]; more: ComponentChildren }) {
  const steps: Step[] = timeline.flatMap((r) => {
    if (r.kind !== 'lot_event') return [];
    const style = r.label_code ? LABEL_STYLE[r.label_code] : { tone: 'neutral' as const, icon: 'dash' as const };
    return [{ label: EVENT_SHORT[r.detail], tone: style.tone, icon: style.icon, status: r.label_text ?? undefined }];
  });
  return (
    <Section id="s-chain" title="Sau thu hoạch" aside={<StateBadge state={CHAIN[lot.chain_evidence_state]} />}>
      {steps.length > 0 ? (
        <div class="q-chain"><Stepper steps={steps} label="Các khâu sau thu hoạch" /></div>
      ) : (
        <p class="q-note">Chưa có khâu nào được ghi sau thu hoạch.</p>
      )}
      <p class="q-more">{more}</p>
    </Section>
  );
}
