# Ngôn ngữ hình ảnh trang QR: "Dòng truy xuất"

> Duyệt 28/12/2026 (bản mẫu E, sau các bản A–D bị loại). Thay mục 6 "Hồ sơ xanh nông trại" của `docs/plan_fe_qr.md`.
> Quy tắc không đổi theo thiết kế (nhãn, dữ liệu, kỹ thuật) ở `UI_GUIDELINES.md`.
> Token nằm ở `packages/ui/src/tokens.css`; file này giải thích vì sao và dùng thế nào.

## 1. Hướng

Ứng dụng tiêu dùng hiện đại, chút chất thương hiệu thực phẩm cao cấp ở mức nhẹ. Đặt sự minh bạch, bằng chứng và độ rõ của thông tin lên trên trang trí.

Người xem cầm sản phẩm trong tay, quét mã, cần biết trong 10–30 giây: sản phẩm từ đâu, dữ liệu tin được tới đâu. Giọng trung thực, bình tĩnh.

**Tham khảo (chỉ học cách làm, không chép):**
- Yuka (màn kết quả): một câu trả lời rõ ở đầu, chi tiết bên dưới.
- Provenance: bằng chứng gắn với từng tuyên bố.
- Graza, Brightland: màu đất ấm, chữ tự tin, nhiều khoảng trắng.
- Terra Delyssa, Wholechain: tra theo mã lô, hành trình theo thời gian.

**Đã thử và loại:** nền kem + chữ có chân (A); thẻ trắng trên nền xanh xám, thanh tiến độ mảnh, giống bản cũ (D); hình dòng chảy gộp nhánh kiểu sankey cho phần gộp lô (C, E bản đầu), vì trông như đồ họa trang trí.

## 2. Thứ bậc: mỗi màn một chỗ nhìn trước

Người dùng phản hồi bản E đầu khó tập trung vì mọi thứ cùng một mức. Quy tắc:

| Mức | Là gì | Cách làm nổi |
|---|---|---|
| 1 | Câu trả lời chính của màn | Khối tô nền `--panel`, bo 20 px; chữ lớn nhất sau tên sản phẩm. **Chỉ một khối mỗi màn.** |
| 2 | Bằng chứng: thanh tỷ lệ nguồn, các khâu, danh sách nguồn | Tiêu đề 20–26 px đậm 800; thanh tỷ lệ cao 36–56 px; hàng ngăn bằng đường kẻ mảnh |
| 3 | Giải thích, ghi chú, chân trang | Chữ 13–14 px màu `--ink-3`; giải thích nhãn thu gọn sẵn; mỗi phần nhiều nhất một dòng ghi chú |

Mức 1 của từng màn:
- **Tóm tắt:** câu kết luận bằng lời thường (ghép từ ba tỷ lệ, `format/summary.ts`) và các tỷ lệ cỡ 36–56 px.
- **Nguồn:** tiêu đề nguồn gốc và thanh tỷ lệ lớn.
- **Nhật ký:** không có khối tô nền; dòng thời gian là nội dung chính.
- **Trang chủ:** ô tra cứu mã lô.
- **Mã QR mẫu** (chỉ khi chạy dữ liệu mẫu): các mã QR; không có khối tô nền.

Không làm: thẻ cho từng mục, thẻ lồng thẻ, bóng đổ, gradient, nhiều khối cùng tô nền.

## 3. Màu

Nền trắng. Màu chỉ dùng khi mang nghĩa.

| Vai trò | Token | Giá trị | Dùng cho |
|---|---|---|---|
| Nền | `--bg` | `#ffffff` | Toàn trang |
| Khối trả lời | `--panel` | `#f3f5f1` | Mức 1, một chỗ mỗi màn |
| Đường kẻ | `--line`, `--line-panel` | `#e3e6e0`, `#d8ddd5` | Ngăn hàng; loại thứ hai đặt trên `--panel` |
| Chữ | `--ink`, `--ink-2`, `--ink-3` | `#1c231f`, `#4b5650`, `#5f6963` | Chính, phụ, chú thích (đều ≥ 4,5:1 trên nền và khối trả lời) |
| Xanh rừng | `--forest` | `#244b3a` | Thương hiệu, tab đang chọn, nút chính, liên kết hành động, viền focus |
| Vàng nâu | `--src-1..4` | `#8a6224` → `#ecdcb8` | Chỉ cho các nguồn trên thanh tỷ lệ, đậm → nhạt theo phần góp. Chữ trắng trên nguồn 1, chữ đậm trên 2–4 |
| Không rõ nguồn | vạch chéo | `--sunk` / `--bg` | Đoạn không truy được |
| Bốn tông trạng thái | `--positive`, `--neutral`, `--caution`, `--negative` (+ `-bg`) | `#176548`, `#4f5d68`, `#8c5a13`, `#a43f36` | Chỉ nhãn và trạng thái, luôn kèm icon |

## 4. Chữ

Một họ chữ: **Manrope** (OFL, tự đóng gói, font biến thiên 400–800, có tập tiếng Việt). Không phối thêm chữ có chân.

