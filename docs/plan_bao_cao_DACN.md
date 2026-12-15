# Kế hoạch viết báo cáo ĐACN

> Soạn 15/12/2026, sửa cùng ngày theo nhận xét của nhóm và cách chia phạm vi ĐACN / ĐATN. Căn cứ: `docs/_tham_khao/Annotated_Outline_revised_for_DACN_final_v2.docx` (outline của nhóm), `Huong_dan_viet_bao_cao_DACN_HK261_v2.txt` và `Huong_dan_chuan_bi_bao_ve_DACN_v4.txt` (hướng dẫn của Khoa).
> Hạn nộp: **thứ Hai 21/12/2026**. Báo cáo trước hội đồng: 06/01/2027.
> Phân công dưới đây là **đề xuất**. Nhóm sửa trực tiếp vào file này rồi chốt.

## 1. Nguyên tắc chung

1. **Viết theo đúng outline.** Không thêm hay bớt mục. Các điểm đã chốt khi duyệt outline không mở lại. Outline không phải sửa vì cách chia phạm vi ở mục 2.
2. **Phần chữ do thành viên tự viết.** Theo mục 19 của hướng dẫn: không dùng AI sinh nội dung báo cáo; AI chỉ được sửa chính tả, ngữ pháp và trau chuốt câu nhóm tự viết.
   - **Dùng lại được:** bảng, schema, seed, cấu hình, log kiểm thử, vì đó là dữ liệu và thiết kế thật.
   - **Không chép sang báo cáo:** đoạn văn giải thích trong plan, `D1_D2_schema_design.md` và các tài liệu soạn cùng AI. Người phụ trách đọc hiểu rồi tự viết lại.
3. **Viết đúng trạng thái đang có.** Báo cáo mô tả những gì code đã làm và đã kiểm. Việc chưa làm thì trình bày là **thiết kế, chưa hiện thực**, rồi đưa vào chương 7. Mục 4 liệt kê các chỗ dễ viết sai.
4. **Lời thường trong thân báo cáo.** Không dùng tên bảng, tên view, mã ca kiểm thử hay số phiên bản. Những thứ này chỉ đặt ở mục 5.6 và phụ lục C, D, F. Các mã do chính báo cáo định nghĩa thì dùng được: V1–V5, T1–T7, Mục tiêu 1/2.
5. **Thuật ngữ theo bảng thuật ngữ của outline.** Dùng "bằng chứng", không dùng "minh chứng". Bốn nhãn viết đúng chữ: *Bị từ chối*, *Thiếu bằng chứng*, *Đã xác minh*, *Tự khai, chưa xác minh*.
6. **Trích dẫn bằng công cụ.** Dùng Zotero (plugin Word) hoặc Mendeley Cite với một thư viện chung, kiểu IEEE. Không gõ số trích dẫn bằng tay (mục 18.2 của hướng dẫn). Mỗi nguồn phải được mở ra kiểm, ghi ngày truy cập. Số liệu khảo sát lấy từ bảng ở phụ lục A, không gõ lại bằng tay ở nhiều nơi.
7. **Hình và bảng.** Caption hình đặt dưới hình, caption bảng đặt trên bảng. Mỗi hình phải được dẫn trong chữ, kèm một câu nói người đọc cần rút ra gì. Không dùng ảnh do AI sinh. Sơ đồ có AI hỗ trợ vẽ thì người phụ trách phải đối chiếu từng thành phần với thiết kế thật.
8. **Dữ liệu cá nhân.** File khảo sát phải được kiểm ẩn danh (bỏ tên, số điện thoại, email nếu có) trước khi đưa vào phụ lục A hay vào bất kỳ công cụ AI nào.
9. **Viết vừa đủ.** Mục tiêu 66–86 trang nội dung chính, không tính phụ lục. Chương 5 viết gọn ngay từ đầu; chi tiết kỹ thuật đưa vào phụ lục rồi dẫn chiếu.

## 2. Phạm vi code cho báo cáo (chốt 15/12)

Chi tiết ở mục "Phạm vi ĐACN và ĐATN" của `plan_v0.5.2_qr.md`. Tóm tắt:

