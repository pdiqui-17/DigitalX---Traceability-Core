import type { LotBundle } from '@trace/contracts';
import { Notice } from '@trace/ui';
import { originTitle } from '../../components/lot/Hero';
import { SourceBar } from '../../components/lot/SourceBar';
import { SourceList } from '../../components/lot/SourceList';
import { UntraceableNotice } from '../../components/lot/UntraceableNotice';

/**
 * Màn nguồn: một tờ gồm tiêu đề nguồn gốc, thanh tỷ lệ (điểm nhấn của màn) và từng nguồn ngay dưới,
 * để màu trên thanh và ô màu của từng nguồn nằm cạnh nhau. Ghi chú quyền riêng tư đứng ngoài tờ, trên nền trang.
 */
export function SourcesPage({ data }: { data: LotBundle }) {
  const { lot, sources } = data;
  return (
    <div class="q-page">
      <UntraceableNotice lot={lot} />
      <section class="q-answer q-answer-bar" aria-labelledby="sources-title">
        <h2 id="sources-title" class="q-answer-title">{originTitle(lot, sources)}</h2>
        <p class="q-answer-sub">Xếp theo phần góp vào lô, nhiều nhất trước.</p>
        <SourceBar sources={sources} size="l" />
        <SourceList sources={sources} />
      </section>
      {sources.some((s) => s.source_status === 'harvest' && s.completeness_ratio !== null) && (
        <p class="q-note">
          Thanh dưới mỗi nơi trồng là phần việc canh tác bắt buộc của vụ đã có đủ ảnh, phiếu. Việc nào là bắt buộc và
          đến hạn khi nào lấy theo quy trình của loại cây đó. Đủ ảnh, phiếu chưa có nghĩa là đã được người khác kiểm
          tra; việc nào đã được kiểm tra có ghi trong nhật ký.
        </p>
      )}
      <Notice tone="plain" icon="info" title="Tên nông hộ không được hiển thị">
        Trang chỉ ghi xã và tỉnh để bảo vệ thông tin cá nhân của người trồng.
      </Notice>
    </div>
  );
}
