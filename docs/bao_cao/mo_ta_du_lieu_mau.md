# Mô tả dữ liệu mẫu (đầu vào cho mục 6.2)

Đây là dữ kiện lấy trực tiếp từ bộ dữ liệu và từ kết quả chạy ngày 19/12/2026. Người viết mục 6.2 dùng số liệu và bảng, phần câu chữ tự viết.

## 1. Có hai loại dữ liệu kiểm tra, đừng viết lẫn

| Dữ liệu | Dùng cho | Kết quả |
|---|---|---|
| Bộ dữ liệu mô phỏng theo chuỗi (mè – dầu mè, cây lạc) | 6 kịch bản trình bày | 6/6 đạt trên SQLite và PostgreSQL |
| Dữ liệu do bộ kiểm thử tự tạo khi chạy, gồm cả dữ liệu cố tình sai | 114 ca kiểm thử | 114/114 đạt trên mỗi hệ |

114 ca gồm 51 ca thử thao tác ghi sai (phải bị chặn) và 63 ca đối chiếu kết quả với đáp án định trước.

## 2. Quy mô

| Đối tượng | Mè – dầu mè | Cây lạc |
|---|---|---|
| Hộ / lô đất / chu kỳ canh tác | 3 / 4 / 4 | 1 / 1 / 1 |
| Loại hoạt động trong quy trình | 3 (bón thúc, phun thuốc, thu hoạch) | 4 (bón lót, làm cỏ, phun thuốc, thu hoạch) |
| Hoạt động đã ghi | 7 (8 phiên bản, do có 1 lần sửa) | 3 |
| Bằng chứng | 13: 4 ảnh, 4 phiếu cân, 3 số đo cảm biến, 1 phiếu kiểm nghiệm, 1 chứng nhận | 3 |
| Kết luận xác minh | 2 | 1 |
| Lô | 7: 3 thu hoạch, 1 hạt gộp, 1 dầu, 2 lô chai | 3 |
| Sự kiện lô | 5: 1 gộp, 1 vận chuyển, 1 ép, 2 đóng chai | 3 |

## 3. Khối lượng và đáp án tham chiếu

- Hộ A 400 kg, hộ B 350 kg, hộ C 250 kg. Tổng đầu vào 1.000 kg, ép được 400 lít dầu.
- 200 lít đóng 2.500 chai 80 ml, 200 lít đóng 800 chai 250 ml.
- Nguồn của cả hai lô chai: hộ A 40%, hộ B 35%, hộ C 25%. Truy được 100%.
- 40% khối lượng đến từ chu kỳ đủ bằng chứng (chỉ hộ A đủ).

## 4. Các tình huống được cài sẵn

| Tình huống | Ở đâu | Kết quả mong đợi |
|---|---|---|
| Đủ bằng chứng, đã xác minh | Hộ A, bón thúc | Đã xác minh |
| Sửa bản ghi (liều 30 kg còn 25 kg), bản mới chưa gắn ảnh | Hộ B, bón thúc | Thiếu bằng chứng |
| Hoạt động bắt buộc không có bản ghi | Hộ C, bón thúc | Chưa được ghi nhận |
| Chưa có ngày gieo | Hộ C, lô đất thứ hai | Chưa đủ căn cứ để xác định, không tính là thiếu |
| Phun thuốc cách ngày thu hoạch 5 ngày, quy tắc giả định là 7 ngày | Hộ A | Không đáp ứng quy tắc |
| Dùng loại thuốc chưa có quy tắc cho cây mè | Hộ B | Chưa có quy tắc để đánh giá |
| Hoạt động bị từ chối | Hộ A, phun thuốc; **chỉ thêm khi chạy kịch bản**, không có trong dữ liệu gốc | Bị từ chối |
| Một phần nguyên liệu không rõ nguồn (400 kg hộ A + 600 kg mua ngoài) | Bộ dữ liệu riêng của giao diện | Truy được 40%, không truy được 60% |

## 5. Sáu kịch bản

1. Truy ngược lô chai 80 ml về ba hộ và tỷ trọng.
2. Truy ngược lô chai 250 ml, ra cùng nguồn.
3. Xác định chu kỳ đủ, thiếu bằng chứng, chưa ghi nhận, chưa đủ căn cứ.
4. Hoạt động bị từ chối không bị nhầm với đã xác minh.
5. Sửa bản ghi: giữ bản cũ và lý do.
6. Thêm cây lạc chỉ bằng dữ liệu, không đổi cấu trúc cơ sở dữ liệu.

## 6. Môi trường chạy

Windows 11, Python 3.12.10, SQLite 3.49.1 (chạy trong bộ nhớ), PostgreSQL 18.0.

## 7. Phải ghi rõ khi viết

- Các ngày trong dữ liệu (11/2026 đến 07/2027) là ngày giả định.
- Yêu cầu bằng chứng và số ngày cách ly thuốc là giả định của nhóm, chưa đối chiếu nhãn thuốc.
- Quy trình mè đã rút gọn còn 3 loại hoạt động, không đại diện cho đủ 11 mục của tài liệu quy trình. Quy trình cây lạc là giả lập.
- Khối lượng lô hạt gộp có được đính chính từ 1.000 kg còn 995 kg sau khi cân lại, nhưng sự kiện ép vẫn ghi dùng 1.000 kg. Hệ thống phát hiện chỗ lệch này trong kiểm tra nội bộ, trạng thái của lô chai chưa phản ánh. Tỷ trọng 40/35/25% vẫn đúng theo khối lượng đầu vào đã ghi.
