# Ngôn ngữ hình ảnh trang QR: "Tờ ghi chép"

> Duyệt 31/12/2026. Thay bản E "Dòng truy xuất" (duyệt 28/12/2026), giữ lại chữ Manrope, dải vàng nâu của các nguồn và header của bản E.
> Ý nền trang ngả màu và tờ trắng lấy từ bản Stitch "Graduation Project Web UI" (chỉ lấy cách làm khối nổi, không lấy nội dung).
> Chỉnh cùng ngày theo nhận xét của ChatGPT và Gemini: nền trang đậm hơn một chút, một kiểu dòng sổ cho cả màn Tóm tắt và màn Nhật ký, bằng chứng thành dòng chữ, màn Nguồn gộp một tờ, ô nhập và nút bo 8 px.
> Quy tắc không đổi theo thiết kế (nhãn, dữ liệu, kỹ thuật) ở `UI_GUIDELINES.md`.
> Token nằm ở `packages/ui/src/tokens.css`; file này giải thích vì sao và dùng thế nào.

## 1. Hướng

Ứng dụng tiêu dùng hiện đại, chút chất thương hiệu thực phẩm cao cấp ở mức nhẹ. Đặt sự minh bạch, bằng chứng và độ rõ của thông tin lên trên trang trí.

Người xem cầm sản phẩm trong tay, quét mã, cần biết trong 10–30 giây: sản phẩm từ đâu, dữ liệu tin được tới đâu. Giọng trung thực, bình tĩnh.

Nét riêng của trang là **dòng ghi chép**: mỗi bản ghi (một khâu, một việc trong nhật ký) là một dòng có cột ngày bên trái, nội dung ở giữa, nhãn ở cuối dòng, ngăn bằng đường kẻ mảnh. Các dòng nằm trong những tờ trắng đặt trên nền trang ngả màu, như tờ sổ trên mặt bàn.

**Tham khảo (chỉ học cách làm, không chép):**
- Yuka (màn kết quả): một câu trả lời rõ ở đầu, chi tiết bên dưới.
- Provenance: bằng chứng gắn với từng tuyên bố.
- Graza, Brightland: màu đất ấm, chữ tự tin, nhiều khoảng trắng.
- Terra Delyssa, Wholechain: tra theo mã lô, hành trình theo thời gian.
- Bản Stitch của nhóm: nền trang ngả màu, khối nội dung là tờ trắng có bóng nhẹ.

**Đã thử và loại:**
- Nền kem + chữ có chân (A).
- Thẻ trắng trên nền xanh xám, thanh tiến độ mảnh, giống bản cũ (D, 28/12). Bản hiện tại cũng dùng tờ trắng trên nền ngả màu nhưng khác D ở ba điểm: trong tờ là các dòng ghi chép có kẻ chứ không phải thẻ con, bo góc theo thứ bậc, không có thanh tiến độ trang trí.
- Hình dòng chảy gộp nhánh kiểu sankey cho phần gộp lô (C, E bản đầu), vì trông như đồ họa trang trí.
- Chữ Source Serif 4 + Source Sans 3 và dải xanh mực cho các nguồn (thử 31/12): giữ Manrope và vàng nâu.
- Từ bản Stitch, không lấy: khối đầu trang tô gradient có vòng tròn trang trí, tô màu số tỷ lệ theo mức (ngầm chấm điểm), nút và nhãn kiểu viên thuốc, nhãn chữ in hoa nhỏ phía trên tiêu đề, font và icon tải từ Google, và các nội dung không do lõi trả ra.
- Ô ảnh giữ chỗ xám cho bằng chứng (thử 31/12): dễ bị đọc thành ảnh thật hoặc ảnh lỗi. Chỉ vẽ ảnh khi có ảnh thật để xem; không có thì là dòng chữ loại file và ngày nộp.
- Từ nhận xét 31/12, không theo: nút "Xem bằng chứng" có viền (mỗi dòng sổ một nút viền làm trang rối), tô nền đỏ nhạt cho dòng bị từ chối (đã có nhãn đỏ đặc và vạch đỏ), kẻ dọc giữa câu kết luận và các tỷ lệ, đổi màu thanh nguồn, ghép "Yêu cầu · Đã nộp" bằng dấu chấm giữa.

