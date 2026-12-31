import type { LotSummary, TimelineRow } from '@trace/contracts';
import { Icon } from '@trace/ui';
import { day, machine, time } from '../../format/date';
import { postHarvestEvents } from '../../format/summary';
import { CHAIN, EVENT_SHORT } from '../../format/vocab';
import { LogEntry } from './LogEntry';

/**
 * Các khâu sau thu hoạch theo thứ tự thời gian, mỗi khâu một dòng sổ: ngày ở cột trái, rồi bản ghi xếp như ở
 * màn nhật ký (LogEntry). Nhãn gắn với đúng ghi chép của khâu đó (chữ lấy từ dữ liệu); không suy ra nhãn
 * cho cả chuỗi hay cho nơi trồng. Khâu có yêu cầu bằng chứng thì có nút xem bằng chứng.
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
        <ol class="q-log q-log-steps">
          {events.map((e, i) => {
            const t = time(e.at, e.time_precision);
            return (
              <li key={i} class="q-log-row">
                <p class="q-date t-num">
                  <time dateTime={machine(e.at)}>{day(e.at)}</time>
                  {t && <span class="q-date-time">{t}</span>}
                </p>
                <LogEntry
                  title={EVENT_SHORT[e.detail]}
                  labelCode={e.label_code}
                  labelText={e.label_text}
                  verifierRole={e.verifier_role}
                  verifiedAt={e.verified_at}
                  evidence={e.evidence ? [{ source_no: null, info: e.evidence }] : []}
                />
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
