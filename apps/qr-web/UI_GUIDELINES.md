# Quy tắc giao diện trang QR

> Viết 28/12/2026. Đây là các quy tắc **không đổi theo hướng thiết kế**: đổi màu, đổi bố cục vẫn phải giữ.
> Ngôn ngữ hình ảnh hiện tại (màu, chữ, bố cục) ở `DESIGN.md`.
> Mỗi quy tắc ghi nguồn. Nếu file này nói khác nguồn thì theo nguồn.

## 1. Dữ liệu và chữ

| # | Quy tắc | Nguồn |
|---|---|---|
| D1 | Chữ của bốn nhãn chỉ lấy từ `label_text` trong dữ liệu. Màu, icon, phần giải thích theo `label_code` (`format/vocab.ts`). Không chuỗi nào trong `apps/`, `packages/`, `tools/` (trừ `mocks/`) được chứa nguyên văn một chữ nhãn. | L10 (`db/smoke_test.py`); `plan_fe_qr.md` mục 3 |
| D2 | Nhãn gắn với đúng đối tượng của nó: một dòng nhật ký, một sự kiện lô. Không suy ra nhãn cho cả lô, cả công đoạn hay cho nơi trồng. Sự kiện gộp lô đã xác minh không có nghĩa là các nơi trồng đã xác minh. | `plan_fe_qr.md` mục 3 ("Lõi không có nhãn ở mức công đoạn") |
| D3 | Chỉ hiện cái lõi trả ra. Không bịa: khối lượng từng nguồn, ngày đóng chai, mô tả từng việc, số đếm "3/3", điểm tin cậy. | `plan_fe_qr.md` mục 2, 3 |
| D4 | Không có điểm tổng. Ba tỷ lệ (biết nguồn, đủ bằng chứng, xác minh trọn vụ) đo ba điều khác nhau, đều theo khối lượng nguyên liệu, và được trình bày ngang hàng, mỗi tỷ lệ có câu giải thích. Có `undetermined_share` > 0 thì hiện thêm tỷ lệ "chưa kết luận". | `packages/contracts` (`LotSummary`); `plan_fe_qr.md` mục 4 |
| D5 | Tình trạng bằng chứng của nguồn (`cycle_state`, `completeness_ratio`, `gaps`) và của chuỗi (`chain_evidence_state`) **không** được trình bày giống một nhãn: không đặt trong huy hiệu, viết thành chữ thường. | Đánh giá bản D, 28/12 |
| D6 | Phần nguyên liệu không rõ nguồn phải được nói rõ, đặt trước các con số, không giấu. Số liệu nguồn có lỗi (`share_inconsistent`, `unknown_share`, `cycle_detected`) cũng vậy. | `plan_fe_qr.md` mục 3 (màn "Thiếu nguồn") |
| D7 | Không hiện tên nông hộ, chỉ xã và tỉnh. Không hiện mã nội bộ (khóa `_id`, mã loại hoạt động). | SD-12, SD-13; `plan_fe_qr.md` mục 5 |
| D8 | Không gắn với một sản phẩm: không viết cứng tên sản phẩm, loại bao bì, loại cây. Tên sản phẩm, quy cách chỉ đến từ dữ liệu. | Quyết định nhóm, 17/12 (`plan_fe_qr.md` mục 6) |
| D9 | Chữ hiển thị tiếng Việt, viết hoa chữ đầu câu, nói thẳng việc gì; không câu quảng cáo; lỗi nói chuyện gì xảy ra và làm gì tiếp. | `plan_fe_qr.md` mục 2, 7 |

## 2. Kỹ thuật

| # | Quy tắc | Nguồn |
|---|---|---|
| K1 | Không tải gì từ máy chủ ngoài: font, icon, script đều tự đóng gói. | `plan_fe_qr.md` mục 2 ("không CDN") |
| K2 | Preact + CSS tự viết, không Tailwind, không thư viện component. Màu, cỡ chữ, khoảng cách lấy từ `packages/ui/src/tokens.css`. | `plan_fe_qr.md` mục 8 |
| K3 | Co giãn liên tục, chạy được từ 320 px đến 1440 px trở lên: `clamp()`, `flex-wrap`, `grid auto-fit`, container query. Chỉ dùng media query cho `prefers-reduced-motion`. | Yêu cầu 28/12 |
| K4 | Logic biến đổi dữ liệu (nhóm nhật ký, câu tóm tắt) là hàm thuần trong `src/format/`, không nằm trong component. | `plan_fe_qr.md` mục 6 |
| K5 | Liên kết nội bộ là `<a href>` thật (mở tab mới, chép link được); giữ `?mock=…` khi chuyển trang. | `src/nav.tsx` |

## 3. Danh sách kiểm trước khi báo xong

**A. Máy kiểm (phải đạt hết):**

- [ ] `npm run typecheck` không lỗi; `npm run build` chạy được.
- [ ] `node apps/qr-web/screenshot.mjs` không có dòng `!!` (không tràn ngang, không lỗi console) ở mọi ảnh.
- [ ] `python db/smoke_test.py`: L10 đạt.

**B. Người hoặc agent `visual-reviewer` xem ảnh:**

- [ ] Mỗi nhãn hiện đúng chữ của dữ liệu, có icon, đặt cạnh đúng dòng của nó (D1, D2).
- [ ] Không có số liệu, ngày, khối lượng nào không có trong dữ liệu mẫu (D3).
- [ ] Không có chữ nào gắn với một sản phẩm cụ thể ngoài tên lấy từ dữ liệu (D8).
- [ ] Ca không rõ nguồn (`?mock=untraceable`) có cảnh báo trước các con số (D6); ca bị từ chối (`?mock=k4`) hiện đúng màu và chữ.
- [ ] Mỗi màn có một chỗ nhìn trước rõ ràng; phần phụ không tranh chỗ (`DESIGN.md` mục 2).
- [ ] Ở 320, 390, 768, 1024, 1280, 1440 px: không chữ nào bị cắt, không hàng nào chen chúc, khoảng trống không lệch hẳn về một bên.
- [ ] Tương tác: tab, phần mở rộng, bộ lọc nhật ký dùng được bằng bàn phím; có viền focus thấy rõ.
- [ ] Khả năng tiếp cận: chữ ≥ 4,5:1 so với nền; vùng chạm ≥ 44 px; nhãn và trạng thái không chỉ dựa vào màu; tôn trọng giảm chuyển động.
