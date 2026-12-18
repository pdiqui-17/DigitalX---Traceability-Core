# Kế hoạch code giao diện tạm trang QR (mốc 2, ĐACN)

> Viết 17/12/2026. Người làm: Mạnh Dũng. Thời gian: 22/12/2026 – 05/01/2027 (mốc 2 trong `plan_v0.5.2_qr.md`, mục "Phạm vi ĐACN và ĐATN").
> Căn cứ: `plan_v0.5.2_qr.md` Việc 6 (phần "Giao diện", danh sách cột cho phép, cấu trúc component), D1_D2 mục 6B–6D, SD-12, SD-13, SD-14.
> Nếu file này và `plan_v0.5.2_qr.md` nói khác nhau thì theo `plan_v0.5.2_qr.md`.

## 1. Làm gì, không làm gì

**Làm ở mốc 2:**
- Giao diện ba màn: **Tóm tắt**, **Nguồn**, **Nhật ký**; bốn màn lỗi (mã sai, không tìm thấy, hệ thống bận, mất kết nối) và màn đang tải. Bản điện thoại 390 px là chính; bản máy tính chỉ cần không vỡ.
- Script `tools/make_mocks.py` sinh dữ liệu mẫu JSON từ các view hiện có, lọc qua danh sách cột cho phép.
- Xử lý ngày trong dữ liệu mẫu để nhật ký không hiện mốc sau ngày 06/01/2027.
- Sinh ảnh QR, in ra, quét bằng điện thoại.

**Mở rộng (17/12, làm trước cho ĐATN):** đầu trang, chân trang, trang chủ tra cứu, trang giới thiệu, trang "không có trang này". Xem `plan_fe_web.md`.

**Không làm (ĐATN):** backend, API, truy vấn một chai (Việc 5), `integrity_state`, `on_schedule_ratio` theo đợt thu hoạch, `source_no`, `verifier_scope` (Việc 8), kết luận cách ly (P1).

**Đạt khi** (trích `plan_v0.5.2_qr.md`, "Đạt ở ĐACN"): ba màn và các màn lỗi chạy trên dữ liệu mẫu sinh từ view, bản 390 px; điện thoại quét được mã in ra và mở được trang.

## 2. Thứ tự ưu tiên khi các nguồn hướng dẫn nói khác nhau

1. `plan_v0.5.2_qr.md` và sổ quyết định (SD-12, SD-13): danh sách cột cho phép, chữ nhãn lấy từ dữ liệu, không nhãn theo công đoạn, không CDN, không lộ tên hộ.
2. Dữ liệu thật của lõi: giao diện chỉ hiện cái lõi trả ra, không bịa thêm (ngày đóng chai, mô tả từng việc…).
3. Skill `frontend-design` (Anthropic): hướng thẩm mỹ, chữ, bố cục, cách viết chữ.
4. Skill `web-design-guidelines` (Vercel): luật rà code giao diện.
5. Các nguyên tắc chọn lọc từ taste-skill (mục 7).

Các luật của Vercel **không áp** cho dự án này: "Title Case" cho tiêu đề (tiếng Việt viết hoa chữ đầu câu), `preconnect` cho CDN (không dùng CDN), các luật về hydration (không dùng render phía máy chủ).

Hai skill được chép nguyên văn vào `~/.claude/skills/` ngày 17/12 (chỉ là file hướng dẫn, không có script hay hook). `web-design-guidelines` khớp mã băm SHA-256 `d246b026…0234` ghi trong skill.

## 3. Đánh giá bố cục trên Stitch

Project Stitch "Graduation Project Web UI", 16 màn:

| Màn | Điện thoại 390 px | Máy tính 1280 px |
|---|---|---|
| Tóm tắt | có | có |
| Nguồn (A2) | **chưa có** | có |
| Nhật ký (A3) | **chưa có** | có |
| Thiếu nguồn (60%) | có | có |
| Không tìm thấy mã, mã không hợp lệ, hệ thống bận, mất kết nối, đang tải | có | có |

