import type { LabelCode, LotSource, TimelineRow } from '@trace/contracts';
import { Icon, Section } from '@trace/ui';
import { useState } from 'preact/hooks';
import { day, machine, time } from '../../format/date';
import { buildTimeline, labelsInData, numberedSources, unrecorded, type Phase } from '../../format/timeline';
import { LABEL_ORDER } from '../../format/vocab';
import { LogEntry } from './LogEntry';

const PHASE_TITLE: Record<Phase, string> = { farm: 'Canh tác', post: 'Sau thu hoạch' };

/**
 * Nhật ký: thanh lọc một hàng gọn (công tắc ẩn ghi nhận phụ + ô chọn nhãn lấy động từ dữ liệu),
 * rồi mỗi ngày một dòng sổ; các việc trong ngày xếp như ở màn tóm tắt (LogEntry), ngăn nhau bằng đường kẻ mảnh.
 * Việc có yêu cầu bằng chứng thì có nút xem bằng chứng. Việc bắt buộc chưa được ghi không có dòng nào để hiện, nên nêu
 * tên ở cuối tờ Canh tác.
 */
export function TimelineView({ timeline, sources }: { timeline: TimelineRow[]; sources: LotSource[] }) {
  const model = buildTimeline(timeline, numberedSources(sources));
  const names = labelsInData(timeline);
  const missing = unrecorded(sources);
  const [mainOnly, setMainOnly] = useState(false);
  const [labelFilter, setLabelFilter] = useState<LabelCode | 'all'>('all');

  const allEntries = model.phases.flatMap((p) => p.days.flatMap((d) => d.entries));
  const quietCount = allEntries.filter((e) => e.quiet).length;
  const labelCounts = new Map<LabelCode, number>();
  for (const e of allEntries) {
    if (e.label_code) labelCounts.set(e.label_code, (labelCounts.get(e.label_code) ?? 0) + 1);
  }
  const availableLabels = LABEL_ORDER.filter((c) => names.has(c) && (labelCounts.get(c) ?? 0) > 0);

  const visiblePhases = model.phases
    .map((p) => ({
      phase: p.phase,
      days: p.days
        .map((d) => ({
          day: d.day,
          entries: d.entries.filter((e) => {
            if (mainOnly && e.quiet) return false;
            if (labelFilter !== 'all' && e.label_code !== labelFilter) return false;
            return true;
          }),
        }))
        .filter((d) => d.entries.length > 0),
    }))
    .filter((p) => p.days.length > 0);

  return (
    <>
      {(quietCount > 0 || availableLabels.length > 1) && (
        <div class="q-tl-controls" role="region" aria-label="Bộ lọc nhật ký">
          {quietCount > 0 && (
            <label class="q-tl-toggle">
              <input
                type="checkbox"
                checked={mainOnly}
                onChange={(e) => setMainOnly(e.currentTarget.checked)}
              />
              <span>Chỉ mốc chính (<span class="t-num">{allEntries.length - quietCount}</span>)</span>
            </label>
          )}
          {availableLabels.length > 1 && (
            <div>
              <label class="t-visually-hidden" for="tl-label-filter">Lọc theo nhãn</label>
              <select
                id="tl-label-filter"
                class="q-tl-select"
                value={labelFilter}
                onChange={(e) => setLabelFilter(e.currentTarget.value as LabelCode | 'all')}
              >
                <option value="all">Mọi nhãn</option>
                {availableLabels.map((code) => (
                  <option key={code} value={code}>
                    {names.get(code)!} ({labelCounts.get(code) ?? 0})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {visiblePhases.length === 0 ? (
        <p class="q-note">Không có dòng nào khớp bộ lọc đang chọn.</p>
      ) : (
        visiblePhases.map((p) => (
          <Section key={p.phase} id={`phase-${p.phase}`} title={PHASE_TITLE[p.phase]} level={3} class="q-phase">
            <ol class="q-log">
              {p.days.map((d) => (
                <li key={d.day} class="q-log-row">
                  <p class="q-date t-num">
                    <time dateTime={d.day}>{day(d.day)}</time>
                  </p>
                  <ul class="q-log-items">
                    {d.entries.map((e) => {
                      const t = time(e.at, e.precision);
                      return (
                        <li key={e.key}>
                          <LogEntry
                            title={
                              <>
                                {e.title}
                                {e.extra && <span class="q-entry-sub">, {e.extra}</span>}
                                {t && <> <time class="q-entry-sub q-nowrap" dateTime={machine(e.at)}>lúc {t}</time></>}
                              </>
                            }
                            quiet={e.quiet}
                            labelCode={e.label_code}
                            labelText={e.label_text}
                            verifierRole={e.verifier_role}
                            verifiedAt={e.verified_at}
                            evidence={e.evidence}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
            {p.phase === 'farm' && missing.length > 0 && labelFilter === 'all' && (
              <p class="q-gap q-gap-foot t-tone-caution">
                <Icon name="alert" size={16} />
                <span>Việc bắt buộc chưa được ghi nhận: <b>{missing.join('; ')}</b>.</span>
              </p>
            )}
            {p.phase === 'farm' && model.privateTotal > 0 && labelFilter === 'all' && (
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
        ))
      )}
    </>
  );
}
