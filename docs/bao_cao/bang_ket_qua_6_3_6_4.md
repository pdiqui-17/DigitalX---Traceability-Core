# Bảng kết quả cho mục 6.3 và 6.4

Số liệu chạy lại ngày 19/12/2026, lõi dữ liệu ở commit `53d5358`. SQLite 3.49.1 và PostgreSQL 18.0 cho cùng kết quả ở mọi dòng. Các bảng ở mục 1 đến 4 dùng lời thường, đưa thẳng vào thân báo cáo được. Mục 5 có mã ca, chỉ dùng cho phụ lục F. Phần chữ quanh bảng tự viết.

## 1. Kết quả trên bộ dữ liệu mô phỏng (6.3)

Bộ dữ liệu gồm chuỗi mè – dầu mè (3 hộ, 4 chu kỳ) và cây lạc (1 hộ, 1 chu kỳ). Đáp án được xác định trước từ dữ liệu đầu vào.

| Phép đánh giá | Mục tiêu | Đúng / tổng | Báo nhầm | Ghi chú |
|---|---|---|---|---|
| Truy ngược từ lô thành phẩm về nguồn | 2 | 7/7 quan hệ nguồn, của 3 lô thành phẩm | 0 | Sai lệch tỷ trọng 0 điểm % |
| Truy xuôi từ lô thu hoạch đến lô thành phẩm | 2 | 7/7 quan hệ, từ 4 lô thu hoạch | 0 | |
| Duy trì nguồn qua gộp, ép, đóng chai (chuỗi mè) | 2 | 3/3 nguồn còn đủ ở cả 4 lô sau thu hoạch | Không áp dụng | Tỷ trọng và phần đủ bằng chứng (40%) không đổi qua các công đoạn |
| Phát hiện hoạt động bắt buộc chưa ghi hoặc thiếu bằng chứng | 1 | 2/2 trường hợp được cài | 0/8 | Xét 10 cặp chu kỳ – hoạt động bắt buộc |
| Xác định độ đầy đủ bằng chứng và trạng thái xác minh | 1 | 10/10 hoạt động | Không áp dụng | Hai thông tin được xác định riêng |
| Gán nhãn trạng thái cho hoạt động | 1 | 10/10 hoạt động, thêm 1/1 trường hợp bị từ chối | Không áp dụng | Xem bảng 2 |
| Đối chiếu quy tắc sử dụng thuốc | Yêu cầu 4.4 | 3/3 lần phun được phân loại đúng | 0 | 1 không đáp ứng, 1 chưa có quy tắc, 1 đáp ứng |

Tỷ trọng nguồn của hai lô chai dầu mè:

| Nguồn | Khối lượng đưa vào (kg) | Đáp án | Hệ thống trả về | Sai lệch |
|---|---|---|---|---|
| Hộ A | 400 | 40% | 40% | 0 |
| Hộ B | 350 | 35% | 35% | 0 |
| Hộ C | 250 | 25% | 25% | 0 |
| **Tổng** | **1.000** | **100%** | **100%** | **0** |

Câu phải đi kèm bảng này: khối lượng lô hạt gộp đã đính chính còn 995 kg nhưng sự kiện ép vẫn ghi dùng 1.000 kg. Hệ thống phát hiện chỗ lệch trong kiểm tra nội bộ, còn trạng thái lô chai vẫn báo truy được toàn bộ. Tỷ trọng đúng theo khối lượng đầu vào đã ghi.

Trong dữ liệu mô phỏng, sau thu hoạch chỉ sự kiện gộp có đặt yêu cầu bằng chứng (phiếu cân). Vận chuyển, ép và đóng chai chưa đặt yêu cầu, nên không viết là các công đoạn này "đủ bằng chứng".

## 2. Bốn nhãn trạng thái (6.3)