| Mốc | Việc code | Ảnh hưởng tới báo cáo |
|---|---|---|
| Trước **12:00 thứ Bảy 19/12** | Nhãn hiển thị 4 nhãn (nếu kịp); đổi tên loại sự kiện gộp cho đúng nghĩa EPCIS (không bắt buộc) | Nếu nhãn xong: 6.3, 6.4 thêm kết quả phân loại nhãn; 7.1 bỏ phần nhãn khỏi danh sách ĐATN. Không xong thì giữ như outline |
| 22/12 – 05/01 | Giao diện tạm của trang QR chạy dữ liệu mẫu; dời ngày dữ liệu mẫu (sửa lỗi 995/1000 kg để ĐATN) | Báo cáo đã nộp; 7.1 ghi là việc đang làm cho demo |
| ĐATN | Mọi việc còn lại của plan v0.5.2 | Chương 5 trình bày là thiết kế; 6.5 ghi giới hạn; 7.1 đưa vào kế hoạch |

Báo cáo đứng trên code v0.5.1: 103/103 ca kiểm thử và 6 kịch bản trình bày, đạt trên cả SQLite và PostgreSQL. Yêu cầu ĐACN trong mô tả đề tài (truy ngược từ lô thành phẩm về bằng chứng nguồn) đã có ở bản này: chai QR-80 truy về 3 hộ, tỷ trọng 40/35/25%, tới từng ảnh và phiếu cân của hoạt động.

## 3. Phân công

| Người | Vai trò | Phụ trách viết | Khoảng trang |
|---|---|---|---|
| **Duy Quý** | Trưởng nhóm, ghép bản cuối | Bảng thuật ngữ; Chương 1 (trừ số liệu khảo sát ở 1.1c); Chương 4; mục 5.1; mục 6.1–6.2; mục 6.5; Chương 7; Chương 8; tóm tắt; tài liệu tham khảo; định dạng theo mẫu Khoa | 28–37 |
| **Duy Đan** | Nội dung, khảo sát, bằng chứng | Chương 2; Chương 3; số liệu khảo sát ở 1.1(c) và 4.5(b)(c); mục 5.5 đoạn 3–4 (trang tra cứu QR, đối chiếu khảo sát); phụ lục A, G | 20–25 |
| **Mạnh Dũng** | Kỹ thuật | Mục 5.2, 5.3, 5.4, 5.5 đoạn 1–2, 5.6; mục 6.3–6.4; phụ lục B, C, D, E, F; hình kỹ thuật cho 5.1 và chương 5 | 17–21 |

Tổng khoảng 65–83 trang, trong mức 66–86 của outline.

- Mạnh Dũng chỉ code nhãn hiển thị (nếu kịp) trước 19/12; còn lại là viết. Việc code khác làm sau 21/12 hoặc ở ĐATN.
- Quý viết 6.1–6.2 từ bảng đánh giá đã có trong outline; viết 5.1 và 6.5 từ danh sách ở mục 4. Mạnh Dũng đọc lại cho đúng kỹ thuật.
- **Hình cho 5.1 do Mạnh Dũng vẽ, giao cho Quý trước tối 17/12.**

## 4. Những chỗ phải ghi đúng trạng thái

