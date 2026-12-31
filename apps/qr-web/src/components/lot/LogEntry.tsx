import type { LabelCode, VerifierRole } from '@trace/contracts';
import type { ComponentChildren } from 'preact';
import { day } from '../../format/date';
import type { EvidenceGroup } from '../../format/evidence';
import { LABEL_STYLE, ROLE } from '../../format/vocab';
import { Evidence } from './Evidence';
import { LabelBadge } from './LabelBadge';

/**
 * Một bản ghi trong sổ, dùng chung cho các khâu ở màn tóm tắt và các việc ở màn nhật ký để hai nơi xếp giống nhau:
 * tên việc, nhãn, người kiểm tra, nút xem bằng chứng. Hẹp thì xếp chồng theo thứ tự đó; rộng thì nhãn dồn về cuối dòng.
 * Cột ngày do dòng bên ngoài lo (màn nhật ký gộp nhiều việc cùng ngày dưới một ngày).
 */
export function LogEntry({ title, quiet = false, labelCode, labelText, verifierRole, verifiedAt, evidence }: {
  title: ComponentChildren;
  quiet?: boolean;
  labelCode: LabelCode | null;
  labelText: string | null;
  verifierRole: VerifierRole | null;
  verifiedAt: string | null;
  evidence: EvidenceGroup[];
}) {
  const tone = labelCode ? LABEL_STYLE[labelCode].tone : 'plain';
  return (
    <div class={`q-entry t-tone-${tone}${quiet ? ' q-entry-quiet' : ''}`}>
      <p class="q-entry-title">{title}</p>
      {labelCode && labelText && (
        <div class="q-entry-label">
          <LabelBadge code={labelCode} text={labelText} />
        </div>
      )}
      {verifierRole && verifiedAt && (
        <p class="q-entry-who">
          {ROLE[verifierRole]} kiểm tra ngày {day(verifiedAt)}
        </p>
      )}
      <Evidence groups={evidence} context={{ title, labelCode, labelText, verifierRole, verifiedAt }} />
    </div>
  );
}
