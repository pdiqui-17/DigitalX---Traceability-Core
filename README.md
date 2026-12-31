# Traceability Core — chuỗi mè → dầu mè

Đồ án chuyên ngành · Đề tài #6 *Agricultural Digital Thread & Evidence-aware Traceability*

Lõi dữ liệu truy xuất **có minh chứng** cho chuỗi mè → dầu mè: truy ngược từ mã QR trên chai dầu về từng hoạt động canh tác, kèm trạng thái minh chứng và xác minh của từng hoạt động. Thiết kế dùng chung cho mọi cây trồng; cây cụ thể chỉ là cấu hình (crop profile).

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `db/` | Schema SQL (SQLite + PostgreSQL), trigger, view, bộ kiểm tra, sinh sơ đồ |
| `docs/` | Thiết kế schema (`D1_D2_schema_design.md`), nhật ký thay đổi (`CHANGELOG.md`), khảo sát giải pháp (`S1_khao_sat_giai_phap.md`), kế hoạch (`plan.md`), luồng test K6 (`K6_lac_test_flow.md`) |
| `docs/diagrams/` | UML class diagram: `class_diagram.svg` (bản chính, cập nhật tay) và `class_diagram.mmd` (sinh tự động từ `db/schema.sql` để đối chiếu) |
| `apps/qr-web/` | Website công khai TerraTrace (Vite + TypeScript + Preact): trang chủ tra cứu, ba màn của một lô (tóm tắt, nguồn, nhật ký), trang giới thiệu |
| `packages/ui/` | Token thiết kế, font tự đóng gói, component dùng chung |
| `packages/contracts/` | Kiểu dữ liệu các phản hồi mà trang QR nhận |
| `tools/` | Script hỗ trợ: `make_mocks.py` sinh dữ liệu mẫu cho trang QR từ view của lõi; `make_codes.py` sinh mã QR để in |

## Chạy kiểm tra

### 1. Demo kịch bản K1–K6 (dễ đọc, dùng để trình bày)

Đây là **bản chính cho K1–K6** (minh chứng E3, E4 trên Evidence Board).

```bash
cd db
python run_scenarios.py lac        # K1–K6 trên SQLite (mè + lạc đầu-cuối)
python run_scenarios.py lac --pg   # K1–K6 trên PostgreSQL (xem mục "Cấu hình PostgreSQL")
python run_scenarios.py lac --raw  # kèm câu SQL và dữ liệu thô (raw rows) DB trả về
python run_scenarios.py            # chỉ mè: K1–K5
```

Output in ra bảng có ✅/❌. Dùng `--raw` để xem nguyên văn câu SQL và từng dòng dữ liệu thật do DB trả về.  
Xem giải thích luồng K6 tại [`docs/K6_lac_test_flow.md`](docs/K6_lac_test_flow.md).

### 2. Bộ kiểm tra hồi quy đầy đủ (116 kiểm tra)

```bash
cd db
python smoke_test.py sqlite      # SQLite ≥ 3.35, không cần cài thêm
python smoke_test.py postgres    # PostgreSQL (xem mục "Cấu hình PostgreSQL")
```

Mỗi dòng in `[ĐẠT]` hoặc `[LỖI]` kèm chi tiết. Dòng cuối tổng kết `x/116 đạt`. Bộ này giữ các kiểm tra mà sổ quyết định trích dẫn cho tiêu chí O1/O2 (F1–F7, R1, R4, N1, N2, N9, N17, V9, V10, C1, C6…).

### 3. Xem trực tiếp dữ liệu thô từ SQLite CLI (100% không qua Python)

```bash
cd db
sqlite3 :memory: ".read inspect_raw.sql"
```

Chạy thẳng các truy vấn `SELECT` trên toàn bộ view cốt lõi (`v_lot_sources`, `v_lot_status`, `v_cycle_completeness`, `v_cycle_expected`, `v_activity_status`, `v_phi_violations`, `v_integrity_issues`, `v_lot_timeline`) để tự đối chiếu kết quả thật từ engine DB.

### Cấu hình PostgreSQL

1. Copy `db/.env.example` thành `db/.env` và điền `PGPASSWORD` (cùng `PGHOST`, `PGPORT`, `PGUSER` nếu khác mặc định). `db/.env` không được commit.
2. `PGDATABASE` (mặc định `traceability_test`) **bị xóa và tạo lại mỗi lần chạy**, nên tên bắt buộc kết thúc bằng `_test`.
3. Kiểm tra kết nối: `python dbtools.py` → `PostgreSQL OK (...): 27 bảng, 17 view, 31 trigger`.

Chỉ cần `psql` (cài cùng PostgreSQL), không cần thư viện Python nào. Ca phản biện độc lập cũng chạy được trên PostgreSQL: `python ../review/review_tests.py pg` (dùng chung `db/.env`).

### Lưu kết quả ra file

Dùng `--log`: script tự ghi file UTF-8, nên không bị lỗi font như khi dùng `>` hoặc `Out-File` trong PowerShell.

```bash
cd db
python run_scenarios.py lac --log logs/k1_k6_sqlite.txt
python run_scenarios.py lac --pg --log logs/k1_k6_postgres.txt
python smoke_test.py sqlite --log logs/smoke_sqlite.txt
python smoke_test.py postgres --log logs/smoke_postgres.txt
python ../review/review_tests.py --log logs/review_sqlite.txt
python ../review/review_tests.py pg --log logs/review_postgres.txt
```

Kết quả hiện tại (30/12/2026), log ở [`db/logs/`](db/logs/):