Stitch chỉ là tham chiếu bố cục (Q13). Không chép HTML: HTML của Stitch tải Tailwind, Google Fonts và font icon qua CDN.

**Hai vấn đề chung:**
- **Hai phong cách khác nhau.** Màn tóm tắt bản điện thoại: khối đầu nền gradient xanh có vòng tròn trang trí, bo góc 20 px, bóng mờ. Màn nguồn và nhật ký bản máy tính: phẳng, bo góc 4 px, viền mảnh. Phải chọn **một** hệ thống (mục 6).
- **Nhiều dấu hiệu "giao diện AI mặc định"** theo danh sách của `frontend-design`: nhãn chữ in hoa giãn chữ phía trên mọi khối; chuỗi ghép bằng dấu chấm giữa ("Tây Ninh · Xã Tân Bình"); thẻ giống hệt nhau cùng bo góc, cùng bóng; gradient làm trang trí; mũi tên "→" gắn sau chữ nút; số lớn kèm nhãn nhỏ cho mọi chỉ số.

**Màn Tóm tắt** (bản điện thoại):

| Trên Stitch | Xử lý | Lý do |
|---|---|---|
| Thương hiệu "Xanh Market" | Thay bằng tên trang "TerraTrace" (tạm, 17/12; mục 10) | Tên giả trên Stitch; không dùng tên doanh nghiệp thật khi chưa được đồng ý |
| Ô "Ngày đóng chai" | Bỏ | Không có trong danh sách cột |
| Ô "Số nguồn: 3 hộ" | Giữ, đếm dòng nguồn truy được | Tính từ dữ liệu đã có |
| Thẻ kết luận cách ly thuốc | Bỏ | P1 hoãn sang ĐATN |
| 4 thẻ chỉ số (truy được, đủ bằng chứng, đã xác minh, chuỗi sau thu hoạch) | Giữ ý; đổi "minh chứng" thành "bằng chứng"; thêm câu giải thích tỷ lệ | Khớp A1; chữ hiển thị dùng "bằng chứng" (Q12) |
| "Chuỗi nguồn gốc 5 bước", mỗi bước gắn nhãn | Bỏ nhãn theo bước. Nếu giữ dải bước thì chỉ có tên bước, bấm thì nhảy tới nhóm dòng trong nhật ký | Lõi không có nhãn ở mức công đoạn |
| Nút "Xem nguồn", "Xem nhật ký" | Giữ, bỏ mũi tên trang trí | |
| "Các nhãn này nghĩa là gì?" | Giữ; tên nhãn lấy từ `label_text` của dữ liệu, phần giải thích viết theo `label_code` | L10 cấm viết cứng 4 chữ nhãn |

**Màn Nguồn** (chỉ có bản máy tính, phải dàn lại cho 390 px):

| Trên Stitch | Xử lý |
|---|---|
| 3 nguồn ở 3 xã khác nhau | Theo dữ liệu: seed có cả 3 hộ ở Lương Hòa, Tây Ninh |
| "Đủ minh chứng · 100% (3/3)" | Hiện `cycle_state` và `completeness_ratio`; không có số đếm "3/3" trong dữ liệu |
| Ô cách ly từng nguồn | Bỏ (P1) |
| Ghi chú ẩn tên hộ | Giữ |
| Nguồn không truy được | Phải có cách hiện (màn "Thiếu nguồn 60%" trên Stitch là mẫu) |

**Màn Nhật ký** (chỉ có bản máy tính):

