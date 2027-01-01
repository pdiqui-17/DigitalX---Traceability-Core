# CHANGELOG — Traceability Core (schema + tài liệu thiết kế)

> Đề tài #6 · ĐACN · chuỗi mè → dầu mè. File này ghi **mỗi phiên bản thay đổi gì, vì sao, kiểm bằng gì**.
> Cách cập nhật: thêm phiên bản mới **lên trên cùng**, theo đúng khuôn bên dưới; không sửa mục của phiên bản cũ (nếu phát hiện ghi sai thì thêm dòng "Đính chính" ở phiên bản mới).
> Mã kiểm tra (F, V, R, D, C, N) là mã trong `db/smoke_test.py`; mã phát hiện (B1, E1, …) là mã trong bộ ca thử của bên đánh giá.

Khuôn một phiên bản:

```
## [vX.Y] — YYYY-MM-DD — <nguồn thay đổi: đánh giá vòng N / yêu cầu của thầy / nhóm tự phát hiện>
Kiểm tra: <số đạt>/<tổng> trên SQLite và PostgreSQL
### Sửa lỗi        — lỗi đã tái hiện → cách sửa → mã kiểm tra
### Thay đổi thiết kế — quyết định mới hoặc đổi quyết định cũ (ghi mã QĐ)
### Hoãn / giới hạn — việc biết nhưng chưa làm, lý do
### Còn mở         — câu hỏi chờ thầy / F&S / nhóm
```

---

## [v0.5.2] — 2027-01-01 — trang QR nêu tên việc còn thiếu của từng nơi trồng
Kiểm tra: smoke_test **116/116** trên SQLite (lõi không đổi nên không chạy lại PostgreSQL và log ở `db/logs/` giữ nguyên); `npm run typecheck` và `npm run build` qua; chụp 39 màn mặc định cùng màn Nguồn ở 320 px và ở ca bị từ chối, không màn nào tràn ngang hay có lỗi console. Bảng, view, trigger và seed không đổi.
### Sửa lỗi
- Lõi biết nơi trồng 3 chưa ghi bón thúc, nơi trồng 2 đã ghi nhưng chưa gắn lại ảnh, nhưng trang chỉ hiện "50%" cho cả hai, nên người xem không biết thiếu việc gì. → A2 thêm cột `gaps` (tên việc và lý do); `make_mocks.py` đọc `v_cycle_expected` và `v_activity_status`, kiểm số việc khớp `v_cycle_completeness`, việc `private` không trả tên. Màn Tóm tắt và màn Nguồn hiện từng việc dưới tỷ lệ của nơi trồng; cuối phần Canh tác của nhật ký nêu việc bắt buộc chưa được ghi nhận.
### Thay đổi thiết kế
- Ghi chú ở màn Nguồn nói thêm việc bắt buộc và hạn lấy theo quy trình của loại cây; trang Giới thiệu thêm "hoặc chưa được ghi".

## [v0.5.2] — 2026-12-31 — giao diện "Tờ ghi chép"; nút xem bằng chứng; ảnh cho dữ liệu mẫu
Kiểm tra: smoke_test **116/116** trên SQLite và PostgreSQL 18 (lõi không đổi nên log ở `db/logs/` giữ nguyên); `npm run typecheck` và `npm run build` qua; `npm run mocks` chạy hai lần cho cùng kết quả; chụp 39 màn từ 320 đến 1440 px bằng `apps/qr-web/screenshot.mjs`, không màn nào tràn ngang hay có lỗi console. Bảng, view, trigger và seed không đổi.
### Thay đổi thiết kế
- **Giao diện "Tờ ghi chép"**, sửa tiếp bản E (giữ font Manrope, màu nâu vàng của các nguồn và header):
  - nền trang ngả màu (`--page`), dữ liệu đặt trong các tờ trắng có viền và bóng nhẹ; bo góc theo thứ bậc: tờ 12 px, nút và ô nhập 8 px, ghi chú trong tờ 4 px, nhãn và thanh tỷ lệ 2 px;
  - một kiểu dòng ghi chép dùng chung cho các khâu sau thu hoạch ở màn Tóm tắt và các ngày ở màn Nhật ký (`LogEntry`): cột ngày bên trái, rồi tên việc, nhãn, người kiểm tra; ghi chép bị từ chối có vạch đỏ ở lề trái;
  - màn Nguồn: thanh tỷ lệ và danh sách nơi trồng gộp vào một tờ;
  - tờ trả lời: tên tỷ lệ và con số cùng đường chân chữ, con số nhỏ lại (32–44 px);
  - ghi chú trung tính thành đoạn có vạch trái, không nền; `--line-strong` đậm lên để vẫn đạt 3:1 trên nền mới;
  - câu "chuỗi đã đủ ảnh, phiếu" nói rõ chỉ xét các khâu có yêu cầu, đúng với cách `v_lot_status` tính.
