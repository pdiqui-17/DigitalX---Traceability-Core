import type { JSX } from 'preact';

/**
 * Ô nhập có nhãn, dòng gợi ý và dòng lỗi. Tự nối aria-describedby, aria-invalid.
 * Dòng lỗi luôn có mặt (rỗng khi không lỗi) để trình đọc màn hình đọc ngay khi lỗi xuất hiện.
 */
export function TextField({ id, label, hint, error, ...input }: {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
} & Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'id' | 'class'>) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  return (
    <div class={error ? 't-field t-field-invalid' : 't-field'}>
      <label class="t-field-label" for={id}>{label}</label>
      <input
        {...input}
        id={id}
        class="t-field-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, error ? errorId : null].filter(Boolean).join(' ') || undefined}
      />
      {hint && <p id={hintId} class="t-field-hint">{hint}</p>}
      <p id={errorId} class="t-field-error" aria-live="polite">{error ?? ''}</p>
    </div>
  );
}
