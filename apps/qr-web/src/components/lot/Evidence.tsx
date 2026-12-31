import { Icon } from '@trace/ui';
import { useId, useState } from 'preact/hooks';
import { usingSampleData } from '../../api/client';
import { day, machine } from '../../format/date';
import { fileCount, fileIcon, fileKindText, requirementMet, requirementText, type EvidenceGroup } from '../../format/evidence';
import { integer } from '../../format/number';
import { Link } from '../../nav';

/**
 * Nút "Xem bằng chứng" và phần mở ra bên dưới, chỉ có ở dòng mà lõi có yêu cầu bằng chứng.
 * Tình trạng từng yêu cầu viết thành câu kèm icon, không đặt trong huy hiệu (D5: không giống nhãn).
 * Mỗi file là một dòng: ảnh nhỏ (bấm để mở ảnh lớn) khi có đường dẫn xem file, không thì icon; rồi loại file
 * và ngày nộp. Không vẽ ô ảnh giữ chỗ khi không có ảnh (dễ bị đọc thành ảnh lỗi). Dữ liệu mẫu dùng ảnh minh họa,
 * nên ghi rõ một lần ở đầu phần mở ra và chỉ chỗ ghi nguồn ảnh.
 */
export function Evidence({ groups }: { groups: EvidenceGroup[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (groups.length === 0) return null;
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
        {fileCount(groups) > 0 && usingSampleData() && (
          <p class="q-ev-note">
            Dữ liệu mẫu: ảnh minh họa, không phải file thật của lô. Nguồn ảnh ở trang{' '}
            <Link to="/gioi-thieu">Giới thiệu</Link>.
          </p>
        )}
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
              {g.info.files.map((f, j) => (
                <li key={j} class={f.url ? 'q-ev-file q-ev-file-photo' : 'q-ev-file'}>
                  {f.url ? (
                    <a class="q-ev-thumb" href={f.url} target="_blank" rel="noopener" aria-label={`Mở ảnh lớn: ${fileKindText(f)}`}>
                      <img src={f.url} alt="" loading="lazy" decoding="async" />
                    </a>
                  ) : (
                    <Icon name={fileIcon(f)} size={16} />
                  )}
                  <span>
                    {fileKindText(f)}, nộp ngày <time dateTime={machine(f.at)}>{day(f.at)}</time>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
