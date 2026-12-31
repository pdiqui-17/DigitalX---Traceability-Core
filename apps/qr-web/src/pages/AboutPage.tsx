import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { usingSampleData } from '../api/client';
import { APP_NAME } from '../brand';
import { useTitle } from '../nav';
import { useWide } from '../useWide';

/*
 * Trang giới thiệu. Không viết nguyên văn chữ của bốn nhãn: chữ nhãn chỉ đến từ dữ liệu (L10).
 */

const SECTIONS = [
  { id: 'la-gi', title: `${APP_NAME} là gì` },
  { id: 'ai-ghi', title: 'Ai ghi, ai kiểm tra' },
  { id: 'gioi-han', title: 'Trang cho biết gì, không cho biết gì' },
  { id: 'du-lieu', title: 'Dữ liệu và quyền riêng tư' },
  { id: 'do-an', title: 'Về đồ án' },
  { id: 'anh-mau', title: 'Ảnh minh họa' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

function Part({ id, children }: { id: SectionId; children: ComponentChildren }) {
  const title = SECTIONS.find((s) => s.id === id)!.title;
  return (
    <section class="q-about-part" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} class="q-about-title">
        <span id={id} class="q-anchor" />
        {title}
      </h2>
      <div class="q-prose">{children}</div>
    </section>
  );
}

interface MediaCredit {
  url: string;
  used_for: string;
  title: string;
  author: string;
  license: string;
  license_url: string;
  source: string;
}

/**
 * Nguồn của các ảnh minh họa trong dữ liệu mẫu (giấy phép CC yêu cầu ghi tác giả và giấy phép).
 * File mock-media.json do tools/make_mocks.py sinh; chỉ tải khi chạy dữ liệu mẫu.
 */
function MediaCredits() {
  const [images, setImages] = useState<MediaCredit[]>([]);
  useEffect(() => {
    let alive = true;
    import('../mock-media.json').then((m) => alive && setImages(m.default.images));
    return () => {
      alive = false;
    };
  }, []);
  return (
    <>
      <p>
        Ảnh sản phẩm và ảnh bằng chứng trong dữ liệu mẫu là ảnh minh họa lấy từ Wikimedia Commons, không phải ảnh
        chụp thật của lô nào. Ảnh đã được thu nhỏ.
      </p>
      <ul>
        {images.map((m) => (
          <li key={m.url}>
            {m.used_for}: <a href={m.source}>{m.title}</a>, {m.author}, giấy phép{' '}
            <a href={m.license_url}>{m.license}</a>.
          </li>
        ))}
      </ul>
    </>
  );
}

export function AboutPage() {
  useTitle('Giới thiệu');
  const wide = useWide(64);
  const sections = SECTIONS.filter((s) => s.id !== 'anh-mau' || usingSampleData());
  return (
    <div class="q-wrap">
      <header class="q-head">
        <h1 class="q-head-title">Về {APP_NAME}</h1>
        <p class="q-head-sub">Truy xuất nguồn gốc sản phẩm của bạn.</p>
      </header>
      <div class="q-about">
        {wide && (
          <nav class="q-toc" aria-labelledby="toc-title">
            <p id="toc-title" class="q-toc-title">Trong trang này</p>
            <ul>
              {sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
              ))}
            </ul>
          </nav>
        )}
        <div class="q-about-parts">
          <Part id="la-gi">
            <p>
              {APP_NAME} cho người mua xem một lô nông sản, hoặc sản phẩm chế biến từ nông sản, đi từ những nơi trồng nào, qua những khâu nào trước khi
              tới tay mình, và mỗi ghi chép trong đó đáng tin tới đâu.
            </p>
            <p>Mỗi lô có một mã riêng in trên nhãn. Quét mã QR, hoặc nhập mã ở trang chủ, để mở thông tin của lô.</p>
          </Part>

          <Part id="ai-ghi">
            <dl class="q-roles">
              <div class="q-role">
                <dt>Nông hộ</dt>
                <dd>Ghi từng việc canh tác như gieo trồng, bón phân, phun thuốc, thu hoạch, kèm ảnh và phiếu.</dd>
              </div>
              <div class="q-role">
                <dt>Doanh nghiệp</dt>
                <dd>Ghi các khâu sau thu hoạch: thu mua, gộp nguyên liệu từ nhiều nơi trồng, vận chuyển, chế biến, đóng gói.</dd>
              </div>
              <div class="q-role">
                <dt>Người kiểm tra</dt>
                <dd>
                  Kỹ thuật viên, kiểm định viên hoặc tổ chức chứng nhận xem lại hồ sơ của một số việc rồi xác nhận hoặc
                  từ chối. Người kiểm tra là người khác với người đã ghi.
                </dd>
              </div>
            </dl>
          </Part>

          <Part id="gioi-han">
            <h3 class="q-prose-head">Trang cho biết</h3>
            <ul>
              <li>Nguyên liệu của lô đến từ những nơi trồng nào, mỗi nơi góp bao nhiêu phần.</li>
              <li>Việc nào đã có đủ ảnh, phiếu theo yêu cầu, việc nào còn thiếu.</li>
              <li>Việc nào đã có người khác kiểm tra, và kết quả kiểm tra.</li>
              <li>Phần nguyên liệu không rõ nguồn, nếu có. Phần này được nói thẳng, không bị giấu.</li>
            </ul>
            <h3 class="q-prose-head">Trang không cho biết</h3>
            <ul>
              <li>
                Chất lượng hay độ an toàn của sản phẩm. Một việc được xác minh nghĩa là hồ sơ của việc đó đã được người
                khác kiểm tra, không phải sản phẩm đã được đem đi kiểm nghiệm.
              </li>
              <li>Trang không phải giấy chứng nhận. Thông tin do những người tham gia tự ghi; trang chỉ cho thấy rõ phần nào đã được kiểm tra.</li>
            </ul>
          </Part>

          <Part id="du-lieu">
            <ul>
              <li>Trang không hiện tên nông hộ, chỉ hiện xã và tỉnh nơi trồng.</li>
              <li>Những việc canh tác được giữ riêng chỉ hiện số lượng, không hiện nội dung.</li>
              <li>Trang không đặt cookie, không dùng công cụ đếm lượt xem và không tải gì từ máy chủ bên ngoài.</li>
            </ul>
          </Part>

          <Part id="do-an">
            <p>{APP_NAME} là sản phẩm của một đồ án chuyên ngành năm 2026 về truy xuất nguồn gốc nông sản.</p>
            {usingSampleData() && <p>Dữ liệu trên trang hiện là dữ liệu mẫu, dựng để chạy thử.</p>}
          </Part>

          {usingSampleData() && (
            <Part id="anh-mau">
              <MediaCredits />
            </Part>
          )}
        </div>
      </div>
    </div>
  );
}