- **Nút "Xem bằng chứng"** ở dòng hoạt động và dòng sự kiện lô có yêu cầu bằng chứng: mỗi yêu cầu một câu (cần bao nhiêu, đã nộp bao nhiêu), mỗi file một dòng (loại file, ngày nộp); dòng gộp nhiều nơi trồng thì tách theo nơi trồng. Contracts thêm `evidence`; `make_mocks.py` đếm theo mã băm khác nhau của bản ghi hiện hành như `v_activity_status`, không trả đường dẫn trong kho, mã băm hay người nộp. Danh sách cột cho phép ở plan Việc 6 ghi thêm cột này.
- **Ảnh cho dữ liệu mẫu**: 6 ảnh (3 ảnh sản phẩm, 3 ảnh bằng chứng) ở `apps/qr-web/public/anh-mau/`, gán qua `tools/mock_media.json` theo tên sản phẩm và theo loại việc cộng loại bằng chứng. Contracts thêm `product_image` của lô và `url` của file bằng chứng, NULL khi không có. Giao diện: ảnh sản phẩm ở đầu trang lô và ở danh sách lô mẫu; file có `url` hiện ảnh nhỏ; bấm vào thì mở hộp thoại ảnh lớn ngay trên trang (thẻ `dialog` của trình duyệt), kèm tên việc, nhãn và người kiểm tra của việc đó, chuyển được giữa các ảnh của cùng việc bằng nút hoặc phím mũi tên. Token thêm `--scrim` (nền mờ) và `--shadow-dialog`.
- `screenshot.mjs`: thêm 2 màn có phần bằng chứng mở sẵn và 2 màn có hộp thoại ảnh đang mở (tổng 39); đợi phần mở ra và ảnh tải xong rồi mới chụp.
- Dọn phần thừa: CSS của kiểu khâu và đường kẻ dọc cũ (`.q-step*`, `.q-rail*`), token `--line-panel`, 5 tên class không có CSS nào dùng, 2 export không nơi nào dùng. README sửa dòng lệnh chụp màn (39 màn, 320–1440 px).
### Hoãn / giới hạn
- Lõi chưa có ảnh sản phẩm và chưa có cách đưa file bằng chứng ra trang công khai, nên `product_image` và `url` hiện chỉ có trong dữ liệu mẫu. Chọn chỗ lưu ảnh và cách phục vụ file để ĐATN, làm cùng backend (đã ghi ở plan Việc 6).
### Còn mở
- Không có câu hỏi mới; hai câu hỏi ở mục 17/12 vẫn mở.

## [v0.5.2] — 2026-12-30 — giao diện trang QR bản E; nơi trồng của từng dòng nhật ký (Việc 8J làm sớm); mã QR để in và trang Mã QR mẫu
Kiểm tra: smoke_test **116/116** (114 + T1–T2) và K1–K6 6/6, trên SQLite và PostgreSQL 18; `review_tests` không đổi — log ở `db/logs/`. `npm run typecheck` và `npm run build` qua; chụp 35 màn từ 320 đến 1440 px bằng `apps/qr-web/screenshot.mjs`, không màn nào tràn ngang hay có lỗi console. Bảng và trigger không đổi; `v_lot_timeline` thêm một cột.
### Thay đổi thiết kế
- **Giao diện bản E** (duyệt 28/12), thay hướng "Xanh nông trại" của mục 17/12:
  - nền trắng; mỗi màn chỉ một khối tô nền làm điểm nhìn chính;
  - font Manrope tự đóng gói (giấy phép OFL), bỏ Be Vietnam Pro và Literata; co giãn 320–1440 px bằng `clamp` và container query;
  - màn tóm tắt có câu kết luận nêu rõ phạm vi vụ trồng, ba tỷ lệ theo khối lượng nói riêng từng cái, nguồn (thanh tỷ lệ cộng danh sách, không dùng hình dòng chảy) và các khâu sau thu hoạch kèm nhãn của từng bản ghi;
  - quy tắc và ngôn ngữ hình ảnh tách thành `apps/qr-web/UI_GUIDELINES.md` (bất biến) và `apps/qr-web/DESIGN.md` (thay mục 6 của `plan_fe_qr.md`); thêm agent `visual-reviewer`; `screenshot.mjs` báo cả lỗi console.
