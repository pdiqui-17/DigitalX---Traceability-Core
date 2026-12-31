import type { LabelCode, VerifierRole } from '@trace/contracts';
import { Icon } from '@trace/ui';
import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef, useState } from 'preact/hooks';
import { day, machine } from '../../format/date';
import { integer } from '../../format/number';
import { ROLE } from '../../format/vocab';
import { LabelBadge } from './LabelBadge';

/** Một ảnh bằng chứng: đường dẫn xem, loại file, ngày nộp; nơi trồng khi dòng gộp nhiều nơi trồng. */
export interface Photo {
  src: string;
  kind: string;
  at: string;
  sourceNo: number | null;
}

/** Bản ghi mà ảnh làm bằng chứng cho, lấy nguyên từ dòng nhật ký. */
export interface PhotoContext {
  title: ComponentChildren;
  labelCode: LabelCode | null;
  labelText: string | null;
  verifierRole: VerifierRole | null;
  verifiedAt: string | null;
}

/**
 * Ảnh bằng chứng xem ngay trên trang, không mở thẻ mới. Ảnh đặt như tấm ảnh in dán lên tờ; bên cạnh (hẹp thì bên dưới)
 * là ghi chép của việc mà ảnh làm bằng chứng: tên việc, nhãn, ai kiểm tra. Việc có nhiều ảnh thì chuyển bằng nút
 * hoặc phím mũi tên.
 * Dùng thẻ dialog của trình duyệt: tiêu điểm giữ trong hộp, Esc để đóng, đóng xong tiêu điểm về lại ảnh nhỏ đã bấm.
 * Bấm nút đóng hoặc bấm ra nền mờ bên ngoài cũng đóng. Component chỉ được dựng khi đang mở.
 */
export function PhotoDialog({ photos, start, context, onClose }: {
  photos: Photo[];
  start: number;
  context: PhotoContext;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [i, setI] = useState(start);
  const p = photos[i];
  const many = photos.length > 1;
  const go = (step: number) => setI((n) => Math.min(photos.length - 1, Math.max(0, n + step)));

  useEffect(() => {
    ref.current?.showModal();
  }, []);
  if (!p) return null;

  return (
    <dialog
      ref={ref}
      class="q-photo"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // Hộp không có lề ngoài phần nội dung, nên bấm trúng chính thẻ dialog nghĩa là bấm vào nền mờ
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
    >
      <div class="q-photo-head">
        <Icon name="image" size={18} />
        <p id={titleId} class="q-photo-title">
          {p.kind}, nộp ngày <time dateTime={machine(p.at)}>{day(p.at)}</time>
        </p>
        {many && (
          <p class="q-photo-count t-num" aria-live="polite">
            Ảnh {integer(i + 1)}/{integer(photos.length)}
          </p>
        )}
        <button type="button" class="q-photo-close" aria-label="Đóng" onClick={() => ref.current?.close()}>
          <Icon name="cross" size={20} />
        </button>
      </div>

      <div class="q-photo-body">
        <div class="q-photo-stage">
          <img class="q-photo-img" src={p.src} alt="" />
          {many && (
            <>
              <button type="button" class="q-photo-nav q-photo-prev" aria-label="Ảnh trước" disabled={i === 0} onClick={() => go(-1)}>
                <Icon name="chevron" size={20} />
              </button>
              <button type="button" class="q-photo-nav q-photo-next" aria-label="Ảnh sau" disabled={i === photos.length - 1} onClick={() => go(1)}>
                <Icon name="chevron" size={20} />
              </button>
            </>
          )}
        </div>

        <dl class="q-photo-facts">
          <div>
            <dt>Bằng chứng cho việc</dt>
            <dd class="q-photo-work">{context.title}</dd>
          </div>
          {p.sourceNo !== null && (
            <div>
              <dt>Nơi trồng</dt>
              <dd>Nơi trồng {integer(p.sourceNo)}</dd>
            </div>
          )}
          {context.labelCode && context.labelText && (
            <div>
              <dt>Nhãn của việc</dt>
              <dd><LabelBadge code={context.labelCode} text={context.labelText} /></dd>
            </div>
          )}
          {context.verifierRole && context.verifiedAt && (
            <div>
              <dt>Kiểm tra</dt>
              <dd>{ROLE[context.verifierRole]}, ngày {day(context.verifiedAt)}</dd>
            </div>
          )}
        </dl>
      </div>
    </dialog>
  );
}
