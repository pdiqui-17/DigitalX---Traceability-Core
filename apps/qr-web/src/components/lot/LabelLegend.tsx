import type { TimelineRow } from '@trace/contracts';
import { Card } from '@trace/ui';
import { labelsInData } from '../../format/timeline';
import { LABEL_MEANING, LABEL_ORDER } from '../../format/vocab';
import { LabelBadge } from './LabelBadge';

/**
 * Giải thích các nhãn có trong nhật ký của lô này. Tên nhãn lấy từ dữ liệu.
 * open: luôn mở (cột phải trên máy tính); không thì là phần mở rộng.
 */
export function LabelLegend({ timeline, open = false }: { timeline: TimelineRow[]; open?: boolean }) {
  const names = labelsInData(timeline);
  const codes = LABEL_ORDER.filter((c) => names.has(c));
  if (codes.length === 0) return null;
  const list = (
    <dl class="q-meanings">
      {codes.map((c) => (
        <div key={c} class="q-meaning">
          <dt><LabelBadge code={c} text={names.get(c)!} /></dt>
          <dd>{LABEL_MEANING[c]}</dd>
        </div>
      ))}
      <div class="q-meaning">
        <dt class="q-meaning-plain">Không có nhãn</dt>
        <dd>Mốc thời gian, số đo cảm biến, bản ghi lô: các dòng này không được xét bằng chứng.</dd>
      </div>
    </dl>
  );
  if (open) {
    return (
      <Card as="section" class="q-legend-card" aria-labelledby="legend-title">
        <h2 id="legend-title" class="q-legend-title">Các nhãn nghĩa là gì</h2>
        {list}
      </Card>
    );
  }
  return (
    <Card class="q-legend-card">
      <details class="q-disclosure q-disclosure-flush">
        <summary class="q-disclosure-summary">Các nhãn trong nhật ký nghĩa là gì</summary>
        {list}
      </details>
    </Card>
  );
}
