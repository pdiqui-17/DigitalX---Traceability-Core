import type { LabelCode, LotSource, SourceNo, TimePrecision, TimelineRow, VerifierRole } from '@trace/contracts';
import { dayKey } from './date';
import type { EvidenceGroup } from './evidence';
import { integer } from './number';
import { EVENT, REVISION, sensor } from './vocab';

/*
 * Biến danh sách dòng nhật ký thành các nhóm để hiển thị:
 *  - chia hai giai đoạn: canh tác (mốc gieo, hoạt động, số đo) và sau thu hoạch (sự kiện lô, bản ghi lô);
 *  - trong mỗi giai đoạn, nhóm theo ngày;
 *  - gộp các dòng giống hệt nhau trong cùng ngày (cùng loại, cùng việc, cùng nhãn, cùng người xác minh)
 *    và nói rõ của nơi trồng nào theo source_no: "ở cả 3 nơi trồng", "ở nơi trồng 1 và 3", "ở nơi trồng 2".
 *    Hai việc cùng tên, cùng ngày nhưng khác nhãn thì tách dòng, mỗi dòng ghi nơi trồng của nó.
 *    Lô chỉ có một nơi trồng thì không ghi gì thêm.
 */

export type Phase = 'farm' | 'post';

export interface Entry {
  key: string;
  title: string;
  /** Dòng phụ (số đo cảm biến, bản ghi lô): hiện nhạt hơn việc chính */
  quiet: boolean;
  /** Chữ phụ sau tên việc: nơi trồng của dòng ("ở nơi trồng 1 và 3") hoặc số lô đã gộp ("3 lô"); null khi không cần */
  extra: string | null;
  at: string;
  precision: TimePrecision;
  label_code: LabelCode | null;
  label_text: string | null;
  verifier_role: VerifierRole | null;
  verified_at: string | null;
  /** Bằng chứng của các dòng gốc có yêu cầu bằng chứng, theo nơi trồng; rỗng khi việc không có yêu cầu. */
  evidence: EvidenceGroup[];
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

/** "1", "1 và 3", "1, 2 và 4" */
function joinNumbers(nos: SourceNo[]): string {
  const t = nos.map((n) => integer(n));
  return t.length <= 1 ? (t[0] ?? '') : `${t.slice(0, -1).join(', ')} và ${t.at(-1)}`;
}

/** Nơi trồng của một dòng đã gộp; sourceCount là số nguồn truy được của lô. */
function whereText(nos: SourceNo[], sourceCount: number): string | null {
  if (nos.length === 0 || sourceCount <= 1) return null;
  if (nos.length >= sourceCount) return `ở cả ${integer(sourceCount)} nơi trồng`;
  return `ở nơi trồng ${joinNumbers(nos)}`;
}

/** Dòng đang gộp: giữ loại dòng, các nơi trồng, số lần đo và số dòng đã gộp để dựng chữ phụ sau cùng. */
type Draft = Entry & { kind: Exclude<TimelineRow['kind'], 'private'>; nos: Set<SourceNo>; count: number; n: number };

export function buildTimeline(rows: TimelineRow[], sourceCount: number): TimelineModel {
  const byPhase = new Map<Phase, Map<string, Draft[]>>();
  const privateCounts: PrivateCount[] = [];

  for (const r of rows) {
    if (r.kind === 'private') {
      privateCounts.push({ label_code: r.label_code, count: r.count });
      continue;
    }
    const phase = phaseOf(r.kind);
    const day = dayKey(r.at);
    const days = byPhase.get(phase) ?? new Map<string, Draft[]>();
    byPhase.set(phase, days);
    const list = days.get(day) ?? [];
    days.set(day, list);

    let title: string;
    let entry: Omit<Entry, 'key' | 'title' | 'extra' | 'quiet' | 'evidence'>;
    if (r.kind === 'observation') {
      title = sensor(r.detail);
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
    let draft = list.find((e) => e.key === key);
    if (!draft) {
      draft = {
        key,
        title,
        extra: null,
        quiet: r.kind === 'observation' || r.kind === 'lot_revision',
        kind: r.kind,
        nos: new Set(),
        count: 0,
        n: 0,
        evidence: [],
        ...entry,
      };
      list.push(draft);
    }
    if ((r.kind === 'activity' || r.kind === 'lot_event') && r.evidence) {
      draft.evidence.push({ source_no: r.source_no, info: r.evidence });
      draft.evidence.sort((a, b) => (a.source_no ?? 0) - (b.source_no ?? 0));
    }
    draft.n += 1;
    if (r.kind === 'observation') draft.count += r.count;
    if (r.source_no !== null) draft.nos.add(r.source_no);
  }

  /** Chữ cuối cùng của một dòng sau khi đã gộp xong. */
  const finish = ({ kind, nos, count, n, ...e }: Draft): Entry => {
    const where = whereText([...nos].sort((a, b) => a - b), sourceCount);
    switch (kind) {
      case 'observation':
        return { ...e, title: `Đo ${e.title}, ${integer(count)} lần`, extra: where };
      case 'lot_revision':
        return { ...e, extra: n > 1 ? `${integer(n)} lô` : null };
      case 'lot_event':
        return { ...e, extra: n > 1 ? `${integer(n)} lần` : null };
      default:
        return { ...e, extra: where };
    }
  };

  const phases: PhaseGroup[] = (['farm', 'post'] as Phase[])
    .filter((p) => byPhase.has(p))
    .map((phase) => ({
      phase,
      days: [...byPhase.get(phase)!.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([day, drafts]) => ({ day, entries: drafts.map(finish) })),
    }));

  return {
    phases,
    privateCounts,
    privateTotal: privateCounts.reduce((s, p) => s + p.count, 0),
  };
}

/** Số nguồn truy được của lô (các nguồn có source_no), để biết một dòng là của mọi nơi trồng hay một phần. */
export function numberedSources(sources: LotSource[]): number {
  return sources.filter((s) => s.source_no !== null).length;
}

/**
 * Những việc bắt buộc đã đến hạn mà không có ghi chép nào, nên không có dòng trong nhật ký:
 * "Bón thúc lần 1 ở nơi trồng 3". Cùng tên việc ở nhiều nơi trồng thì gộp; việc không công khai (không có tên) gọi
 * chung là "việc ghi chép nội bộ".
 */
export function unrecorded(sources: LotSource[]): string[] {
  const byName = new Map<string, Set<SourceNo>>();
  for (const s of sources) {
    if (s.source_no === null) continue;
    for (const g of s.gaps) {
      if (g.state !== 'not_recorded') continue;
      const name = g.activity ?? 'việc ghi chép nội bộ';
      byName.set(name, (byName.get(name) ?? new Set<SourceNo>()).add(s.source_no));
    }
  }
  const count = numberedSources(sources);
  return [...byName].map(([name, nos]) => {
    const where = whereText([...nos].sort((a, b) => a - b), count);
    return where ? `${name} ${where}` : name;
  });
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
