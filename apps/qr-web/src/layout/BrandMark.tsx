/** Dấu thương hiệu: một hạt giống vẽ tay (chung cho mọi nông sản). Trang trí, đi kèm chữ TerraTrace nên ẩn với trình đọc màn hình. */
export function BrandMark({ size = 22 }: { size?: number }) {
  return (
    <svg class="q-brand-mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2.5c4.2 3.6 6.3 7.4 6.3 11.2 0 4.3-2.8 7.3-6.3 7.8-3.5-.5-6.3-3.5-6.3-7.8 0-3.8 2.1-7.6 6.3-11.2z" fill="var(--gold-2)" />
      <path d="M12 6.5c-.9 3.4-.9 8.6 0 12.5" stroke="var(--gold-1)" stroke-width="1.4" stroke-linecap="round" fill="none" />
    </svg>
  );
}
