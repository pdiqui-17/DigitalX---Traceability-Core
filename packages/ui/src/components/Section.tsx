import type { ComponentChildren } from 'preact';
import { Card } from './Card';

/** Một phần nội dung có tiêu đề, đặt trong thẻ. `aside` là chỗ nhỏ bên phải tiêu đề (vd huy hiệu). */
export function Section({ title, id, intro, aside, children }: {
  title: string;
  id: string;
  intro?: ComponentChildren;
  aside?: ComponentChildren;
  children: ComponentChildren;
}) {
  return (
    <Card as="section" class="t-section" aria-labelledby={id}>
      <div class="t-section-head">
        <h2 id={id} class="t-section-title">{title}</h2>
        {aside}
      </div>
      {intro && <p class="t-section-intro">{intro}</p>}
      {children}
    </Card>
  );
}
