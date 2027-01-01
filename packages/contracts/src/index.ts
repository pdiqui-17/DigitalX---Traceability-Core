/**
 * Hợp đồng dữ liệu của trang QR: ba phản hồi A1–A3, đúng danh sách cột cho phép
 * (plan v0.5.2, Việc 6, "Luật ở tầng API").
 *
 * Mốc 2 (ĐACN): chỉ là kiểu TypeScript, dữ liệu lấy từ file mẫu do tools/make_mocks.py sinh.
 * ĐATN: chuyển thành schema zod; backend dùng để lọc cột, giao diện lấy kiểu bằng z.infer.
 * Các cột chỉ có sau Việc 8 (integrity_state, on_schedule_ratio, verifier_scope) chưa có ở đây.
 * Riêng source_no (Việc 8J) đã có từ 30/12/2026: số thứ tự nguồn, không phải mã định danh.
 * Thêm 31/12/2026 (ghi ở plan v0.5.2 Việc 6): cột evidence của dòng nhật ký và product_image của lô.
 * Dữ liệu mẫu trỏ cả hai tới ảnh mẫu; lõi chưa có ảnh sản phẩm.
 * Thêm 01/01/2027 (cùng chỗ ghi): cột gaps của nguồn, tên những việc làm vụ trồng chưa đủ bằng chứng.
 */

/** Số thứ tự của một nguồn truy được (1, 2, 3…), theo thứ tự của A2; trang hiện là "Nơi trồng n". */
export type SourceNo = number;

/** Tỷ lệ trong khoảng 0..1. */
export type Share = number;

/** Ngày giờ ISO-8601; độ chính xác thật nằm ở time_precision. */
export type IsoDateTime = string;

export type TimePrecision = 'day' | 'hour' | 'minute';

export type Unit = 'kg' | 'g' | 'l' | 'ml' | 'unit' | 'm3';

/** v_lot_status.trace_state */
export type TraceState =
  | 'fully_traced'
  | 'partially_untraceable'
  | 'untraceable'
  | 'share_inconsistent'
  | 'unknown_share'
  | 'cycle_detected';

/** v_lot_status.chain_evidence_state */
export type ChainEvidenceState =
  | 'complete'
  | 'incomplete'
  | 'rejected'
  | 'no_source_event'
  | 'no_post_harvest_events';

/** v_cycle_completeness.cycle_state */
export type CycleState = 'complete' | 'incomplete' | 'undetermined';

/** v_lot_sources.source_status (trang chỉ nhận hai giá trị này) */
export type SourceStatus = 'harvest' | 'untraceable';

/** v_record_display_state.label_code. Chữ hiển thị luôn lấy từ label_text, không viết cứng (L10). */
export type LabelCode = 'rejected' | 'incomplete' | 'verified' | 'self_declared';

/** agent.role của người xác minh */
export type VerifierRole =
  | 'farmer'
  | 'technician'
  | 'company'
  | 'verifier'
  | 'processor'
  | 'certifier'
  | 'system';

/** lot_event.event_type */
export type LotEventType = 'commingling' | 'transformation' | 'packaging' | 'purchase' | 'transport';

/** A1 · GET /v1/lots/{mã} */
export interface LotSummary {
  product_name: string;
  /** Đường dẫn ảnh sản phẩm để hiện ở đầu trang lô; null khi không có ảnh. */
  product_image: string | null;
  quantity: number;
  unit: Unit;
  packaging_spec: string | null;
  traced_share: Share;
  untraceable_share: Share;
  complete_share: Share;
  verified_share: Share;
  undetermined_share: Share;
  trace_state: TraceState;
  chain_evidence_state: ChainEvidenceState;
}

/**
 * Vì sao một việc canh tác làm vụ trồng chưa đủ bằng chứng (v_cycle_expected, v_activity_status):
 * đã đến hạn mà chưa có ghi chép; đã ghi mà chưa đủ ảnh, phiếu; đã ghi mà chưa khai vật tư; không được chấp nhận.
 */
export type GapState = 'not_recorded' | 'missing_evidence' | 'missing_inputs' | 'rejected';

/** Một việc làm vụ trồng chưa đủ bằng chứng. activity là tên loại việc, null khi việc đó không công khai. */
export interface SourceGap {
  activity: string | null;
  state: GapState;
}