| Mục | Phải viết thế nào |
|---|---|
| 5.3 đoạn 2 | Rút bằng chứng gắn nhầm có lý do: **thiết kế, chưa hiện thực** |
| 5.3 đoạn 6 | Yêu cầu bằng chứng và cấu hình có ngày hiệu lực: **thiết kế, chưa hiện thực**. Phần đã có: cấu hình quy trình bị khóa khi đã dùng, muốn đổi thì tạo phiên bản mới |
| 5.3 đoạn 4 | Quy tắc 4 nhãn: ghi "đã hiện thực" nếu xong trước 19/12, ngược lại ghi "quy tắc thiết kế" như outline |
| 5.3, 5.4 (nếu nhắc tới) | Các cơ chế tìm ra ngày 15/12 (dựng lại trạng thái tại thời điểm công bố, tính theo đợt thu hoạch, cảnh báo khối lượng, vai trò người xác minh, rút hoạt động ghi nhầm): chỉ ghi là thiết kế cho ĐATN |
| 5.6 đoạn 6 | Phạm vi hiện thực nói cùng ý với các dòng trên |
| 6.2 | Nếu báo cáo có bảng hoặc hình mang ngày lấy từ dữ liệu mẫu (vd nhật ký của chai QR-80, có mốc tháng 02/2027): thêm một câu "các ngày trong dữ liệu mẫu là ngày giả định" |
| 6.3, 6.4 | Bảng số liệu đếm theo nhóm ca kiểm thử (chốt cách đếm trước 17/12): số tình huống = số ca, số đúng = số ca đạt; cột "báo nhầm" chỉ điền cho dòng có ca phải *không* báo, các dòng khác ghi "không áp dụng" |
| 6.3 | Câu về tỷ trọng 40/35/25% phải kèm: dữ liệu mẫu có một lô hạt được ghi dùng 1000 kg trong khi khối lượng đã đính chính là 995 kg; hệ thống có phát hiện nội bộ nhưng trạng thái của chai vẫn báo truy được toàn bộ. Tỷ trọng vẫn đúng so với khối lượng đầu vào đã ghi |
| 6.5 | Ngoài các ý đã có trong outline, **phải thêm** các giới hạn của bản hiện tại: (1) chưa dựng lại được trạng thái tại thời điểm công bố; (2) trạng thái của lô tính theo cả chu kỳ, chưa theo từng đợt thu hoạch; (3) cảnh báo bất thường về khối lượng chưa đi vào trạng thái lô; (4) chưa kiểm vai trò của người xác minh, chưa phân biệt xác minh nội bộ và độc lập; (5) bản ghi hoạt động hay sự kiện lô ghi nhầm chưa rút được; (6) ngày được so theo giờ UTC, chưa theo giờ Việt Nam |
| 7.1 đoạn 4 | Bảng kế hoạch liệt kê các việc dời sang ĐATN: rút bằng chứng gắn nhầm, ngày hiệu lực của cấu hình, ghi thời điểm thêm quy tắc thuốc, truy vấn một chai, API, đối chiếu giao diện với lõi, đo thời gian phản hồi, các sửa đổi thiết kế ngày 15/12 |

Mạnh Dũng là người đối chiếu các dòng trên với code trước khi gửi bản đầy đủ.

## 5. Từng chương: đầu vào, đầu ra, người làm