## 2. Thứ bậc: nền trang, tờ, dòng

| Mức | Là gì | Cách làm nổi |
|---|---|---|
| Nền trang `--page` | Tên lô, thông tin lô, tab; tiêu đề phần; ghi chú nhỏ và ghi chú trung tính (như quyền riêng tư); giải thích nhãn; bộ lọc nhật ký; chân trang | Đứng trực tiếp trên nền, không đặt trong tờ |
| Tờ | Mỗi cụm nội dung một tờ (danh sách bên dưới) | Nền trắng, viền `--line-sheet`, bóng `--shadow-sheet`, bo 12 px, lề trong `--sheet-pad` (16 → 28 px) |
| Dòng | Từng bản ghi trong tờ | Đường kẻ mảnh `--line` ở giữa các dòng; dòng cuối không kẻ vì mép tờ đã ngăn (trừ khi còn liên kết bên dưới) |

Tờ của từng màn:
- **Tóm tắt:** tờ trả lời (câu kết luận, các tỷ lệ, ghi chú cách tính) là tờ đầu tiên và là chỗ nhìn trước; sau đó hai tờ "Nguyên liệu đến từ…" và "Sau thu hoạch".
- **Nguồn:** một tờ gồm tiêu đề nguồn gốc, thanh tỷ lệ lớn và danh sách nơi trồng ngay dưới (màu trên thanh và ô màu từng nơi trồng nằm cạnh nhau).
- **Nhật ký:** mỗi giai đoạn (Canh tác, Sau thu hoạch) một tờ.
- **Trang chủ:** tờ ô tra cứu, tờ danh sách lô mẫu. Các bước "Cách dùng" đứng trên nền trang.
- **Giới thiệu:** cả bài là một tờ; mục lục đứng trên nền trang.
- **Mã QR mẫu** (chỉ khi chạy dữ liệu mẫu): mỗi mã một tờ.

Chữ lớn nhất sau tên sản phẩm là các con số tỷ lệ (32–44 px), đặt cùng chân chữ với tên tỷ lệ; câu kết luận vẫn là chỗ đọc trước. Ghi chú chữ 13–14 px màu `--ink-3`, mỗi phần nhiều nhất một dòng ghi chú.

Không làm: thẻ lồng thẻ, thẻ con cho từng dòng, gradient, bóng đậm, khối tô màu thương hiệu làm điểm nhấn.

## 3. Màu

Màu chỉ dùng khi mang nghĩa. Xanh lá chỉ dành cho nhãn đã xác minh.

| Vai trò | Token | Giá trị | Dùng cho |
|---|---|---|---|
| Nền trang | `--page` | `#f1f0ea` | Toàn trang, ngả ấm nhẹ; đủ khác tờ trắng để còn thấy khi xem ngoài nắng |
| Tờ, header | `--bg` | `#ffffff` | Tờ nội dung, header |
| Viền, bóng tờ | `--line-sheet`, `--shadow-sheet` | `#dcdbd1`; hai lớp bóng độ đậm 4–5% | Mép tờ |
| Viền ô nhập | `--line-strong` | `#7f8882` | Ô nhập, ô chọn, vạch trái của ghi chú trung tính và phần bằng chứng (≥ 3:1 trên trắng và nền trang) |
| Đường kẻ dòng | `--line` | `#e3e6e0` | Ngăn các dòng trong tờ, dải tab |
| Chữ (mực) | `--ink`, `--ink-2`, `--ink-3` | `#1c231f`, `#4b5650`, `#5f6963` | Chính, phụ, chú thích (đều ≥ 4,5:1 trên trắng và nền trang) |
| Mực cho thao tác | `--ink`, `--ink-hover` | `#1c231f`, `#36403a` | Nút chính, liên kết hành động, gạch chân tab, viền focus, thanh mức độ |
| Thương hiệu | `--brand` | `#244b3a` | Chỉ chữ TerraTrace ở header và chân trang |
| Vàng nâu | `--src-1..4` | `#8a6224` → `#ecdcb8` | Chỉ cho các nguồn trên thanh tỷ lệ, đậm → nhạt theo phần góp. Chữ trắng trên nguồn 1, chữ đậm trên 2–4 |
| Không rõ nguồn | vạch chéo | `--sunk` / `--bg` | Đoạn không truy được |
| Bốn tông trạng thái | `--positive`, `--neutral`, `--caution`, `--negative` (+ `-bg`) | `#176548`, `#4f5d68`, `#8c5a13`, `#a43f36` | Chỉ nhãn và trạng thái, luôn kèm icon |