| Trên Stitch | Xử lý |
|---|---|
| Mỗi dòng có câu mô tả ("Ghi nhận diện tích và giống…") | Bỏ. Lõi chỉ trả loại việc; tên việc lấy từ tên loại hoạt động |
| "(Nguồn 1, 2)" sau tên việc | Bỏ (`source_no` là Việc 8J, ĐATN) |
| "Kỹ thuật viên, 01/10/2026" | Giữ: vai trò người xác minh và ngày xác minh |
| Chip lọc theo nhãn có số đếm | Giữ được nếu chữ chip lấy từ `label_text` và số đếm tính từ dữ liệu; không bắt buộc |
| Băng "Việc không công khai: 1 …" | Giữ (dòng `private` chỉ trả số đếm) |
| Chia "Canh tác" / "Sau thu hoạch" | Giữ: dòng hoạt động, mốc gieo, số đo là canh tác; dòng sự kiện lô, bản ghi lô là sau thu hoạch |

## 4. Dữ liệu mẫu hiện có (seed mè, chạy ngày 17/12)

QR-80, Dầu mè rang, chai thủy tinh 80 ml, 2.500 chai:
- truy được 100%; đủ bằng chứng 40%; đã xác minh **0%**; chưa xác định 0%; chuỗi sau thu hoạch `complete`;
- 3 nguồn, đều ở Lương Hòa, Tây Ninh: 40% (`complete`), 35% (`incomplete`, 0,5), 25% (`incomplete`, 0,5);
- nhật ký 26 dòng: 3 mốc gieo, 3 số đo cảm biến, 7 hoạt động, 7 bản ghi lô, 4 sự kiện lô, 2 dòng xác minh (không hiện trên trang). Nhãn: 2 `verified`, 1 `incomplete`, còn lại `self_declared`; **không có `rejected`**.

Hệ quả cho giao diện và demo:
- **Tỷ lệ đã xác minh luôn 0%** trong khi nhật ký có dòng "Đã xác minh" (đã ghi ở Việc 8J). Câu giải thích dưới chỉ số phải nói rõ nghĩa: "phần nguyên liệu mà mọi hoạt động bắt buộc đều đã được xác minh".
- **Không có nhãn "Bị từ chối"** trong seed; ca này chỉ có trong kịch bản K4. Đã quyết (17/12): sinh thêm một bộ mẫu **chỉ để kiểm thử giao diện** (mục 5), không in QR cho bộ này.
- Ba dòng "Thu hoạch" giống hệt nhau vì chưa có `source_no`. Giao diện gộp thành một dòng "Thu hoạch · 3 nguồn" khi trùng loại, trùng ngày, trùng nhãn.
- Người xác minh sự kiện gộp có vai trò `company` (QA F&S). Trang hiện đúng vai trò này; sửa vai trò là Việc 8F (ĐATN).
- Ngày trong seed kéo tới 02/2027: xử lý ở bước 2 (mục 9).

## 5. Script dữ liệu mẫu `tools/make_mocks.py`

- Nạp `schema.sql` → `triggers_sqlite.sql` → `views_sqlite.sql` → `seed_me.sql` → `seed_lac.sql` vào SQLite trong bộ nhớ (không cần PostgreSQL).
- Với mỗi mã QR-80, QR-250, QR-LAC-200: đọc `v_lot_current`, `v_lot_status`, `v_lot_sources` (nối chu kỳ → lô đất → hộ, chỉ lấy tỉnh, xã), `v_cycle_completeness`, `v_lot_timeline` nối `v_record_display_state`, lọc theo mã.
- Làm các bước của tầng API:
  - đánh số nguồn theo tỷ lệ góp giảm dần;
  - bỏ dòng `verification`;
  - dòng `private` chỉ còn số đếm theo nhãn;
  - gộp số đo theo ngày và loại cảm biến;
  - lấy tên loại hoạt động thay cho mã.
