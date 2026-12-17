import type { LotSummary } from '@trace/contracts';
import { Notice } from '@trace/ui';
import { percent } from '../../format/number';

/** Hiện khi có phần nguyên liệu không truy được: nói rõ bao nhiêu, không giấu. */
export function UntraceableNotice({ lot }: { lot: LotSummary }) {
  if (lot.untraceable_share <= 0) return null;
  return (
    <Notice tone="caution" icon="alert" title={`${percent(lot.untraceable_share)} nguyên liệu không rõ nguồn`}>
      Phần này được gộp vào lô mà không có ghi chép vụ trồng, nên không biết trồng ở đâu, chăm sóc thế nào.
    </Notice>
  );
}