"Đủ ảnh, phiếu" (chuỗi sau thu hoạch, vụ trồng, thanh mức độ ở màn Nguồn) dùng màu mực, không tô xanh: đủ hồ sơ chưa phải là đã được kiểm tra.

## 4. Chữ

Một họ chữ: **Manrope** (OFL, tự đóng gói, font biến thiên 400–800, có tập tiếng Việt). Không phối thêm chữ có chân.

| Vai trò | Token | Cỡ (320 → 1280 px) | Độ đậm |
|---|---|---|---|
| Tên sản phẩm | `--fs-h1` | 32 → 48 | 800, giãn chữ −0,035em |
| Các tỷ lệ ở tờ trả lời | `--fs-num` | 32 → 44 | 800, −0,04em, chữ số đều bề rộng |
| Tiêu đề phần | `--fs-h2` | 20 → 26 | 800 |
| Câu kết luận | `--fs-lead` | 17 → 21 | 600 |
| Tiêu đề nhỏ | `--fs-h3` | 16 → 18 | 800 |
| Nội dung | `--fs-body` | 15 → 16 | 400, cao dòng 1,55 |
| Chú thích, ngày | `--fs-cap` | 13 → 14 | 400–700 |

Chữ số đều bề rộng (`.t-num`) chỉ dùng cho con số cần thẳng cột (tỷ lệ, số đếm, cột ngày của dòng sổ); ngày tháng trong câu dùng chữ số thường. Không viết hoa toàn bộ cho nhãn; không nhãn nhỏ phía trên tiêu đề; không ghép chuỗi bằng dấu chấm giữa; không gắn "→" sau chữ liên kết.

## 5. Bố cục

Khung rộng tối đa 72,5rem, lề `--gutter` (16 → 32 px), khoảng giữa hai tờ đứng cạnh nhau cũng là `--gutter`. Mọi thứ căn trái.

```
┌ header trắng: TerraTrace ........ [tra mã lô] Tra cứu  Mã QR mẫu  Giới thiệu ┐
  (nền trang)
  Mã lô QR-80
  Tên sản phẩm (to nhất)
  Quy cách, lô gồm N sản phẩm
  ⌖ N nơi trồng ở …     ▭ Gieo …, đóng gói … (… ngày)
  Tóm tắt  Nguồn 3  Nhật ký 18                      ← dính đầu màn khi cuộn
╭ tờ trả lời ─────────────────────────────────────────────────────────╮
│ Câu kết luận                    │ Biết nguồn ................. 100% │
│                                 │ Đủ bằng chứng ............... 40% │
│ Ghi chú cách tính               │ Xác minh trọn vụ ............. 0% │
╰─────────────────────────────────────────────────────────────────────╯
  Từ nơi trồng đến sản phẩm
╭ Nguyên liệu đến từ N nơi trồng ─╮ ╭ Sau thu hoạch ──────────────────╮
│ [▇▇▇▇ 40% ▇▇▇ 35% ▇▇ 25%]       │ │ 12/02/2026  Gộp lô     [nhãn]   │
│ ▪ Nơi trồng 1 ............ 40%  │ │ 09:00       Người kiểm tra…     │
│ Xem từng nơi trồng              │ │             › Xem bằng chứng    │
╰─────────────────────────────────╯ │ 13/02/2026  Vận chuyển [nhãn]   │
                                    ╰─────────────────────────────────╯
  Ghi chú về nhãn
  ▸ Các nhãn nghĩa là gì
```

