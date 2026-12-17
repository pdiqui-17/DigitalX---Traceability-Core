/** Khối chờ khi đang tải. */
export function Skeleton({ width = '100%', height = '1rem' }: { width?: string; height?: string }) {
  return <span class="t-skeleton" style={{ width, height }} aria-hidden="true" />;
}
