# CLAUDE.md

Hướng dẫn cho agent làm việc trong repo này. Viết ngày 28/12/2026.

## Repo có gì

- `db/`: lõi cơ sở dữ liệu truy xuất (schema, trigger, view, dữ liệu mẫu, `smoke_test.py`).
- `apps/qr-web/`: trang tra cứu QR cho người mua (Vite + TypeScript + Preact, CSS tự viết).
- `packages/ui/`: component dùng chung, token, font tự đóng gói. `packages/contracts/`: kiểu dữ liệu ba phản hồi A1–A3.
- `tools/make_mocks.py`: sinh dữ liệu mẫu `apps/qr-web/src/mocks/` từ view của lõi.
- `docs/`: kế hoạch và sổ quyết định. Khi các nguồn nói khác nhau, thứ tự ưu tiên ở `docs/plan_fe_qr.md` mục 2.

## Lệnh

```
npm run typecheck                         kiểm kiểu mọi gói
npm run build                             build trang QR (apps/qr-web/dist)
npm run preview                           phục vụ bản build ở cổng 8000
node apps/qr-web/screenshot.mjs           chụp bộ ảnh mặc định (cần preview đang chạy)
python db/smoke_test.py [postgres]        kiểm thử lõi, gồm L10 (chữ nhãn)
npm run mocks                             sinh lại dữ liệu mẫu khi seed đổi
python tools/make_codes.py --lan          sinh mã QR để in (tools/out/qr/), cần gói qrcode
```

Trên Git Bash, chạy `screenshot.mjs` với một đường dẫn riêng thì đặt `MSYS_NO_PATHCONV=1`, nếu không Git Bash đổi `/q/...` thành đường dẫn Windows.

## Git

- Không tự commit, không tự push. Hỏi trước mỗi lần, kể cả khi kế hoạch có bước đó.
- Không ghi công AI: không thêm dòng `Co-Authored-By` của Claude vào commit, không thêm "Generated with Claude Code" vào PR.

## Quy tắc nội dung (áp cho mọi thay đổi giao diện)

Chi tiết và nguồn của từng quy tắc ở `apps/qr-web/UI_GUIDELINES.md`. Tóm tắt:

1. Chữ của bốn nhãn chỉ lấy từ `label_text` trong dữ liệu; màu và icon theo `label_code`. Không viết nguyên văn bốn chữ nhãn trong `apps/`, `packages/`, `tools/` (L10, `smoke_test` kiểm).
2. Chỉ hiện cái lõi trả ra. Không bịa số liệu, ngày, khối lượng, mô tả việc.
3. Không gắn với một sản phẩm: không viết cứng tên sản phẩm, "chai", "mè"… Tên sản phẩm chỉ đến từ dữ liệu.
4. Không hiện tên nông hộ, không hiện mã nội bộ.
5. Không tải gì từ máy chủ ngoài (font, icon, script): mọi tài nguyên tự đóng gói.
6. Không có điểm tổng. Các tỷ lệ đo những điều khác nhau và được nói riêng.

## Quy trình làm giao diện

1. Đọc `apps/qr-web/UI_GUIDELINES.md` (quy tắc bất biến) và `apps/qr-web/DESIGN.md` (ngôn ngữ hình ảnh đã duyệt) trước khi sửa.
2. Sửa code. Màu, cỡ chữ, khoảng cách lấy từ `packages/ui/src/tokens.css`; không viết mã màu trong component hay `app.css`.
3. `npm run typecheck` và `npm run build`.
4. Chạy preview rồi `screenshot.mjs`. Script báo `!!` khi trang tràn ngang hoặc có lỗi console; phải hết cảnh báo.
5. Xem ảnh. Có thể nhờ agent `visual-reviewer` (`.claude/agents/visual-reviewer.md`) rà ảnh theo danh sách kiểm ở UI_GUIDELINES. Không coi là xong chỉ vì không tràn ngang.
6. Chạy `python db/smoke_test.py` để chắc L10 vẫn đạt.
7. Báo lại kèm đường dẫn ảnh; hỏi trước khi commit.