| Nhãn | Số hoạt động trong dữ liệu mô phỏng | Trường hợp tiêu biểu |
|---|---|---|
| Đã xác minh | 2 | Hộ A bón thúc; hộ trồng lạc bón lót |
| Thiếu bằng chứng | 1 | Hộ B bón thúc, đã sửa liều nhưng chưa gắn lại ảnh |
| Tự khai, chưa xác minh | 7 | Các lần phun thuốc và thu hoạch |
| Bị từ chối | 0 (1 khi chạy kịch bản 4) | Hộ A phun thuốc, ảnh không rõ; lấy từ nhãn "Tự khai, chưa xác minh" |

Hoạt động bón thúc của hộ C chưa được ghi nên không có bản ghi để gán nhãn. Hệ thống báo riêng là chưa được ghi nhận.

## 3. Bộ kiểm thử 114 ca trên hai hệ (6.4)

| Nhóm ca | Số ca | SQLite | PostgreSQL |
|---|---|---|---|
| Thao tác ghi sai phải bị chặn | 51 | 51/51 | 51/51 |
| Đối chiếu kết quả với đáp án định trước | 63 | 63/63 | 63/63 |
| **Tổng** | **114** | **114/114** | **114/114** |

**51 ca thao tác ghi sai:**

| Nội dung | Số ca đạt |
|---|---|
| Sửa, xóa hoặc ghi đè bản ghi đã lưu | 9/9 |
| Sửa không có lý do, số phiên bản không liên tục | 3/3 |
| Xác minh sai quy tắc (tự xác minh, đổi vai trò người đã xác minh…) | 4/4 |
| Quan hệ lô sai (tạo vòng, hai sự kiện cùng tạo một lô, thêm đầu vào về sau…) | 10/10 |
| Sửa cấu hình quy trình đang được dùng | 4/4 |
| Ghi sai vào chu kỳ đã đóng, đóng chu kỳ sai ngày | 4/4 |
| Đổi thông tin hộ, lô đất đã gắn với lô thu hoạch | 4/4 |
| Dữ liệu không hợp lệ hoặc trùng (đơn vị, vị trí, mã nguồn…) | 13/13 |

**63 ca đối chiếu với đáp án:**

| Nội dung | Số ca đạt |
|---|---|
| Truy ngược, tỷ trọng, phần nguồn không truy được | 6/6 |
| Truy xuôi | 1/1 |
| Phát hiện hoạt động chưa ghi và bằng chứng còn thiếu | 9/9 |
| Tách riêng độ đầy đủ bằng chứng và trạng thái xác minh | 5/5 |
| Trạng thái của lô và chuỗi sau thu hoạch | 6/6 |
| Bốn nhãn trạng thái và mức công khai | 10/10 |
| Quy tắc sử dụng thuốc | 2/2 |
| Lịch sử chỉnh sửa | 3/3 |
| Dòng thời gian | 6/6 |
| Cảnh báo dữ liệu không nhất quán | 3/3 |
| Quy trình cây lạc | 1/1 |
| Thao tác ghi hợp lệ vẫn được chấp nhận | 6/6 |
| Khác (đúng lịch, mùa vụ, chứng nhận, vị trí và nguồn số đo) | 5/5 |

Nên viết "63 ca đối chiếu kết quả với đáp án định trước", không viết "63 ca đối chiếu kết quả truy vấn" như outline: trong 63 ca có 6 ca kiểm thao tác ghi hợp lệ và 1 ca kiểm chữ của nhãn chỉ khai báo ở một chỗ. Một số ca về dữ liệu thiếu, dữ liệu sai chỉ có trong bộ kiểm thử, không có trong bộ dữ liệu mô phỏng.

## 4. Khả năng cấu hình và sáu kịch bản (6.4)