- Tờ trả lời: hẹp thì câu kết luận, các tỷ lệ (mỗi tỷ lệ một dòng: tên và giải thích bên trái, số bên phải), rồi ghi chú cách tính; khi tờ rộng từ 56rem thì chia 5/7, câu kết luận và ghi chú ở cột trái, các tỷ lệ ở cột phải.
- Hai tờ "Từ nơi trồng đến sản phẩm" dùng `flex-wrap` tỷ lệ 5/7, mỗi tờ cao theo nội dung của nó, tự xuống hàng khi hẹp.
- Dòng sổ (`.q-log`, `.q-entry`, dùng chung cho các khâu ở màn Tóm tắt và các ngày ở màn Nhật ký): cột ngày 5,75rem, thành 8,5rem khi khối rộng từ 40rem; ngày đậm 600 màu `--ink-2`, giờ nhạt hơn ngay dưới. Mỗi bản ghi: tên việc, nhãn, người kiểm tra, nút xem bằng chứng; hẹp thì xếp chồng theo thứ tự đó, khối rộng từ 30rem thì nhãn dồn về cuối dòng tên. Ở Nhật ký, các việc cùng ngày ngăn nhau bằng đường kẻ mảnh chỉ ở cột bên phải. Ghi chép bị từ chối có vạch đỏ 3 px ở lề trái của bản ghi.
- Header: khi chạy dữ liệu mẫu có thêm mục "Mã QR mẫu" giữa hai mục; ẩn khi header hẹp hơn 30rem (vẫn có ở chân trang).

## 6. Thành phần