- Lọc mọi đối tượng qua danh sách cột cho phép của Việc 6, bỏ các cột chỉ có sau Việc 8. Kiểm tra cuối: không khóa nào kết thúc bằng `_id`, không giá trị nào trùng một mã nội bộ (theo tinh thần W-QR5).
- Ghi `apps/qr-web/src/mocks/<mã>.json`. Chạy lại mỗi khi seed đổi.
- Có tham số dời ngày (mục 9, bước 2).
- Hai bộ mẫu chỉ để kiểm thử giao diện (không in QR, không dùng trong video demo), script luôn sinh cùng ba mã chính, ghi vào `apps/qr-web/src/mocks/test/`:
  - `k4.json`: nạp seed, chạy đúng câu `INSERT` xác minh `rejected` cho lần phun thuốc hộ A như kịch bản K4 (`db/run_scenarios.py`), rồi sinh mẫu QR-80. Mở bằng `/q/QR-80?mock=k4`. Kiểm màu và chữ của nhãn "Bị từ chối".
  - `untraceable.json`: chuỗi riêng `QR-T1` gộp 400 kg hạt hộ A với 600 kg hạt không rõ nguồn (giống ca R1 của smoke_test). Mở bằng `/q/QR-T1?mock=untraceable`. Kiểm cách hiện phần không truy được. Không gộp thêm vào QR-80 được vì trigger chặn thêm đầu vào cho sự kiện gộp đã có đầu ra dùng tiếp.
- Các cờ khác của chế độ mẫu: `?mock=busy`, `?mock=offline`, `?mock=slow` giả lập hệ thống bận, mất kết nối, tải chậm để chụp màn lỗi và màn đang tải.

## 6. Hướng thiết kế "Hồ sơ xanh nông trại" (cập nhật 17/12, cân bằng cả Web máy tính & điện thoại)

**Chủ đề, người xem, việc chính.** Người mua cầm sản phẩm trong tay (dữ liệu mẫu hiện có dầu mè, lạc; sản phẩm sẽ mở rộng), quét mã ở cửa hàng trên điện thoại hoặc tra cứu trên máy tính. Chữ và hình của giao diện không gắn với một sản phẩm; tên sản phẩm chỉ đến từ dữ liệu. Việc chính: trong khoảng 10–30 giây biết được sản phẩm này từ đâu và dữ liệu đáng tin tới mức nào. Giọng: trung thực, bình tĩnh, không quảng cáo.

**Vì sao tinh chỉnh từ bản cũ.** Bản cũ dùng hai khối xanh rừng đặc bo góc 28 px ở đầu và cuối trang ("kẹp bánh mì"), còn phần thân toàn thẻ trắng đổ bóng giống hệt nhau, và coi bản máy tính chỉ là "không vỡ". Bản cập nhật:
- **Giữ khối hồ sơ xanh rừng (`#1e4a2b`) làm điểm nhấn đặc trưng**, bỏ chân trang xanh đậm và đầu trang chung nặng nề: thanh đầu trang trên nền trắng sạch, chân trang nền sáng dịu với đường kẻ mảnh (`#dce3da`).
- **Bố cục Web máy tính (≥ 1024 px) dùng dạng Hồ sơ 2 cột bất đối xứng (Split Dossier)**: cột trái cố định giữ thẻ hồ sơ xanh rừng (tên sản phẩm đứng đầu, quy cách, huy hiệu truy nguồn, thanh tỷ lệ nguồn dày rõ) và thanh tab chuyển màn; cột phải rộng rãi hiển thị nội dung màn đang chọn.
- **Đặt đúng trọng tâm chỉ số và làm gọn Nhật ký**: trong "Dữ liệu tin được tới đâu", đưa `Đủ bằng chứng` và `Được xác minh` (những chỉ số phân biệt giữa các lô) làm chính, `Truy được nguồn` đặt thành dòng phụ; thu gọn giải thích nhãn và bộ lọc Nhật ký thành một hàng gọn.

**Token** (`packages/ui/src/tokens.css`):

