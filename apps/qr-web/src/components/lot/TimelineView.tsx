import type { TimelineRow } from '@trace/contracts';
import { Section } from '@trace/ui';
import { day, machine, time } from '../../format/date';
import { buildTimeline, labelsInData, type Phase } from '../../format/timeline';
import { LABEL_STYLE, ROLE } from '../../format/vocab';
import { LabelBadge } from './LabelBadge';

const PHASE_TITLE: Record<Phase, string> = { farm: 'Canh tác', post: 'Sau thu hoạch' };

/** Nhật ký: mỗi giai đoạn một thẻ; trong thẻ là đường dọc, chấm màu theo nhãn của từng việc. */
export function TimelineView({ timeline }: { timeline: TimelineRow[] }) {
  const model = buildTimeline(timeline);
  const names = labelsInData(timeline);

  return (
    <>
      {model.phases.map((p) => (
        <Section key={p.phase} id={`phase-${p.phase}`} title={PHASE_TITLE[p.phase]}>
          <ol class="q-rail">
            {p.days.map((d) => (
              <li key={d.day} class="q-rail-day">
                <time class="q-rail-date t-num" dateTime={d.day}>{day(d.day)}</time>
                <ul class="q-rail-items">
                  {d.entries.map((e) => {
                    const t = time(e.at, e.precision);
                    const tone = e.label_code ? LABEL_STYLE[e.label_code].tone : 'plain';
                    return (
                      <li key={e.key} class={`q-rail-item t-tone-${tone}${e.quiet ? ' q-rail-quiet' : ''}${e.label_code ? '' : ' q-rail-unlabeled'}`}>
                        <span class="q-rail-dot" aria-hidden="true" />
                        <p class="q-rail-title">
                          {e.title}
                          {e.multiple && <span class="q-rail-sub">, {e.multiple}</span>}
                          {t && <> <time class="q-rail-sub q-nowrap t-num" dateTime={machine(e.at)}>lúc {t}</time></>}
                        </p>
                        {(e.label_code || e.verifier_role) && (
                          <div class="q-rail-meta">
                            <LabelBadge code={e.label_code} text={e.label_text} />
                            {e.verifier_role && e.verified_at && (
                              <span class="q-rail-verifier">
                                {ROLE[e.verifier_role]} kiểm tra ngày <span class="t-num">{day(e.verified_at)}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
          {p.phase === 'farm' && model.privateTotal > 0 && (
            <p class="q-note">
              Còn <span class="t-num">{model.privateTotal}</span> việc ghi chép nội bộ, không công khai chi tiết
              {model.privateCounts.some((c) => c.label_code && names.has(c.label_code)) && (
                <>
                  {': '}
                  {model.privateCounts
                    .filter((c) => c.label_code && names.has(c.label_code))
                    .map((c) => `${c.count} ${names.get(c.label_code!)!.toLowerCase()}`)
                    .join(', ')}
                </>
              )}
              .
            </p>
          )}
        </Section>
      ))}
    </>
  );
}
