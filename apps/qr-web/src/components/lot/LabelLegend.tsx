import type { TimelineRow } from '@trace/contracts';
import { Disclosure } from '@trace/ui';
import { labelsInData } from '../../format/timeline';
import { LABEL_MEANING, LABEL_ORDER } from '../../format/vocab';
import { LabelBadge } from './LabelBadge';

/**
 * Giải thích các nhãn có trong nhật ký của lô này, thu gọn sẵn. Tên nhãn lấy từ dữ liệu (L10).
 * withUnlabeled: thêm dòng "không có nhãn" (màn nhật ký, nơi có các dòng không xét bằng chứng).
 */
export function LabelLegend({ timeline, withUnlabeled = false }: { timeline: TimelineRow[]; withUnlabeled?: boolean }) {
  const names = labelsInData(timeline);
  const codes = LABEL_ORDER.filter((c) => names.has(c));
  if (codes.length === 0) return null;
  return (
    <Disclosure summary="Các nhãn nghĩa là gì" class="q-legend">
      <dl class="q-meanings">
        {codes.map((c) => (
          <div key={c} class="q-meaning">
            <dt><LabelBadge code={c} text={names.get(c)!} /></dt>
            <dd>{LABEL_MEANING[c]}</dd>
          </div>
        ))}
        {withUnlabeled && (
          <div class="q-meaning">
            <dt class="q-meaning-plain">Không có nhãn</dt>
            <dd>Mốc thời gian, số đo cảm biến, bản ghi lô: các dòng này không được xét bằng chứng.</dd>
          </div>
        )}
      </dl>
    </Disclosure>
  );
}
