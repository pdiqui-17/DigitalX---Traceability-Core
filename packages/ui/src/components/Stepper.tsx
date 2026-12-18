import { Icon, type IconName } from './Icon';
import type { Tone } from './tone';

export interface Step {
  label: string;
  tone: Tone;
  icon: IconName;
  /** Chữ đọc cho trình đọc màn hình (vd tên nhãn); không hiện ra. */
  status?: string;
}

/** Dải bước có thứ tự, chấm nối nhau; màu mỗi chấm theo trạng thái của bước. */
export function Stepper({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol class="t-stepper" aria-label={label}>
      {steps.map((s, i) => (
        <li key={i} class={`t-step t-tone-${s.tone}`}>
          <span class="t-step-dot"><Icon name={s.icon} size={14} /></span>
          <span class="t-step-label">
            {s.label}
            {s.status && <span class="t-visually-hidden">: {s.status}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
