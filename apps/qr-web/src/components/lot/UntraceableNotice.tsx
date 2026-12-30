import type { LotSummary } from '@trace/contracts';
import { Notice } from '@trace/ui';
import { percent } from '../../format/number';
import { TRACE } from '../../format/vocab';

/**
 * Cảnh báo về nguồn gốc, đặt trước mọi con số:
 *  - có phần nguyên liệu không truy được: nói rõ bao nhiêu, không giấu;
 *  - số liệu nguồn có lỗi (tỷ lệ không khớp, chưa rõ tỷ lệ, vòng lặp): nói thẳng là số liệu chưa dùng được.
 */
export function UntraceableNotice({ lot }: { lot: LotSummary }) {
  if (lot.untraceable_share > 0) {
    return (
      <Notice tone="caution" icon="alert" title={`${percent(lot.untraceable_share)} nguyên liệu không rõ nguồn`}>
        Phần này được gộp vào lô mà không có ghi chép vụ trồng, nên không biết trồng ở đâu, chăm sóc thế nào.
      </Notice>
    );
  }
  if (lot.trace_state === 'share_inconsistent' || lot.trace_state === 'unknown_share' || lot.trace_state === 'cycle_detected') {
    const t = TRACE[lot.trace_state];
    return (
      <Notice tone={t.tone} icon={t.icon} title={t.text}>
        Các tỷ lệ bên dưới có thể chưa đúng cho tới khi dữ liệu nguồn được sửa.
      </Notice>
    );
  }
  return null;
}