- **Nơi trồng của từng dòng nhật ký** (Việc 8J, làm sớm): `v_lot_timeline` thêm cột nội bộ `cycle_id`, là chu kỳ nguồn của dòng mốc, hoạt động, số đo và xác minh hoạt động (NULL với dòng của chuỗi lô). `make_mocks.py` đổi cột này thành `source_no` theo thứ tự của `/sources`, như tầng API sẽ làm; contracts thêm `source_no`. Trước đây hai lần bón cùng ngày ở hai nơi trồng hiện thành hai dòng không rõ của nơi nào. Kiểm: T1–T2.
- **`tools/make_codes.py`**: sinh mã QR trỏ tới `<địa chỉ gốc>/q/<mã>`, mã chữ in đậm ngay dưới mã QR, mức sửa lỗi M, kèm trang in A4. Địa chỉ gốc là tham số: `--lan` lấy IP của máy, cổng 8000; `--base https://<tên miền>` khi triển khai thật. Kết quả ở `tools/out/qr/`, không đưa vào git.
- **Trang Mã QR mẫu `/ma-qr`**: hiện mã QR của các lô mẫu để quét bằng điện thoại; chỉ có khi chạy dữ liệu mẫu (ngoài chế độ đó đường dẫn ra trang "không có trang này" và liên kết ở đầu, chân trang ẩn đi). Mã vẽ ngay trên trình duyệt bằng gói `uqr` 0.1.3 (giấy phép MIT, tải riêng khi mở trang) từ địa chỉ đang mở. Cả hai công cụ mã hóa địa chỉ thành một đoạn nên mã trên trang giống từng ô với mã in.
- Bỏ hai icon không dùng (`dot`, `refresh`).
### Hoãn / giới hạn
- Hai mục "chưa có" của mục 17/12 đã làm: `make_codes.py` và cột `source_no`. Ba cột còn lại của Việc 8 (`integrity_state`, `on_schedule_ratio`, `verifier_scope`) vẫn để ĐATN.
- Mã in chứa địa chỉ của máy lúc sinh mã; địa chỉ đổi thì phải sinh và in lại. Trang `/ma-qr` không bị ảnh hưởng.
### Còn mở
- Hai câu hỏi ở mục 17/12 (câu chữ phần "trang không cho biết gì" của trang giới thiệu; có đưa trang chủ và trang giới thiệu vào báo cáo hay không) vẫn mở.

## [v0.5.2] — 2026-12-17 — Việc 6 của plan v0.5.2 (giao diện trang QR trên dữ liệu mẫu) và khung website công khai
Kiểm tra: smoke_test **114/114** trên SQLite và PostgreSQL 18, gồm L10 nay quét cả `apps/`, `packages/`, `tools/`; `npm run typecheck` và `npm run build` qua; chụp 28 màn ở 390, 768, 1280 px bằng `apps/qr-web/screenshot.mjs`, không màn nào tràn ngang. Lõi (bảng, view, trigger) không đổi.
### Thay đổi thiết kế
- **Bố cục repo** theo Việc 6 (chốt 17/12): monorepo npm workspaces `apps/` + `packages/` + `tools/`. `apps/qr-web` là website công khai (Vite + TypeScript + Preact); `packages/ui` là component tầng 1, token và font tự đóng gói (Be Vietnam Pro, Literata, giấy phép OFL); `packages/contracts` là kiểu dữ liệu ba phản hồi theo danh sách cột cho phép. Không dùng CDN. Root `overrides` nâng `node-html-parser` để `npm audit` còn 0 lỗ hổng.
- **Dữ liệu mẫu** `tools/make_mocks.py`: chạy schema, trigger, view và hai seed trên SQLite trong bộ nhớ, lọc qua danh sách cột cho phép, dời ngày về trước 12 tháng; bộ kiểm thử `k4` (một việc bị từ chối) và `untraceable` (60% không rõ nguồn). Chế độ `?mock=1|k4|untraceable|busy|offline|slow`.
- **Ba màn của lô** `/q/{mã}`, `/nguon`, `/nhat-ky`, hướng "Xanh nông trại":
  - khối xanh đầu trang có thanh tỷ lệ nguồn gốc;
  - thanh tab dính đầu trang;
  - thẻ "Dữ liệu tin được tới đâu", "Sau thu hoạch" (chấm màu theo nhãn thật của từng khâu), "Hành trình của lô";
  - nhật ký dạng đường dọc;
  - bốn màn lỗi và màn đang tải.