| Mục | Người viết | Đầu vào có sẵn | Hình / bảng phải có | Người đọc chéo |
|---|---|---|---|---|
| Bảng thuật ngữ | Quý | Bảng trong outline | Bảng thuật ngữ | Dũng |
| 1.1 Bối cảnh | Quý (số liệu khảo sát: Đan) | Nguồn [1]; file khảo sát CSV; `mo_ta_de_tai_6.txt` | Sơ đồ mạch bối cảnh | Đan |
| 1.2–1.5 | Quý | Outline | Bảng mục tiêu – tiêu chí kiểm chứng; bảng phạm vi | Dũng |
| 2.1 Quy trình nông sản | Đan | `quy_trinh_me_Binh_Thuan.txt` | Sơ đồ chuỗi sản xuất – chế biến tổng quát | Dũng |
| 2.2 Truy xuất và bằng chứng | Đan | TCVN 12850:2019, ISO/IEC 25012 | Không bắt buộc | Dũng |
| 2.3 Digital Thread | Đan | **Còn thiếu nguồn IEEE**: tìm 2–3 nguồn trước 17/12 | Không bắt buộc | Dũng |
| 3.1 Tiêu chí khảo sát | Đan | Outline; **thử trực tiếp ít nhất 1 mã QR** (chụp màn hình, ghi ngày) | Bảng T1–T7 | Quý |
| 3.2 EPCIS, PROV | Đan | Nguồn [3], [4]; bảng ánh xạ ở `D1_D2` mục 5 (chỉ lấy bảng) | Bảng đối chiếu EPCIS – PROV; bảng ánh xạ công đoạn | Dũng |
| 3.3–3.4 Giải pháp hiện có | Đan | `S1_khao_sat_giai_phap.md` | Bảng nhóm giải pháp × T1–T7; bảng khoảng trống | Quý |
| 4.1–4.3 | Quý | `mo_ta_de_tai_6.txt`, `ghi_nhan_hop_thay.txt`, quy trình mè | Bảng bên liên quan – nhu cầu; sơ đồ ngữ cảnh; sơ đồ quy trình; bảng bước – người ghi – dữ liệu – bằng chứng; bảng V1–V5 | Dũng, Đan |
| 4.4–4.5 Yêu cầu | Quý | Outline | Bảng yêu cầu chức năng (có cột loại căn cứ); bảng yêu cầu phi chức năng | Dũng |
| 5.1 Tổng quan, kiến trúc | Quý (hình: Dũng, hạn 17/12) | `D1_D2_schema_design.md` | Sơ đồ Digital Thread; sơ đồ kiến trúc chức năng; sơ đồ kiến trúc định hướng và phần hiện thực; hình kịch bản xuyên suốt | Dũng |
| 5.2 Mô hình dữ liệu | Dũng | `class_diagram.svg`, `schema.sql` | Sơ đồ lớp mức khái niệm; bảng ánh xạ thực thể; bảng so sánh phương án dữ liệu | Quý |
| 5.3 Bằng chứng, xác minh, lịch sử | Dũng | `schema.sql`, trigger, view | Sơ đồ trạng thái hoạt động; bảng quy tắc 4 nhãn; sơ đồ ánh xạ sang PROV | Quý |
| 5.4 Liên kết lô | Dũng | Seed mè, kết quả truy ngược QR-80 | Sơ đồ đồ thị lô; công thức tỷ trọng; bảng kết quả truy xuất | Quý |
| 5.5 Khai thác dữ liệu | Dũng (đoạn 1–2), Đan (đoạn 3–4) | `qr_sequence.mmd`; bố cục Stitch; khảo sát | Sơ đồ tuần tự tra cứu QR; bảng dữ liệu công khai; hình cấu trúc trang | Quý |
| 5.6 Công nghệ, hiện thực | Dũng | README, `schema.sql` | Sơ đồ triển khai; bảng công nghệ và lý do; mô tả dữ liệu thử nghiệm | Quý |
| 6.1–6.2 Phương pháp, dữ liệu | Quý | Bảng 6.1 trong outline; mô tả dữ liệu mẫu từ Dũng | Bảng tổng hợp phép đánh giá; ma trận kịch bản – mục tiêu | Dũng |
| 6.3–6.4 Kết quả | Dũng | Log kiểm thử v0.5.1 (103/103 trên hai hệ, 6 kịch bản); kết quả nhãn nếu kịp 19/12 | Bảng kết quả theo từng phép đánh giá | Quý, Đan |
| 6.5 Giới hạn | Quý | Outline; danh sách ở mục 4 | Bảng giới hạn | Dũng |
| Chương 7 | Quý | `huong_mo_rong_DATN.md`; mục "Phạm vi ĐACN và ĐATN" của plan v0.5.2 | Bảng kế hoạch / Gantt; bảng rủi ro | Dũng |
| Chương 8, tóm tắt | Quý | Viết **sau cùng**, khi chương 6 đã chốt | | Dũng, Đan |
| Phụ lục A, G | Đan | File khảo sát CSV (đã ẩn danh); bảng so sánh đầy đủ; biên bản thử QR | | Quý |
| Phụ lục B–F | Dũng | `schema.sql`, seed, cấu hình, log, câu truy vấn truy ngược tới file bằng chứng (đưa vào phụ lục C). Chỉ lấy bảng và dữ liệu; phần giải thích tự viết | | Quý |

## 6. Lịch 6 ngày

| Ngày | Việc | Mốc |
|---|---|---|
| **T4 16/12** | Quý lấy file mẫu Khoa, lập file chung, tạo khung đủ mục theo outline, chọn công cụ trích dẫn và tạo thư viện chung. Mỗi người viết khung ý cho từng đoạn và liệt kê hình cần vẽ. Đan thử trực tiếp mã QR, tìm nguồn cho 2.3, kiểm ẩn danh file khảo sát. Dũng code nhãn hiển thị (nếu làm) | Tối: khung ý đủ các chương |
| **T5 17/12** | Viết nháp. Quý: chương 1, 4. Đan: chương 2, 3. Dũng: hình cho 5.1, rồi 5.2–5.3 | Tối: nháp chương 1–3; **Dũng giao hình 5.1** |
| **T6 18/12** | Quý: 5.1, 6.1–6.2, 7. Đan: phụ lục A, G, 5.5 đoạn 3–4. Dũng: 5.4–5.6. Đọc chéo chương 1–4 | Tối: **gửi GVHD chương 1–4**, ghi rõ cần thầy góp ý điểm nào |
| **T7 19/12** | **12:00 chốt số liệu.** Dũng: 6.3–6.4, phụ lục B–F. Quý: 6.5. Đọc chéo chương 5 | Tối: nháp đủ chương 1–7 |
| **CN 20/12** | Quý viết chương 8 và tóm tắt, ghép file. Dũng đối chiếu mục 4 với code. Cả nhóm rà soát theo mục 7. Sửa theo góp ý của GVHD về chương 1–4 nếu đã có | Tối: **gửi GVHD bản đầy đủ** |
| **T2 21/12** | Sửa lần cuối, refresh trích dẫn, xuất PDF, kiểm PDF | **Nộp** |

