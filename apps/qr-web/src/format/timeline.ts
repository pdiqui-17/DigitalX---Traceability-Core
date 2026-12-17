import type { LabelCode, TimePrecision, TimelineRow, VerifierRole } from '@trace/contracts';
import { dayKey } from './date';
import { EVENT, REVISION, sensor } from './vocab';

/*
 * Biến danh sách dòng nhật ký thành các nhóm để hiển thị:
 *  - chia hai giai đoạn: canh tác (mốc gieo, hoạt động, số đo) và sau thu hoạch (sự kiện lô, bản ghi lô);
 *  - trong mỗi giai đoạn, nhóm theo ngày;
 *  - gộp các dòng giống hệt nhau trong cùng ngày (cùng loại, cùng việc, cùng nhãn, cùng người xác minh).
 *    Ở ĐACN chưa có số thứ tự nguồn, nên 3 lần thu hoạch ở 3 nơi trồng là 3 dòng giống nhau:
 *    hiện một dòng "ở 3 nơi trồng" thay vì lặp lại.
 */

export type Phase = 'farm' | 'post';

export interface Entry {
  key: string;
  title: string;
  /** Dòng phụ (số đo cảm biến, bản ghi lô): hiện nhạt hơn việc chính */
  quiet: boolean;
  /** Số dòng đã gộp (≥ 1) */
  n: number;
  /** Chữ nói số lượng sau khi gộp, vd "ở 3 nơi trồng"; null khi n = 1 */
  multiple: string | null;
  at: string;
  precision: TimePrecision;
  label_code: LabelCode | null;
  label_text: string | null;
  verifier_role: VerifierRole | null;
  verified_at: string | null;
}

export interface DayGroup {
  day: string;
  entries: Entry[];
}

export interface PhaseGroup {
  phase: Phase;
  days: DayGroup[];
}

export interface PrivateCount {
  label_code: LabelCode | null;
  count: number;
}

export interface TimelineModel {
  phases: PhaseGroup[];
  privateCounts: PrivateCount[];
  privateTotal: number;
}

function phaseOf(kind: TimelineRow['kind']): Phase {
  return kind === 'lot_event' || kind === 'lot_revision' ? 'post' : 'farm';
}

function multipleText(kind: TimelineRow['kind'], n: number): string | null {
  if (n <= 1) return null;
  if (kind === 'cycle_anchor' || kind === 'activity') return `ở ${n} nơi trồng`;
  if (kind === 'lot_revision') return `${n} lô`;
  return `${n} lần`;
}

export function buildTimeline(rows: TimelineRow[]): TimelineModel {
  const byPhase = new Map<Phase, Map<string, Entry[]>>();
  const privateCounts: PrivateCount[] = [];

  for (const r of rows) {
    if (r.kind === 'private') {
      privateCounts.push({ label_code: r.label_code, count: r.count });
      continue;
    }
    const phase = phaseOf(r.kind);
    const day = dayKey(r.at);
    const days = byPhase.get(phase) ?? new Map<string, Entry[]>();
    byPhase.set(phase, days);
    const list = days.get(day) ?? [];
    days.set(day, list);

    let title: string;
    let entry: Omit<Entry, 'key' | 'title' | 'n' | 'multiple' | 'quiet'>;
    if (r.kind === 'observation') {
      title = `Đo ${sensor(r.detail)}, ${r.count} lần`;
      entry = { at: r.at, precision: 'day', label_code: null, label_text: null, verifier_role: null, verified_at: null };
    } else {
      title =
        r.kind === 'cycle_anchor' ? 'Bắt đầu vụ trồng'
        : r.kind === 'activity' ? r.detail
        : r.kind === 'lot_event' ? EVENT[r.detail]
        : REVISION[r.detail];
      entry = {
        at: r.at,
        precision: r.time_precision,
        label_code: r.label_code,
        label_text: r.label_text,
        verifier_role: r.verifier_role,
        verified_at: r.verified_at,
      };
    }

    const key = [r.kind, title, entry.at, entry.label_code, entry.verifier_role, entry.verified_at?.slice(0, 10)].join('|');
    const same = r.kind === 'observation' ? undefined : list.find((e) => e.key === key);
    if (same) {
      same.n += 1;
      same.multiple = multipleText(r.kind, same.n);
    } else {
      list.push({ key, title, n: 1, multiple: null, quiet: r.kind === 'observation' || r.kind === 'lot_revision', ...entry });
    }
  }

  const phases: PhaseGroup[] = (['farm', 'post'] as Phase[])
    .filter((p) => byPhase.has(p))
    .map((phase) => ({
      phase,
      days: [...byPhase.get(phase)!.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([day, entries]) => ({ day, entries })),
    }));

  return {
    phases,
    privateCounts,
    privateTotal: privateCounts.reduce((s, p) => s + p.count, 0),
  };
}

/** Tên của từng nhãn có trong dữ liệu (label_code → label_text), theo thứ tự xuất hiện. */
export function labelsInData(rows: TimelineRow[]): Map<LabelCode, string> {
  const m = new Map<LabelCode, string>();
  for (const r of rows) {
    if (r.kind === 'private' || r.kind === 'observation') continue;
    if (r.label_code && r.label_text && !m.has(r.label_code)) m.set(r.label_code, r.label_text);
  }
  return m;
}