| Nhóm | Giá trị |
|---|---|
| Nền, chữ | nền `#f6f7f4`; thẻ `#ffffff`; nền phụ `#edf1eb`; rãnh `#e5ebe3`; kẻ `#dce3da`; chữ `#152018`; chữ phụ `#455449`; chú thích `#5a685e` (≥ 4,5:1 trên cả nền và thẻ) |
| Xanh rừng (điểm nhấn) | `#1e4a2b` (nhãn nhận diện, tab đang chọn, nút chính, thanh tiến độ chính); `#163a21` (hover); nền xanh nhạt nhấn `#ebf3ed` |
| Vàng mè (nguồn 1→4) | `#e2a12b`, `#ecbc5a`, `#f3d48f`, `#f8e6bc`, chữ trên vàng `#3a2905`; nguồn không truy được: vạch chéo |
| Bốn tông trạng thái | đạt `#1d6440` / `#ddf0e3`; tự khai `#4d535c` / `#eaedf0`; thiếu `#8a4f00` / `#fcebcf`; từ chối `#9f2a1f` / `#f9e1dd` |
| Chữ | Literata 600 cho tên sản phẩm, tiêu đề mục, con số chủ đạo; Be Vietnam Pro 400/500/600 cho nội dung. Cả hai OFL, tự đóng gói (latin, latin-ext, vietnamese; 242 KB) |
| Thang chữ | tỷ lệ 1,25 trên nền 16 px: 13, 14, 16, 20, 25, 32; tên sản phẩm co giãn 30 → 44 px |
| Khoảng cách, bo góc | bội 4 px; bo góc tiết chế: 16 px (khối hồ sơ / thẻ chính), 12 px (khối nội dung), 8 px (thanh nguồn, ô phần trăm); huy hiệu, tab, nút bo tròn hoặc 10 px |

**Hình ảnh chính:** thanh tỷ lệ nguồn gốc màu vàng mè đi cùng kết luận truy xuất ngay trong khối nhận diện lô.

**Co giãn theo cỡ màn:**

| Cỡ màn | Bố cục |
|---|---|
| Dưới 768 px (điện thoại) | Một cột, lề 16 px. Phần đầu gọn (không mảng xanh khổng lồ), thanh tab dính đầu trang, các khối xếp dọc có phân cấp rõ |
| 768–1023 px (máy tính bảng) | Lề 24–32 px. Tóm tắt chia lưới hợp lý; danh sách nguồn 2 cột |
| Từ 1024 px (máy tính) | Khung 74rem. Trang lô dùng bố cục 2 cột bất đối xứng: cột trái hồ sơ lô (sticky), cột phải nội dung chi tiết. Trang chủ chia 2 cột cân đối với lô mẫu truy cập nhanh |

**Component so với danh sách ở plan v0.5.2 Việc 6:**
- Tầng 1 (`packages/ui`): `Badge` (có biến thể trên nền tối), `Meter` (thay `ProgressBar`), `Tabs` (có biến thể trên nền tối), `Notice`, `Button`, `Skeleton`, `StateView`, `Card`, `Section` (thẻ có tiêu đề, thay `SectionHeader`), `StatTile`, `Stepper`, `Icon`.
- Tầng 2 (`apps/qr-web/src/components/lot`): `LabelBadge`, `StateBadge`, `Hero` (thay `ProductHeader`), `SourceBar` + `SourceLegend`, `TrustStats` (thay `ShareStats`), `ChainSummary` (thay `ChainStateCard`), `JourneyCard` (mới), `UntraceableNotice`, `SourceList` (gộp `SourceCard`), `TimelineView` (gộp `TimelineGroup`, `TimelineRow`, `PrivateCountRow`, `ObservationRow`), `LabelLegend`. Chưa có `IntegrityNotice`, `VerifierScope`, `SourceTag` (cần cột của Việc 8, ĐATN).
- Logic nhật ký (chia giai đoạn, nhóm theo ngày, gộp dòng trùng) là hàm thuần ở `format/timeline.ts`, không nằm trong component.

**Icon:** mười icon SVG viết tay trong `Icon.tsx`. **Chuyển động:** chỉ khi người dùng bấm (đổi tab, mở phần giải thích); khối chờ nhấp nháy khi đang tải; tôn trọng `prefers-reduced-motion`.

