import type { TimelineRow } from '@trace/contracts';
import { Section } from '@trace/ui';
import { day, dayKey } from '../../format/date';
import { integer } from '../../format/number';

/** Số ngày giữa hai ngày ISO (chỉ phần ngày, tính theo UTC để không lệch múi giờ). */
function daysBetween(a: string, b: string): number {
  const t = (s: string) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
  return Math.round((t(dayKey(b)) - t(dayKey(a))) / 86_400_000);
}

/**
 * Hành trình của lô: từ mốc gieo sớm nhất tới khâu đóng gói, và số việc đã được ghi lại.
 * Lấy hoàn toàn từ nhật ký; thiếu mốc nào thì không hiện mốc đó.
 */
export function JourneyCard({ timeline }: { timeline: TimelineRow[] }) {
  const sown = timeline.filter((r) => r.kind === 'cycle_anchor').map((r) => (r as { at: string }).at).sort()[0];
  const packed = timeline.filter((r) => r.kind === 'lot_event' && r.detail === 'packaging').map((r) => (r as { at: string }).at).sort().at(-1);
  const farmWork = timeline.filter((r) => r.kind === 'activity').length
    + timeline.reduce((n, r) => n + (r.kind === 'private' ? r.count : 0), 0);
  const postSteps = timeline.filter((r) => r.kind === 'lot_event').length;
  if (!sown && !packed) return null;

  return (
    <Section id="s-journey" title="Hành trình của lô">
      {sown && packed && (
        <p class="q-journey-span">
          <span class="q-journey-days t-num">{integer(daysBetween(sown, packed))} ngày</span>
          <span class="q-journey-caption">từ lúc gieo trồng tới khi đóng gói</span>
        </p>
      )}
      <div class="q-journey-ends">
        {sown && (
          <div class="q-journey-end">
            <span class="q-journey-label">Gieo trồng</span>
            <time class="q-journey-date t-num" dateTime={dayKey(sown)}>{day(sown)}</time>
          </div>
        )}
        {sown && packed && <span class="q-journey-line" aria-hidden="true" />}
        {packed && (
          <div class="q-journey-end q-journey-end-last">
            <span class="q-journey-label">Đóng gói</span>
            <time class="q-journey-date t-num" dateTime={dayKey(packed)}>{day(packed)}</time>
          </div>
        )}
      </div>
      <p class="q-note">
        <span class="t-num">{integer(farmWork)}</span> việc canh tác và <span class="t-num">{integer(postSteps)}</span> khâu
        sau thu hoạch đã được ghi lại.
      </p>
    </Section>
  );
}