| Vai trò | Token | Cỡ (320 → 1280 px) | Độ đậm |
|---|---|---|---|
| Tên sản phẩm | `--fs-h1` | 32 → 48 | 800, giãn chữ −0,035em |
| Con số chính | `--fs-num` | 36 → 56 | 800, −0,04em, chữ số đều bề rộng |
| Tiêu đề phần | `--fs-h2` | 20 → 26 | 800 |
| Câu kết luận | `--fs-lead` | 17 → 21 | 600 |
| Tiêu đề nhỏ | `--fs-h3` | 16 → 18 | 800 |
| Nội dung | `--fs-body` | 15 → 16 | 400, cao dòng 1,55 |
| Chú thích, ngày | `--fs-cap` | 13 → 14 | 400–700 |

Chữ số đều bề rộng (`.t-num`) chỉ dùng cho con số cần thẳng cột (tỷ lệ, số đếm); ngày tháng trong câu dùng chữ số thường. Không viết hoa toàn bộ cho nhãn; không nhãn nhỏ phía trên tiêu đề; không ghép chuỗi bằng dấu chấm giữa; không gắn "→" sau chữ liên kết.

## 5. Bố cục

Khung rộng tối đa 72,5rem, lề `--gutter` (16 → 32 px). Mọi thứ căn trái.

```
┌ đầu trang: TerraTrace ............ [tra mã lô] Tra cứu  Giới thiệu ┐
  Mã lô QR-80
  Tên sản phẩm (to nhất)
  Quy cách, lô gồm N sản phẩm
  ⌖ N nơi trồng ở …     ▭ Gieo …, đóng gói … (… ngày)
  Tóm tắt  Nguồn (3)  Nhật ký (18)          ← dính đầu màn khi cuộn
┌ khối trả lời ─────────────────────────────────────────────────────┐
│ Câu kết luận (5 phần)      │ 100%       │ 40%          │ 0%        │
│                            │ Biết nguồn │ Đủ bằng chứng│ Xác minh…│
└─────────────────────────────────────────────────────────────────┘
  Từ nơi trồng đến sản phẩm
  Nguyên liệu đến từ N nơi trồng (5)   │ Sau thu hoạch (7)
  [▇▇▇▇ 40% ▇▇▇ 35% ▇▇ 25%]            │ ● Gộp lô ............ [nhãn]
  Nơi trồng 1 ........... 40%          │ ○ Vận chuyển ........ [nhãn]
  Xem từng nơi trồng                    │ Xem cả nhật ký
  ▸ Các nhãn nghĩa là gì
```

- Khối trả lời: hẹp thì câu kết luận ở trên, mỗi tỷ lệ một hàng (tên và giải thích bên trái, số bên phải); từ 40rem chỗ trống thì các tỷ lệ đứng thành cột; từ 64rem thì câu kết luận và các tỷ lệ chia 5/7.
- Hai cột "Từ nơi trồng đến sản phẩm" dùng `flex-wrap` tỷ lệ 5/7, tự xuống hàng khi hẹp.
- Các khâu: nhãn nằm dưới tên khi hẹp, dồn thành một cột bên phải khi khối rộng từ 30rem.
- Nhật ký: ngày nằm trên khi hẹp, thành cột trái 8,5rem khi khối rộng từ 40rem.
- Đầu trang: khi chạy dữ liệu mẫu có thêm mục "Mã QR mẫu" giữa hai mục; ẩn khi đầu trang hẹp hơn 30rem (vẫn có ở chân trang).

## 6. Thành phần

| Thành phần | Hình dáng |
|---|---|
| Nhãn (`Badge`) | Viên thuốc nền tông nhạt, icon 15 px + chữ đậm 700. Chỉ dùng cho bốn nhãn |
| Tình trạng nguồn, chuỗi | Một dòng chữ thường kèm icon màu tông; không viên thuốc (UI_GUIDELINES D5). "Đủ ảnh, phiếu" dùng icon tờ phiếu (`doc`); dấu tích (`check`) chỉ dành cho nhãn đã xác minh, để không lẫn đủ hồ sơ với đã được kiểm tra |
| Thanh tỷ lệ | Các đoạn bo 8 px, cách nhau 3 px, ghi % khi đoạn ≥ 12% |
| Danh sách | Hàng ngăn bằng đường kẻ, ô màu 12 px gắn với thanh tỷ lệ |
| Tab | Gạch chân 2 px xanh rừng, số đếm trong viên nhỏ |
| Phần mở rộng | `<details>` có mũi tên xoay; đường kẻ trên và dưới |
| Nút | Cao 48 px, bo 8 px; nút chính xanh rừng, nút phụ viền |
| Ô nhập | Cao 48 px, viền `--line-strong` (≥ 3:1), chữ ≥ 16 px để iOS không tự phóng to |
| Mã QR (`QrCode`) | SVG màu `--ink` trên nền trắng, rộng tối đa 18rem, căn trái thẳng hàng với chữ. Không vẽ viền trong SVG; vùng trắng 4 ô theo chuẩn QR lấy bằng khoảng cách. Mã chữ đậm ngay dưới |

**Chuyển động:** chỉ khi người dùng bấm (mũi tên phần mở rộng xoay, đổi màu khi rê chuột); khối chờ nhấp nháy khi đang tải. Không hiệu ứng tự chạy khi mở trang.
