import type { LabelCode } from '@trace/contracts';
import { Badge } from '@trace/ui';
import { LABEL_STYLE } from '../../format/vocab';

/** Nhãn của một dòng: màu theo label_code, chữ từ label_text. Không có nhãn thì không hiện gì. */
export function LabelBadge({ code, text }: { code: LabelCode | null; text: string | null }) {
  if (!code || !text) return null;
  const s = LABEL_STYLE[code];
  return <Badge tone={s.tone} icon={s.icon}>{text}</Badge>;
}
