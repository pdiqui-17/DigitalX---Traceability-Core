import type {
  ChainEvidenceState,
  CycleState,
  EvidenceKind,
  GapState,
  LabelCode,
  LotEventType,
  TraceState,
  Unit,
  VerifierRole,
} from '@trace/contracts';
import type { IconName, Tone } from '@trace/ui';

/*
 * Chữ hiển thị cho các giá trị enum của lõi. Đây là từ vựng cố định của schema, không phải chữ nhãn:
 * chữ của 4 nhãn luôn lấy từ label_text trong dữ liệu (L10 cấm viết cứng ở đây).
 */

export const EVENT: Record<LotEventType, string> = {
  commingling: 'Gộp nguyên liệu từ các nơi trồng',
  transport: 'Vận chuyển',
  transformation: 'Chế biến',
  packaging: 'Đóng gói',
  purchase: 'Thu mua',
};

/** Tên ngắn cho dải bước ở màn tóm tắt. */
export const EVENT_SHORT: Record<LotEventType, string> = {
  commingling: 'Gộp lô',
  transport: 'Vận chuyển',
  transformation: 'Chế biến',
  packaging: 'Đóng gói',
  purchase: 'Thu mua',
};

export const REVISION: Record<'lot_created' | 'lot_corrected', string> = {
  lot_created: 'Lập lô hàng',
  lot_corrected: 'Đính chính thông tin lô',
};

const SENSOR: Record<string, string> = {
  soil_moisture: 'độ ẩm đất',
  soil_temperature: 'nhiệt độ đất',
  air_temperature: 'nhiệt độ không khí',
  air_humidity: 'độ ẩm không khí',
  rainfall: 'lượng mưa',
};
export function sensor(type: string): string {
  return SENSOR[type] ?? 'cảm biến';
}

export const ROLE: Record<VerifierRole, string> = {
  farmer: 'Nông hộ',
  technician: 'Kỹ thuật viên',
  company: 'Doanh nghiệp',
  verifier: 'Kiểm định viên',
  processor: 'Cơ sở chế biến',
  certifier: 'Tổ chức chứng nhận',
  system: 'Hệ thống',
};

export const UNIT: Record<Unit, string> = {
  kg: 'kg',
  g: 'g',
  l: 'lít',
  ml: 'ml',
  unit: 'sản phẩm',
  m3: 'm³',
};

interface StateText {
  text: string;
  tone: Tone;
  icon: IconName;
}

export const TRACE: Record<TraceState, StateText> = {
  fully_traced: { text: 'Truy được toàn bộ nguồn', tone: 'plain', icon: 'pin' },
  partially_untraceable: { text: 'Một phần không rõ nguồn', tone: 'caution', icon: 'alert' },
  untraceable: { text: 'Không truy được nguồn', tone: 'negative', icon: 'cross' },
  share_inconsistent: { text: 'Số liệu nguồn chưa khớp', tone: 'caution', icon: 'alert' },
  unknown_share: { text: 'Chưa rõ tỷ lệ các nguồn', tone: 'caution', icon: 'alert' },
  cycle_detected: { text: 'Dữ liệu nguồn có lỗi', tone: 'negative', icon: 'cross' },
};

/**
 * Tình trạng bằng chứng của chuỗi sau thu hoạch, viết thành câu (không phải nhãn, không đặt trong huy hiệu).
 * Đủ ảnh, phiếu chưa phải là đã kiểm tra: màu mực và icon tờ phiếu; xanh lá và dấu tích chỉ dành cho nhãn đã xác minh.
 * complete: lõi chỉ xét thiếu ở các khâu có yêu cầu bằng chứng (v_lot_status), nên câu không nói "mọi khâu đã nộp đủ".
 */
export const CHAIN: Record<ChainEvidenceState, StateText> = {
  complete: {
    text: 'Các khâu có yêu cầu ảnh, phiếu đã nộp đủ. Việc kiểm tra ghi riêng ở từng khâu bên dưới.',
    tone: 'plain',
    icon: 'doc',
  },
  incomplete: { text: 'Có khâu sau thu hoạch còn thiếu ảnh hoặc phiếu', tone: 'caution', icon: 'alert' },
  rejected: { text: 'Có khâu sau thu hoạch không được chấp nhận', tone: 'negative', icon: 'cross' },
  no_source_event: { text: 'Chưa ghi khâu nhận nguyên liệu từ nơi trồng', tone: 'caution', icon: 'alert' },
  no_post_harvest_events: { text: 'Chưa có khâu nào được ghi sau thu hoạch', tone: 'neutral', icon: 'dash' },
};

export const CYCLE: Record<CycleState, StateText> = {
  complete: { text: 'Đủ bằng chứng canh tác', tone: 'plain', icon: 'doc' },
  incomplete: { text: 'Chưa đủ bằng chứng canh tác', tone: 'caution', icon: 'alert' },
  undetermined: { text: 'Chưa xác định được lịch canh tác', tone: 'neutral', icon: 'dash' },
};

/** Lý do một việc làm vụ trồng chưa đủ bằng chứng, đặt sau tên việc. Là câu thường, không phải nhãn (D5). */
export const GAP: Record<GapState, StateText> = {
  not_recorded: { text: 'chưa được ghi nhận', tone: 'caution', icon: 'alert' },
  missing_evidence: { text: 'đã ghi, chưa đủ ảnh hoặc phiếu', tone: 'caution', icon: 'alert' },
  missing_inputs: { text: 'đã ghi, chưa khai vật tư đã dùng', tone: 'caution', icon: 'alert' },
  rejected: { text: 'đã ghi, người kiểm tra không chấp nhận', tone: 'negative', icon: 'cross' },
};

/** Loại file bằng chứng (evidence_kind), viết thường để đặt giữa câu. */
export const EVIDENCE_KIND: Record<EvidenceKind, string> = {
  photo: 'ảnh chụp',
  document: 'giấy tờ',
  sensor: 'số đo cảm biến',
  lab_report: 'phiếu kiểm nghiệm',
  signature: 'chữ ký xác nhận',
  weighing_slip: 'phiếu cân',
};

/** Màu và icon của 4 nhãn, ánh xạ theo label_code (đặt một chỗ). */
export const LABEL_STYLE: Record<LabelCode, { tone: Tone; icon: IconName }> = {
  verified: { tone: 'positive', icon: 'check' },
  self_declared: { tone: 'neutral', icon: 'dash' },
  incomplete: { tone: 'caution', icon: 'alert' },
  rejected: { tone: 'negative', icon: 'cross' },
};

/** Giải thích nghĩa của từng nhãn (tên nhãn lấy từ dữ liệu). */
export const LABEL_MEANING: Record<LabelCode, string> = {
  verified: 'Người ghi đã nộp đủ ảnh, phiếu, và một người khác đã kiểm tra, xác nhận.',
  self_declared: 'Người ghi đã nộp đủ ảnh, phiếu, nhưng chưa ai kiểm tra lại.',
  incomplete: 'Việc này còn thiếu ảnh hoặc phiếu theo yêu cầu.',
  rejected: 'Người kiểm tra không chấp nhận ghi chép này.',
};

/** Thứ tự hiển thị nhãn: cái cần chú ý lên trước. */
export const LABEL_ORDER: LabelCode[] = ['rejected', 'incomplete', 'self_declared', 'verified'];
