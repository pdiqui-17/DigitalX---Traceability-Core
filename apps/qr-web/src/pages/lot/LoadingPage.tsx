import { Card, Skeleton } from '@trace/ui';

export function LoadingPage() {
  return (
    <div class="q-loading" role="status" aria-live="polite">
      <span class="t-visually-hidden">Đang tải dữ liệu lô hàng</span>
      <Card class="q-loading-card">
        <Skeleton width="55%" height="1.5rem" />
        <div class="q-loading-row">
          <Skeleton height="3.5rem" />
          <Skeleton height="3.5rem" />
          <Skeleton height="3.5rem" />
        </div>
        <Skeleton width="80%" height="0.875rem" />
      </Card>
      <Card class="q-loading-card">
        <Skeleton width="40%" height="1.5rem" />
        <Skeleton height="2rem" />
      </Card>
    </div>
  );
}
