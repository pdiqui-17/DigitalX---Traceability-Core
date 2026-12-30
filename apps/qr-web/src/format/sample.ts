import type { LotSummary } from '@trace/contracts';
import { integer } from './number';
import { UNIT } from './vocab';

/** Một dòng mô tả lô mẫu: quy cách (hoặc khối lượng lô) và số nơi trồng. Dùng ở trang chủ và trang Mã QR mẫu. */
export function sampleLine(lot: LotSummary, sourceCount: number): string {
  const size = lot.packaging_spec ?? `Lô ${integer(lot.quantity)} ${UNIT[lot.unit]}`;
  return `${size}, ${sourceCount > 0 ? `${integer(sourceCount)} nơi trồng` : 'chưa rõ nơi trồng'}`;
}
