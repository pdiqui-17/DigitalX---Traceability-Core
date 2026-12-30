import { Skeleton } from '@trace/ui';

/** Khối chờ có hình dáng giống màn tóm tắt: tên lô, khối trả lời, hai cột. */
export function LoadingPage() {
  return (
    <div class="q-loading" role="status" aria-live="polite">
      <span class="t-visually-hidden">Đang tải dữ liệu lô hàng</span>
      <Skeleton width="min(22rem, 70%)" height="2.5rem" />
      <Skeleton width="min(16rem, 50%)" height="1rem" />
      <div class="q-loading-panel">
        <Skeleton width="85%" height="1.25rem" />
        <div class="q-loading-row">
          <Skeleton height="4rem" />
          <Skeleton height="4rem" />
          <Skeleton height="4rem" />
        </div>
      </div>
      <Skeleton height="2.5rem" />
    </div>
  );
}
