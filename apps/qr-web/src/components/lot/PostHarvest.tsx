import type { LotSummary, TimelineRow } from '@trace/contracts';
import { Icon } from '@trace/ui';
import { day, machine, time } from '../../format/date';
import { postHarvestEvents } from '../../format/summary';
import { CHAIN, EVENT_SHORT, LABEL_STYLE, ROLE } from '../../format/vocab';
import { LabelBadge } from './LabelBadge';

/**
 * Các khâu sau thu hoạch theo thứ tự thời gian. Nhãn gắn với đúng ghi chép của khâu đó
 * (chữ lấy từ dữ liệu); không suy ra nhãn cho cả chuỗi hay cho nơi trồng.
 */
export function PostHarvest({ lot, timeline }: { lot: LotSummary; timeline: TimelineRow[] }) {
  const events = postHarvestEvents(timeline);
  const chain = CHAIN[lot.chain_evidence_state];
  return (
    <>
      <p class={`q-chain-state t-tone-${chain.tone}`}>
        <Icon name={chain.icon} size={18} />
        <span>{chain.text}</span>
      </p>
      {events.length > 0 && (
        <ol class="q-steps">
          {events.map((e, i) => {
            const t = time(e.at, e.time_precision);
            const tone = e.label_code ? LABEL_STYLE[e.label_code].tone : 'plain';
            return (
              <li key={i} class={`q-step t-tone-${tone}`}>
                <span class="q-step-dot" aria-hidden="true" />
                <div class="q-step-main">
                  <p class="q-step-name">{EVENT_SHORT[e.detail]}</p>
                  <p class="q-step-date">
                    <time dateTime={machine(e.at)}>{day(e.at)}{t && `, ${t}`}</time>
                  </p>
                </div>
                <div class="q-step-label">
                  <LabelBadge code={e.label_code} text={e.label_text} />
                  {e.verifier_role && e.verified_at && (
                    <p class="q-step-who">
                      {ROLE[e.verifier_role]} kiểm tra ngày {day(e.verified_at)}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