**Sau 21/12:**
- Dũng: giao diện tạm của trang QR chạy dữ liệu mẫu, dời ngày dữ liệu mẫu.
- Đan: **đúng 2 slide** theo mẫu DefenseBoard (Project Fishbone và Evidence Board), không làm bộ slide dài. File tên `DACN_<MaNhom>_<TenDeTai>_DefenseBoard.pptx`, ghi đường dẫn báo cáo và repository. Theo hướng dẫn, 2 slide này dùng cho buổi trao đổi với GVHD trước khi bảo vệ. Nhóm hỏi lại GVHD xem buổi 06/01 có cần thêm slide trình bày hay không.

## 7. Rà soát trước khi gửi

**Đọc chéo.** Mỗi chương có một người không viết chương đó đọc lại:
- Quý đọc chương 5 và 6.3–6.4, để kiểm người không code vẫn hiểu được.
- Dũng đọc chương 2–4, 6.1–6.2, 6.5, để kiểm đúng kỹ thuật và khớp với thiết kế.
- Đan đọc chương 1, 7, 8, và kiểm mọi số liệu khảo sát khớp phụ lục A.

**Danh sách kiểm tra** (theo checklist của Khoa, cộng các điểm riêng của đề tài):
- [ ] Phần chữ do nhóm tự viết; không có đoạn văn chép từ plan hay tài liệu soạn cùng AI.
- [ ] Tên đề tài, hai mục tiêu, phạm vi viết giống nhau ở tóm tắt, chương 1, chương 6, chương 8.
- [ ] V1–V5, T1–T7, Mục tiêu 1/2 dùng cùng một nghĩa ở mọi chương.
- [ ] Không câu nào khẳng định quá dữ liệu: "đủ bằng chứng" không viết thành "thông tin đúng"; kết quả trên dữ liệu mô phỏng không suy rộng ra thực tế.
- [ ] Các dòng ở mục 4 đã được viết đúng: việc chưa làm không được viết như đã làm.
- [ ] Phần kế thừa, phần nhóm tự làm và phần có AI hỗ trợ được tách riêng (5.6 đoạn 7).
- [ ] Không còn tên bảng, tên view hay mã ca kiểm thử trong thân báo cáo, trừ mục 5.6 và phụ lục.
- [ ] Mọi hình, bảng có caption, có số và được dẫn trong chữ.
- [ ] Trích dẫn chèn bằng công cụ, kiểu IEEE, có ngày truy cập, nguồn đã được mở ra kiểm.
- [ ] Dữ liệu khảo sát đã ẩn danh.
- [ ] PDF: mục lục, phân trang, font, bảng tràn trang, "Hình ??", trích dẫn lỗi, placeholder như "[sẽ bổ sung]".

## 8. Việc cần làm sớm

| Việc | Người | Hạn |
|---|---|---|
| Lấy file mẫu báo cáo của Khoa; chọn Zotero hoặc Mendeley, tạo thư viện chung | Quý | 16/12 |
| Kiểm ẩn danh file khảo sát | Đan | 16/12 |
| Thử trực tiếp ít nhất một mã QR truy xuất (3.1), chụp màn hình, ghi ngày | Đan | 17/12 |
| Nguồn IEEE cho Digital Thread (2.3) | Đan | 17/12 |
| Nguồn website doanh nghiệp (4.1) | Quý | 17/12 |
| Hình cho 5.1 | Dũng | 17/12 |
| Bảng kết quả khảo sát đầy đủ (phụ lục A) | Đan | 18/12 |
| Báo nhóm nhãn hiển thị có kịp không | Dũng | 12:00 19/12 |
| Ghi chú dưới SD-14: ở ĐACN trang QR là giao diện tạm chạy dữ liệu mẫu, API làm ở ĐATN | Quý duyệt | 20/12 |