## 7. Nguyên tắc lấy từ taste-skill (đã lọc)

Taste-skill (Leonxlnx, MIT) **không cài**. Chỉ ghi lại các nguyên tắc hợp với trang tra cứu dữ liệu:
- Một hệ thống thống nhất: một thang khoảng cách, một thang chữ, ít mức bo góc, mỗi mức có nghĩa.
- Chữ viết rõ, nói thẳng cái gì; không câu quảng cáo, không chữ lấp chỗ trống.
- Mỗi màn hình có một việc chính; không nhồi.
- Cạnh và lề đều nhau; căn theo lưới.
- Tương tác nhỏ, yên lặng (trạng thái bấm, focus), không hiệu ứng tự chạy.
- Kiểm bằng trình duyệt thật (chụp màn hình), không chỉ đọc code.

Không lấy: ảnh minh họa lớn, hiệu ứng shader, hiệu ứng "chào sân", mọi tài nguyên tải từ mạng, hook và script.

## 8. Công nghệ và cấu trúc

- **Vite + TypeScript + Preact** (chốt 17/12): component dạng JSX, gói nhỏ. Không dùng Tailwind; CSS thuần với biến trong `tokens.css`.
- Bố cục repo theo `plan_v0.5.2_qr.md` Việc 6 ("Bố cục repo", chốt 17/12): monorepo npm workspaces gồm `apps/`, `packages/`, `tools/`. Cấu trúc component ba tầng giữ như Việc 6, nhưng tầng 1 nằm ở gói `packages/ui` ngay từ đầu. Chế độ dữ liệu mẫu `?mock=1`; ở mốc 2 chỉ có chế độ này.
- `packages/contracts/src/schemas.ts`: kiểu dữ liệu của ba phản hồi, viết theo danh sách cột cho phép (chưa cần `zod` khi chưa có API).
- Phục vụ trang bằng `vite preview --host` (hoặc một server tĩnh nhỏ), cổng 8000. Đường dẫn `/q/{mã}`.
- `tools/make_codes.py`: sinh ảnh QR trỏ tới `http://<IP-LAN>:8000/q/<mã>` (gói `qrcode`).

**Phần tạo ở mốc 2:**

```
package.json             gốc workspaces ("apps/*", "packages/*"), script chạy chung
tsconfig.base.json       cấu hình TypeScript dùng chung (strict)
apps/qr-web/             @trace/qr-web: Vite + TypeScript + Preact
  package.json, vite.config.ts, tsconfig.json, index.html
  src/                   api/, format/, components/{lot,home}/, layout/, pages/{lot/}, router.ts, nav.tsx, mocks/, main.tsx
  screenshots/           ảnh chụp 390, 768, 1280 px để so trước và sau
packages/ui/             @trace/ui: tokens.css, base.css, font .woff2, component tầng 1
packages/contracts/      @trace/contracts: schemas.ts
tools/
  make_mocks.py          sinh dữ liệu mẫu từ view (mục 5)
  make_codes.py          sinh ảnh QR
```

Gói nội bộ dùng thẳng mã nguồn TypeScript (khai `exports` trỏ vào `src/`), Vite tự biên dịch; không cần bước build riêng cho từng gói. `apps/server/`, `apps/admin-web/`, `tools/build_db.py`, `tests/api/` để ĐATN. Thêm vào `.gitignore`: `node_modules/`, `dist/`.

## 9. Các bước làm

Mỗi màn làm theo một vòng: **code → chụp màn hình ở 390, 768, 1280 px → tự rà theo `frontend-design` (bỏ bớt một thứ) → rà code bằng `web-design-guidelines` → sửa**. Ảnh chụp lưu ở `apps/qr-web/screenshots/` để so trước và sau.

