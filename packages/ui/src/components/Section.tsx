import type { ComponentChildren } from 'preact';

/**
 * Một phần nội dung có tiêu đề. Không đặt trong thẻ: các phần cách nhau bằng khoảng trắng.
 * `aside` là chỗ nhỏ bên phải tiêu đề (vd liên kết "Xem thêm").
 */
export function Section({ title, id, intro, aside, level = 2, class: cls, children }: {
  title: string;
  /** Cấp tiêu đề: 2 cho phần chính của màn, 3 cho phần con */
  level?: 2 | 3;
  id: string;
  intro?: ComponentChildren;
  aside?: ComponentChildren;
  class?: string;
  children: ComponentChildren;
}) {
  return (
    <section class={cls ? `t-section ${cls}` : 't-section'} aria-labelledby={id}>
      <div class="t-section-head">
        {level === 2 ? <h2 id={id} class="t-section-title">{title}</h2> : <h3 id={id} class="t-section-title t-section-title-sub">{title}</h3>}
        {aside}
      </div>
      {intro && <p class="t-section-intro">{intro}</p>}
      <div class="t-section-body">{children}</div>
    </section>
  );
}
