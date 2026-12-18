import type { LotBundle } from '@trace/contracts';
import { Notice } from '@trace/ui';
import { originTitle } from '../../components/lot/Hero';
import { SourceBar } from '../../components/lot/SourceBar';
import { SourceList } from '../../components/lot/SourceList';
import { UntraceableNotice } from '../../components/lot/UntraceableNotice';

export function SourcesPage({ data }: { data: LotBundle }) {
  const { lot, sources } = data;
  return (
    <div class="q-page">
      <div class="q-page-head">
        <h2 class="q-page-title">{originTitle(lot, sources)}</h2>
        <p class="q-page-intro">Xếp theo phần góp vào lô, nhiều nhất trước.</p>
        <div class="q-page-bar"><SourceBar sources={sources} /></div>
      </div>
      <SourceList sources={sources} />
      <div class="q-stack">
        <UntraceableNotice lot={lot} />
        <Notice tone="plain" icon="info" title="Tên nông hộ không được hiển thị">
          Trang chỉ ghi xã và tỉnh để bảo vệ thông tin cá nhân của người trồng.
        </Notice>
      </div>
    </div>
  );
}