Chụp bằng `apps/qr-web/screenshot.mjs` (`npm run screenshots -w @trace/qr-web`, cần bản preview đang chạy): script mở Edge đã cài trên máy với hồ sơ tạm, điều khiển qua Chrome DevTools Protocol bằng WebSocket có sẵn của Node 22, giả lập đúng chiều rộng thiết bị, chụp cả trang và báo nếu trang tràn ngang. Không thêm phụ thuộc. Không dùng lệnh `--screenshot` của Edge vì trên Windows cửa sổ ẩn có chiều rộng tối thiểu khoảng 500 px, trang bị dàn ở 500 px rồi cắt còn 390; không dùng `puppeteer-core` vì kéo theo phụ thuộc có lỗ hổng và không khởi động được với bản Edge trên máy.

| # | Bước | Ước lượng | Ra |
|---|---|---|---|
| 1 | Khung monorepo: workspaces, `tsconfig.base.json`, `apps/qr-web` (Vite, Preact), `packages/ui` (`tokens.css`, font), `packages/contracts`, script chụp màn hình | 0,5 ngày | Trang trắng mở được trên điện thoại |
| 2 | `make_mocks.py` và dời ngày dữ liệu mẫu (lùi 12 tháng khi sinh file; không sửa seed) | 0,5 ngày | 3 file JSON; kiểm không có mã nội bộ, không có ngày sau 06/01/2027 |
| 3 | Lượt 1 và lượt 2 của `frontend-design`: chốt màu, chữ, bố cục bằng phác thảo ASCII; rà xem có rơi vào kiểu mặc định không | 0,5 ngày | Mục 6 của file này được cập nhật thành bản chốt |
| 4 | Tầng 1 trong `packages/ui` | 0,5 ngày | Badge, ProgressBar, StatTile, Card, Tabs, Notice, Button, Skeleton, StateView |
| 5 | Màn **Tóm tắt** và các khối tầng 2 của nó | 1 ngày | Vòng rà xong |
| 6 | Màn **Nguồn** (tự dàn cho 390 px) | 1 ngày | Có cả trường hợp nguồn không truy được |
| 7 | Màn **Nhật ký** (tự dàn cho 390 px; gộp dòng trùng; dòng không nhãn) | 1,5 ngày | Vòng rà xong |
| 8 | Màn lỗi, màn đang tải; xử lý mã sai, mã không có trong dữ liệu mẫu | 0,5 ngày | 4 màn lỗi và màn đang tải |
| 9 | Bản máy tính: chỉ cần không vỡ, giới hạn chiều rộng nội dung | 0,5 ngày | Ảnh chụp 1280 px |
| 10 | Rà toàn bộ bằng `web-design-guidelines`; kiểm L10 (không viết cứng chữ nhãn trong `apps/`, `packages/`, `tools/`); chạy lại `smoke_test` | 0,5 ngày | Danh sách lỗi đã sửa |
| 11 | Sinh QR, in, quét thử trên điện thoại; quay màn hình | 0,5 ngày | Video minh chứng |

Tổng khoảng 7,5 ngày làm việc, nằm trong 22/12 – 05/01. Nếu trễ thì cắt theo thứ tự: bước 9 → chip lọc ở màn nhật ký → dải bước ở màn tóm tắt.

## 10. Các điểm đã quyết (17/12)

1. **Tên trang:** tạm dùng "TerraTrace" (Mạnh Dũng chọn 17/12). Tên đặt ở một hằng số duy nhất trong code để đổi dễ. Phần chữ còn lại của trang vẫn viết tiếng Việt.
2. **Nhãn "Bị từ chối":** có bộ mẫu kiểm thử `k4` (mục 5), không in QR. Thêm bộ `untraceable` cho phần không rõ nguồn.
3. **Công nghệ:** TypeScript + Preact.
4. **Màn nguồn và nhật ký bản điện thoại:** tự dàn khi code, không làm thêm trên Stitch. Stitch chỉ dùng để tham khảo nội dung cần có trên từng màn, không theo phong cách của nó.