| Bộ | SQLite | PostgreSQL 18 |
|---|---|---|
| Kịch bản K1–K6 (`run_scenarios.py lac`) | 6/6 | 6/6 |
| Hồi quy (`smoke_test.py`) | 116/116 | 116/116 |
| Ca phản biện độc lập (`review/review_tests.py [pg]`) — phát hiện / đứng vững | 6 / 48 | 6 / 57 (thêm 9 ca trigger PG) |

6 phát hiện còn lại của bộ phản biện (G2, G4, RV5, RV8; RV14, RV15 do nhóm tự phát hiện) là giới hạn đã ghi trong `docs/D1_D2_schema_design.md` mục 8; script in riêng chúng ở dòng "Đã ghi giới hạn".

## Chạy trang QR (giao diện)

Cần Node.js 22 trở lên. Chạy ở thư mục gốc của repo. Trang hiện chạy trên **dữ liệu mẫu** sinh từ view của lõi, chưa có backend.

```bash
npm install          # lần đầu: cài thư viện cho cả apps/ và packages/
npm run dev          # khi đang code, tự tải lại: http://localhost:5173
npm run build        # build bản chạy thật vào apps/qr-web/dist/
npm run preview      # chạy bản build: http://localhost:8000
```

Các đường dẫn để thử:

| Đường dẫn | Màn |
|---|---|
| `/` | Trang chủ, nhập mã lô để tra cứu |
| `/q/QR-80`, `/q/QR-80/nguon`, `/q/QR-80/nhat-ky` | Ba màn của một lô; lô mẫu khác: `QR-250`, `QR-LAC-200` |
| `/q/QR-80?mock=k4` | Bộ kiểm thử: có một việc bị từ chối |
| `/q/QR-T1?mock=untraceable` | Bộ kiểm thử: 60% nguyên liệu không rõ nguồn |
| thêm `?mock=busy`, `?mock=offline`, `?mock=slow` | Giả lập hệ thống bận, mất kết nối, tải chậm |
| `/gioi-thieu` | Trang giới thiệu |
| `/ma-qr` | Mã QR của các lô mẫu để quét thử (chỉ khi chạy dữ liệu mẫu); mở bằng địa chỉ IP của máy để điện thoại vào được |

Lệnh khác:

```bash
npm run typecheck                         # kiểm tra kiểu TypeScript
npm run mocks                             # sinh lại dữ liệu mẫu (chạy mỗi khi seed hoặc view đổi)
npm run screenshots -w @trace/qr-web      # chụp 37 màn từ 320 đến 1440 px vào apps/qr-web/screenshots/
python tools/make_codes.py --lan         # sinh mã QR trỏ tới IP của máy này, cổng 8000, vào tools/out/qr/
```

`make_codes.py` cần gói `qrcode` (`python -m pip install qrcode`). Mở `tools/out/qr/in.html` để in, giữ tỉ lệ 100%. Điện thoại quét mã mở trang trên máy đang chạy `npm run preview`. Khi triển khai thật, thay `--lan` bằng `--base https://<tên miền>`; mã đã in thì không sửa được, nên mã cho sản phẩm thật chỉ in khi tên miền đã cố định.

`screenshots` cần đang chạy `npm run preview` và có Microsoft Edge (đổi trình duyệt bằng biến `QR_BROWSER`). Ảnh chụp không đưa vào git.

Ảnh sản phẩm và ảnh bằng chứng trong dữ liệu mẫu là ảnh minh họa lấy từ Wikimedia Commons, đã thu nhỏ (`apps/qr-web/public/anh-mau/`). Tác giả và giấy phép (CC BY, CC BY-SA, CC0) của từng ảnh ghi ở `tools/mock_media.json` và ở trang Giới thiệu khi chạy dữ liệu mẫu.

Kiểm tra L10 trong `smoke_test.py` quét cả `apps/`, `packages/`, `tools/`: bốn chữ nhãn không được viết cứng trong code giao diện, chỉ được lấy từ dữ liệu.

## Thứ tự nạp schema

- SQLite: `schema.sql` → `triggers_sqlite.sql` → `views_sqlite.sql` (mỗi kết nối bật `PRAGMA foreign_keys = ON`)
- PostgreSQL: `schema.sql` → `triggers_postgres.sql` → `views_postgres.sql`

## Sau khi sửa schema

Trigger và view theo hệ được **sinh**, không sửa tay:

```bash
cd db
python3 gen_triggers.py              # → triggers_sqlite.sql, triggers_postgres.sql
python3 gen_views.py                 # → views_sqlite.sql, views_postgres.sql
python3 gen_diagram.py               # → docs/diagrams/class_diagram.mmd (bản đối chiếu)
# Sau đó cập nhật tay docs/diagrams/class_diagram.svg cho khớp với .mmd vừa sinh
```

## Trạng thái

Schema v0.5 (đã qua 4 vòng đánh giá, xem `docs/CHANGELOG.md`). K1–K6 đạt trên SQLite và PostgreSQL. Thiết kế API truy xuất và sơ đồ tuần tự quét QR: `docs/D1_D2_schema_design.md` mục 6B–6C. Giao diện trang QR đã chạy trên dữ liệu mẫu (17/12/2026, xem mục "Chạy trang QR"). Việc tiếp theo: sinh ảnh QR để in và quét bằng điện thoại, rồi bộ mock mè đủ 11 bước theo quy trình Bình Thuận. Quyết định phạm vi: `docs/Project_Scope_Decision.txt`; phân công: `docs/plan.md`.
