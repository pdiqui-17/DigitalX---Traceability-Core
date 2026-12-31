import { Icon } from '@trace/ui';
import { useId, useState } from 'preact/hooks';
import { day, machine } from '../../format/date';
import { fileIcon, fileKindText, requirementMet, requirementText, type EvidenceGroup } from '../../format/evidence';
import { integer } from '../../format/number';
import { PhotoDialog, type Photo, type PhotoContext } from './PhotoDialog';

/**
 * Nút "Xem bằng chứng" và phần mở ra bên dưới, chỉ có ở dòng mà lõi có yêu cầu bằng chứng.
 * Tình trạng từng yêu cầu viết thành câu kèm icon, không đặt trong huy hiệu (D5: không giống nhãn).
 * Mỗi file là một dòng: ảnh nhỏ khi có đường dẫn xem file, không thì icon; rồi loại file và ngày nộp. Bấm ảnh nhỏ
 * mở hộp thoại ảnh lớn kèm ghi chép của việc (context), chuyển được giữa các ảnh của cùng việc. Không vẽ ô ảnh giữ chỗ khi không có ảnh (dễ bị đọc thành ảnh lỗi).
 */
export function Evidence({ groups, context }: { groups: EvidenceGroup[]; context: PhotoContext }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<number | null>(null);
  const id = useId();
  if (groups.length === 0) return null;
  // Mọi ảnh của việc này theo thứ tự hiện trên trang, để hộp thoại chuyển qua lại được;
  // slot[nhóm][file]: ảnh của file và số thứ tự trong danh sách ảnh (null khi file không có ảnh để xem)
  const photos: Photo[] = [];
  const slot = groups.map((g) =>
    g.info.files.map((f) => {
      if (!f.url) return null;
      const photo = { src: f.url, kind: fileKindText(f), at: f.at, sourceNo: groups.length > 1 ? g.source_no : null };
      photos.push(photo);
      return { photo, index: photos.length - 1 };
    }),
  );
  return (
    <div class="q-ev">
      <button
        type="button"
        class="q-ev-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <Icon name="chevron" size={16} />
        <span>{open ? 'Ẩn bằng chứng' : 'Xem bằng chứng'}</span>
      </button>
      <div id={id} class="q-ev-panel" hidden={!open}>
        {groups.map((g, i) => (
          <div key={i} class="q-ev-group">
            {groups.length > 1 && g.source_no !== null && (
              <p class="q-ev-source">Nơi trồng {integer(g.source_no)}</p>
            )}
            <ul class="q-ev-list">
              {g.info.requirements.map((r) => {
                const met = requirementMet(r);
                return (
                  <li key={r.kind} class={`q-ev-req t-tone-${met ? 'plain' : 'caution'}`}>
                    <Icon name={met ? 'doc' : 'alert'} size={16} />
                    <span>{requirementText(r)}</span>
                  </li>
                );
              })}
              {g.info.files.map((f, j) => {
                const s = slot[i]?.[j];
                return (
                  <li key={j} class={s ? 'q-ev-file q-ev-file-photo' : 'q-ev-file'}>
                    {s ? (
                      <button
                        type="button"
                        class="q-ev-thumb"
                        aria-label={`Xem ảnh lớn: ${fileKindText(f)}, nộp ngày ${day(f.at)}`}
                        onClick={() => setShown(s.index)}
                      >
                        <img src={s.photo.src} alt="" loading="lazy" decoding="async" />
                      </button>
                    ) : (
                      <Icon name={fileIcon(f)} size={16} />
                    )}
                    <span>
                      {fileKindText(f)}, nộp ngày <time dateTime={machine(f.at)}>{day(f.at)}</time>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {shown !== null && (
        <PhotoDialog photos={photos} start={shown} context={context} onClose={() => setShown(null)} />
      )}
    </div>
  );
}