| Thành phần | Hình dáng |
|---|---|
| Tờ | Nền trắng, viền `--line-sheet`, bóng `--shadow-sheet`, bo 12 px, lề trong `--sheet-pad` |
| Nhãn (`Badge`) | Chữ nhật bo 2 px, icon 15 px + chữ đậm 700. Bốn nhãn khác nhau cả ở kiểu viền: tự khai viền nét đứt không tô; đã xác minh viền liền tô xanh nhạt, có dấu tích (dấu tích chỉ ở đây); thiếu bằng chứng viền liền hổ phách tô nhạt; bị từ chối tô đỏ đặc chữ trắng. Chỉ dùng cho bốn nhãn |
| Tình trạng nguồn, chuỗi | Một dòng chữ thường kèm icon màu tông; không đặt trong nhãn (UI_GUIDELINES D5). "Đủ ảnh, phiếu" màu mực với icon tờ phiếu (`doc`) |
| Việc còn thiếu của nguồn | Ngay dưới câu tỷ lệ của từng nơi trồng, ở cả màn Tóm tắt và màn Nguồn: mỗi việc một dòng chữ chú thích, icon cảnh báo 16 px màu hổ phách (bị từ chối thì icon chéo màu đỏ), tên việc đậm rồi lý do ("chưa được ghi nhận"). Việc chưa được ghi không có dòng trong nhật ký, nên cuối tờ Canh tác có một câu cùng kiểu nêu tên việc và nơi trồng |
| Thanh tỷ lệ nguồn | Các đoạn bo 2 px, cách nhau 3 px, ghi % khi đoạn ≥ 12% |
| Thanh mức độ (màn Nguồn) | Cao 6 px, màu mực trên rãnh `--sunk`, không tô xanh; con số luôn có ở chữ bên cạnh |
| Danh sách | Dòng ngăn bằng đường kẻ, ô màu 12 px bo 2 px gắn với thanh tỷ lệ, tỷ lệ thẳng cột bên phải |
| Xem bằng chứng | Nút chữ gạch chân màu mực, mũi tên xoay khi mở, vùng chạm cao 44 px. Phần mở ra có vạch lề trái (bỏ vạch khi dòng bị từ chối, vì đã có vạch đỏ): mỗi yêu cầu một câu ("Cần 1 ảnh chụp, đã nộp 1.", thiếu thì icon cảnh báo màu hổ phách); mỗi file một dòng (loại file, ngày nộp): có đường dẫn xem file thì đầu dòng là ảnh nhỏ 4:3 rộng 4,5rem, bo 4 px, bấm để xem ảnh lớn trong hộp thoại; không có thì icon 16 px, không vẽ ô giữ chỗ. Dòng gộp nhiều nơi trồng thì tách theo nơi trồng. Chỉ có ở dòng mà lõi có yêu cầu bằng chứng |
| Tab | Gạch chân 2 px màu mực, số đếm là chữ thường màu `--ink-3` |
| Phần mở rộng | `<details>` có mũi tên xoay; đường kẻ trên và dưới |
| Nút | Cao 48 px (44 px ở header), bo 8 px; nút chính màu mực, nút phụ viền |
| Ô nhập, ô chọn | Cao 48 px (44 px ở header và bộ lọc nhật ký), bo 8 px, viền `--line-strong` (≥ 3:1), chữ ≥ 16 px để iOS không tự phóng to. Ô tra cứu ở trang chủ và ở header cùng một kiểu |
| Ghi chú (`Notice`) | Ghi chú trung tính (như quyền riêng tư): một đoạn chú thích có vạch trái 2 px `--line-strong`, đứng trên nền trang, không nền, không viền, để không ngang hàng với các tờ dữ liệu. Ghi chú cảnh báo: nền tông nhạt; đứng trên nền trang thì bo 12 px như tờ, nằm trong tờ thì bo 4 px |
| Ảnh sản phẩm | Chỉ khi dữ liệu có `product_image`. Đầu trang lô: ảnh vuông bên phải khối tên, bo 12 px như tờ, viền `--line-sheet`, rộng `clamp(5rem, …, 11rem)`; khối tên co tới 11rem để ảnh vẫn đứng cạnh ở 320 px. Không chú thích dưới ảnh. Danh sách lô mẫu ở trang chủ: ảnh vuông 3,5rem bo 8 px ở đầu hàng. Ảnh không mang thông tin nên `alt` rỗng |
| Hộp thoại ảnh | Ảnh lớn của bằng chứng mở ngay trên trang, không mở thẻ mới. Một tờ lớn (rộng tối đa 60rem, bo 12 px, bóng `--shadow-dialog`) giữa màn hình trên nền mực mờ `--scrim`; trang phía sau không cuộn. Đầu hộp: icon ảnh, loại file và ngày nộp, "Ảnh 2/3" khi việc có nhiều ảnh, nút đóng 44 px; kẻ mảnh ngăn với thân. Thân: ảnh như tấm ảnh in (viền trắng 5 px, bóng của tờ) dán trên ô nền `--sunk`, giữ nguyên tỉ lệ; nút ảnh trước, ảnh sau 44 px nổi ở hai bên ô ảnh (ẩn ở ảnh đầu, ảnh cuối), phím mũi tên cũng chuyển được. Bên phải ô ảnh khi hộp rộng từ 46rem (hẹp thì bên dưới) là ghi chép của việc, mỗi mục một dòng có kẻ: "Bằng chứng cho việc" (tên việc), nơi trồng (khi dòng gộp nhiều nơi trồng), nhãn của việc, người kiểm tra. Hiện ra bằng mờ dần và nhích lên 0,2 s, tắt khi người dùng chọn giảm chuyển động. Đóng bằng nút, Esc hoặc bấm ra nền mờ; đóng xong tiêu điểm về lại ảnh nhỏ vừa bấm |
| Mã QR (`QrCode`) | SVG màu `--ink` trên nền trắng, rộng tối đa 18rem, căn trái. Không vẽ viền trong SVG; vùng trắng 4 ô theo chuẩn QR lấy bằng khoảng cách. Mã chữ đậm ngay dưới |

**Chuyển động:** chỉ khi người dùng bấm (mũi tên của phần mở rộng và của "Xem bằng chứng" xoay, đổi màu khi rê chuột); khối chờ nhấp nháy khi đang tải. Không hiệu ứng tự chạy khi mở trang. Tắt khi người dùng chọn giảm chuyển động.