| Nội dung kiểm tra khi thêm cây lạc | Kết quả |
|---|---|
| Thay đổi cấu trúc cơ sở dữ liệu | 0 |
| Quy trình lạc | 4 loại hoạt động, khác quy trình mè (3 loại) |
| Chu kỳ lạc | Đầy đủ: 2/2 hoạt động bắt buộc đã ghi và đủ bằng chứng |
| Truy ngược lô thành phẩm lạc | 1/1 nguồn, 100% |
| Quy tắc thuốc của cây lạc | Phun cách thu hoạch 10 ngày, quy tắc giả định 5 ngày: đáp ứng |

| Kịch bản | Mục tiêu | SQLite | PostgreSQL |
|---|---|---|---|
| 1. Truy ngược lô chai 80 ml | 2 | Đạt | Đạt |
| 2. Truy ngược lô chai 250 ml, cùng nguồn | 2 | Đạt | Đạt |
| 3. Phân biệt chu kỳ đủ, chưa đủ, chưa đủ căn cứ | 1 | Đạt | Đạt |
| 4. Hoạt động bị từ chối không nhầm với đã xác minh | 1 | Đạt | Đạt |
| 5. Sửa bản ghi, giữ bản cũ và lý do | 1 | Đạt | Đạt |
| 6. Thêm cây lạc chỉ bằng dữ liệu | Ràng buộc 4.5(d) | Đạt | Đạt |

**Chưa đánh giá ở ĐACN, ghi là làm ở ĐATN:**

| Nội dung | Lý do |
|---|---|
| Kết luận cũ không đổi khi thêm cấu hình về sau | Mới khóa được cấu hình quy trình đang dùng. Yêu cầu bằng chứng cho sự kiện lô và quy tắc thuốc thêm về sau vẫn làm đổi kết luận cũ |
| Đối chiếu giao diện với dữ liệu lõi | Chưa có API; trang QR chạy trên dữ liệu mẫu |
| Thời gian phản hồi | Chưa đo trên bộ dữ liệu có quy mô phù hợp |

## 5. Mã ca theo nhóm (chỉ cho phụ lục F)

| Nhóm | Mã ca |
|---|---|
| Chặn: sửa, xóa, ghi đè | C1 C2 C14 C16 C20 N4 N5 N6 N11 |
| Chặn: thiếu lý do, số phiên bản | C6 C15 N22 |
| Chặn: xác minh | C4 C5 R5a L11 |
| Chặn: quan hệ lô | R2 D1 D2 D3 C3 N3 N20 N21 W8 W9 |
| Chặn: cấu hình đang dùng | N13 N14 W1 W2 |
| Chặn: chu kỳ đã đóng | N7 N8 N10 W4 |
| Chặn: thông tin hộ, lô đất | N15 N16 W12 W13 |
| Chặn: dữ liệu không hợp lệ, trùng | R0 R3 C7 C8 C9 C10 C11 C12 C13 C17 C18 C19 N24 |
| Truy ngược, tỷ trọng | F6 F7 R1 R1b N1 N2 |
| Truy xuôi | F8 |
| Chưa ghi, thiếu bằng chứng | F2 F3 F4 F5 N9 N12 N17 W10 W11 |
| Hai thông tin độc lập | F1 F9 R4 R5b N27 |
| Trạng thái lô và chuỗi | V1 V2 V3 V4 N25 N26 |
| Nhãn | L1 L2 L3 L4 L5 L6 L7 L8 L9 L10 |
| Thuốc | F10 F11 |
| Lịch sử | F12 V10 N30 |
| Dòng thời gian | V5 V6 N28 N29 W15 W16 |
| Không nhất quán | N18 N19 N23 |
| Cây lạc | F15 |
| Ghi hợp lệ | V11 W3 W5 W6 W7 W14 |
| Khác | F13 F14 V7 V8 V9 |

Nhật ký: `db/logs/smoke_sqlite.txt`, `smoke_postgres.txt`, `k1_k6_sqlite.txt`, `k1_k6_postgres.txt`. Trong nhật ký chỉ 50 ca có chữ "chặn:" ở đầu tên; ca thứ 51 là L11, vừa kiểm thao tác bị chặn vừa kiểm thao tác hợp lệ.