- **Khung website**: đầu trang, chân trang; trang chủ `/` với ô tra cứu mã lô (`/tra-cuu?ma=…` chuẩn hóa mã rồi chuyển sang trang lô), hình thẻ nhãn chỉ chỗ in mã, ba bước "Từ nơi trồng tới tay bạn", lô mẫu; trang giới thiệu `/gioi-thieu`; trang "không có trang này". Phần này vượt phạm vi đánh giá ĐACN, làm trước cho ĐATN.
- **Không gắn với một sản phẩm:** chữ và hình của giao diện chỉ nói "sản phẩm", "nông sản", "nơi trồng"; tên sản phẩm và quy cách chỉ lấy từ dữ liệu.
- **Plan v0.5.2 Việc 6, bảng các loại dòng nhật ký:** `detail` của dòng hoạt động đổi từ mã sang **tên** loại hoạt động, cho khớp SD-12 và D1_D2 6A.3 ("hiện nhãn kèm tên hoạt động"). Trả mã thì giao diện phải tự đổi mã ra tên theo từng loại cây.
### Hoãn / giới hạn
- Chưa có backend và API: trang chỉ chạy trên dữ liệu mẫu, chân trang ghi rõ điều này.
- Chưa có `tools/make_codes.py` (sinh ảnh QR in mã chữ ngay dưới mã QR, như trang chủ hướng dẫn).
- Chưa có các cột của Việc 8 (`integrity_state`, `on_schedule_ratio`, `source_no`, `verifier_scope`).
### Còn mở
- Câu chữ trang giới thiệu, phần "trang không cho biết gì", cần khớp với giới hạn ghi trong báo cáo.
- Có đưa trang chủ và trang giới thiệu vào phần mô tả giao diện của báo cáo hay không.

## [v0.5.2] — 2026-12-17 — Việc 0 và Việc 1 của plan v0.5.2 (đổi tên loại sự kiện gộp; nhãn hiển thị, SD-13)
Kiểm tra: smoke_test **114/114** (103 + L1–L11) và K1–K6 6/6, trên SQLite và PostgreSQL 18; `review_tests` không đổi (SQLite 6 / 48, PostgreSQL 6 / 57, 0 chưa xử lý) — log ở `db/logs/`. Bảng không đổi; thêm 1 view, 1 trigger.
### Thay đổi thiết kế
- **Việc 0 · Đổi tên loại sự kiện gộp:** `lot_event.event_type` / `evidence_requirement.lot_event_type` `aggregation` → `commingling`; `lot.lot_type` `aggregated` → `commingled`. Theo GS1 EPCIS, trộn hạt nhiều hộ không tách lại được là TransformationEvent; AggregationEvent là đóng đơn vị con vào đơn vị cha mà con vẫn giữ mã (để dành tên `aggregation` cho nghiệp vụ đóng thùng). Sửa `schema.sql`, `gen_triggers.py`, `gen_views.py`, `seed_me.sql`, `smoke_test.py`, `review_tests.py`; mã đối tượng (`ev_gop`, `e_gop`, `er_gop_weigh`) giữ nguyên. Không thêm ca kiểm thử; mọi bộ kiểm thử giữ nguyên kết quả. D1_D2 mục 5 thêm bảng ánh xạ EPCIS theo từng loại sự kiện; ghi chú có ngày dưới SD-11.
- **View `v_record_display_state`** (`gen_views.py`, cuối `views_<hệ>.sql`): ghép hai trục trạng thái thành đúng một trong 4 nhãn `rejected` / `incomplete` / `verified` / `self_declared`, cho cả hoạt động và sự kiện lô. Tên mới thay cho `v_activity_display_state` vì view phủ cả sự kiện lô. `not_required` xếp như `complete`. Kèm `public_level`, `verifier_role`, `verified_at` của kết luận đang hiệu lực; không có tên người, `agent_id`, ghi chú. Kiểm: L1–L9.
- **Chữ nhãn** "Thiếu minh chứng" đổi thành "Thiếu bằng chứng" cho khớp outline báo cáo (15/12). Chữ nhãn chỉ nằm trong view này; L10 tìm 4 chữ nhãn trong chuỗi SQL ở `gen_views.py`, `schema.sql` (và `apps/`, `packages/`, `tools/` khi có) để chắc không chỗ nào viết cứng.
- **Trigger `trg_agent_role_guard`**: không đổi `agent.role` khi agent đã xác minh ít nhất một bản ghi, vì vai trò hiện trên trang QR. Các cột khác vẫn sửa được. Kiểm: L11.
- Fixture `smoke_test.py` thêm loại hoạt động `FIELD_NOTE` (`public_level = 'private'`) để kiểm L7.
- Tài liệu: D1_D2 6A.2, 6A.3, mục 7, mục 8 dòng 13; ghi chú có ngày dưới SD-13, SD-14 (không đổi nội dung quyết định); `plan.md`, `qr_sequence.mmd` đổi tên view.
### Hoãn / giới hạn
- Việc 2–8 của plan v0.5.2 chưa làm (chia phạm vi ĐACN / ĐATN ngày 15/12).

