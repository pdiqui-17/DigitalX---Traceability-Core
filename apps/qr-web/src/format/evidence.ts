import type { EvidenceFile, EvidenceInfo, EvidenceRequirement, SourceNo } from '@trace/contracts';
import type { IconName } from '@trace/ui';
import { integer } from './number';
import { EVIDENCE_KIND } from './vocab';

/*
 * Chữ cho phần "Xem bằng chứng" của một dòng nhật ký hay một khâu sau thu hoạch.
 * Mọi con số lấy từ cột evidence của lõi (yêu cầu bằng chứng và file đã nộp cho lần ghi hiện tại);
 * không suy ra, không cộng thành điểm.
 */

/** Bằng chứng của một dòng gốc. Dòng hiển thị gộp nhiều nơi trồng thì có nhiều nhóm, mỗi nhóm một nơi trồng. */
export interface EvidenceGroup {
  source_no: SourceNo | null;
  info: EvidenceInfo;
}

export function requirementMet(r: EvidenceRequirement): boolean {
  return r.provided >= r.required;
}

/** "Cần 1 ảnh chụp, đã nộp 1." hoặc "Cần 1 phiếu cân, chưa nộp." */
export function requirementText(r: EvidenceRequirement): string {
  const need = `Cần ${integer(r.required)} ${EVIDENCE_KIND[r.kind]}`;
  return r.provided === 0 ? `${need}, chưa nộp.` : `${need}, đã nộp ${integer(r.provided)}.`;
}

/** Tên loại file viết hoa chữ đầu, mở đầu dòng "Ảnh chụp, nộp ngày 05/12/2025". */
export function fileKindText(f: EvidenceFile): string {
  const kind = EVIDENCE_KIND[f.kind];
  return `${kind.charAt(0).toUpperCase()}${kind.slice(1)}`;
}

export function fileIcon(f: EvidenceFile): IconName {
  return f.kind === 'photo' ? 'image' : 'doc';
}

export function fileCount(groups: EvidenceGroup[]): number {
  return groups.reduce((n, g) => n + g.info.files.length, 0);
}