/** A2 · GET /v1/lots/{mã}/sources, đã sắp theo share giảm dần. */
export interface LotSource {
  /** NULL với nguồn không truy được (không có nơi trồng để đánh số) */
  source_no: SourceNo | null;
  province: string | null;
  commune: string | null;
  share: Share;
  source_status: SourceStatus;
  cycle_state: CycleState | null;
  completeness_ratio: Share | null;
  /** Rỗng khi vụ trồng đủ bằng chứng, khi chưa kết luận được, và với nguồn không truy được. */
  gaps: SourceGap[];
}

interface RowBase {
  at: IsoDateTime;
  time_precision: TimePrecision;
  label_code: LabelCode | null;
  label_text: string | null;
  verifier_role: VerifierRole | null;
  verified_at: IsoDateTime | null;
}

/** evidence_kind: loại file bằng chứng mà lõi yêu cầu hoặc nhận. */
export type EvidenceKind = 'photo' | 'document' | 'sensor' | 'lab_report' | 'signature' | 'weighing_slip';

/** Một yêu cầu bằng chứng của việc (evidence_requirement) và số file khác nhau đã nộp cho lần ghi hiện tại. */
export interface EvidenceRequirement {
  kind: EvidenceKind;
  required: number;
  provided: number;
}

/**
 * Một file đã nộp: loại, ngày nộp và đường dẫn xem file (null khi file không được công khai).
 * Không trả đường dẫn trong kho, mã băm hay người nộp.
 */
export interface EvidenceFile {
  kind: EvidenceKind;
  at: IsoDateTime;
  url: string | null;
}

/** Bằng chứng của một dòng có yêu cầu bằng chứng. Dòng không có yêu cầu thì evidence là null. */
export interface EvidenceInfo {
  requirements: EvidenceRequirement[];
  files: EvidenceFile[];
}

/** Mốc gieo của một đợt canh tác nguồn. Không có nhãn. */
export interface CycleAnchorRow extends RowBase {
  kind: 'cycle_anchor';
  detail: null;
  source_no: SourceNo;
}

/** Hoạt động canh tác; detail là tên loại hoạt động (mã loại là nội bộ). */
export interface ActivityRow extends RowBase {
  kind: 'activity';
  detail: string;
  source_no: SourceNo;
  evidence: EvidenceInfo | null;
}

/** Sự kiện trên chuỗi lô: không thuộc riêng nguồn nào. */
export interface LotEventRow extends RowBase {
  kind: 'lot_event';
  detail: LotEventType;
  source_no: null;
  evidence: EvidenceInfo | null;
}

/** Bản ghi lô. Ở ĐACN không có nhãn (label_code luôn NULL). */
export interface LotRevisionRow extends RowBase {
  kind: 'lot_revision';
  detail: 'lot_created' | 'lot_corrected';
  source_no: null;
}

/** Số đo cảm biến, gộp theo ngày, loại cảm biến và nguồn; không có giá trị đo, không có thiết bị. */
export interface ObservationRow {
  kind: 'observation';
  at: IsoDateTime;
  detail: string;
  source_no: SourceNo;
  count: number;
}

/** Hoạt động không công khai: chỉ có số đếm theo nhãn. */
export interface PrivateCountRow {
  kind: 'private';
  label_code: LabelCode | null;
  count: number;
}

export type TimelineRow =
  | CycleAnchorRow
  | ActivityRow
  | LotEventRow
  | LotRevisionRow
  | ObservationRow
  | PrivateCountRow;

/** File mẫu: ba phản hồi của một mã, gộp chung. */
export interface LotBundle {
  code: string;
  lot: LotSummary;
  sources: LotSource[];
  timeline: TimelineRow[];
}

/** Mã lỗi của API (và của chế độ dữ liệu mẫu). */
export type ApiErrorCode = 'INVALID_CODE' | 'LOT_NOT_FOUND' | 'UNAVAILABLE' | 'OFFLINE';

/** Định dạng mã công khai, trùng luật ở tầng API. */
export const PUBLIC_CODE_RE = /^[A-Z0-9][A-Z0-9-]{1,39}$/;