## [v0.5.1] — 2026-11-28 — nhóm chốt sổ quyết định SD-01…SD-18; ghi nhận họp với thầy (QR bắt buộc)
Kiểm tra: smoke_test **103/103** (87 + W1–W16) và K1–K6 6/6, trên SQLite và PostgreSQL 18; `review_tests` 0 phát hiện chưa xử lý (6 giới hạn đã ghi: SQLite 6 / 48, PostgreSQL 6 / 57) — log ở `db/logs/`. Bảng không đổi; thêm 4 trigger; `v_lot_timeline` chuyển sang `views_<hệ>.sql` và thêm cột `kind_rank`.
### Sửa lỗi
- K6 trước đây có hai bản: `F15` (hộ E, chỉ tới lô thu hoạch) và hộ D trong `run_scenarios.py`. Chốt **hộ D là bằng chứng K6 duy nhất**; `F15` giữ làm hồi quy cấu hình.
- `smoke_test.py postgres` không chạy được trên Windows (`pg_load.sh` dùng đường dẫn Linux). Thay bằng `db/dbtools.py`: kết nối qua `psql`, cấu hình ở `db/.env` (mẫu `.env.example`), database kiểm thử `*_test` bị xóa và tạo lại mỗi lần chạy. `F15` không còn dùng `sqlite_master`.
- Log chuyển hướng bằng PowerShell bị lỗi font (UTF-16 / sai bảng mã). Thêm `--log <file>`: script tự ghi UTF-8.
- `review/review_tests.py pg` cũng chuyển sang `dbtools.py` → chạy được trên Windows. Xóa `db/pg_load.sh` (chỉ chạy Linux, không còn nơi dùng) và `db/test_seeds.py` (11 kiểm tra đều đã có trong K1, K3, K6 và `smoke_test`). Phần SQLite giữ nguyên 14 phát hiện / 38 ca như trước khi sửa.
- Nhóm ca thử mới của bên đánh giá trên v0.5 (trước ghi N1–N13, trùng mã N1–N30 của `smoke_test` mà E4 dẫn) đổi thành **RV1–RV13**; script in riêng các phát hiện đã ghi giới hạn. Chi tiết từng mã: `D1_D2_schema_design.md` mục 0a.
- **[Cao, QR] RV7** — thêm đầu vào vào sự kiện đóng chai sau khi QR lưu hành → đầu vào phải ghi cùng ngày ghi sự kiện, bổ sung sau chỉ khi đang bị từ chối. (W9)
- **[Cao, QR] RV12** — sửa thông tin hộ / lô đất đã sinh lô → khóa khi đã có lô thu hoạch. (W12–W14)
- **[Cao, QR] RV13** — `lot_created` theo giờ nạp → theo thời điểm nghiệp vụ; thêm `kind_rank`. (W15, W16, V6)
- **[Cao] RV1, RV2** — thêm cấu hình vào crop profile đang dùng đổi kết luận hồi tố → chặn, buộc tạo phiên bản mới. (W1–W3)
- **[TB] RV3** chu kỳ đã đóng nhận ngày làm sau ngày đóng → chặn (W4, W5) · **RV4** đóng chu kỳ chỉ xét bản ghi hiện hành (W6) · **RV6** sự kiện bị từ chối được bổ sung đầu vào (W7, W8) · **RV11** lần ghi thứ 2 của hoạt động bắt buộc thiếu ảnh làm chu kỳ chưa đủ (W11).
- **[Thấp] RV10** — sha256 khác hoa/thường → đếm theo `LOWER(sha256)`. (W10)
- Fixture: N17, C13 (`smoke_test`) và nhóm G (`review_tests`) tạo cấu hình trước khi có chu kỳ (khóa RV1/RV2); V6 sắp theo `at, kind_rank`.
- **P8 (PostgreSQL, lộ ra khi chạy được `review_tests.py pg`):** `v_lot_timeline` lọc số đo IoT theo khoảng chu kỳ bằng cách so chuỗi (`SUBSTR(CAST(observed_at AS TEXT),1,10)` với `CAST(started_at AS TEXT)`). Phiên có `DateStyle = 'SQL, DMY'` cho chuỗi dạng `28/11/2026` → mất số đo (ISO: `o_close,o_in`; DMY: chỉ `o_close`). Sửa: chuyển view từ `schema.sql` sang `gen_views.py`, so bằng kiểu ngày (`date(...)` ở SQLite, `::date` ở PostgreSQL). Tổng số view vẫn 17. Sau sửa P8: `review_tests.py pg` 14 phát hiện / 47 ca đứng vững; sau sửa nhóm RV: 4 / 57 (SQLite 4 / 48), 4 phát hiện còn lại đều là giới hạn đã ghi.
### Thay đổi thiết kế
- `run_scenarios.py` là bản chính cho K1–K6, chạy được SQLite và PostgreSQL (`--pg`). Kiểm tra "UPDATE bị chặn" ở K5 giờ đòi đúng thông báo của trigger chỉ-ghi-thêm.
- `D1_D2_schema_design.md`: thêm 6A (độ đầy đủ 4 cấp — SD-07; nhãn hiển thị — SD-13; "bị từ chối" trên QR — SD-12; rút lại liên kết — SD-10; dịch vụ trung tâm — SD-06), 6B danh sách API A1–A7 + mã lỗi, 6C sơ đồ tuần tự quét QR (`docs/diagrams/qr_sequence.mmd`), 6D điều kiện nghiệm thu trang QR. Mục 6 bỏ "11 bước" khỏi tiêu chí O1 (SD-02).
- SD-14 chốt: trang QR là điều kiện nghiệm thu (họp với thầy; mô tả đề tài #6).
- **Căn cứ thiết kế (review PR v0.5.1, Duy Quý):** `D1_D2_schema_design.md` mục 3 ghi lại căn cứ của R1–R15 theo 3 loại: đặc tả đồ án / suy luận của nhóm từ đặc tả / S1. Thêm mục 3A liệt kê các điểm chỉ có căn cứ suy luận: R9 (công khai đến cấp xã), R12 (chứng nhận), R11 (cách ly theo cây), 6D (tóm tắt trước, ~30 giây, tỉnh/xã) — giữ thiết kế, ghi "cần trao đổi".
### Hoãn / giới hạn
- `v_activity_display_state` (SD-13) và `evidence_link_retraction` (SD-10): mới thiết kế, cài đặt ngay sau 29/11, trước trang QR.
- `docs/diagrams/qr_sequence.png` chưa xuất (máy chưa có `mmdc`); GitHub hiển thị khối Mermaid trong D1_D2 mục 6C.
- Ghi giới hạn (D1_D2 mục 8): RV5 đóng nhầm ngày (dòng 7b); RV8 nạp lại dữ liệu trùng trên SQLite (dòng 16); đầu vào ghi SAI cần `lot_supersession` (dòng 17); đính chính thông tin hộ / lô đất (dòng 18); `recorded_at` do client gửi (dòng 19; nói rõ là ghi lùi ngày thì vượt được quy tắc RV7).
- **Nhóm tự phát hiện (28/11), ghi giới hạn, sửa cùng đợt trang QR:** **[Cao, QR] RV14**: thêm yêu cầu minh chứng theo loại sự kiện lô làm chai đã in QR đổi `complete` thành `incomplete`, do `f_config_in_use` chỉ khóa yêu cầu theo loại hoạt động (mục 8 dòng 7c, hướng sửa `valid_from`). **[TB] RV15**: thêm luật cách ly sau thu hoạch đổi kết luận PHI, không có dấu vết thời điểm thêm (dòng 20, hướng sửa `recorded_at` + cờ hiển thị). Có ca tái hiện trong `review/review_tests.py`.
- Đính chính: README mục 2 và bảng file ở D1_D2 còn ghi "87 kiểm tra" → 103.
### Còn mở
- Dung sai ngày `tolerance_days` (hỏi thầy / F&S).
- Mang đi trao đổi với thầy / F&S (D1_D2 mục 3A): mức công khai thông tin hộ trên QR; chứng nhận có thuộc ĐACN không; thứ tự hiển thị trang QR; có cần khảo sát người dùng không, làm ở ĐACN hay ĐATN.

---

## [v0.5] — 2026-11-25 — đánh giá độc lập vòng 4

Kiểm tra: **87/87** trên SQLite 3.53 và PostgreSQL 16 (57 cũ + 30 mới N1–N30).
Nguồn: agent đánh giá không tham gia thiết kế tự viết ~40 ca thử phá trên v0.4 → 30 phát hiện tái hiện được, 10 ca đứng vững.

### Sửa lỗi
- **[Cao] B1, B2** — sự kiện chưa ghi đầu vào làm lô hiện `fully_traced`. → Lô có sự kiện tạo ra nhưng không có `lot_input` = `untraceable`; `trace_state` thêm `untraceable`, `share_inconsistent`; `fully_traced` chỉ khi phần truy được = 100%. (N1, N2)
- **[Cao] C1** — sự kiện gộp ghi đầu ra là lô thu hoạch → tỷ trọng 200%. → Trigger kiểm loại lô đầu ra khớp loại sự kiện; cảnh báo `lot_type_mismatch`, `share_sum_mismatch` cho dữ liệu cũ. (N3)
- **[Cao] D2–D4** — SQLite `INSERT OR REPLACE` vượt cơ chế chỉ ghi thêm. → Trigger BEFORE INSERT chặn trùng khóa chính/khóa duy nhất trên mọi bảng chỉ ghi thêm; PostgreSQL thêm BEFORE TRUNCATE. (N4–N6)
- **[Cao] E1, E2, E4** — sửa `closed_at` biến "thiếu" thành "chưa đến hạn"; mở lại chu kỳ; đổi `cycle_id`. → `closed_at` chỉ NULL → ngày, một lần, không trước hoạt động cuối; chu kỳ đã đóng không bao giờ `not_due`; khóa `cycle_id`. (N7–N11)
- **[TB] F1** — hoạt động có điều kiện thiếu minh chứng không ảnh hưởng chu kỳ. → `n_other_problem`. (N12)
- **[TB] I1–I4** — sửa cấu hình/lô đất/chủ hộ đổi kết luận lịch sử. → 5 bảng cấu hình chỉ ghi thêm; khóa `plot.farm_id`, `plot.code`, `farm.owner_agent_id`. (N13–N16)
- **[TB] J1** — một file tải 2 lần tính 2 minh chứng. → Đếm theo `sha256`. (N17)
- **[TB] K1, K2** — dùng quá khối lượng; sai thứ tự thời gian. → Cảnh báo `over_consumption`, `event_time_order`. (N18, N19)
- **[TB] K3** — thêm đầu vào hồi tố đổi tỷ trọng QR đã in. → `lot_input.recorded_by/recorded_at`; chặn khi lô ra đã dùng tiếp hoặc sự kiện đã xác minh. (N20, N21)
- **[Thấp] L1** số bản nhảy cóc (N22) · **L2** hoạt động trước ngày bắt đầu chu kỳ → cảnh báo mềm (N23) · **L3** `import` bắt buộc `external_ref` (N24).
- **[Thấp] H2–H4** — `undetermined_share`, `no_source_event`, `not_required`. (N25–N27)
- **[Thấp] G1, G3, G5, G8** — timeline thêm sửa/xác minh bản ghi lô, số đo trong ngày đóng, nhãn "bản ghi cũ". (N28–N30)

### Thay đổi thiết kế
- Trigger và view theo hệ **sinh tự động** (`gen_triggers.py`, `gen_views.py`) để SQLite và PostgreSQL không lệch.
- `v_integrity_issues` chuyển từ `schema.sql` sang `views_<hệ>.sql` (cần so ngày).
- Cấu hình (crop profile, giai đoạn, loại hoạt động, yêu cầu minh chứng, luật cách ly) chỉ ghi thêm: đổi quy trình = phiên bản crop profile mới.
- Bộ kiểm tra: kỳ vọng "unique" chấp nhận thông báo `trùng khóa` của trigger chặn ghi đè.

### Hoãn / giới hạn
- G2 chu kỳ thu hoạch nhiều đợt; G4 hai chu kỳ chồng nhau trên một lô đất → ĐATN.
- Đóng chu kỳ nhầm ngày chưa có cách đính chính; yêu cầu minh chứng theo loại sự kiện lô chưa có hiệu lực theo ngày.
- Hiệu năng: view tính cho mọi lô (`v_lot_status` ~1,5 s ở 2.000 lô theo số đo trên v0.4) → trang QR cần truy vấn tham số hóa.

### Còn mở
- Đối chiếu nhãn thuốc thật cho luật cách ly (đang `is_assumption = 1`).
- Hỏi thầy: dung sai ngày (`tolerance_days`); có hiện "bị từ chối" trên trang QR không.

---

## [v0.4] — 2026-11-25 — đánh giá vòng 3 (điểm 3.1–3.6)

Kiểm tra: **57/57** trên SQLite và PostgreSQL (thêm V1–V11, C14–C20).

### Sửa lỗi
- **3.1** trạng thái QR bỏ qua minh chứng khâu sau thu hoạch → `v_lot_ancestors`, `v_lot_chain_events`; `v_lot_status` thêm `chain_evidence_state`. (V1–V4)
- **3.2a** `anchor_date` sửa lặng lẽ → bảng `cycle_anchor` chỉ ghi thêm, bản ≥ 2 bắt buộc lý do; `cultivation_cycle` chỉ cho UPDATE `closed_at`, chặn DELETE. (V10, C14–C16, C20)
- **3.2b** `created_by`/`created_at` cho các bảng còn sửa được. **3.2c** `source_channel` + `external_ref`, UNIQUE chống nạp trùng. (V8, C17, C18)
- **Nhóm tự phát hiện:** dời mốc gieo mà chu kỳ vẫn `complete` → `on_schedule_ratio` tách khỏi `cycle_state` (V9, V10); bộ kiểm tra có thể đạt giả → `blocked()` bắt buộc khớp loại lỗi (C19).

### Thay đổi thiết kế
- Bảng `season` (vụ là thực thể). (V7)
- `v_lot_timeline` — digital timeline hợp nhất mốc chu kỳ, hoạt động, số đo, sự kiện lô, xác minh. (V5, V6)
- Điểm 3.5 (sửa bản ghi làm "mất" minh chứng) giữ nguyên là chủ đích; 3.6a `conditional` đã có logic.

### Hoãn / giới hạn
- 3.6b, c: minh chứng cảm biến theo khoảng thời gian, thiết bị đa đại lượng → ĐATN.

---

## [v0.3] — 2026-11-25 — đánh giá vòng 2 · commit đầu tiên `bf7b0a8`

Kiểm tra: **39/39** trên SQLite và PostgreSQL.

### Sửa lỗi (5/5 lỗi bên đánh giá tái hiện được)
- Nguồn không truy được bị bỏ im lặng → `source_status` + `untraceable_share`. (R1, R1b)
- Dữ liệu có vòng làm treo truy vấn → trigger chặn vòng khi ghi. (R2)
- Một file liên kết 2 lần được đếm 2 → `COUNT(DISTINCT)` + UNIQUE theo đích. (R3)
- "Đã xác minh" che "thiếu minh chứng" → tách `evidence_completeness` / `verification_state`. (R4)
- Từ chối rồi đạt → chuỗi thay thế, mỗi đối tượng một kết luận hiệu lực (QĐ6). (R5a, R5b)
- Một hoạt động thu hoạch sinh 2 lô; hai sự kiện cùng tạo một lô. (D1–D3)

### Thay đổi thiết kế
- Xác minh gắn được bản ghi hoạt động / bản ghi lô / sự kiện lô; yêu cầu minh chứng cho cả loại sự kiện lô.
- `v_cycle_expected`, `v_cycle_completeness`, `v_lot_destinations`, `v_integrity_issues`; trigger chỉ ghi thêm trên 11 bảng.
- `material_crop_rule` (cách ly theo cây trồng); nguồn luật + cờ giả định; hai vai người làm / người ghi; số đo lưu vị trí lúc đo; danh mục đơn vị; index.
- Class diagram sinh tự động từ SQL (`gen_diagram.py`).
- Không theo đề xuất "trạng thái mâu thuẫn" của bên đánh giá (thay bằng chuỗi thay thế).

---

## [v0.2] — trước 2026-11-25 — đánh giá vòng 1

Đối chiếu nhận xét của bên đánh giá 1 với hướng thiết kế sau buổi thầy chốt scope; sửa toàn bộ các điểm đúng. Thiết kế cũ của nhóm (trước khi align với lab của thầy) không đưa vào — được phân tích riêng.
Chi tiết từng điểm: xem lịch sử ở `D1_D2_schema_design.md` mục 4 (các dòng "Loại: … (v0.2)").

## [v0.1] — trước 2026-11-25 — thiết kế ban đầu

Canonical data model đầu tiên theo đề tài #6, scope cây mè: crop profile là dữ liệu (`crop_profile → stage → activity_type → evidence_requirement`), bản ghi chỉ ghi thêm, minh chứng + xác minh, đồ thị lô kiểu EPCIS (Aggregation/Transformation), ánh xạ W3C PROV-O. Kèm UML class diagram.
