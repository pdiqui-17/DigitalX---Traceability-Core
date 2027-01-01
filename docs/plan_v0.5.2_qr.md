# Kế hoạch v0.5.2: chuẩn bị lõi CSDL cho trang QR

> Chốt 01/12/2026, sau khi đối chiếu với code v0.5.1 (`db/`, `review/`). Rà soát lại 02/12, sửa theo review PR #2 ngày 03/12, bổ sung theo nhận xét GVHD về outline ngày 09/12 (Phụ lục G; cùng ngày nhóm chốt P1–P6, Phụ lục B2), sửa theo outline bản `Annotated_Outline_revised_for_DACN_final_v2` và đánh giá lõi ngày 15/12 (Việc 0, Việc 8). **Chia phạm vi ĐACN / ĐATN ngày 15/12** (mục "Phạm vi ĐACN và ĐATN" ngay dưới đây). Lịch sử từng lần sửa xem trong git.
> Người làm: Mạnh Dũng. Người duyệt: Duy Quý, Duy Đan.
> Căn cứ: `Project_Scope_Decision.txt` (SD-10, SD-12, SD-13, SD-14) và `D1_D2_schema_design.md` (mục 6A–6D, mục 8).
> Nếu file này và sổ quyết định nói khác nhau thì theo sổ quyết định.

**Cách đọc:** người duyệt chỉ cần đọc **Phần 1** (khoảng 2 phút). Người làm đọc thêm Phần 2 và các phụ lục.

---

# Phần 1 · Đọc nhanh

## Phạm vi ĐACN và ĐATN (chốt 15/12)

**Đọc mục này trước.** Từ 16/12 đến 21/12, người làm chủ yếu viết báo cáo, nên plan này chia làm ba mốc. Nội dung chi tiết của từng việc ở Phần 2 giữ nguyên; mục này chỉ quyết định **việc nào làm khi nào**. Nếu mục này và phần còn lại của plan nói khác nhau về thời điểm thì theo mục này.

| Mốc | Việc | Ghi chú |
|---|---|---|
| **1 · Trước 12:00 thứ Bảy 19/12** (mốc chốt số liệu của báo cáo) | **Việc 1** (nhãn hiển thị), nếu kịp | Có thêm kết quả phân loại 4 nhãn cho chương 6. Demo 06/01 cũng cần nhãn. Không kịp thì chuyển sang mốc 2; báo cáo vẫn đứng được trên v0.5.1 |
| | **Việc 0** (đổi tên `commingling`), không bắt buộc | Vài giờ, không thêm ca kiểm thử. Không làm thì phụ lục B của báo cáo ghi một câu "tên mã khác nghĩa EPCIS"; làm ở mốc 2 |
| **2 · 22/12/2026 – 05/01/2027** (chuẩn bị demo) | Việc 0, Việc 1 nếu chưa làm ở mốc 1 | |
| | **Giao diện tạm của trang QR chạy dữ liệu mẫu**: phần "Giao diện" của Việc 6 và script sinh dữ liệu mẫu | Chưa có backend, API và truy vấn một chai (Việc 5). Script sinh dữ liệu mẫu đọc thẳng các view hiện có (`v_lot_status`, `v_lot_sources`, `v_lot_timeline`, `v_record_display_state`) lọc theo mã, rồi lọc qua danh sách cột cho phép. Bỏ các cột chỉ có sau Việc 8 (`integrity_state`, `on_schedule_ratio`, `source_no`, `verifier_scope`) và các component dùng chúng |
| | **Ngày trong dữ liệu mẫu**: làm 8I (dời ngày seed), **hoặc** lùi ngày ngay lúc sinh file mẫu | Để nhật ký trên màn demo không hiện mốc sau ngày 06/01/2027. Làm 8I thì chạy lại kiểm thử và cập nhật ngày cứng trong K1–K6; lùi khi sinh file mẫu thì không đụng seed và kiểm thử |
| **3 · ĐATN** | Việc 2, 3, 4; Việc 5; backend và API của Việc 6; Việc 7 bản đầy đủ; toàn bộ Việc 8, trừ phần sửa seed 995 kg của 8E đã làm ngày 19/12 (8I nếu chưa làm ở mốc 2) | Báo cáo ĐACN trình bày các cơ chế này là **thiết kế, chưa hiện thực** (chương 5), ghi giới hạn hiện tại (mục 6.5) và đưa vào kế hoạch (chương 7). Thứ tự khi làm ở ĐATN giữ như cũ: 2 → 3 → 4 → 8 → 5 → 6 → 7 |

**Đạt ở ĐACN** (hết mốc 2, trước buổi 06/01/2027):
- `smoke_test` đạt **116/116** (103 ca cũ cộng L1–L11, và T1–T2 của 8J làm sớm ngày 30/12) trên cả SQLite và PostgreSQL; K1–K6 đạt 6/6;
- giao diện tạm chạy đủ ba màn (tóm tắt, nguồn, nhật ký) và các màn lỗi trên dữ liệu mẫu sinh từ view, bản điện thoại 390 px;
- điện thoại quét được mã QR in ra và mở được trang (dữ liệu mẫu).

Các điều kiện đạt ở mục "Thứ tự và điều kiện đạt" bên dưới (165 ca, API 7/7, 100 ms) trở thành điều kiện của **ĐATN**.

**SD-14** ghi trang QR là điều kiện nghiệm thu ĐACN; SD-04 ghi "trang QR tra cứu lô chai trên dữ liệu mock: bắt buộc". Theo cách chia này, ở ĐACN điều kiện đó được đáp ứng bằng giao diện tạm chạy dữ liệu mẫu; API thật làm ở ĐATN. Thêm ghi chú có ngày dưới SD-14 nói rõ điểm này (Duy Quý duyệt), không sửa nội dung quyết định.

**Outline báo cáo không phải sửa**: outline đã viết theo v0.5.1 và đã đặt 4 nhãn, API, trang QR, phần đo đạc vào ĐATN. Nếu Việc 1 xong ở mốc 1 thì chỉ sửa nhẹ 6.3, 6.4, 7.1 (chuyển phần nhãn sang "đã làm"). Cách viết từng mục: `plan_bao_cao_DACN.md`.

## Đợt này làm gì

Trang QR là điều kiện nghiệm thu (SD-14). Người mua quét mã trên chai, trang đọc dữ liệu từ lõi CSDL. Trước khi làm trang, lõi còn **4 chỗ hở** (Việc 1–4), **một tên mã sai nghĩa** (Việc 0) và **các chỗ thiết kế tìm ra khi đánh giá ngày 15/12** (Việc 8). Đợt này sửa tên mã, vá các chỗ đó rồi làm trang.

| Việc | Vấn đề hiện nay (nói đơn giản) | Sau khi làm |
|---|---|---|
| **0. Đổi tên loại sự kiện gộp** | Lõi gọi việc trộn hạt của nhiều hộ là `aggregation`. Theo GS1 EPCIS, AggregationEvent là xếp đơn vị con vào đơn vị cha mà con vẫn giữ mã (thùng lên pallet); trộn hạt không tách lại được là TransformationEvent. Outline (bảng thuật ngữ, 3.2, 5.4) theo đúng EPCIS, nên tên mã trong lõi sẽ bị hỏi. | Đổi thành `commingling` (lô ra: `commingled`). Vẫn giữ riêng hai bước nghiệp vụ gộp/trộn và chuyển hóa; cả hai ánh xạ sang TransformationEvent. Tên `aggregation` để dành cho đúng nghĩa EPCIS khi sau này đóng chai vào thùng. |
| **1. Nhãn hiển thị** | Lõi chỉ có hai thông tin rời: "đủ ảnh chưa" và "đã xác minh chưa". Mỗi nơi tự ghép thành nhãn thì mỗi nơi hiện một kiểu. Ví dụ: hoạt động đã xác minh nhưng 0 ảnh, nơi này hiện "Đã xác minh", nơi kia hiện "Thiếu bằng chứng". | Lõi trả sẵn đúng 1 trong 4 nhãn: *Bị từ chối*, *Thiếu bằng chứng*, *Đã xác minh*, *Tự khai, chưa xác minh*. Mọi nơi dùng chung. |
| **2. Gỡ ảnh gắn nhầm** | Gắn nhầm ảnh vào sự kiện lô thì không gỡ được, và ảnh sai vẫn được tính là minh chứng. (Ảnh gắn vào lô đất, chứng nhận hay bản ghi lô cũng không gỡ được, nhưng hiện không view nào đếm các ảnh này.) | Có thể "rút" ảnh nhầm, ghi rõ ai rút, khi nào, vì sao. Không xóa gì. Ảnh đã rút không được tính nữa. |
| **3. Cấu hình minh chứng đổi về sau** | Thêm yêu cầu "đóng gói phải có ảnh" hôm nay thì chai đã in QR từ hôm qua tự chuyển sang "thiếu minh chứng", dù chai không đổi gì. | Yêu cầu mới có **ngày bắt đầu hiệu lực**, chỉ áp cho sự kiện ghi từ ngày đó. Chai cũ giữ nguyên kết luận. |
| **4. Cấu hình thuốc đổi về sau** | Thêm luật cách ly sau thu hoạch thì không biết luật có trước hay sau. Đổi loại vật tư từ "thuốc BVTV" sang "phân bón" thì vi phạm cách ly đã có **biến mất không dấu vết**. | Luật ghi lại ai thêm, thêm khi nào; luật thêm sau thu hoạch thì có cảnh báo nội bộ. Không đổi được loại vật tư đã dùng. (Hiện kết luận cách ly trên trang QR: hoãn sang ĐATN, xem P1.) |
| **8. Sửa thiết kế sau đánh giá 15/12** (làm trước Việc 5) | Trạng thái lô tính theo cả chu kỳ nên lô đợt 1 bị tính cả việc sau khi hái (G2). Lần làm bị từ chối rồi làm lại vẫn bị tính "thiếu". Không dựng lại được trang lúc in chai. Trộn hàng ngoài vào lô vẫn hiện "Truy được 100%" (seed đang dùng quá 5 kg hạt mà trang không báo). QA cùng công ty xác minh vẫn hiện "Đã xác minh". So ngày theo UTC. Seed ghi ngày tháng 02/2027, sau buổi demo. | Trạng thái theo từng đợt thu hoạch; bản đại diện ưu tiên lần làm đạt; truy vấn tại thời điểm `as_of`; cảnh báo khối lượng và bằng chứng đi vào trạng thái lô; chỉ vai trò xác minh mới được xác minh, hiện "nội bộ / độc lập"; ngày theo giờ Việt Nam; seed lùi 12 tháng; rút được hoạt động ghi nhầm (có lý do, có cảnh báo khi rút bản đã xác minh); cảnh báo khi nâng khối lượng lô để xóa cảnh báo. Lỗi nhập của sự kiện lô vẫn chưa sửa được (giới hạn 12). |
| **5. Truy vấn một chai cho nhanh** | Hiện mở 1 chai phải tính cho mọi lô trong hệ thống (1,5 giây ở 2.000 lô). | Truy vấn chỉ tính đúng lô được quét, mục tiêu dưới 100 ms (xem đề xuất P3). |
| **6. Trang QR** | Chưa có. Đã có bố cục tham khảo trên Stitch (project "Graduation Project Web UI"). | Quét mã → màn tóm tắt → xem nguồn → xem nhật ký. Code giao diện viết tay, chia component nhiều tầng; Stitch chỉ dùng làm tham chiếu bố cục. |

Việc 3 và 4 thực chất là **cùng một loại lỗi**: cấu hình dùng chung được thêm hoặc sửa sau khi dữ liệu đã ghi, làm kết luận cũ đổi theo. Đợt này rà **mọi** bảng cấu hình chứ không chỉ hai trường hợp đã biết:

| Bảng cấu hình | Ảnh hưởng tới kết luận? | Tình trạng |
|---|---|---|
| `crop_profile`, `stage`, `activity_type`, yêu cầu minh chứng theo loại hoạt động | Có (thiếu bước, thiếu ảnh) | **Đã khóa ở v0.5.1**: không sửa, không xóa; không thêm khi crop profile đã có chu kỳ. Muốn đổi thì tạo phiên bản crop profile mới (RV1, RV2) |
| Yêu cầu minh chứng theo loại sự kiện lô | Có (chuỗi thiếu minh chứng) | Không sửa được nhưng **thêm được lúc nào cũng được** → **Việc 3** |
| `material_crop_rule` (luật cách ly) | Có (vi phạm cách ly) | Không sửa được nhưng **thêm được** → **Việc 4** |
| `input_material` (vật tư) | Có: chỉ thuốc BVTV mới bị xét cách ly | **Sửa được tự do.** Đã chạy thử trên seed mè: đổi `kind` của thuốc X sang `fertilizer` thì vi phạm cách ly và cảnh báo thiếu luật đều biến mất → **Việc 4** |
| `variety` (giống) | Không (chỉ để hiển thị) | Giữ nguyên |
| `agent.role` | Có, trên trang: A3 hiện vai trò người xác minh (6A.3) | **Sửa được tự do** (bảng `agent` không có trigger). Đổi vai trò của một kỹ thuật viên đã xác minh thì nhật ký trên QR đổi theo → **Việc 1** |
| `certification` | Không lên trang QR (A1–A3 không đọc) | Sửa được tự do, kể cả ngày hiệu lực. Ngoài phạm vi trang; ghi giới hạn |

Sau đợt này, không còn bảng nào **mà trang QR đọc** thay đổi được kết luận đã có mà không để lại dấu vết. `certification` vẫn sửa được nhưng không lên trang (giới hạn 7).

## Nguyên tắc chung

> Kết luận trên QR **được đổi** khi dữ liệu của chính chai đó được đính chính, kèm lý do (Việc 2).
> Kết luận **không được đổi** chỉ vì ai đó sửa cấu hình dùng chung về sau (Việc 3, 4).

Câu này dùng để trả lời khi hội đồng hỏi: "Sao Việc 3 chặn đổi kết luận mà Việc 2 lại cho phép?"

## Thứ tự và điều kiện đạt

Mục này mô tả toàn bộ đợt v0.5.2. Từ 15/12, phần sau mốc 2 làm ở ĐATN (xem "Phạm vi ĐACN và ĐATN").

- **Thứ tự: 0 → 1 → 2 → 3 → 4 → 8 → 5 → 6 → 7**. Việc 1–6 giữ thứ tự SD-14; Việc 0 làm trước để mọi ca kiểm thử mới viết theo tên mới; Việc 8 chen trước Việc 5 vì đổi logic mà bộ sinh truy vấn của Việc 5 phải dùng. Xong mỗi việc thì chạy lại toàn bộ kiểm thử trên cả SQLite và PostgreSQL rồi mới sang việc sau.
- **Đạt khi:**
  - `smoke_test` đạt **165/165** ca trên cả SQLite và PostgreSQL (cách đếm ở Phụ lục A);
  - `review_tests` không còn phát hiện chưa xử lý; G2 được xử lý ở Việc 8A nên bỏ khỏi danh sách giới hạn;
  - mỗi truy vấn của trang QR chạy dưới 100 ms (p95) ở 2.000 lô, đo trên PostgreSQL (SQLite đo để đối chiếu). Theo P3 (duyệt 09/12), đây là mục tiêu nội bộ; báo cáo chỉ ghi số đo;
  - kiểm thử API của trang QR đạt 7/7 ca, chạy trên PostgreSQL;
  - quét được mã QR in ra bằng điện thoại thật.

## Quyết định cần người duyệt biết

1. **Kết luận cách ly trên trang QR (đề xuất P1): hoãn sang ĐATN (09/12), đưa vào câu hỏi cho GVHD (G4).** Thiết kế giữ ở Việc 4, phần "Hiện trên trang QR". Ở ĐACN không làm `v_harvest_phi_state`, các cột `phi_*`, ca Z6, Z7; chưa thêm SD-19 vào sổ. Phần lõi của Việc 4 vẫn làm đủ.
2. **CSDL của trang QR là PostgreSQL.** SQLite chỉ còn dùng để chạy kiểm thử nhanh: SD-15 chốt mọi kiểm thử chạy cả hai hệ, và mỗi lần chạy trên SQLite chỉ mất vài giây. **Backend: tạm chốt NestJS (TypeScript) ngày 09/12** (P2), dùng driver `pg` và `zod` để kiểm dữ liệu trả ra; có thể đổi sau. Các ràng buộc ở Việc 6 vẫn áp dụng dù đổi công nghệ.
3. **Gỡ ảnh nhầm là thao tác một chiều.** Lỡ gỡ nhầm thì tải lại đúng file đó và gắn lại.

## Hạn và mục tiêu

Nộp báo cáo ĐACN 21/12/2026, báo cáo trước hội đồng 06/01/2027. Việc nào làm trước hạn nộp, việc nào làm trước demo, việc nào sang ĐATN: theo mục "Phạm vi ĐACN và ĐATN" (chốt 15/12). Mục tiêu cũ ngày 09/12 (xong Việc 1–7 trước hạn nộp) không còn áp dụng. Các đề xuất P1–P6 sinh từ nhận xét GVHD ngày 09/12 và tình trạng của chúng: Phụ lục B2. Việc ↔ mục outline và mốc từng việc: Phụ lục G.

---

# Phần 2 · Chi tiết cho người làm

## Từ ngữ

| Từ | Nghĩa trong plan này |
|---|---|
| **Hoạt động** | Việc làm ở ruộng: bón phân, phun thuốc, thu hoạch… (`activity`). Có bản sửa (`activity_revision`). |
| **Sự kiện lô** | Việc làm với lô hàng sau thu hoạch: gộp, ép, đóng gói… (`lot_event`). Không có bản sửa. |
| **Liên kết minh chứng** | Một dòng gắn một ảnh hoặc file vào một hoạt động, sự kiện lô, lô đất hoặc chứng nhận (`evidence_link`). |
| **Hai trục trạng thái** | `evidence_completeness` (đủ minh chứng chưa) và `verification_state` (đã xác minh chưa). Hai trục tách riêng theo QĐ7. |
| **Cấu hình dùng chung** | Dữ liệu nhiều chu kỳ, nhiều chai cùng dùng: yêu cầu minh chứng, luật cách ly, vật tư, vai trò người xác minh… (bảng đầy đủ ở Phần 1). |
| **`recorded_at`** | Thời điểm dữ liệu được ghi vào hệ thống. Khác với `occurred_at` là thời điểm việc thật sự xảy ra. |
| **View sinh** | View viết trong `gen_views.py`, sinh ra hai bản SQL cho SQLite và PostgreSQL. Không sửa tay file sinh. |
| **Minh chứng / bằng chứng** | Cùng một nghĩa (evidence). Phần thân plan viết từ trước nên còn dùng "minh chứng"; outline báo cáo dùng "bằng chứng". **Mọi chữ hiển thị cho người dùng** (nhãn, trang QR) dùng "bằng chứng" (chốt 15/12). Tên cột `evidence_*` giữ nguyên. |

Fixture của `smoke_test` dùng các đối tượng sau: chai QR-80, QR-250 (mè), QR-LAC-200 (lạc); sự kiện gộp `e_gop`, sự kiện ép `e_ep`. Mọi sự kiện trong fixture có `recorded_at = 2026-11-25`.

---

## Việc 0 · Đổi tên loại sự kiện gộp thành `commingling` (chốt 15/12)

**Vấn đề.** `lot_event.event_type = 'aggregation'` đang dùng cho việc trộn hạt của nhiều hộ thành một lô (`ev_gop` trong seed). Theo GS1 EPCIS 2.0:
- AggregationEvent: đưa đơn vị con vào đơn vị cha, con **vẫn giữ mã** và tách ra lại được (thùng lên pallet, chai vào thùng);
- TransformationEvent: đầu vào được dùng hoặc tiêu thụ để tạo đầu ra mới, không tách lại được. Trộn hạt nhiều nguồn (commingling) thuộc loại này.

Outline báo cáo (bảng thuật ngữ, 3.2 đoạn 1, 5.4 đoạn 1) đã ánh xạ đúng như vậy. Tên mã `aggregation` trong schema mâu thuẫn với chương 3.

**Mô hình nghiệp vụ không đổi.** Lõi vẫn tách riêng hai bước, đúng với hai thuật ngữ "Gộp lô" và "Chuyển hóa" trong outline: gộp/trộn (hạt → hạt, không đổi sản phẩm) và chuyển hóa (hạt → dầu). Chỉ đổi tên mã.

**Cách làm.**

| Chỗ | Cũ | Mới |
|---|---|---|
| `lot_event.event_type`, `evidence_requirement.lot_event_type` (CHECK) | `'aggregation'` | `'commingling'` |
| `lot.lot_type` (CHECK) | `'aggregated'` | `'commingled'` |
| `gen_triggers.py` (`OUTPUT_TYPE`), `gen_views.py` (hai chỗ ánh xạ loại sự kiện → loại lô) | như trên | như trên |
| `seed_me.sql`: `er_gop_weigh`, `ev_gop`, lô đầu ra của `ev_gop` | như trên | như trên |
| `smoke_test.py` (khoảng 14 chỗ), `review_tests.py` (khoảng 15 chỗ) | như trên | như trên |
| File sinh (`triggers_*.sql`, `views_*.sql`) | | Sinh lại, không sửa tay |

- Mã định danh trong seed và fixture (`ev_gop`, `e_gop`, `er_gop_weigh`) giữ nguyên: đây là tên đối tượng, không phải loại.
- Không cần chuyển dữ liệu cũ: mọi bài kiểm tra đều tạo CSDL mới từ `schema.sql`.
- **Ánh xạ EPCIS theo từng loại**, ghi vào `D1_D2_schema_design.md` mục 5 (thay cho dòng chung "Aggregation / Transformation / Transaction / ObjectEvent"):

  | `event_type` | Nghĩa | GS1 EPCIS |
  |---|---|---|
  | `commingling` | Trộn hạt từ nhiều lô thành một lô mới | TransformationEvent |
  | `transformation` | Ép hạt thành dầu | TransformationEvent |
  | `packaging` | Chiết dầu từ lô dầu vào lô chai | TransformationEvent |
  | `purchase`, `transport` | Mốc thu mua, vận chuyển (chỉ ghi thời điểm, theo phạm vi 1.4) | ObjectEvent / TransactionEvent |
  | *(chưa có)* | Đóng chai vào thùng, chai vẫn giữ mã | AggregationEvent: để dành tên `aggregation` khi làm |

- Outline 5.4 nhắc sự kiện "tiếp nhận". Lõi không có loại riêng; tiếp nhận tại nhà máy ghi bằng mốc `purchase`. Ghi câu này vào ánh xạ ở Phụ lục B của báo cáo.

**Kiểm thử.** Không thêm ca. Chạy lại 103 ca `smoke_test`, K1–K6 và `review_tests` trên cả SQLite và PostgreSQL, phải giữ nguyên kết quả. Thêm một dòng kiểm tra bằng `grep`: sau khi đổi, không còn chuỗi `'aggregation'` hay `'aggregated'` trong `db/`, `review/` (trừ chú thích giải thích lý do đổi).

---

## Việc 1 · Nhãn hiển thị (SD-13)

**Vấn đề.** Hai trục trạng thái nằm ở hai view: `v_activity_status` cho hoạt động, `v_lot_event_status` cho sự kiện lô. Chưa có chỗ nào ghép hai trục thành nhãn.

**Cách làm.** Thêm view `v_record_display_state`, ghép cả hoạt động và sự kiện lô. Xét các luật từ trên xuống, gặp luật đúng thì dừng:

| # | Điều kiện | Mã nhãn | Chữ hiển thị |
|---|---|---|---|
| 1 | Bị từ chối | `rejected` | Bị từ chối |
| 2 | Thiếu minh chứng hoặc thiếu đầu vào | `incomplete` | Thiếu bằng chứng |
| 3 | Đủ (hoặc không yêu cầu) minh chứng, đã xác minh | `verified` | Đã xác minh |
| 4 | Đủ (hoặc không yêu cầu) minh chứng, chưa xác minh | `self_declared` | Tự khai, chưa xác minh |

- Luật 2 đứng trước luật 3, nên "đã xác minh nhưng 0 ảnh" sẽ ra *Thiếu bằng chứng*.
- **Chữ nhãn chốt 15/12:** dùng "bằng chứng" cho khớp bảng thuật ngữ của outline (5.3 đoạn 4 ghi "Thiếu bằng chứng"). SD-13 trong sổ đang ghi "Thiếu minh chứng": thêm ghi chú có ngày dưới SD-13, không sửa nội dung quyết định.
- "Không yêu cầu" (`not_required`) xếp như "đủ": không có yêu cầu thì không thể thiếu.
- **Chữ nhãn chỉ nằm trong view này.** Trang hiển thị chữ lấy từ view. Kiểm thử so mã nhãn, không so chữ.

**Vì sao làm view mới, không thêm cột vào `v_activity_status`.**
1. `v_activity_status` là dữ liệu gốc, có 4 view khác đọc để tính toán. Nhãn là thứ để hiển thị. QĐ7 tách hai trục chính vì "đã xác minh" từng che mất "thiếu minh chứng". Đặt nhãn vào view gốc thì dễ có view tính toán lọc theo nhãn, và lỗi cũ quay lại.
2. Nhãn cần thêm mức công khai và vai trò người xác minh, còn các view tính toán không cần hai thông tin này.
3. Nhãn phải phủ cả sự kiện lô. Thêm cột vào view gốc thì phải chép cùng một luật sang hai nơi, trái với SD-13.

**Chi tiết kỹ thuật.** View đặt cuối `views_<hệ>.sql`, là `UNION ALL` của hai nguồn. Khóa `(record_kind, record_id)` khớp với `(kind, ref_id)` của `v_lot_timeline`.

| Cột | Với hoạt động | Với sự kiện lô |
|---|---|---|
| `record_kind` | `'activity'` | `'lot_event'` |
| `record_id` | `activity_id` | `event_id` |
| `evidence_completeness`, `verification_state` | từ `v_activity_status` | từ `v_lot_event_status` |
| `label_code`, `label_text` | theo bảng trên | theo bảng trên |
| `public_level` | `activity_type.public_level` | `'summary'` |
| `verifier_role` | vai trò của người ra kết luận đang hiệu lực (`v_verification_effective`); NULL nếu chưa xác minh | như vậy, theo `lot_event_id` |
| `verified_at` | thời điểm của kết luận đang hiệu lực | như vậy |

View không chứa tên người, `agent_id` hay `note`.

- **Khóa vai trò người xác minh.** Trigger `trg_agent_role_guard` (`gen_triggers.py`, BEFORE UPDATE OF `role` ON `agent`): chặn đổi `role` khi agent đã là `verifier_id` của ít nhất một dòng `verification`. Lý do: `verifier_role` hiện trên QR, đổi vai trò về sau sẽ đổi nhật ký của chai đã in mà không để dấu vết. Người đổi vị trí công việc thì tạo agent mới. Các trường khác của `agent` (vd sửa chính tả tên) vẫn sửa được.
- **`summary` và `detail`:** ở v0.5.2, A3 không trả thuộc tính hoạt động nên hai mức này hiện giống nhau; chỉ `private` khác (chỉ đếm). Ghi rõ để không bị hỏi "hai mức khác nhau ở đâu".

**Kiểm thử** (nhóm L trong `smoke_test.py`). Fixture cần thêm một loại hoạt động có `public_level = 'private'`, khai ở phần cấu hình **trước** khi tạo chu kỳ, vì sau đó cấu hình bị khóa (RV1, RV2).

| Mã | Ca | Mong đợi |
|---|---|---|
| L1 | Hoạt động bị từ chối, đủ ảnh | `rejected` |
| L2 | Đã xác minh, 0 ảnh | `incomplete` |
| L3 | Thiếu đầu vào | `incomplete` |
| L4 | Đủ ảnh, đã xác minh | `verified` |
| L5 | Đủ ảnh, chưa xác minh | `self_declared` |
| L6 | Sự kiện lô không yêu cầu ảnh: chưa / đã xác minh | `self_declared` / `verified` |
| L7 | Hoạt động loại `private` | `public_level = 'private'` |
| L8 | Kết luận xác minh bị thay bằng kết luận mới | `verifier_role` là vai trò của người ra kết luận mới |
| L9 | Mọi dòng hoạt động và sự kiện lô trong `v_lot_timeline` | đều có nhãn |
| L10 | Tìm 4 chữ nhãn **trong chuỗi SQL/JS/TS** (`'…'`, `"…"`, `` `…` ``), không tính chú thích, ở `gen_views.py`, `schema.sql`, `apps/`, `packages/`, `tools/`; bỏ qua mọi thư mục `mocks/` (dữ liệu sinh từ view, không phải code), `node_modules/` và thư mục build | mỗi chữ chỉ xuất hiện trong định nghĩa view này |
| L11 | Đổi `role` của agent đã xác minh; đổi `role` của agent chưa xác minh lần nào | lần đầu bị chặn đúng lý do; lần sau thành công |

---

## Việc 2 · Gỡ ảnh gắn nhầm (SD-10)

**Vấn đề.** Bảng `evidence_link` chỉ cho ghi thêm.
- Với hoạt động, có thể gỡ ảnh bằng cách tạo bản sửa mới rồi gắn lại ảnh đúng. Nhưng kết luận xác minh gắn với bản cũ nên mất hiệu lực, dù nội dung hoạt động không đổi.
- Với sự kiện lô: không có bản sửa nên **không gỡ được**, và ảnh sai vẫn được `v_lot_event_status` đếm.
- Với lô đất, chứng nhận, bản ghi lô: cũng không gỡ được, nhưng **hiện không view nào đếm** các liên kết này (chỉ `v_activity_status` và `v_lot_event_status` đếm minh chứng). Rút ảnh ở ba chỗ này chỉ để ghi lại là ảnh gắn nhầm, không đổi kết luận nào trên trang.

**Cách làm.** Thêm bảng ghi các lần "rút" liên kết. Liên kết đã rút không được đếm nữa. Không xóa và không sửa dòng nào.

**Chi tiết kỹ thuật.**
- **Bảng mới** `evidence_link_retraction`, chỉ cho ghi thêm, đặt ngay sau `evidence_link` trong `schema.sql`:

  | Cột | Kiểu | Ràng buộc |
  |---|---|---|
  | `retraction_id` | TEXT | PK |
  | `link_id` | TEXT | NOT NULL, UNIQUE, FK `evidence_link` (mỗi liên kết rút tối đa một lần) |
  | `retracted_by` | TEXT | NOT NULL, FK `agent` |
  | `retracted_at` | TIMESTAMP | NOT NULL |
  | `reason` | TEXT | NOT NULL, `CHECK (LENGTH(TRIM(reason)) > 0)` |
  | `replacement_link_id` | TEXT | Được để trống. FK `evidence_link`. Theo SD-10. Chỉ ghi lại "rút ảnh này vì đã có ảnh kia", không dùng để đếm |

- **Trigger** (`gen_triggers.py`):
  - thêm vào `APPEND_ONLY`: `"evidence_link_retraction": [(["retraction_id"], None), (["link_id"], None)]`;
  - `trg_retraction_check` (BEFORE INSERT) chặn ba trường hợp: `retracted_at` trước `linked_at` (SQLite so bằng `julianday`); `replacement_link_id` trùng `link_id`; `replacement_link_id` trỏ tới liên kết có đích khác.
- **View mới** `v_evidence_link_effective` trong `schema.sql`, đặt trước `v_activity_status`: các liên kết chưa bị rút.

  ```sql
  CREATE VIEW v_evidence_link_effective AS
  SELECT l.* FROM evidence_link l
  WHERE NOT EXISTS (SELECT 1 FROM evidence_link_retraction r WHERE r.link_id = l.link_id);
  ```

- **Đổi nguồn** của `v_activity_status` và `v_lot_event_status` từ `evidence_link` sang view mới. Phép đếm giữ nguyên. Các view phía sau tự nhận kết quả mới.
- **Cảnh báo nội bộ** `verified_then_evidence_retracted` trong `v_integrity_issues`: ảnh bị rút sau khi bản ghi đã được xác minh. Chỉ xét bản ghi hoạt động hiện hành, bản ghi lô hiện hành và sự kiện lô. Thêm hàm `ts()` vào `DIALECTS` để so thời điểm, không so chuỗi. Khi kỹ thuật viên xác minh lại sau lần rút, cảnh báo tự hết.

**Hệ quả cần biết.**
- Rút ảnh làm thiếu minh chứng thì nhãn tự thành *Thiếu bằng chứng*. Nếu vẫn còn đủ ảnh thì nhãn giữ *Đã xác minh*, chỉ có cảnh báo nội bộ.
- **Lỡ rút nhầm:** không rút lại được lần rút. Cách hoàn tác: tải lại đúng file đó thành một minh chứng mới rồi gắn lại.
- Cùng một file tải lên hai lần và gắn hai lần vào một đích thì rút một liên kết, file vẫn được đếm. Giao diện nhập liệu nên gợi ý rút mọi liên kết của cùng file.
- Rút phiếu cân của sự kiện gộp `e_gop` làm QR-80 và QR-250 chuyển sang thiếu minh chứng. Thay đổi này đúng với nguyên tắc chung.

**Kiểm thử** (nhóm X, đặt cuối `smoke_test.py` vì các ca này làm đổi trạng thái):

| Mã | Ca | Mong đợi |
|---|---|---|
| X1 | Rút ảnh duy nhất của hoạt động đủ ảnh | thiếu minh chứng, nhãn `incomplete` |
| X2 | Rút phiếu cân của `e_gop` | `e_gop` thiếu minh chứng; QR-80, QR-250 `chain_evidence_state = 'incomplete'` |
| X3 | Rút hai lần cùng một liên kết | bị chặn |
| X4 | Lý do để trống (NULL) | bị chặn |
| X5 | Lý do chỉ có dấu cách | bị chặn |
| X6 | Thời điểm rút trước thời điểm gắn | bị chặn, đúng lý do |
| X7 | Ảnh thay thế gắn vào đích khác; ảnh thay thế chính là liên kết bị rút | cả hai bị chặn, đúng lý do |
| X8 | Sửa hoặc xóa lần rút | bị chặn |
| X9 | Rút ảnh của bản ghi đã xác minh | có cảnh báo; xác minh lại thì cảnh báo hết |
| X10 | Hoàn tác: tải lại đúng file, gắn lại | đủ minh chứng trở lại |
| X11 | Hai bản tải lên của cùng một file gắn vào một đích, rút một | vẫn đủ minh chứng |

TRUNCATE chỉ có trên PostgreSQL nên kiểm ở phần `pg` của `review_tests.py`.

---

## Việc 3 · Yêu cầu ảnh có ngày hiệu lực (RV14)

**Vấn đề.** Yêu cầu minh chứng theo loại hoạt động đã bị khóa khi crop profile có chu kỳ. Yêu cầu theo loại sự kiện lô thì không gắn crop profile nên thêm lúc nào cũng được. Ví dụ: thêm "đóng gói phải có ảnh" thì QR-80, QR-250 (đã in) tự chuyển sang thiếu minh chứng.

**Cách làm.** Yêu cầu theo sự kiện lô phải có **ngày bắt đầu hiệu lực** (`valid_from`), và chỉ áp cho sự kiện **ghi** từ ngày đó. Không cho đặt ngày hiệu lực lùi về trước sự kiện đã ghi.

**Chi tiết kỹ thuật.**
- **Bảng** `evidence_requirement`: thêm cột cuối `valid_from DATE` và `CHECK ((lot_event_type IS NULL) = (valid_from IS NULL))`. Nghĩa là yêu cầu theo sự kiện lô bắt buộc có ngày, còn yêu cầu theo hoạt động để trống vì đã có cơ chế khóa theo crop profile.
- **View** `v_lot_event_status`: chỉ áp yêu cầu có `valid_from <= ngày(recorded_at)`, áp ở **cả hai** nhánh `missing_evidence` và `not_required`. Nếu chỉ lọc một nhánh thì sự kiện cũ vẫn bị đổi từ "không yêu cầu" sang "đủ". Dùng `recorded_at` chứ không dùng `occurred_at`, vì ghi lùi `occurred_at` là cách dễ nhất để né yêu cầu.
- **Chuyển** `v_lot_event_status` và `v_lot_chain_events` từ `schema.sql` sang `gen_views.py`, vì view đầu có phép so ngày và view sau phụ thuộc view đầu. Cuối `schema.sql` ghi chú hai view đã chuyển.
- **Trigger** `trg_evidence_requirement_event_guard` (BEFORE INSERT, chỉ xét dòng có `lot_event_type`): chặn nếu đã có sự kiện cùng loại ghi vào ngày ≥ `valid_from`. Trigger không phụ thuộc đồng hồ máy nên seed với ngày quá khứ vẫn nạp được. Hệ quả: yêu cầu thêm trong ngày chỉ áp từ ngày hôm sau.
- **Không sửa** `f_config_in_use`.
- **Seed:** dòng `er_gop_weigh` thêm `'2026-01-01'`; các dòng theo loại hoạt động thêm `NULL`.

**Giới hạn còn lại.**
- `recorded_at` do client gửi lên. Client cố tình khai `recorded_at` lùi vẫn né được. Hết hẳn khi máy chủ trung tâm tự đặt thời điểm này (SD-06, ĐATN).
- Mỗi cặp (loại sự kiện, loại minh chứng) chỉ có một yêu cầu, nên chưa tăng được số ảnh tối thiểu về sau. Để ĐATN.

**Kiểm thử.**

| Mã | Ca | Mong đợi |
|---|---|---|
| V2 (viết lại) | Thêm yêu cầu ảnh cho sự kiện ép, hiệu lực `2026-11-26` | QR-80 không đổi; `e_ep` vẫn "không yêu cầu" |
| V3 (viết lại) | Sự kiện ép mới `e_ep2` ghi ngày `2026-11-27`, chưa có ảnh; sau đó gắn ảnh | thiếu minh chứng; gắn ảnh xong thì đủ |
| Y1 | Thêm yêu cầu cho đóng gói, hiệu lực `2026-11-25` (hồi tố) | bị chặn, đúng lý do |
| Y2 | Yêu cầu theo loại hoạt động mà có ngày hiệu lực | bị chặn |
| Y3 | Yêu cầu theo loại sự kiện mà thiếu ngày hiệu lực | bị chặn |

Viết lại ca **RV14** trong `review_tests.py`. Ca chỉ đạt khi cả hai ý đúng: (a) thêm yêu cầu với ngày hiệu lực sau thì INSERT thành công và QR-80, QR-250 không đổi; (b) thêm với ngày hiệu lực hồi tố thì bị chặn đúng lý do.

---

## Việc 4 · Cấu hình thuốc đổi về sau (RV15 và loại vật tư)

**Vấn đề.**
- (a) Không biết luật cách ly của (thuốc, cây) được thêm khi nào, nên không phân biệt được luật có trước hay sau thu hoạch.
- (b) Thêm một luật quá lỏng (cách ly 0 ngày) thì mất cảnh báo "thiếu luật" mà cũng không hiện vi phạm. Luật đã thêm thì không sửa được.
- (c) `input_material` không có trigger nào. Hai view cách ly chỉ xét vật tư có `kind = 'pesticide'`. Chạy thử trên seed mè: `UPDATE input_material SET kind = 'fertilizer'` thành công, `v_phi_violations` giảm từ 1 dòng xuống 0, và cảnh báo `missing_phi_rule` cũng mất. Lỗi này nặng hơn (a), (b) vì **không để lại dấu vết nào**.

**Cách làm.** Luật ghi thêm người thêm và thời điểm thêm. Luật thêm sau thu hoạch thì hiện cảnh báo nội bộ, kể cả khi luật đó không gây vi phạm, nhờ vậy (b) không còn bị che. Loại vật tư đã được dùng trong hoạt động thì không đổi được nữa. Các trường khác như tên thương mại hay số đăng ký vẫn sửa được, vì không ảnh hưởng kết luận.

**Chi tiết kỹ thuật.**
- **Bảng** `material_crop_rule`: thêm hai cột cuối `recorded_by TEXT NOT NULL REFERENCES agent(agent_id)` và `recorded_at TIMESTAMP NOT NULL`.
- **View** `v_phi_violations`: thêm cột `rule_added_after_harvest`, bằng 1 nếu ngày thêm luật sau ngày thu hoạch, ngược lại bằng 0.
- **Cảnh báo** `phi_rule_added_after_harvest` trong `v_integrity_issues`: một dòng cho mỗi lần phun thuốc mà có **ít nhất một đợt thu hoạch** cùng chu kỳ thỏa hai điều kiện: ngày phun không sau ngày thu hoạch đó, và luật được thêm sau ngày thu hoạch đó. `subject_id` là `revision_id`, giống cảnh báo `missing_phi_rule`.
- **Không sửa** nhánh `missing_phi_rule`.
- **Trigger** `trg_material_kind_guard` (`gen_triggers.py`, BEFORE UPDATE OF `kind` ON `input_material`): chặn nếu `NEW.kind` khác `OLD.kind` mà vật tư đã có trong `activity_input`. Không đưa cả bảng vào `APPEND_ONLY`, vì sửa lỗi chính tả tên thuốc là nhu cầu thật. Vật tư khai sai loại mà đã dùng thì tạo vật tư mới và ghi bản sửa hoạt động trỏ sang vật tư mới.
- **Seed:** dòng `m_x` (mè) và `m_y` (lạc) thêm `'u_fns', '2026-10-01T00:00:00'`, trước mọi ngày thu hoạch mock, để ca F10 giữ nguyên.
- **Để đợt đối chiếu nhãn thuốc thật:** cho phép nhiều phiên bản luật cho một cặp. Việc này đổi khóa chính và cách mọi view chọn luật.

**Vì sao không dùng ngày hiệu lực như Việc 3 (rà lại 15/12 theo outline 4.4, 5.3 đoạn 6, bảng 6.1).** Outline viết: cấu hình bổ sung "không làm thay đổi kết luận đã được xác lập theo cấu hình có hiệu lực trước đó". Việc 4 đáp ứng câu này mà không cần `valid_from`:
- **Yêu cầu ảnh khác luật cách ly.** Yêu cầu ảnh là chính sách của doanh nghiệp: trước ngày đặt ra thì đúng là không ai yêu cầu, nên áp ngày hiệu lực (Việc 3). Thời gian cách ly là thông tin trên nhãn thuốc, đúng từ trước khi được nhập vào hệ thống. Nếu bỏ qua luật nhập muộn, lần phun 5 ngày trước thu hoạch của thuốc cần cách ly 14 ngày sẽ không bao giờ bị phát hiện, dù đó là vi phạm thật.
- **Luật thêm sau không lật được kết luận đã có.** Mỗi cặp (thuốc, cây) chỉ có một luật và luật không sửa được. Khi chưa có luật, lõi không kết luận "vi phạm" hay "không vi phạm" mà báo `missing_phi_rule` (chưa có quy tắc). Thêm luật về sau chỉ chuyển **chưa có quy tắc → có kết luận**; một kết luận đã có thì không có luật nào thay được.
- **Trong chương đánh giá** (dòng "Duy trì lịch sử dữ liệu" của bảng 6.1, Việc 7): chuyển từ "chưa có quy tắc" sang "có kết luận" không tính là "kết luận đã công bố bị đổi". Ghi định nghĩa này ở đầu file xuất của Việc 7.
- **Rủi ro còn lại:** thêm một luật quá lỏng (cách ly 0 ngày) để xóa cảnh báo "chưa có quy tắc". Cảnh báo `phi_rule_added_after_harvest` ở trên giữ lại dấu vết này.
- Khi có nhiều phiên bản luật (ĐATN), mới thêm `valid_from` theo **ngày luật có hiệu lực theo nguồn** (nhãn thuốc, văn bản), tách khỏi `recorded_at` là ngày nhập vào hệ thống.

**Hiện trên trang QR** (đề xuất P1). **Hoãn sang ĐATN (09/12): không làm ở ĐACN.** Giữ thiết kế dưới đây để hỏi GVHD và làm ở ĐATN nếu được duyệt.

Trang hiện một câu cho cả chai và cho từng nguồn (3 mức ở bảng dưới), không hiện tên thuốc và không hiện hộ nào vi phạm. Khi luật dùng để đánh giá là giả định của nhóm (`is_assumption = 1`, hiện là **mọi** luật trong mock), trang ghi thêm: *Thời gian cách ly dùng để đánh giá là giả định, chưa đối chiếu nhãn thuốc.* Không có dòng này thì câu "Không phát hiện vi phạm" nói mạnh hơn dữ liệu cho phép (6A.1, mục 8 dòng 8). Khi được duyệt thì thêm **SD-19** vào sổ, do Duy Quý ký; phần lõi của Việc 4 ở trên không phụ thuộc SD-19.

**Kết luận cách ly tính tại ngày thu hoạch của từng đợt, không tính chung cho cả chu kỳ.** Thời gian cách ly là số ngày tối thiểu từ lần phun thuốc tới lúc hái. Hạt thu ở đợt nào thì chỉ chịu ảnh hưởng của các lần phun **trước** đợt đó. Lõi đã cho một chu kỳ thu nhiều đợt (fixture nhóm G: phun `ph_late` sau đợt 1, rồi thu đợt 2), và mỗi đợt sinh đúng một lô thu hoạch (`lot.harvest_activity_id` UNIQUE). Nếu tính theo chu kỳ, lần phun sát đợt 2 sẽ làm lô của đợt 1 bị ghi "vi phạm", dù hạt đợt 1 đã hái trước khi phun.

- **View mới** `v_harvest_phi_state` (`gen_views.py`, đặt ngay sau `v_phi_violations` và trước `v_lot_status`; xem thứ tự view ở Phụ lục A), mỗi hoạt động thu hoạch một dòng, khóa `harvest_activity_id`. Với đợt thu hoạch H, chỉ xét các lần phun thuốc BVTV (bản ghi hiện hành) cùng chu kỳ có ngày phun ≤ ngày thu hoạch của H. Xét từ trên xuống:

  | # | Điều kiện | `phi_state` | Chữ hiển thị |
  |---|---|---|---|
  | 1 | `v_phi_violations` có dòng với `harvest_activity_id` = H | `violation` | Có lần phun thuốc chưa đủ thời gian cách ly trước thu hoạch |
  | 2 | Có lần phun trước H mà (thuốc, cây) chưa có luật, hoặc luật được thêm sau ngày thu hoạch của H | `unknown` | Chưa đủ thông tin về thời gian cách ly |
  | 3 | Còn lại, kể cả đợt không có lần phun nào trước đó | `ok` | Không phát hiện vi phạm thời gian cách ly |

  - Dòng 2 tự tính từ bảng, không đọc `v_integrity_issues`, vì `missing_phi_rule` không gắn với đợt thu hoạch nào.
  - Luật thêm sau thu hoạch xếp vào `unknown` chứ không vào `ok`. Như vậy một luật lỏng thêm về sau (trường hợp b) không thể biến kết luận công khai thành "không vi phạm".
  - Ngày thu hoạch và ngày phun lấy `performed_at` của bản ghi hiện hành và so theo ngày, giống `v_phi_violations`. Kết luận được tính lại mỗi lần quét. Vì vậy nó chỉ đổi khi chính dữ liệu của chai được đính chính (sửa ngày phun, ngày hái), đúng nguyên tắc chung; thêm luật về sau không đổi được nó thành "không vi phạm".
  - Chữ hiển thị chỉ nằm trong view này, giống nhãn ở Việc 1.
  - Thêm cột `phi_rule_assumed`: bằng 1 nếu có ít nhất một luật được áp cho các lần phun trước H mà `is_assumption = 1`. Trang dùng cột này để ghi dòng "luật là giả định" (đoạn đầu của phần này).
- **A2**: mỗi nguồn đã có `harvest_activity_id` (`v_lot_sources`), nên thêm `phi_state`, `phi_label_text` bằng cách nối với `v_harvest_phi_state`. **A1**: lấy mức nặng nhất trong các nguồn truy được (`violation` > `unknown` > `ok`); `phi_rule_assumed` lấy lớn nhất. Lô **không có nguồn thu hoạch nào truy được** thì `phi_state` là NULL, trang hiện "Không đánh giá được (không truy được nguồn)", không hiện "Không phát hiện vi phạm". Cột này tính trong `lot_status_sql` của Việc 5, nên view và truy vấn cho cùng kết quả.
- **Không công khai** tên thuốc, số ngày, hay dòng nào của `v_phi_violations`. Phần không truy được của chai thì không đánh giá; trang ghi rõ "trong phần truy được".

**Giới hạn còn lại.**
- `recorded_at` của luật cũng do client gửi lên.
- **Đợt thu hoạch có luật thêm sau sẽ ở `unknown` vĩnh viễn.** Luật không sửa được và mỗi cặp (thuốc, cây) chỉ có một luật, nên không có cách nào đưa đợt đó về `ok` hay `violation`, kể cả khi luật thêm sau là đúng. Chấp nhận ở đợt này vì xếp `unknown` an toàn hơn xếp `ok`. Ghi vào bảng giới hạn (dòng 9).

**Kiểm thử.** Mỗi ca dùng một cặp (thuốc, cây) riêng đang chưa có luật, khai ở phần cấu hình của fixture.

| Mã | Ca | Mong đợi |
|---|---|---|
| Z1 | Luật thêm sau thu hoạch, gây vi phạm | vi phạm có cờ `rule_added_after_harvest = 1` |
| Z2 | F10 (luật có trước thu hoạch) | kết quả không đổi, cờ bằng 0 |
| Z3 | Luật 0 ngày thêm sau thu hoạch cho cặp đang thiếu luật | hết "thiếu luật", có cảnh báo "luật thêm sau", không có vi phạm |
| Z4 | Thêm luật thiếu `recorded_at` | bị chặn |
| Z5 | Đổi `kind` của thuốc X (đã dùng) sang `fertilizer`; đổi `trade_name` của thuốc X; đổi `kind` của vật tư chưa dùng | lần đầu bị chặn đúng lý do; hai lần sau thành công |
| Z6 | `v_harvest_phi_state`: đợt thu hoạch của F10; đợt có lần phun thiếu luật; đợt ở Z3; đợt không có lần phun nào. Sau đó xem QR-80 và một lô không truy được nguồn | lần lượt `violation`, `unknown`, `unknown`, `ok`; F10 có `phi_rule_assumed = 1`; `phi_state` của QR-80 là mức nặng nhất trong các nguồn; lô không truy được có `phi_state` NULL |
| Z7 | Chu kỳ thu 2 đợt (nhóm G): thêm luật cho thuốc của `ph_late` sao cho đợt 2 vi phạm | đợt 2 `violation`; đợt 1 vẫn `ok`, vì `ph_late` phun sau đợt 1 |

Viết lại ca **RV15** trong `review_tests.py`. Ca chỉ đạt khi INSERT luật lỏng thành công **và** có cảnh báo `phi_rule_added_after_harvest` cho `ph1_r1`.

---

## Việc 8 · Sửa thiết kế sau đánh giá ngày 15/12

Đánh giá lõi ngày 15/12 (đọc toàn bộ `schema.sql`, `gen_views.py`, `gen_triggers.py`, nạp seed mè và truy vấn thử) tìm ra các chỗ dưới đây. Mỗi chỗ làm trang QR hoặc báo cáo khẳng định mạnh hơn dữ liệu cho phép. **Làm sau Việc 4, trước Việc 5**, vì 8A, 8B, 8D, 8K đổi logic mà bộ sinh truy vấn của Việc 5 phải dùng. Mục đánh số ở đây là thứ tự làm.

### 8A · Trạng thái của lô tính theo đợt thu hoạch, không theo cả chu kỳ (xử lý G2)

**Vấn đề.** `v_lot_status` nối `v_cycle_completeness` theo `cycle_id`; `v_lot_timeline` lấy mọi hoạt động của chu kỳ nguồn. Với chu kỳ thu nhiều đợt, lô đợt 1 bị tính cả việc xảy ra sau đợt 1:
- nhật ký lô đợt 1 có lần phun `ph_late` và đợt thu `th1b` xảy ra sau đó. Đây là giới hạn đã ghi **G2** trong `review_tests.py` (mục 8 dòng 7d, trước đây để ĐATN);
- một hoạt động bị từ chối sau đợt 1 làm lô đợt 1 thành "thiếu";
- hoạt động bắt buộc của giai đoạn sau, khi đến hạn mà chưa ghi, cũng làm lô đợt 1 thành "thiếu", dù hạt đã hái trước đó.

Việc 4 (P1) đã tính luật cách ly theo từng đợt; độ đầy đủ và nhật ký phải theo cùng nguyên tắc.

**Cách làm.** Gọi H là hoạt động thu hoạch sinh ra lô nguồn, `ngày H` là ngày làm (bản hiện hành) của H.
- **View mới** `v_harvest_expected` (sinh từ cùng mẫu với `v_cycle_expected`, không chép logic): mỗi (H, loại hoạt động bắt buộc) một dòng, **chỉ giữ loại có `window_start ≤ ngày H`**. Việc có cửa sổ kéo qua ngày H vẫn giữ. Chu kỳ chưa có mốc (cửa sổ NULL) thì giữ cả, trạng thái vẫn `undetermined`.
- **Bản ghi đại diện** cho mỗi loại chỉ chọn trong các hoạt động có ngày làm ≤ ngày H (kết hợp với luật chọn ở 8B).
- **View mới** `v_harvest_completeness`, khóa `harvest_activity_id`, cùng các cột như `v_cycle_completeness`. Phép đếm `n_other_problem` cũng chỉ xét hoạt động có ngày làm ≤ ngày H.
- `v_lot_status` nối theo `harvest_activity_id` (đã có trong `v_lot_sources`) thay cho `cycle_id`. A2 lấy trạng thái nguồn từ view mới.
- `v_lot_timeline`: dòng `activity`, `verification` (của hoạt động), `observation` của một nguồn chỉ lấy tới ngày H của nguồn đó.
- `v_cycle_completeness` giữ nguyên cho màn quản lý nội bộ (cả chu kỳ).

**Kiểm thử** (nhóm S, `smoke_test.py`; bỏ G2 khỏi `KNOWN_LIMITS` của `review_tests.py`):

| Mã | Ca | Mong đợi |
|---|---|---|
| S1 | Chu kỳ thu 2 đợt; loại bắt buộc có cửa sổ bắt đầu sau đợt 1, chưa ghi, đã quá hạn | lô đợt 1 không bị tính thiếu; lô đợt 2 bị tính thiếu |
| S2 | Hoạt động bị từ chối xảy ra sau đợt 1 | lô đợt 1 không đổi; lô đợt 2 thiếu |
| S3 | Nhật ký lô đợt 1 | không có dòng nào sau ngày thu hoạch đợt 1 (G2 đạt) |
| S4 | Chu kỳ chưa có mốc | lô vẫn `undetermined` |

### 8B · Chọn bản ghi đại diện: ưu tiên bản không bị từ chối

**Vấn đề.** `v_cycle_expected` chọn hoạt động **ghi đầu tiên** của mỗi loại bắt buộc (`ORDER BY created_at LIMIT 1`). Chạy thử trên seed: từ chối lần bón thúc của hộ A, rồi ghi một hoạt động mới làm lại, có đủ ảnh và đã xác minh. Chu kỳ vẫn `incomplete` (0,5), vì bản bị từ chối vẫn là đại diện. Chỉ sửa được bằng bản sửa của chính hoạt động cũ. Nhưng làm lại vào ngày khác là một sự việc mới; dùng bản sửa thì phải ghi đè ngày của lần làm sai và mất dấu vết. Hoạt động ghi nhầm thì rút theo 8K; 8B lo trường hợp làm lại thật.

**Cách làm.** Bản đại diện của một loại bắt buộc (trong phạm vi 8A) chọn theo thứ tự:
1. hoạt động mới nhất (theo ngày làm) mà kết luận hiệu lực **không** phải `rejected`;
2. nếu mọi bản đều bị từ chối thì lấy bản mới nhất.

Lần làm bị từ chối vẫn hiện trong nhật ký với nhãn *Bị từ chối*; nó chỉ không còn làm chu kỳ "thiếu" khi đã có lần làm lại đạt. Áp cho cả `v_cycle_expected` và `v_harvest_expected` (cùng mẫu sinh).

| Mã | Ca | Mong đợi |
|---|---|---|
| S5 | Từ chối lần bón thúc, ghi hoạt động mới làm lại, đủ ảnh, đã xác minh | chu kỳ `complete`; lần cũ vẫn trong nhật ký, nhãn `rejected` |
| S6 | Chỉ có một lần làm, bị từ chối | chu kỳ `incomplete` |
| S7 | Hai lần làm, lần sau chưa xác minh | đại diện là lần sau; nhãn `self_declared` |

### 8C · Đóng chu kỳ có người đóng và thời điểm ghi

**Điều kiện trước của 8D, làm liền với 8D.** Không có 8C thì `as_of` không biết chu kỳ đã đóng hay chưa tại thời điểm đó.

**Vấn đề.** `closed_at` là ngày nghiệp vụ, không có cột nào ghi **lúc nào** chu kỳ được đóng. Muốn dựng lại trạng thái tại một thời điểm (8D) thì phải biết lúc đó chu kỳ đã đóng chưa, vì nó quyết định `not_due` hay `not_recorded`. Ngoài ra trigger đóng chu kỳ chỉ chạy khi UPDATE: đặt `closed_at` ngay lúc INSERT thì bỏ qua mọi kiểm tra (seed đang làm vậy, [seed_me.sql:99](../db/seed_me.sql#L99): chu kỳ tạo 15/11 đã mang sẵn ngày đóng 28/02).

**Cách làm.**
- `cultivation_cycle` thêm hai cột cuối `closed_by TEXT REFERENCES agent(agent_id)`, `closed_recorded_at TIMESTAMP`; `CHECK ((closed_at IS NULL) = (closed_by IS NULL) AND (closed_at IS NULL) = (closed_recorded_at IS NULL))`.
- `trg_cycle_close` kiểm thêm `closed_recorded_at ≥ created_at`; thêm trigger BEFORE INSERT áp cùng các kiểm tra khi INSERT đã kèm `closed_at`.
- Cả ba cột chỉ đặt được một lần (luật hiện có cho `closed_at` mở rộng sang hai cột mới).
- Không tách thành bảng riêng: ít đổi trigger và view hơn; chu kỳ không mở lại được nên một lần đóng là đủ.
- Seed, fixture: thêm hai giá trị cho cột mới.

| Mã | Ca | Mong đợi |
|---|---|---|
| S8 | Đóng chu kỳ thiếu `closed_by` hoặc `closed_recorded_at` | bị chặn |
| S9 | INSERT chu kỳ kèm `closed_at` trước ngày bắt đầu, hoặc `closed_recorded_at` trước `created_at` | bị chặn |

### 8D · Dựng lại trạng thái tại một thời điểm (`as_of`)

**Vấn đề.** Outline (1.2 nhóm 3, 4.3 V4) đặt yêu cầu "kết luận đã công bố cần giữ được căn cứ tại thời điểm công bố". Lõi chỉ tính trạng thái hiện tại. Kết luận của một chai có thể đổi theo thời gian (view dùng ngày hiện tại để xét "chưa đến hạn", [gen_views.py:40](../db/gen_views.py#L40)) hoặc khi có bản ghi nhập muộn ghi lùi ngày, và không có cách nào biết lúc in chai trang hiện gì. Kết quả của Việc 7 cũng phụ thuộc ngày chạy nên không lặp lại được.

Lõi đã đủ điều kiện để làm: mọi bảng dữ kiện chỉ ghi thêm và có thời điểm ghi.

**Cách làm.**
- Bộ sinh truy vấn của Việc 5 nhận thêm tham số `as_of`. Mỗi bảng dữ kiện lọc theo thời điểm ghi ≤ `as_of`:

  | Bảng | Cột lọc |
  |---|---|
  | `activity_revision`, `cycle_anchor`, `lot_revision`, `lot_input`, `lot_event`, `evidence`, `observation` | `recorded_at` |
  | `activity`, `lot` | `created_at` |
  | `evidence_link` | `linked_at` |
  | `verification` | `recorded_at` |
  | `evidence_link_retraction` (Việc 2), `activity_retraction` (8K) | `retracted_at` |
  | `cultivation_cycle.closed_at` | coi như NULL nếu `closed_recorded_at > as_of` (8C) |

  "Ngày hiện tại" trong luật `not_due` thay bằng ngày của `as_of`.
- Sinh thêm A1–A3 dạng `A1_asof` (tham số `$1` mã, `$2` thời điểm). Truy vấn thường là trường hợp `as_of = now()`, cùng một mẫu nên không lệch nhau (Q1–Q3 vẫn kiểm).
- **Ở ĐACN chỉ dùng nội bộ** (Việc 7, kiểm thử). API công khai chưa nhận `as_of`. Việc lưu ảnh chụp trạng thái khi phát hành lô và hiện "đã thay đổi kể từ khi in" để ĐATN.
- **Giới hạn:** chỉ dựng lại chính xác phần dữ liệu chỉ ghi thêm. Những bảng còn sửa được (thông tin hộ và lô đất trước khi có lô thu hoạch, `certification`, các cột cấu hình chưa khóa) lấy theo giá trị hiện tại. `recorded_at` do client gửi (giới hạn 1).
- Việc 7 chạy với một `as_of` cố định, ghi ở đầu file xuất.

| Mã | Ca | Mong đợi |
|---|---|---|
| S10 | A1, A3 của QR-80 với `as_of` trước lúc gắn ảnh của hộ B, rồi sau lúc đó | hai kết quả khác nhau đúng chỗ ảnh đó; `as_of` sau cùng trùng truy vấn thường |
| S11 | Chu kỳ mở, `as_of` trước và sau hạn của một việc bắt buộc chưa ghi | `not_due` rồi `not_recorded` |
| S12 | `as_of` trước `closed_recorded_at` | chu kỳ coi như đang mở |

### 8E · Bất thường về khối lượng phải hiện trên trạng thái lô

**Vấn đề.** Tỷ trọng chỉ tính từ khối lượng đầu vào. Không có gì so khối lượng đầu ra với hiệu suất, hay sản lượng thu hoạch với diện tích. Trộn hàng không rõ nguồn vào một lô thì trang vẫn hiện "Truy được 100%". Đây là kiểu gian lận truy xuất nguồn gốc cần bắt.
- `v_integrity_issues` có bắt một phần (`over_consumption`) nhưng **không đi vào trạng thái lô**. Seed từng có lỗi này đến ngày 19/12/2026 (nay đã sửa, sự kiện ép dùng 995 kg): `RAW-01` sửa còn 995 kg ([seed_me.sql:193](../db/seed_me.sql#L193)) nhưng sự kiện ép dùng 1000 kg ([seed_me.sql:202](../db/seed_me.sql#L202)); khi đó view báo `over_consumption` mà QR-80 vẫn `fully_traced`, chuỗi `complete`.
- Quy cách chai là chuỗi chữ ("Chai thủy tinh 80ml"), nên không tự kiểm được 2500 chai × 80 ml = 200 l.

**Cách làm.**
- **Cảnh báo mới** trong `v_integrity_issues`:

  | Mã | Điều kiện | Cấu hình cần |
  |---|---|---|
  | `harvest_over_yield` | khối lượng lô thu hoạch / diện tích lô đất > ngưỡng | `crop_profile.max_yield_kg_per_m2` (cột cuối, được NULL, kèm `rule_source`, `is_assumption`) |
  | `yield_out_of_range` | đầu ra / tổng đầu vào của sự kiện chuyển hóa ngoài khoảng cho phép | bảng `yield_rule (event_type, input_unit, output_unit, min_ratio, max_ratio, rule_source, is_assumption, recorded_by, recorded_at)`, chỉ ghi thêm như `material_crop_rule` sau Việc 4 |
  | `packaging_mismatch` | số chai × thể tích một chai ≠ lượng dầu dùng (sai số cho phép trong `yield_rule`) | `lot_revision` thêm cột cuối `unit_size NUMERIC`, `unit_size_unit TEXT` (được NULL; chỉ dùng cho lô `packaged`) |

- **Trạng thái lô:** `v_lot_status` thêm cột `integrity_state`: `issues` nếu có ít nhất một cảnh báo gắn với lô tổ tiên, sự kiện trên chuỗi hoặc chu kỳ nguồn (trong phạm vi 8A); ngược lại `ok`. Một số cảnh báo chỉ để nội bộ, không tính vào đây (`missing_phi_rule`, `season_crop_mismatch`); danh sách ghi trong `gen_views.py`.
- **Trên trang QR (mặc định, cần trao đổi với nhóm):** A1 trả `integrity_state`. Khi là `issues`, màn tóm tắt hiện một câu trung tính: *"Dữ liệu của chuỗi có điểm chưa nhất quán, đang được kiểm tra."* Không nói đó là lỗi gì. Không có câu này thì "Truy được 100%" nói mạnh hơn dữ liệu.
- **`integrity_state` có thể kẹt ở `issues` vĩnh viễn.** Lỗi khối lượng đầu vào của sự kiện lô chưa sửa được (giới hạn 12), nên `over_consumption` do nhập sai sẽ nằm đó mãi. Vì vậy câu trên trang phải giữ trung tính ("đang được kiểm tra"), không được viết như kết luận gian lận. Nâng khối lượng lô để xóa cảnh báo thì bị bắt bởi `lot_quantity_raised_after_use` (8K).
- **Sửa seed:** (phần 995 kg **đã làm 19/12/2026**, phần cấu hình còn lại để ĐATN) sửa trực tiếp trong `seed_me.sql` để sự kiện ép dùng 995 kg (`lot_input`), `RAW-01` không bị dùng quá. Seed là dữ liệu mẫu nên sửa được; trên dữ liệu thật thì không (giới hạn 12). Thêm `max_yield_kg_per_m2`, `yield_rule` (giả định nhóm) và `unit_size` cho hai lô chai.

| Mã | Ca | Mong đợi |
|---|---|---|
| S13 | Seed sau khi sửa | không còn `over_consumption`; QR-80 `integrity_state = 'ok'` |
| S14 | Lô thu hoạch vượt sản lượng tối đa | `harvest_over_yield`; chai làm từ lô đó `integrity_state = 'issues'` |
| S15 | Ép 1000 kg hạt ra 900 l dầu | `yield_out_of_range` |
| S16 | 2500 chai × 80 ml từ 150 l dầu | `packaging_mismatch` |

### 8F · Xác minh phải do người có vai trò xác minh, và phân biệt nội bộ / độc lập

**Vấn đề.** Trigger chỉ chặn người xác minh trùng người làm hoặc người ghi ([gen_triggers.py:151](../db/gen_triggers.py#L151)). Không kiểm vai trò, không kiểm tổ chức. Nông hộ xác minh được bản ghi của hộ khác. Trong seed, sự kiện gộp do F&S làm lại được "QA F&S" (vai trò `company`, cùng tổ chức) xác minh ([seed_me.sql:190](../db/seed_me.sql#L190)), và trang sẽ hiện "Đã xác minh".

**Cách làm.**
- `trg_verification_check` thêm: người xác minh phải có `role IN ('technician','verifier','certifier')`.
- `v_record_display_state` (Việc 1) thêm cột `verifier_scope`: `internal` nếu người xác minh cùng tổ chức với người làm (so `organization_id`, coi tổ chức là chính nó khi agent là `organization`), ngược lại `independent`. Không đổi 4 nhãn; danh sách cột của `/timeline` thêm `verifier_scope`, trang hiện "kiểm tra nội bộ" hoặc "kiểm tra độc lập" cạnh nhãn.
- **Seed và fixture:** đổi vai trò `u_qa` từ `company` sang `technician` (vẫn là QA nội bộ của F&S, nên `internal`). Sửa trong `seed_me.sql`, `smoke_test.py` (dòng 64), `review_tests.py` (dòng 57).
- **Giới hạn:** `recorded_by`, `verifier_id` không gắn với danh tính đã đăng nhập. Ai có quyền ghi cũng khai được mình là kỹ thuật viên. Phân quyền ngoài phạm vi (SD-08, SD-09); thêm vào bảng giới hạn.

| Mã | Ca | Mong đợi |
|---|---|---|
| S17 | Nông hộ xác minh bản ghi của hộ khác | bị chặn đúng lý do |
| S18 | Kỹ thuật viên F&S xác minh hoạt động của hộ thuộc F&S; `u_ver` xác minh cùng loại | `internal`; `independent` |

### 8G · Hai cảnh báo về bằng chứng

**Vấn đề.**
- Ảnh gắn thêm **sau** khi bản ghi đã được xác minh vẫn tính là "đã xác minh", dù người xác minh chưa xem.
- Cùng một file (cùng `sha256`) gắn cho nhiều bản ghi ở nhiều chu kỳ thì không bị báo. Lõi chỉ gộp trùng trong **một** bản ghi.

**Cách làm.** Thêm vào `v_integrity_issues`, cùng cách làm với cảnh báo `verified_then_evidence_retracted` của Việc 2:
- `evidence_added_after_verification`: liên kết của bản ghi hiện hành có `linked_at` sau `verified_at` của kết luận hiệu lực `verified`. Xác minh lại thì hết.
- `evidence_reused_across_records`: một `LOWER(sha256)` được gắn (liên kết còn hiệu lực) vào bản ghi của từ hai chu kỳ hoặc hai sự kiện lô khác nhau trở lên.

Cả hai tính vào `integrity_state` (8E).

| Mã | Ca | Mong đợi |
|---|---|---|
| S19 | Gắn ảnh mới vào bản ghi đã xác minh; sau đó xác minh lại | có cảnh báo; xác minh lại thì hết |
| S20 | Một file gắn cho hoạt động của hộ A và hộ B | `evidence_reused_across_records` |

### 8H · Ngày nghiệp vụ theo giờ Việt Nam

**Vấn đề.** Thời điểm lưu UTC; mọi phép so ngày lấy ngày theo UTC ([gen_views.py:11-19](../db/gen_views.py#L11-L19), các trigger so `date()`). Việc làm từ 0h đến 7h giờ Việt Nam bị lùi một ngày, làm sai cửa sổ lịch và số ngày cách ly ở các ca sát ngưỡng.

**Cách làm.** Hàm `day()` trong `DIALECTS` của `gen_views.py` và `gen_triggers.py` đổi sang ngày theo `Asia/Ho_Chi_Minh`: SQLite `date(x, '+7 hours')`; PostgreSQL `((x) AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Ho_Chi_Minh')::date`. Mọi phép so ngày trong view và trigger đi qua hàm này, không viết `date()` trực tiếp. Cột kiểu `DATE` (`anchor_date`, `started_at`, `closed_at`, `valid_from`) đã là ngày nghiệp vụ, giữ nguyên. Ghi quy ước vào đầu `schema.sql`.

| Mã | Ca | Mong đợi |
|---|---|---|
| S21 | Bón thúc ghi `2026-12-01T20:00:00` (UTC, tức 03:00 ngày 02/12 giờ Việt Nam), cửa sổ 02/12–08/12 | `on_schedule` |

### 8I · Dời ngày của seed về trước ngày demo

**Vấn đề.** Seed mè và lạc ghi các mốc tới tháng 02/2027 (đóng chai 22/02/2027), sau cả hạn nộp 21/12/2026 lẫn buổi báo cáo 06/01/2027. Trang QR khi demo sẽ hiện các mốc chưa tới.

**Cách làm.** Lùi mọi ngày trong `seed_me.sql`, `seed_lac.sql` đúng 12 tháng (vụ thành "Đông Xuân 2025–2026", đổi tên `ss_dx2627`). Không đổi khoảng cách giữa các mốc, nên mọi kết luận giữ nguyên. Sửa các chỗ trong `run_scenarios.py` (K1–K6) có ghi ngày cứng. Fixture của `smoke_test.py`, `review_tests.py` tự dựng dữ liệu riêng nên không đổi.
- Không thêm cảnh báo "ghi ở tương lai" trong đợt này: fixture dùng ngày 2027 sẽ làm cảnh báo này bật khắp nơi. Ghi vào bảng giới hạn.

### 8J · Nhỏ, làm cùng đợt

- **Ghi lệch lịch:** A2 và danh sách cột của `/sources` thêm `on_schedule_ratio` (từ `v_harvest_completeness`); Việc 7 thêm dòng đánh giá. Outline 4.4 và câu hỏi truy vết ở 4.3 có hỏi "đúng hạn chưa".
- **Nguồn của từng dòng nhật ký:** `/timeline` thêm `source_no` (cùng cách đánh số với `/sources`) cho dòng thuộc một nguồn (mốc chu kỳ, hoạt động, số đo); dòng sự kiện lô thì NULL. Không trả mã định danh. Chạy seed hiện thấy 3 dòng "Thu hoạch" giống hệt nhau. **Đã làm sớm (30/12/2026):** `v_lot_timeline` thêm `cycle_id` (nội bộ), `make_mocks.py` đánh `source_no` cho `/sources` và `/timeline`, smoke_test T1–T2; khi có API thì chuyển đúng logic này sang tầng API.
- **`conditional`:** hiện chạy giống `optional` (chỉ loại `mandatory` được xét thiếu, [gen_views.py:48](../db/gen_views.py#L48)). Không thêm điều kiện kích hoạt ở đợt này. Ghi rõ nghĩa vào `D1_D2` mục 3: `conditional` là "làm khi phát sinh; không xét thiếu; khi đã ghi thì xét bằng chứng như mọi hoạt động". Thêm vào bảng giới hạn.
- **Dữ liệu demo cho tỷ lệ "Đã xác minh":** seed chưa xác minh hoạt động thu hoạch nào nên tỷ lệ đã xác minh luôn 0%, trong khi nhật ký có dòng "Đã xác minh". Thêm xác minh thu hoạch cho hộ A (`u_ktv`) để QR-80 có tỷ lệ khác 0. Giao diện có câu giải thích: "phần nguyên liệu mà mọi hoạt động bắt buộc đều đã được xác minh". Cập nhật đáp án của K1–K6 nếu có ca đọc tỷ lệ này.

### 8K · Rút hoạt động ghi nhầm, và cảnh báo nâng khối lượng lô sau khi đã dùng

**Vấn đề.** Bản sửa chỉ đổi được những gì nằm trong bảng bản sửa. Đối chiếu với schema:

| Ghi sai | Sửa được không |
|---|---|
| Ngày làm, người làm, thuộc tính, vật tư của hoạt động (`activity_revision`, `activity_input`) | Được, bằng bản sửa |
| Hoạt động ghi nhầm chu kỳ hoặc nhầm loại (`cycle_id`, `activity_type_id` nằm ở bảng `activity`, chỉ ghi thêm) | **Không** |
| Hoạt động ghi trùng | **Không** |
| Ngày, cơ sở, người làm của sự kiện lô (`lot_event` không có bảng bản sửa) | **Không** |
| Khối lượng đầu vào của sự kiện lô (`lot_input` chỉ ghi thêm, khóa chính `(event_id, input_lot_id)`) | **Không** |

**Từ chối không phải cách sửa.** Từ chối sự kiện ép làm chuỗi thành `rejected` (`n_chain_rejected > 0`), nhưng `over_consumption` vẫn còn: chai mang cả nhãn "Bị từ chối" lẫn cảnh báo bất thường. Trạng thái bị từ chối cũng không mở đường ghi lại dòng đúng: trigger chỉ cho **thêm** đầu vào khi sự kiện bị từ chối, còn dòng 1000 kg thì khóa chính chặn ghi lại cùng cặp với số khác.

**Lối thoát sai còn mở.** Ghi một bản sửa lô nâng `RAW-01` lên lại 1000 kg thì `over_consumption` hết (cảnh báo so với khối lượng của bản sửa hiện hành, `v_lot_current`), nhưng đó là sửa số thật cho khớp số sai. Sau 8E, cảnh báo hiện lên trang nên người dùng có động cơ làm đúng việc này.

**Phạm vi chốt 15/12:**
- **Làm:** rút hoạt động ghi nhầm (đơn giản, cùng mẫu Việc 2), và cảnh báo nâng khối lượng lô sau khi đã dùng.
- **Không làm:** rút hoặc thay `lot_input`, sửa `lot_event` (giới hạn 12). Rút `lot_input` theo mẫu Việc 2 không đủ cho ca 995/1000: sau khi rút dòng 1000 kg, ghi dòng 995 kg còn gặp bốn chỗ chặn (khóa chính trùng; lô đầu ra đã được dùng tiếp; sự kiện đã xác minh; ghi sau ngày ghi sự kiện mà sự kiện không bị từ chối). Muốn làm phải đổi khóa chính, nới ba luật trigger cho riêng dòng thay thế, ghi lần rút và dòng thay thế trong cùng giao dịch, và chặn rút đầu vào cuối cùng (sự kiện không còn đầu vào thì lô ra thành `untraceable`, ca N1). Để ĐATN, cùng nhóm với bản sửa cho `lot_event`.

**Cách làm: rút hoạt động.**
- **Bảng mới** `activity_retraction`, chỉ ghi thêm, đặt ngay sau `activity_input` trong `schema.sql`:

  | Cột | Kiểu | Ràng buộc |
  |---|---|---|
  | `retraction_id` | TEXT | PK |
  | `activity_id` | TEXT | NOT NULL, UNIQUE, FK `activity` (mỗi hoạt động rút tối đa một lần) |
  | `reason` | TEXT | NOT NULL, `CHECK (LENGTH(TRIM(reason)) > 0)` (giống Việc 2) |
  | `retracted_by` | TEXT | NOT NULL, FK `agent` |
  | `retracted_at` | TIMESTAMP | NOT NULL |
  | `replacement_activity_id` | TEXT | FK `activity`, được NULL (bản ghi lại đúng, nếu có) |

- `gen_triggers.py`: thêm vào `APPEND_ONLY`; `trg_activity_retraction_check` (BEFORE INSERT) chặn:
  - `retracted_at` trước `activity.created_at`;
  - `replacement_activity_id` trùng `activity_id` hoặc trỏ tới hoạt động đã bị rút;
  - **rút hoạt động thu hoạch đã sinh lô** (`EXISTS lot WHERE harvest_activity_id = NEW.activity_id`): nếu cho rút thì lô thu hoạch trỏ tới một hoạt động đã rút.
- `trg_verification_check`: không cho xác minh hoạt động đã rút. Thêm bản sửa cho hoạt động đã rút cũng bị chặn.
- **View mới** `v_activity_live` = `v_activity_current` trừ hoạt động đã rút. `v_cycle_expected`, `v_harvest_expected`, `n_other_problem`, `v_phi_violations`, dòng hoạt động của `v_lot_timeline` đọc view này. **Mọi nhánh của `v_integrity_issues` xét hoạt động cũng đọc `v_activity_live`** (`missing_phi_rule`, `phi_rule_added_after_harvest`, `evidence_added_after_verification`, `evidence_reused_across_records`, `verified_then_evidence_retracted`, `activity_before_cycle_start` và mọi nhánh khác đang đọc `v_activity_current` hay `activity`), để hoạt động đã rút không sinh cảnh báo. Ngoại lệ duy nhất là hai cảnh báo về việc rút ở dưới, vốn phải đọc hoạt động đã rút. `v_activity_current` giữ nguyên cho trigger và màn quản lý nội bộ (thấy cả bản đã rút, kèm lý do).
- **Nhật ký trên trang QR (mặc định, cần trao đổi với nhóm):** không hiện hoạt động đã rút, vì đó là bản ghi nhầm, không phải sự việc. Nội bộ vẫn thấy.
- **Hai cảnh báo nội bộ** trong `v_integrity_issues`, để việc rút không thành cách xóa dấu vết:
  - `activity_retracted_after_verification`: hoạt động đã có kết luận hiệu lực `verified` hoặc `rejected` rồi mới bị rút. Tính vào `integrity_state` (8E);
  - `retracted_phi_violation`: hoạt động bị rút là lần phun mà nếu còn thì `v_phi_violations` có vi phạm. Tính vào `integrity_state`.
- **`as_of` (8D):** thêm dòng `activity_retraction` lọc theo `retracted_at`.

**Cách làm: cảnh báo nâng khối lượng.**
- `lot_quantity_raised_after_use` trong `v_integrity_issues`: một bản sửa lô có `quantity` lớn hơn bản trước, với `recorded_at` sau `recorded_at` của dòng `lot_input` đầu tiên dùng lô đó. Tính vào `integrity_state`, nên nâng số để xóa `over_consumption` vẫn để lại câu bất thường trên trang.
- Ghi vào `D1_D2` và hướng dẫn nhập liệu: **không nâng khối lượng lô để xóa cảnh báo**; lỗi khối lượng đầu vào của sự kiện lô hiện chưa sửa được (giới hạn 12).

| Mã | Ca | Mong đợi |
|---|---|---|
| S22 | Bón thúc ghi trùng hai lần, rút một bản | `n_other_problem` không đếm bản đã rút; chu kỳ giữ đúng trạng thái; bản rút không có trong nhật ký QR, vẫn có trong `v_activity_current` |
| S23 | Hoạt động ghi nhầm sang chu kỳ của hộ B; rút, ghi lại ở chu kỳ hộ A với `replacement_activity_id` | chu kỳ hộ B không còn hoạt động đó; chu kỳ hộ A có |
| S24 | Rút hoạt động thu hoạch đã sinh lô; rút lần hai cùng hoạt động; xác minh hoặc thêm bản sửa cho hoạt động đã rút | cả ba bị chặn đúng lý do |
| S25 | Rút hoạt động đã xác minh | `activity_retracted_after_verification`; chai liên quan `integrity_state = 'issues'` |
| S26 | Rút lần phun gây vi phạm cách ly | vi phạm không còn trong `v_phi_violations`; có `retracted_phi_violation` |
| S27 | `as_of` trước và sau lúc rút | hoạt động còn rồi mất |
| S28 | Seed sau 8E (995 kg), ghi bản sửa nâng `RAW-01` lên 1000 kg | không có `over_consumption`; có `lot_quantity_raised_after_use`; QR-80 `integrity_state = 'issues'` |

---

## Việc 5 · Truy vấn một chai

**Vấn đề.** `v_lot_sources` và `v_lot_ancestors` dò ngược nguồn gốc cho **mọi lô** rồi mới lọc ra lô cần xem. Đo ở v0.4: `v_lot_status` mất 1,5 giây ở 2.000 lô, trong khi dò riêng một lô chỉ mất 0,4 ms. Mục 6C cũng quy định A1–A3 là truy vấn có tham số.

**Cách làm.** Viết logic dò nguồn **một lần** bằng hàm Python. Từ hàm đó sinh ra hai thứ: view cho mọi lô (như hiện nay) và truy vấn cho một lô theo mã QR. Vì chỉ có một bản logic nên view và truy vấn không thể lệch nhau.

**Chi tiết kỹ thuật.**
- **Chuyển** `v_lot_sources` và `v_lot_ancestors` từ `schema.sql` sang `gen_views.py`. View viết tay trong `schema.sql` thì không sinh bản thứ hai từ cùng logic được. `v_lot_destinations` giữ nguyên chỗ.
- **Hàm mẫu**, nhận tên bảng/CTE làm tham số:

  ```python
  def sources_sql(seed): ...        # dò nguồn, bắt đầu từ các lô trong `seed`
  def ancestors_sql(seed): ...
  def chain_events_sql(anc): ...
  def lot_status_sql(lots, sources, chain, anc): ...
  def timeline_sql(sources, chain, anc): ...
  ```

  - Sinh view: `seed = "SELECT lot_id FROM lot"`.
  - Sinh truy vấn: `seed = "SELECT lot_id FROM lot WHERE public_code = <tham số>"`, gói thành một câu `WITH RECURSIVE …`.
- **Phần không đệ quy** dùng thẳng view có sẵn và lọc theo khóa (`v_cycle_completeness`, `v_lot_event_status`, `v_record_display_state`, `v_lot_current`).
- **File sinh ra:** `db/queries_postgres.sql` dùng tham số `$1`, là kiểu tham số gốc của PostgreSQL mà phần lớn driver nhận thẳng. `db/queries_sqlite.sql` dùng `:code` và chỉ để kiểm thử. Mỗi truy vấn mở đầu bằng `-- name: A1` để code tìm theo tên. Định dạng này không gắn với backend nào.
- **Nội dung A1–A3** theo mục 6B:

  | Truy vấn | Trả ra | Phải trùng với |
  |---|---|---|
  | A1 | Tên sản phẩm, khối lượng, đơn vị, quy cách; các tỷ lệ truy được / không truy được / đủ minh chứng / đã xác minh / chưa xác định; `trace_state`, `chain_evidence_state`, `integrity_state` (Việc 8E) | `v_lot_current` ⋈ `v_lot_status`, lọc theo mã |
  | A2 | Mỗi nguồn: tỉnh, xã, tỷ lệ góp, trạng thái nguồn, trạng thái theo đợt thu hoạch, tỷ lệ hoàn thành, tỷ lệ đúng lịch (Việc 8A, 8J). **Không có** tên hộ, địa chỉ chi tiết, tọa độ | `v_lot_sources` ⟕ chu kỳ ⟕ lô đất ⟕ hộ ⟕ `v_harvest_completeness` (theo `harvest_activity_id`). Phải là nối trái: dòng nguồn `untraceable` có `cycle_id` NULL, nối trong sẽ làm mất dòng này trong khi 6D yêu cầu hiện rõ phần không truy được |
  | A3 | Các dòng nhật ký kèm mã nhãn, chữ nhãn, mức công khai, vai trò và phạm vi người xác minh (`verifier_scope`, Việc 8F), lô nguồn của dòng (để API đánh `source_no`, Việc 8J) | `v_lot_timeline` ⟕ `v_record_display_state` |

  Mỗi truy vấn sinh hai bản: thường và `_asof` (Việc 8D).

  A1–A3 trả dữ liệu đầy đủ. Việc lọc thông tin công khai làm ở tầng API (Việc 6). Các cột `phi_state`, `phi_label_text`, `phi_rule_assumed` (A1, A2) và nối với `v_harvest_phi_state` chỉ thêm khi P1 được duyệt (ĐATN).
- **Đo tốc độ.** Mở rộng `review_tests.py perf` để chạy cả trên PostgreSQL, cùng bộ 200 hộ / 2.000 lô. Mỗi truy vấn chạy 20 lần, lấy trung vị và p95.
  - SQLite: đo trong tiến trình Python.
  - PostgreSQL: đo trong **một phiên psql** bằng `\timing on`. Mỗi truy vấn chạy `PREPARE a1(text) AS <truy vấn>;` một lần rồi `EXECUTE a1('QR-80');` 20 lần. Không đo qua từng lần gọi `psql`, vì riêng thời gian khởi động `psql` đã quá 100 ms.
  - **Cùng cách đó cho Q1–Q4 trên PostgreSQL.** `dbtools` nói chuyện với PostgreSQL qua `psql`, không có driver để truyền `$1`. `PREPARE … EXECUTE` là SQL thường nên chạy được qua `dbtools` mà không phải ghép mã vào chuỗi SQL, và chính là đường mà driver của backend sẽ đi.
  - **Ngưỡng: p95 ≤ 100 ms mỗi truy vấn trên PostgreSQL**, là hệ chạy trang thật. SQLite đo để đối chiếu, không bắt buộc đạt ngưỡng. Nếu không đạt thì xem kế hoạch truy vấn (`EXPLAIN ANALYZE`):
    - thiếu index → thêm index;
    - phần không đệ quy bị tính cho **mọi chu kỳ** (PostgreSQL không đẩy điều kiện nối với CTE vào trong `v_cycle_completeness`, vì view này có `GROUP BY` và truy vấn con tương quan) → đưa phần đó vào mẫu thành `cycle_completeness_sql(cycles)`, gieo từ các chu kỳ nguồn của lô. Vẫn sinh từ một logic, không viết tay.

**Kiểm thử** (nhóm Q):

| Mã | Ca | Mong đợi |
|---|---|---|
| Q1–Q3 | A1, A2, A3 với mọi lô của fixture | kết quả giống hệt lọc từ view |
| Q4 | Mã không tồn tại | cả ba trả 0 dòng |

Với bộ 2.000 lô: so mọi lô trên SQLite, và 100 lô chọn ngẫu nhiên (seed cố định) trên PostgreSQL. Kết quả đo ghi vào `db/logs/perf_sqlite.txt` và `db/logs/perf_postgres.txt`.

---

## Việc 6 · Trang QR

Làm theo mục 6B (A1–A3), 6C (sơ đồ tuần tự, các lỗi) và 6D (điều kiện đạt).

**Người mua thấy gì (6D).**
1. **Màn tóm tắt:** tên sản phẩm, quy cách, % truy được, % đủ bằng chứng, % đã xác minh (kèm câu giải thích nghĩa của tỷ lệ), trạng thái bằng chứng của chuỗi sau thu hoạch. Phần không truy được hiện rõ. Khi chuỗi có điểm bất thường (Việc 8E) thì hiện câu trung tính.
2. **Xem nguồn:** mỗi nguồn có tỉnh/xã, tỷ lệ góp, trạng thái theo đợt thu hoạch, tỷ lệ hoàn thành bằng chứng, tỷ lệ đúng lịch. Hộ hiện là "Nguồn 1, 2, …", không hiện tên.
3. **Xem nhật ký:** các việc theo thời gian, mỗi dòng kèm nhãn (dòng không có nhãn thì không gắn nhãn), nguồn của dòng ("Nguồn 1…") và phạm vi người xác minh (nội bộ / độc lập).

Kết luận cách ly không hiện ở đợt này (P1 hoãn sang ĐATN). Outline 5.5 đoạn 3 chia trang đúng ba phần trên.

**CSDL: PostgreSQL 18.**
- CSDL demo tên `traceability_qr`. Tên này cố ý không có hậu tố `_test`, để kiểm thử (vốn xóa rồi tạo lại CSDL `*_test`) không xóa nhầm CSDL demo.
- `tools/build_db.py` xóa và tạo lại `traceability_qr`, rồi nạp `schema.sql` → `triggers_postgres.sql` → `views_postgres.sql` → `seed_me.sql` → `seed_lac.sql` qua `dbtools`. `dbtools` cần thêm một tham số để nhận tên CSDL không có `_test`; chỉ `build_db.py` dùng tham số này.
- API kết nối bằng role riêng `qr_reader`, chỉ có quyền `SELECT`. Dù API có lỗi, cũng không ghi hay xóa được dữ liệu qua trang công khai.
- **Quyền của `qr_reader`.** A1–A3 là câu `WITH RECURSIVE` sinh từ mẫu (Việc 5), đọc thẳng **bảng gốc** (`lot`, `lot_input`, `lot_event`, `lot_revision`, `activity`, `activity_revision`…) chứ không chỉ đọc view. Vì vậy chỉ GRANT trên view là không đủ. Cách làm:
  - `gen_views.py` ghi kèm danh sách bảng và view mà A1–A3 thực sự đọc (lấy từ chính câu SQL sinh ra), vào đầu `queries_postgres.sql` dạng `-- reads: …`;
  - `tools/build_db.py` tạo role, chạy `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM qr_reader`, rồi `GRANT SELECT` đúng danh sách đó. Không dùng `GRANT SELECT ON ALL TABLES`;
  - view trong PostgreSQL chạy theo quyền của người tạo view, nên bảng chỉ được đọc qua view thì không cần GRANT riêng;
  - kiểm bằng W-QR7.
- **GRANT theo cột cho bảng chứa thông tin cá nhân (chốt mặc định 09/12).** GRANT theo bảng thì `qr_reader` đọc được mọi cột của bảng được cấp. Ví dụ A2 cần `farm` để lấy tỉnh/xã, nên đọc được cả tên hộ và `address_detail`. Vì vậy với `farm`, và với `agent` nếu bảng này có trong danh sách `-- reads:`, chỉ GRANT các cột mà A1–A3 thực sự dùng: khóa để nối, `province`, `commune` (`GRANT SELECT (farm_id, …, province, commune) ON farm`). Các bảng khác vẫn GRANT theo bảng. Danh sách cột cho phép ở tầng API vẫn là lớp chặn chính; GRANT theo cột là lớp thứ hai. Cái giá: mỗi lần A2 đổi cột của `farm` thì phải sửa danh sách GRANT; W-QR7 (d) sẽ báo nếu quên.

**Backend: tạm chốt NestJS (P2, 09/12), có thể đổi sau.**
- **Gợi ý cấu trúc:** `apps/server/` là một ứng dụng NestJS gồm `DbModule` (provider giữ pool `pg`, đọc `db/queries_postgres.sql` lúc khởi động và tách theo `-- name:`), `LotsModule` (controller cho ba đường dẫn JSON, service gọi truy vấn theo tên), schema `zod` cho từng đường dẫn đặt ở `packages/contracts/src/schemas.ts` (chính là danh sách cột cho phép ở dưới; giao diện dùng chung file này để lấy kiểu dữ liệu, xem phần Giao diện). Trang tĩnh phục vụ bằng `@nestjs/serve-static`. Cấu hình lấy từ biến môi trường (`QR_DATABASE_URL`).
- **Mã lỗi:** dùng một exception filter chung để trả đúng `400 INVALID_CODE`, `404 LOT_NOT_FOUND`, `503 UNAVAILABLE` ở dạng JSON thống nhất; không để NestJS trả dạng lỗi mặc định.
- **Lưu ý khi nhờ AI sinh code:** tài liệu và ví dụ NestJS hay kèm `@nestjs/typeorm` hoặc Prisma. Prompt phải ghi rõ "không dùng ORM, chỉ dùng `pg`", và khi đọc lại phải kiểm `package.json` không có các gói này.
- **Dùng `zod` làm danh sách cột cho phép:** mỗi phản hồi đi qua schema `zod` trước khi trả. Cột không có trong schema bị bỏ, nên dù truy vấn trả thừa cột nội bộ thì API cũng không lộ ra.
- **Không dùng ORM quản lý schema** (Prisma, TypeORM): `schema.sql` có trigger và view, ORM tự sinh migration sẽ đè lên. `schema.sql` vẫn là nguồn duy nhất.
- Nếu nhóm chọn công nghệ khác, các ràng buộc dưới đây vẫn áp dụng.

Backend nào cũng phải theo các ràng buộc sau:
- đọc A1–A3 từ `db/queries_postgres.sql` theo tên, không chép truy vấn sang code;
- truyền mã QR bằng tham số `$1`, không ghép chuỗi SQL;
- theo đúng đường dẫn, mã lỗi và danh sách cột cho phép ở dưới. `tests/api/test_api.py` kiểm qua HTTP nên dùng được cho mọi backend.

**Bố cục repo** (chốt 17/12: monorepo dùng npm workspaces; lý do ở `huong_mo_rong_DATN.md`, mục "Đề xuất kiến trúc"):

```
db/                lõi SQL (giữ nguyên), cả queries_<hệ>.sql và dbtools.py
review/            kiểm thử phản biện lõi (giữ nguyên)
apps/
  qr-web/          trang QR công khai                         (mốc 2)
  server/          backend: main.api.ts, main.worker.ts       (ĐATN)
  admin-web/       trang quản trị                             (ĐATN)
packages/
  contracts/       hợp đồng API dùng chung: schemas.ts        (mốc 2: kiểu; ĐATN: zod)
  ui/              hệ thống thiết kế: tokens.css, font, component tầng 1   (mốc 2)
tools/             script Python: build_db, make_mocks, make_codes
tests/api/         kiểm API qua HTTP, không phụ thuộc backend (ĐATN)
package.json       gốc workspaces: "apps/*", "packages/*"
```

- Gói nội bộ đặt tên `@trace/contracts`, `@trace/ui`: không gắn với tên trang (TerraTrace là tên tạm), đổi tên trang không phải đổi import.
- Hướng phụ thuộc một chiều: `apps/*` → `packages/*`; `packages/ui` không biết `contracts`; không gói nào phụ thuộc `apps/`. SQL chỉ nằm trong `db/`; backend đọc `db/queries_postgres.sql`.
- Script Python để ở `tools/` vì chúng nối `db/` với `apps/`, không thuộc riêng app nào. Kiểm thử API để ở `tests/api/` vì phải chạy được với mọi backend.

**Các file.**

| File | Làm gì |
|---|---|
| `tools/build_db.py` | Tạo CSDL demo trên PostgreSQL (Python, dùng `dbtools`, không phụ thuộc backend) |
| `apps/server/` | Backend NestJS (tạm chốt 09/12; `pg`, `zod`), cổng 8000. Phục vụ cả trang (bản build của `apps/qr-web/`) và API |
| `packages/contracts/src/schemas.ts` | Schema `zod` của ba phản hồi JSON. Backend dùng để lọc cột; giao diện dùng để lấy kiểu (`z.infer`) |
| `apps/qr-web/` | Giao diện trang QR, viết tay, chia component (xem phần Giao diện). Build ra file tĩnh |
| `tools/make_mocks.py` | Chạy A1–A3 trên CSDL demo, lọc theo danh sách cột cho phép, ghi `apps/qr-web/src/mocks/<mã>.json`. Chạy lại mỗi khi seed hoặc truy vấn đổi. Trước khi có backend, script tự làm các bước của tầng API (đánh số nguồn, gộp `observation`, đếm `private`). Đây là bản sao tạm của logic API: khi backend chạy được thì script chuyển sang gọi thẳng API, và W-QR1 bắt mọi chỗ lệch giữa hai bản |
| `tools/make_codes.py` | Sinh ảnh QR cho QR-80, QR-250, QR-LAC-200, trỏ tới `http://<IP-LAN>:8000/q/<mã>`. Cần gói `qrcode`. Đã làm 30/12/2026: địa chỉ gốc là tham số (`--lan` hoặc `--base`), nên khi triển khai thật chỉ đổi tham số |
| `tests/api/test_api.py` | Kiểm thử API qua HTTP, dùng thư viện chuẩn Python (`urllib`); so số liệu với view trên cùng CSDL qua `dbtools` |

**Đường dẫn.** `GET /q/{mã}` trả trang. `GET /v1/lots/{mã}`, `/v1/lots/{mã}/sources`, `/v1/lots/{mã}/timeline` trả JSON.

**Luật ở tầng API.**
- Mã sai định dạng (`^[A-Z0-9][A-Z0-9-]{1,39}$`) → `400 INVALID_CODE`.
- Không có lô → `404 LOT_NOT_FOUND`. Cả ba đường dẫn đều kiểm.
- Lỗi CSDL → `503 UNAVAILABLE`.
- Mất mạng → trang hiện "Không kết nối được, thử lại", không hiện dữ liệu cũ.
- **Chỉ trả các cột trong danh sách cho phép** (QĐ14, QĐ15, 6A.3). Danh sách cấm cũ chưa đủ: A2 lấy từ `v_lot_sources` nên có `root_lot_id`, `source_lot_id`, `cycle_id`, `harvest_activity_id`; A1 có `lot_id`; ở `v_lot_timeline`, dòng `cycle_anchor` để `cycle_id` trong cột `detail`. Vì vậy dùng danh sách **cho phép**:

  | Đường dẫn | Cột được trả |
  |---|---|
  | `/v1/lots/{mã}` | `product_name`, `product_image`, `quantity`, `unit`, `packaging_spec`, `traced_share`, `untraceable_share`, `complete_share`, `verified_share`, `undetermined_share`, `trace_state`, `chain_evidence_state`, `integrity_state` |
  | `/sources` | `source_no` (API đánh số), `province`, `commune`, `share`, `source_status`, `cycle_state`, `completeness_ratio`, `on_schedule_ratio`, `gaps` |
  | `/timeline` | `at`, `time_precision`, `kind`, `detail` (NULL với `cycle_anchor`), `source_no` (NULL với dòng sự kiện lô), `label_code`, `label_text`, `verifier_role`, `verifier_scope`, `verified_at`, `evidence` (dòng hoạt động và sự kiện lô có yêu cầu bằng chứng); với `private`: `label_code`, `count`; với `observation` (gộp theo ngày): `at`, `kind`, `detail`, `count` |

  **Thêm 31/12** (cho nút "Xem bằng chứng" và ảnh sản phẩm, đã có trong `packages/contracts` và `tools/make_mocks.py`):
  - `evidence`: với mỗi loại bằng chứng được yêu cầu thì có số cần và số đã nộp; với mỗi file đã nộp thì có loại file, ngày nộp và `url` để xem (NULL khi file không công khai). Đếm theo mã băm khác nhau của bản ghi hiện hành, như `v_activity_status`. Không trả đường dẫn trong kho, mã băm hay người nộp. Dòng không có yêu cầu thì `evidence` là NULL.
  - `product_image`: ảnh sản phẩm của lô, NULL khi không có. Lõi chưa có cột này; dữ liệu mẫu trỏ tới ảnh mẫu theo `tools/mock_media.json`. Khi làm API ở ĐATN phải quyết định ảnh lấy từ đâu (thêm cột ở `product` hay `lot`) và cách đưa file ra ngoài (`url` của bằng chứng cũng vậy).

  **Thêm 01/01/2027** (để trang nói rõ mỗi nơi trồng thiếu việc gì, đã có trong `packages/contracts` và `tools/make_mocks.py`):
  - `gaps`: những việc làm vụ trồng chưa đủ bằng chứng, mỗi việc gồm tên loại việc và lý do (`not_recorded`, `missing_evidence`, `missing_inputs`, `rejected`). Lấy từ `v_cycle_expected` và `v_activity_status` với cùng điều kiện như `v_cycle_completeness`; số việc phải bằng `n_due - n_evidence_complete + n_other_problem` (script kiểm). Việc `private` chỉ trả lý do, không trả tên. Lõi không đổi.

- **Số thứ tự nguồn phải ổn định:** sắp theo `share` giảm dần, hòa thì theo `source_lot_id` (chỉ dùng để sắp, không trả ra). Nếu không, "Nguồn 1" có thể đổi hộ giữa hai lần quét.
- Hoạt động `private`: chỉ trả số lượng theo nhãn, không trả từng dòng.
- Không trả các dòng xác minh (`kind = 'verification'`) trong nhật ký. Kết luận đang hiệu lực đã nằm trong nhãn; lịch sử các kết luận bị thay là thông tin nội bộ.
- **Đủ 6 loại dòng của `v_lot_timeline`.** View có 6 giá trị `kind`; `v_record_display_state` chỉ có nhãn cho 2 loại (`activity`, `lot_event`). Luật cho từng loại:

  | `kind` | Trả ra? | `detail` | Nhãn |
  |---|---|---|---|
  | `cycle_anchor` | Có | NULL (vì là `cycle_id`) | Không có (NULL) |
  | `activity` | Có; loại `private` chỉ trả số đếm | Tên loại hoạt động (`activity_type.name`); không trả mã. Sửa 17/12 cho khớp SD-12 và D1_D2 6A.3 (hiện nhãn kèm tên hoạt động); trả mã thì giao diện phải tự đổi mã ra tên theo từng loại cây | Có |
  | `lot_event` | Có | Loại sự kiện | Có |
  | `verification` | **Không** (xem trên) | | |
  | `observation` | Có | Loại cảm biến (`sensor_type`); không trả giá trị đo, không trả thiết bị | Không có (NULL) |
  | `lot_revision` | Có | `lot_created` / `lot_corrected` | Không có (NULL) |

  **Chốt mặc định 09/12** (trước đây ghi "cần trao đổi"):
  - `observation`: số đo cảm biến có thể rất nhiều dòng, làm nhật ký dài. **Gộp theo ngày và loại cảm biến**: mỗi ngày, mỗi `sensor_type` một dòng, gồm `at` (ngày), `kind = 'observation'`, `detail` (`sensor_type`), `count` (số lần đo). Gộp ở tầng API, không sửa A3. Vẫn không trả giá trị đo, không trả thiết bị.
  - `lot_revision`: bản ghi lô có trạng thái xác minh (`v_lot_revision_status`) nhưng không có nhãn trong `v_record_display_state`. Nếu muốn hiện "đã xác minh" cho dòng tạo/đính chính lô thì phải mở rộng view nhãn thêm loại thứ ba. **Không hiện** nhãn ở ĐACN, để `label_code` NULL.
  - Trang phải hiển thị được dòng không có nhãn, không được ngầm hiểu NULL là "Tự khai".
- Các cột `phi_*` chỉ thêm vào danh sách cho phép khi P1 được duyệt (ĐATN).

**Giao diện (chốt 15/12).**

*Stitch chỉ là tham chiếu bố cục.* Project Stitch "Graduation Project Web UI" có 16 màn: tóm tắt, nguồn, nhật ký, các trạng thái lỗi và đang tải, bản điện thoại và máy tính. Chỉ lấy bố cục và thứ tự thông tin. **Không chép HTML từ Stitch**, vì:
- code sinh ra dài, một màn là một file lớn, không chia component;
- dữ liệu mẫu trong đó không khớp seed (3 nguồn ở 3 xã khác nhau, trong khi seed có cả 3 hộ ở Lương Hòa; ngày đóng chai cũng khác);
- tải Tailwind và font qua CDN: trang phụ thuộc máy chủ bên ngoài (không tải được là mất định dạng) và gửi lượt truy cập của người mua cho bên thứ ba.
- bố cục và độ đẹp còn phải chỉnh trên máy.

*Phải bỏ hoặc sửa so với bố cục Stitch:*

| Trên Stitch | Xử lý | Lý do |
|---|---|---|
| Thẻ "Kết luận thời gian cách ly thuốc" (màn tóm tắt, từng nguồn) | Bỏ | P1 hoãn sang ĐATN |
| "Chuỗi nguồn gốc 5 bước", mỗi công đoạn gắn một nhãn (Ruộng · Thiếu bằng chứng, Thu hoạch · Đã xác minh…) | Bỏ nhãn theo công đoạn. Muốn giữ dải công đoạn thì chỉ hiện tên công đoạn, bấm vào thì nhảy tới nhóm dòng tương ứng trong nhật ký | Lõi không có nhãn ở mức công đoạn: A1 chỉ có tỷ lệ và `chain_evidence_state`, nhãn chỉ có ở từng dòng nhật ký. Ghép nhãn công đoạn ở giao diện là suy diễn, trái outline 5.5 và SD-13 |
| "Ngày đóng chai" | Bỏ | Không có trong A1 và danh sách cột cho phép |
| "Số nguồn: 3 hộ" | Giữ, đếm số dòng của `/sources` trừ dòng không truy được | Tính từ dữ liệu đã trả, không cần cột mới |
| Bảng giải thích "Các nhãn này nghĩa là gì?" | Giữ, nhưng tên nhãn lấy từ `label_text` của API; phần giải thích viết theo `label_code` | Chữ nhãn chỉ được nằm trong view (L10 tìm 4 chữ nhãn trong cả `apps/`, `packages/`, `tools/`) |
| Dữ liệu mẫu | Thay bằng dữ liệu theo seed | Giao diện phải khớp lõi |

*Công nghệ (chốt 17/12, xem `plan_fe_qr.md`):* Vite + TypeScript + Preact. CSS và font đóng gói trong repo (`packages/ui/`), không dùng CDN. Ràng buộc về cấu trúc dưới đây áp dụng cho mọi lựa chọn.

*Cấu trúc component: ba tầng, tầng dưới không biết tầng trên.*

```
packages/ui/src/
  styles/         tokens.css (màu, cỡ chữ, khoảng cách, bo góc), base.css; font .woff2 tự đóng gói
  components/     tầng 1: khối dựng dùng chung, không biết gì về lô hay nhãn
                  (đặt ở gói riêng ngay từ đầu để trang quản trị ở ĐATN dùng lại, không phải dời)

apps/qr-web/src/
  api/            client.ts (gọi 3 đường dẫn, đổi lỗi HTTP thành loại lỗi), mock.ts
  format/         percent.ts, date.ts (theo time_precision), location.ts (tỉnh · xã)
  components/
    lot/          tầng 2: khối theo nghiệp vụ, ghép từ tầng 1, nhận đúng một phần dữ liệu API
  pages/          tầng 3: mỗi màn một file, gọi API và ghép tầng 2
  mocks/          QR-80.json, QR-250.json, QR-LAC-200.json: sinh bằng tools/make_mocks.py từ A1–A3
                  trên CSDL seed, lọc qua cùng danh sách cột cho phép; không viết tay
  main.tsx        đọc mã từ /q/{mã}, chuyển giữa các màn
```

| Tầng | Component | Dùng ở đâu |
|---|---|---|
| 1 · `packages/ui` | `Badge` (khung chung: màu theo `tone`, icon, chữ) | `LabelBadge`, `StateBadge`, mã QR ở đầu trang |
| | `ProgressBar` | `StatTile`, `SourceCard` |
| | `StatTile` (tiêu đề nhỏ, số lớn, `ProgressBar`, một dòng giải thích) | `ShareStats` |
| | `Card`, `SectionHeader` | Mọi khối nội dung |
| | `Tabs` (Tóm tắt · Nguồn · Nhật ký) | Cả ba màn |
| | `Notice` (hộp ghi chú: thông tin, cảnh báo) | Ghi chú ẩn tên hộ, phần không truy được |
| | `Button`, `Skeleton` (khung chờ khi đang tải) | Màn lỗi, màn đang tải |
| | `StateView` (icon, tiêu đề, mô tả, nút) | Mọi trạng thái lỗi |
| 2 · `qr-web/…/lot/` | `LabelBadge` (`Badge` với màu theo `label_code`, chữ từ `label_text`; NULL thì không hiện huy hiệu) | `TimelineRow`, `LabelLegend` |
| | `StateBadge` (`trace_state`, `cycle_state`, `chain_evidence_state`) | `ProductHeader`, `SourceCard`, `ChainStateCard` |
| | `ProductHeader` (tên, quy cách, mã QR, `StateBadge` truy được) | Cả ba màn |
| | `ShareStats` (4 `StatTile`: truy được, đủ bằng chứng, đã xác minh, chưa xác định) | Màn tóm tắt |
| | `ChainStateCard` | Màn tóm tắt |
| | `UntraceableNotice` (`Notice` khi `untraceable_share` > 0) | Màn tóm tắt, màn nguồn |
| | `IntegrityNotice` (`Notice` khi `integrity_state = 'issues'`, Việc 8E) | Màn tóm tắt |
| | `VerifierScope` (chữ "kiểm tra nội bộ / độc lập" theo `verifier_scope`) | Trong `TimelineRow` |
| | `SourceTag` ("Nguồn n" theo `source_no`) | Trong `TimelineRow`, `SourceCard` |
| | `SourceCard`, `SourceList` | Màn nguồn |
| | `TimelineRow` (một dòng; tự chọn cách hiện theo `kind`), `TimelineGroup` (nhóm theo ngày), `TimelineList` | Màn nhật ký |
| | `PrivateCountRow`, `ObservationRow` (dòng đếm, không có từng bản ghi) | Trong `TimelineList` |
| | `LabelLegend` | Màn tóm tắt, màn nhật ký |
| 3 · `qr-web/…/pages/` | `SummaryPage`, `SourcesPage`, `TimelinePage` | |
| | `ErrorPage` (`StateView` với 4 nội dung: mã sai, không tìm thấy, hệ thống bận, mất kết nối), `LoadingPage` | |

*Luật viết component:*
- Mỗi component một file. Tầng 1 không nhận kiểu dữ liệu của API, chỉ nhận giá trị hiển thị (`tone`, `text`, `value`…). Tầng 2 nhận đúng kiểu từ `packages/contracts/src/schemas.ts` (một dòng nguồn, một dòng nhật ký…).
- Chỉ tầng 3 gọi `api/`. Component tầng 1, 2 không gọi mạng, nên xem được riêng với dữ liệu mẫu.
- Màu và cỡ chữ chỉ lấy từ `tokens.css`, không viết mã màu trong component. Màu của 4 nhãn đặt một chỗ, ánh xạ theo `label_code`.
- Không viết cứng 4 chữ nhãn ở bất kỳ đâu trong `apps/qr-web/` (L10 kiểm).
- **Chế độ dữ liệu mẫu:** `?mock=1` đọc `mocks/*.json` thay cho API. Nhờ vậy giao diện làm song song với Việc 5–6 mà không chờ backend. Khi có API chỉ cần bỏ tham số này. W-QR1 so dữ liệu mẫu với phản hồi API thật: phải trùng mọi trường.
- Thiết kế cho điện thoại trước (chiều rộng 390 px), sau đó mới mở rộng cho máy tính, theo hai bản trên Stitch.

**Kiểm thử** (`tests/api/test_api.py`):

| Mã | Ca | Mong đợi |
|---|---|---|
| W-QR1 | A1–A3 cho QR-80, QR-250, QR-LAC-200 | `200`, số liệu trùng với view; trùng mọi trường với `apps/qr-web/src/mocks/<mã>.json` |
| W-QR2 | `qr-80!` | `400` |
| W-QR3 | `QR-KHONGCO` | `404` |
| W-QR4 | Dừng dịch vụ PostgreSQL, hoặc cấu hình sai mật khẩu | `503` |
| W-QR5 | Quét mọi phản hồi JSON của QR-80, QR-250, QR-LAC-200 | mọi khóa nằm trong danh sách cho phép; không khóa nào kết thúc bằng `_id`; không giá trị nào trùng một `lot_id`, `cycle_id`, `agent_id` có trong CSDL |
| W-QR6 | Hoạt động `private`; các loại dòng trong `/timeline` | chỉ có số đếm; `kind` chỉ thuộc 5 loại được trả ở bảng trên, không có `verification`; dòng `observation`, `lot_revision`, `cycle_anchor` có `label_code` NULL |
| W-QR7 | Kết nối bằng `qr_reader`: (a) chạy A1–A3; (b) `SELECT` từng bảng **không** có trong danh sách `-- reads:` (lấy từ danh sách bảng của CSDL trừ danh sách đó); (c) `INSERT`, `UPDATE`, `DELETE` một bảng được cấp; (d) `SELECT name, address_detail FROM farm` | (a) chạy được; (b), (c), (d) bị từ chối quyền |

**Nghiệm thu bằng tay:** điện thoại quét mã in ra → màn tóm tắt → xem nguồn → xem nhật ký. Tắt máy chủ rồi bấm "Xem nhật ký" để thấy thông báo mất kết nối. Quay màn hình làm minh chứng. Kiểm tra đọc hết màn tóm tắt trong khoảng 30 giây (giả định UX, 6D). Đây chỉ là kiểm tra nội bộ của nhóm; báo cáo không kết luận về độ dễ hiểu của giao diện (outline 6.5).

---

## Việc 7 · Số liệu cho chương đánh giá (P4, duyệt 09/12)

**Vấn đề.** Bảng đánh giá của outline (mục 6.1) cần mỗi nội dung có số tình huống cài, số đúng, số báo nhầm. `smoke_test` và `run_scenarios` chỉ in đạt / không đạt từng ca. Muốn có số liệu thì hiện phải đếm tay từ log.

**Cách làm.** Thêm `db/eval_report.py`. Script chạy trên CSDL đã nạp seed và K1–K6, đọc view và truy vấn có sẵn, so với **đáp án ghi sẵn trong script**, rồi xuất `db/logs/eval_<hệ>.md`. Script không thêm view hay trigger nào. Làm sau Việc 6, vì cần nhãn (Việc 1), truy vấn một lô (Việc 5) và API (Việc 6).

| Nội dung đánh giá (outline 6.1) | Đáp án lấy từ | Kết quả đọc từ | Ca đã có |
|---|---|---|---|
| Truy xuất nguồn chính xác | Seed mè: hộ A, B, C góp 400 / 350 / 250 kg → 40 / 35 / 25% | A2 của QR-80, QR-250 | K1, K2 |
| Phát hiện bằng chứng còn thiếu | Các tình huống cài trong seed: hộ B sửa bản ghi mà chưa gắn lại ảnh, hộ C không ghi bón thúc | `v_cycle_completeness`, `v_activity_status` | K3 |
| Độ đầy đủ bằng chứng và trạng thái xác minh (hai thông tin riêng) | Mỗi bản ghi trong kịch bản có cặp (độ đầy đủ, xác minh) mong đợi | `v_activity_status`, `v_lot_event_status` | F9, K3, K4 |
| Phân loại 4 nhãn | Mỗi bản ghi trong kịch bản có nhãn mong đợi, ghi trong script; ca bị từ chối lấy từ K4 | `v_record_display_state` | L1–L6, K4 |
| Lịch sử dữ liệu | Sửa bản ghi và thêm cấu hình về sau | Bản cũ còn đủ; kết luận của chai đã in không đổi. Chuyển từ "chưa có quy tắc" sang "có kết luận" không tính là đổi (Việc 4) | K5, Y1, V2, Z1–Z3 |
| Thông tin qua gộp lô | Số nguồn và trạng thái bằng chứng trước gộp | So sánh sau gộp, ép, đóng chai; phần không truy được phải hiện ra | K1, K3 |
| Khả năng cấu hình | Thêm cây lạc chỉ bằng INSERT | Số lệnh DDL = 0; truy vấn cho kết quả đúng | K6 |
| Truy xuôi từ nguồn đến thành phẩm | Seed: lô thu hoạch của hộ A đi vào RAW-01, PROC-01, QR-80, QR-250 | `v_lot_destinations` | F8 |
| Phát hiện ghi lệch lịch | Tình huống cài: hoạt động bắt buộc ghi ngoài cửa sổ lịch | `v_harvest_expected` (`off_schedule`), `on_schedule_ratio` | Ca mới trong script; S21 (ngày theo giờ Việt Nam) |
| Phát hiện bất thường về khối lượng và bằng chứng | Tình huống cài: dùng quá khối lượng, vượt sản lượng, hiệu suất ngoài khoảng, đóng chai lệch, ảnh thêm sau xác minh, ảnh dùng lại | `v_integrity_issues`, `integrity_state` | S13–S16, S19, S20, S25, S26, S28 |
| Trạng thái theo đợt thu hoạch | Chu kỳ thu 2 đợt (fixture nhóm G) | `v_harvest_completeness`, A3 | S1–S4 |
| Đối chiếu quy tắc thuốc và điều kiện thu hoạch | Seed: một lần phun vi phạm (thuốc X, 5 ngày < 7 ngày), một lần phun chưa có quy tắc (thuốc Y) | `v_phi_violations`, `v_integrity_issues` (`missing_phi_rule`) | F10, F11, Z1–Z3 |
| Đối chiếu giao diện đọc với dữ liệu lõi (V5) | Kết quả lọc từ view | A1–A3 và API cho cùng kết quả. Chỉ một luồng đọc (trang QR); không suy rộng thành nhất quán giữa nhiều ứng dụng (outline 6.1) | Q1–Q3, W-QR1 |
| Thời gian truy vấn | Không có đáp án; chỉ ghi số đo | Trung vị, p95 của A1–A3 ở 2.000 lô; **tách riêng** thời gian tính cả view cho mọi lô | perf |

- Mỗi dòng xuất ra gồm số tình huống, số đúng, số báo nhầm. Riêng thời gian truy vấn xuất số đo kèm quy mô dữ liệu.
- Điều kiện "100%, sai lệch 0" chỉ có nghĩa trên dữ liệu đã biết đáp án. Script ghi rõ câu này ở đầu file xuất.
- Script chạy mọi truy vấn với một `as_of` cố định (Việc 8D), ghi ở đầu file xuất, để kết quả không đổi theo ngày chạy.
- Thời gian 1,5 giây là thời gian tính view cho **mọi** lô, không phải thời gian truy vấn một lô. Bảng phải tách hai số này.
- **Kiểm thử:** chạy script trên cả SQLite và PostgreSQL; hai bản xuất phải trùng ở mọi cột trừ thời gian.

---

## Không làm trong đợt này

| Việc | Lý do |
|---|---|
| Hiện tên thuốc, số ngày cách ly, hộ vi phạm trên trang QR | Trang chỉ hiện kết luận; chi tiết là thông tin nội bộ |
| Đính chính ngày đóng chu kỳ | Chưa có nhu cầu thực tế |
| Nạp lại dữ liệu trùng trên SQLite (RV8) | ĐACN chỉ dùng dữ liệu mock |
| Thay lô khi ghi sai đầu vào | ĐATN |
| Lịch sử thông tin hộ / lô đất (RV12) | ĐATN; đã khóa khi có lô thu hoạch |
| Máy chủ tự đặt `recorded_at` | Thuộc dịch vụ trung tâm (SD-06), ĐATN |
| Tách dữ liệu theo tổ chức, phân quyền | Ngoài phạm vi (SD-08, SD-09) |
| Nhiều phiên bản luật cách ly / yêu cầu minh chứng | Đổi khóa chính; để đợt sau / ĐATN |
| Hiện lần rút ảnh trên nhật ký | Không cần cho nghiệm thu |
| Khóa `certification` (ngày hiệu lực sửa được) | Chứng nhận không lên trang QR; R12 còn chờ trao đổi (mục 3A) |
| Rút lại một lần rút | Hoàn tác bằng tải lại file |
| Hiện kết luận cách ly trên trang QR (P1) | Hoãn sang ĐATN (09/12) |
| Loại sự kiện `aggregation` theo đúng nghĩa EPCIS (chai vào thùng) | Chưa có nghiệp vụ đóng thùng trong phạm vi; tên đã để dành (Việc 0) |
| Trang QR chạy trên SQLite | Sản phẩm dùng PostgreSQL; SQLite chỉ dùng cho kiểm thử |
| Bộ mock mè phủ đủ 11 mục nội dung của tài liệu quy trình | Theo P5 (chọn b, 09/12): không làm ở ĐACN, ghi giới hạn trong báo cáo; chuyển sang ĐATN, làm cùng dữ liệu thật |

## Giới hạn sau v0.5.2

Ghi vào mục 8 của `D1_D2_schema_design.md`.

| # | Giới hạn | Hướng sau |
|---|---|---|
| **12** | **Xếp đầu bảng vì nặng nhất; giữ số 12 để không đổi các chỗ dẫn.** Không sửa được lỗi nhập của sự kiện lô: ngày, cơ sở, người làm (`lot_event` không có bản sửa) và **khối lượng đầu vào** (`lot_input` chỉ ghi thêm, khóa chính `(event_id, input_lot_id)`, trigger chặn ghi bổ sung). Từ chối không sửa được: chai mang cả nhãn "Bị từ chối" lẫn cảnh báo. Cảnh báo `over_consumption` do nhập sai nằm trên trạng thái lô mãi (8E). Không được nâng khối lượng lô để xóa cảnh báo (bị bắt bởi `lot_quantity_raised_after_use`, 8K). Hoạt động thu hoạch đã sinh lô mà ghi nhầm chu kỳ cũng không sửa được, vì 8K chặn rút hoạt động đó. Hoạt động ghi nhầm khác thì rút được (8K) | Rút và thay `lot_input` (đổi khóa chính, nới trigger cho dòng thay thế, ghi trong một giao dịch, chặn rút đầu vào cuối cùng); bản sửa cho `lot_event`; rút thu hoạch kèm lô của nó (ĐATN) |
| 1 | Chặn yêu cầu hồi tố và cờ luật cách ly đều dựa vào `recorded_at` do client gửi | Máy chủ trung tâm đặt `recorded_at` (ĐATN) |
| 2 | Mỗi cặp chỉ có một yêu cầu minh chứng; chưa tăng được số ảnh tối thiểu về sau | Phiên bản yêu cầu theo thời gian (ĐATN) |
| 3 | Luật cách ly sai không sửa được, chỉ được báo ra | Nhiều phiên bản luật, làm cùng đợt đối chiếu nhãn thuốc thật |
| 4 | Rút nhầm chỉ hoàn tác được bằng tải lại file | Chấp nhận ở ĐACN |
| 5 | Rút một ảnh mà bản ghi vẫn đủ ảnh thì nhãn giữ "Đã xác minh", chỉ có cảnh báo nội bộ | Chấp nhận ở ĐACN |
| 6 | Kết luận cách ly chỉ đúng khi nông hộ khai đủ các lần phun thuốc; lần phun không khai thì hệ thống không biết | Đối chiếu với nhật ký mua thuốc hoặc kết quả xét nghiệm dư lượng (ĐATN) |
| 7 | `certification` không có trigger: sửa được ngày hiệu lực, bên cấp | Khóa khi chứng nhận được dùng làm minh chứng hoặc khi lên trang (sau khi chốt R12) |
| 8 | Agent đổi vị trí công việc phải tạo agent mới | Lịch sử vai trò có thời hạn (ĐATN, cùng SD-09) |
| 9 | Luật cách ly thêm sau thu hoạch làm đợt thu hoạch đó ở "Chưa đủ thông tin" vĩnh viễn, kể cả khi luật đúng | Nhiều phiên bản luật kèm người duyệt luật; làm cùng đợt đối chiếu nhãn thuốc thật |
| 10 | `qr_reader` được GRANT theo bảng nên đọc được mọi cột của bảng được cấp (vd tên hộ trong `farm`); lớp chặn chính là danh sách cột cho phép ở API | Đã xử lý (09/12): GRANT theo cột cho `farm` (và `agent` nếu A1–A3 đọc thẳng); các bảng khác vẫn GRANT theo bảng (Việc 6) |
| 11 | `recorded_by`, `verifier_id` không gắn với danh tính đã đăng nhập: ai có quyền ghi cũng khai được mình là người khác, kể cả kỹ thuật viên. Luật "không tự xác minh" và "chỉ vai trò xác minh" (8F) chỉ mạnh bằng việc gắn danh tính | Xác thực và phân quyền ở dịch vụ trung tâm (SD-06, SD-08, SD-09; ĐATN) |
| 13 | `as_of` chỉ dựng lại chính xác dữ liệu chỉ ghi thêm; thông tin hộ, lô đất (trước khi có lô thu hoạch), `certification` và cấu hình chưa khóa lấy theo giá trị hiện tại. Chưa lưu ảnh chụp trạng thái lúc phát hành lô | Ảnh chụp khi phát hành, trang hiện "đã thay đổi kể từ khi in" (ĐATN) |
| 14 | Không chặn `recorded_at` ở tương lai (fixture dùng ngày 2027) | Cảnh báo khi máy chủ tự đặt `recorded_at` (cùng giới hạn 1) |
| 15 | `conditional` không có điều kiện kích hoạt; hệ thống không biết lẽ ra phải làm (vd phun thuốc khi có sâu) | Điều kiện kích hoạt từ số đo hoặc quan sát (ĐATN) |
| 16 | Ngưỡng sản lượng, hiệu suất ép là giả định của nhóm (`is_assumption = 1`); cảnh báo chỉ là tín hiệu để kiểm tra, không kết luận gian lận | Đối chiếu số liệu thật của doanh nghiệp |
| 17 | Yêu cầu bằng chứng của sự kiện lô áp chung cho mọi cây và sản phẩm; mã QR theo lô, đoán được nên không phát hiện được hàng giả dùng lại mã; `g` và `kg` coi là khác đơn vị; `sha256` do client gửi | Thêm chiều sản phẩm cho yêu cầu; mã ngẫu nhiên hoặc theo từng chai; quy đổi đơn vị; máy chủ tự tính `sha256` (ĐATN) |

---

# Phụ lục

## A. Danh sách sửa file

**Quy tắc chung.**
- Trigger và view có phép tính ngày hoặc so thời điểm thì sửa qua `gen_triggers.py` và `gen_views.py`. Không sửa tay `*_sqlite.sql`, `*_postgres.sql`, `queries_*.sql`. Đổi dòng phiên bản ở đầu các file sinh và `schema.sql` thành v0.5.2.
- Cột mới luôn thêm vào **cuối** bảng và sửa thẳng `CREATE TABLE`, không dùng `ALTER`, vì mọi bài kiểm tra đều tạo CSDL mới từ đầu.
- Mọi lệnh INSERT mới viết trong đợt này đều ghi rõ tên cột.

**Thứ tự view sau đợt này.**
- `schema.sql`: `v_activity_current`, `v_lot_current`, `v_verification_effective`, `v_evidence_link_effective`, `v_activity_status`, `v_lot_revision_status`, `v_lot_destinations`, `v_cycle_anchor_current`.
- `views_<hệ>.sql` (ĐACN): `v_activity_live` (8K), `v_lot_event_status`, `v_lot_sources`, `v_lot_ancestors`, `v_lot_chain_events`, `v_cycle_expected`, `v_cycle_completeness`, `v_harvest_expected` (8A), `v_harvest_completeness` (8A), `v_lot_status`, `v_phi_violations`, `v_integrity_issues`, `v_lot_timeline`, `v_record_display_state`. `v_activity_live` đứng đầu vì `v_cycle_expected`, `v_harvest_expected`, `v_phi_violations` và `v_lot_timeline` đọc nó; hai view theo đợt thu hoạch đứng trước `v_lot_status` vì `v_lot_status` nối theo `harvest_activity_id` (8A).
- **Khi làm P1 (ĐATN):** chuyển `v_phi_violations` lên trước `v_lot_status` và thêm `v_harvest_phi_state` ngay sau nó, vì `v_lot_status` cần `v_harvest_phi_state` để tính `phi_state` của chai.
- Trigger chỉ đọc `v_activity_current` và `v_verification_effective`, đều vẫn ở `schema.sql`. Vì vậy thứ tự nạp `schema → triggers → views` giữ nguyên.

**Kiểm thử cũ phải sửa.** Hai bảng `evidence_requirement` và `material_crop_rule` có thêm cột, nên mọi `INSERT … VALUES` viết theo vị trí cột sẽ lỗi vì sai số cột. Trong `review_tests`, các ca viết kiểu `not ok or a == b` sẽ **báo đạt giả**: INSERT hỏng vì sai số cột, và ca hiểu nhầm là đã bị chặn đúng.
- `smoke_test.py`:
  - dòng 78–81, 84, 88–89, 215–217: thêm giá trị cho cột mới;
  - dòng 261: viết lại V2;
  - dòng 344 (C12), 457, 464 (W1 và ca kế tiếp): thêm giá trị cho cột mới;
  - thêm `evidence_link_retraction` (Việc 2), `activity_retraction` và `yield_rule` (Việc 8) vào `_base_tables` của F15, nếu không F15 sẽ báo có bảng lạ;
  - V3 viết lại tạo sự kiện ép `e_ep2`, tức là thêm một cạnh dùng lô đầu vào. Kiểm các ca chạy **sau** V3 có đếm cạnh hoặc lô đích không (F8 "truy xuôi → 4 lô", `over_consumption`). Nếu có, cho `e_ep2` dùng một lô đầu vào riêng tạo ngay trong ca.
- `review_tests.py`:
  - `base_fixture` dòng 68–72;
  - ca RV1 (dòng 391), RV14 (477), RV15 (490): khi mong bị chặn thì phải kiểm **lý do** bị chặn; khi mong được nhận thì phải kiểm INSERT **thành công**;
  - bỏ RV14, RV15 và G2 (Việc 8A) khỏi `KNOWN_LIMITS`. Sau đợt này còn 3 giới hạn đã ghi: G4, RV5, RV8;
  - đổi vai trò `u_qa` thành `technician` (dòng 57, Việc 8F); các bảng có cột mới ở Việc 8 (`cultivation_cycle`, `crop_profile`, `lot_revision`) cũng phải sửa `INSERT … VALUES` theo vị trí cột, kể cả trong bộ sinh `perf`;
  - **bộ sinh dữ liệu `perf`** (200 hộ / 2.000 lô) cũng INSERT vào `evidence_requirement`, `material_crop_rule`: sửa cùng lúc, nếu không Việc 5 không đo được.

**Số ca `smoke_test`:** 103 ca cũ (V2, V3 viết lại, không tăng số ca) + L1–L11 (11) + X1–X11 (11) + Y1–Y3 (3) + Z1–Z5 (5; Z6, Z7 chờ P1) + Q1–Q4 (4) + S1–S28 (28) = **165**. K1–K6 vẫn 6/6 (cập nhật đáp án theo seed lùi ngày và xác minh thu hoạch hộ A, Việc 8I, 8J). Log ở `db/logs/`.

**Việc 8 sửa thêm các file:** `schema.sql` (cột mới của `cultivation_cycle`, `crop_profile`, `lot_revision`; bảng `yield_rule`, `activity_retraction`; quy ước ngày nghiệp vụ ở đầu file); `gen_views.py` (`v_harvest_expected`, `v_harvest_completeness`, luật chọn bản đại diện, `integrity_state`, các cảnh báo mới, hàm `day()` theo giờ Việt Nam, tham số `as_of` của bộ sinh truy vấn, `v_activity_live`, cảnh báo của 8K); `gen_triggers.py` (đóng chu kỳ, vai trò người xác minh, hàm `day()`, `activity_retraction` vào `APPEND_ONLY`, `trg_activity_retraction_check`, chặn xác minh và bản sửa của hoạt động đã rút); `seed_me.sql`, `seed_lac.sql` (lùi 12 tháng, sửa 995 kg, cấu hình sản lượng, `unit_size`, xác minh thu hoạch hộ A, vai trò `u_qa`); `run_scenarios.py` (ngày cứng, đáp án).

**Tài liệu phải cập nhật.**
- `CHANGELOG.md`: thêm mục `[v0.5.2]`.
- `D1_D2_schema_design.md`:
  - đổi tên `v_activity_display_state` thành `v_record_display_state` ở 6A.2, 6B (A3), 6C, 6D, mục 8 dòng 13, mục 9;
  - 6A.2: thêm `not_required`, ghi "đã cài";
  - 6A.4: thêm `CHECK` cho `reason` và luật của `replacement_link_id`, ghi "đã cài";
  - 6B: ghi rõ các cột của A1, A2 như ở Việc 5 (chưa có `phi_*`);
  - 6D: CSDL của trang là PostgreSQL; giao diện viết tay theo cấu trúc component ở Việc 6, Stitch chỉ là tham chiếu bố cục;
  - mục 5: thay dòng `lot_event` bằng bảng ánh xạ EPCIS theo từng loại sự kiện (Việc 0);
  - mọi chỗ ghi `aggregation`/`aggregated` → `commingling`/`commingled`;
  - mục 7: số kiểm thử mới;
  - mục 8: dòng 1, 7c, 7e, 12, 13, 20, 21 chuyển sang "đã xử lý" kèm giới hạn còn lại; thêm các dòng trong bảng giới hạn ở trên;
  - mục 9: bỏ các việc đã xong;
  - mục 0.3: bỏ "truy vấn tham số hóa cho một lô" khỏi danh sách ĐATN;
  - 6A.3: thêm "vai trò người xác minh bị khóa khi đã xác minh"; chỉ vai trò `technician`, `verifier`, `certifier` được xác minh; `verifier_scope` nội bộ / độc lập (Việc 8F);
  - mục 4: QĐ1 (nghĩa của `conditional`), QĐ8 (luật chọn bản đại diện, phạm vi theo đợt thu hoạch), QĐ10 (`integrity_state`), QĐ11 (các cảnh báo mới, `max_yield_kg_per_m2`, `yield_rule`), QĐ12 (vai trò xác minh, nội bộ / độc lập), QĐ2 hoặc phần quy ước (ngày nghiệp vụ theo giờ Việt Nam); thêm một QĐ cho truy vấn `as_of`; thêm một QĐ cho rút hoạt động ghi nhầm và quy định không nâng khối lượng lô để xóa cảnh báo (Việc 8A–8H, 8J, 8K);
  - mục 6, 6B: A1–A3 có bản `_asof`; cột mới của A1, A2, A3;
  - mục 8: dòng 7d (thu hoạch nhiều đợt, phần nhật ký và độ đầy đủ) chuyển sang "đã xử lý"; thêm giới hạn 11–17; viết lại giới hạn 12 (lỗi nhập của sự kiện lô) và đưa lên đầu.
- `docs/diagrams/qr_sequence.mmd`: đổi tên view.
- `Project_Scope_Decision.txt`: thêm ghi chú có ngày dưới SD-13 (tên view, phủ cả sự kiện lô, `not_required` xếp như `complete`, chữ nhãn đổi thành "Thiếu bằng chứng" ngày 15/12) và dưới SD-14 (tên view). Không sửa nội dung quyết định. **Chưa thêm SD-19** (P1 hoãn sang ĐATN).
- `plan.md` dòng 82: đổi tên view.
- Sơ đồ lớp: chạy lại `gen_diagram.py` để sinh `class_diagram.mmd` (bản đối chiếu với `schema.sql`), rồi **cập nhật tay** `class_diagram.svg` theo bản đó: thêm bảng `evidence_link_retraction`, cột `valid_from` của `evidence_requirement`, cột `recorded_by`, `recorded_at` của `material_crop_rule`; phần của Việc 8: bảng `activity_retraction`, `yield_rule`, cột `closed_by`, `closed_recorded_at` của `cultivation_cycle`, `max_yield_kg_per_m2` của `crop_profile`, `unit_size`, `unit_size_unit` của `lot_revision`; đổi giá trị `aggregation` thành `commingling` (svg đang có 1 chỗ). Rà lại để svg khớp với `.mmd`.
- `README.md`: giới thiệu `queries_<hệ>.sql`, bố cục `apps/`, `packages/`, `tools/` (chế độ `?mock=1` của `apps/qr-web/`) và lệnh chạy trang.

## B. Quyết định đã chốt

Nhóm duyệt bằng cách ký vào file.

| # | Quyết định | Ở đâu |
|---|---|---|
| Q1 | Nhãn là view mới `v_record_display_state`, phủ cả hoạt động và sự kiện lô | Việc 1; SD-13 |
| Q2 | `not_required` xếp như `complete`; 4 mã nhãn `rejected`, `incomplete`, `verified`, `self_declared` | Việc 1 |
| Q3 | Rút minh chứng bằng bảng chỉ ghi thêm và view liên kết còn hiệu lực; giữ `replacement_link_id` (tùy chọn, chỉ ghi lại) | Việc 2; SD-10 |
| Q4 | Không rút lại được lần rút; hoàn tác bằng tải lại file | Việc 2 |
| Q5 | Ngày hiệu lực chỉ dùng cho yêu cầu theo sự kiện lô; chặn đặt ngày hồi tố; không sửa `f_config_in_use` | Việc 3 |
| Q6 | Luật cách ly: thêm người thêm, thời điểm thêm, cờ và cảnh báo; chưa đổi khóa chính. Không đổi loại vật tư đã dùng. (Phần hiện kết luận cách ly trên trang QR: xem P1, chưa chốt) | Việc 4 |
| Q7 | View và truy vấn một lô sinh từ cùng một logic; ngưỡng p95 ≤ 100 ms trên PostgreSQL | Việc 5 |
| Q8 | Thứ tự 0 → 1 → 2 → 3 → 4 → 8 → 5 → 6 → 7; Việc 1–6 giữ thứ tự SD-14 | Phần 1 |
| Q9 | Trang QR dùng PostgreSQL, role chỉ đọc; SQLite chỉ để kiểm thử. Backend nào cũng phải theo ràng buộc ở Việc 6 (công nghệ backend: P2, tạm chốt NestJS 09/12); lọc thông tin công khai theo danh sách cột cho phép | Việc 6 |
| Q10 | Khóa `agent.role` khi agent đã xác minh; luật cách ly giả định phải được nói ra trên trang (khi P1 được duyệt) | Việc 1, Việc 4 |
| Q11 | Đổi loại sự kiện gộp `aggregation` → `commingling`, loại lô `aggregated` → `commingled`; ánh xạ EPCIS theo từng loại (15/12) | Việc 0 |
| Q12 | Chữ hiển thị dùng "bằng chứng" (15/12) | Việc 1 |
| Q13 | Giao diện viết tay, Stitch chỉ là tham chiếu bố cục; component ba tầng; dữ liệu mẫu sinh từ view (15/12). Công nghệ frontend: chốt Vite + TypeScript + Preact (17/12) | Việc 6 |
| Q14 | Sửa thiết kế sau đánh giá 15/12 (Việc 8A–8K), làm trước Việc 5. Câu trung tính về bất thường trên trang QR là mặc định, **cần trao đổi** với nhóm | Việc 8 |
| Q15 | Chia ba mốc (15/12): trước 19/12 chỉ Việc 1 (nếu kịp) và Việc 0 (không bắt buộc); trước demo là giao diện tạm chạy dữ liệu mẫu (ảnh chụp từ view, không cần server) và xử lý ngày trong dữ liệu mẫu; còn lại sang ĐATN (riêng sửa seed 995 kg đã làm ngày 19/12). Ghi chú dưới SD-14 | Phần 1 |

## B2. Đề xuất chưa chốt

Chưa ghi vào sổ quyết định vì đây mới là plan. Tình trạng 15/12: P1 hoãn; P2 tạm chốt; P3, P4 duyệt; P5 chọn (b); P6 có hạn. Không còn đề xuất nào chặn Việc 6.

| # | Đề xuất | Khi được duyệt | Ở đâu |
|---|---|---|---|
| P1 | **Hoãn sang ĐATN (nhóm quyết định 09/12), đưa vào câu hỏi cho GVHD (G4).** Trang QR hiện kết luận cách ly 3 mức, không hiện tên thuốc hay hộ vi phạm; ghi rõ khi luật là giả định | Thêm **SD-19** vào sổ, Duy Quý ký | Phần 1, Việc 4 |
| P2 | **Tạm chốt 09/12: NestJS** (TypeScript, `pg`, `zod`, không ORM). Có thể đổi sau | Nếu đổi thì vẫn theo ràng buộc ở Việc 6 | Việc 6 |
| P3 | **Duyệt 09/12.** Ngưỡng 100 ms giữ làm **mục tiêu kỹ thuật nội bộ**, dùng để phát hiện truy vấn chậm. Báo cáo chỉ ghi số đo (trung vị, p95, quy mô dữ liệu), không ghi "đạt ngưỡng 100 ms" khi chưa có căn cứ bên ngoài | Sửa Q7: ngưỡng chỉ là điều kiện nội bộ. Nếu không duyệt thì Q7 giữ nguyên và báo cáo phải nêu căn cứ của con số | Phần 1, Việc 5, Phụ lục G |
| P4 | **Duyệt 09/12.** Việc 7: script gom số liệu cho chương đánh giá | Làm sau Việc 6 | Việc 7 |
| P5 | **Chọn (b) ngày 09/12.** GVHD nhận xét quy trình mô phỏng quá ngắn: seed mè có 3 loại hoạt động, tài liệu quy trình Bình Thuận có 11 mục nội dung (không phải 11 bước tuần tự). Không làm bộ mock phủ đủ 11 mục ở ĐACN. Báo cáo: mục 4.2 phân tích các mục liên quan của tài liệu quy trình; mục 5.2 trình bày cách biểu diễn quy trình ở mức tổng quát, cấu hình mè rút gọn đưa vào phụ lục E; mục 6.5 ghi giới hạn "quy trình mô phỏng rút gọn"; bộ mock đủ 11 mục chuyển sang ĐATN | Đã chọn | Không làm, Phụ lục G |
| P6 | **Đã có hạn (09/12): nộp báo cáo 21/12/2026, báo cáo trước hội đồng 06/01/2027.** Mốc từng việc: chia ba mốc ngày 15/12 (Phần 1, Q15; bảng ở G2) | Đã chốt | Phần 1, Phụ lục G |

## G. Bổ sung theo nhận xét GVHD về outline báo cáo (09/12)

**G1. Việc trong plan ↔ mục của outline báo cáo** (cập nhật 15/12 theo outline bản `final_v2`). Dùng để biết mục nào của báo cáo đang chờ việc nào. Trong báo cáo, mã ca kiểm thử, tên view và số phiên bản chỉ xuất hiện ở mục hiện thực (5.6) và phụ lục C, D, F.

| Việc | Mục outline dùng kết quả | Minh chứng |
|---|---|---|
| 0 · Đổi tên `commingling` | 3.2 đoạn 4, 5.4 đoạn 1 (ánh xạ EPCIS), phụ lục B | Bảng ánh xạ ở `D1_D2` mục 5 |
| 1 · Nhãn hiển thị | 5.3 đoạn 4 (quy tắc ra 4 nhãn), 5.5 đoạn 3, 6.1, 6.3 | L1–L11, K4, Việc 7 |
| 2 · Gỡ ảnh gắn nhầm | 5.3 đoạn 2 (rút bằng chứng gắn nhầm) | X1–X11 |
| 3 · Ngày hiệu lực | 5.3 đoạn 6, 6.1 dòng "Duy trì lịch sử dữ liệu" | Y1–Y3, V2, V3 |
| 4 · Cấu hình thuốc | 5.2 đoạn 2, 5.3 đoạn 6, 6.1 dòng "Đối chiếu quy tắc sử dụng thuốc" | Z1–Z5, F10, F11 |
| 5 · Truy vấn một chai | 5.5 đoạn 1–2, 5.6, 6.1 dòng "Thời gian phản hồi" | Q1–Q4, perf |
| 6 · Trang QR | 5.5 (cả mục), 5.6, phụ lục D (đặc tả giao diện đọc), 6.1 dòng "Đối chiếu giao diện đọc với dữ liệu lõi" | W-QR1–W-QR7, video quay màn hình |
| 7 · Số liệu đánh giá | 6.1, 6.3, 6.4 | `db/logs/eval_<hệ>.md` |
| 8 · Sửa thiết kế 15/12 | 5.3 đoạn 3, 5, 6 (xác minh, tổng hợp theo đợt, dựng lại trạng thái); 5.4 đoạn 3–4 (bất thường khối lượng); 5.5 đoạn 3 (câu bất thường, nguồn của từng dòng); 6.1; 6.5 (giới hạn 11–17; giới hạn 12 về lỗi nhập của sự kiện lô) | S1–S28 |
| K1–K6 (đã có) | 6.3, 6.4 (khả năng cấu hình) | `run_scenarios.py` |

Outline 6.3, 6.4 và 7.1 hiện viết theo kết quả của code v0.5.1 (103/103 ca; 4 nhãn, API, trang QR để ĐATN). Theo cách chia ba mốc (15/12), chỉ Việc 1 có thể xong trước mốc 19/12; Việc 1 đã xong (114/114 ca) nên phần nhãn ở các mục này chuyển sang "đã làm". Các dòng khác của bảng G1 là mục báo cáo sẽ dùng kết quả **ở ĐATN**; trong báo cáo ĐACN các việc đó được trình bày là thiết kế.

**G2. Mốc thời gian** (thay bảng ngày 09/12, vì các mốc cũ đã trễ). Xem mục "Phạm vi ĐACN và ĐATN" ở Phần 1 và lịch viết báo cáo ở `plan_bao_cao_DACN.md`.

| Mốc | Ngày |
|---|---|
| Việc 1 (nếu kịp), Việc 0 (không bắt buộc) | trước 12:00 19/12/2026 |
| Hạn nộp báo cáo ĐACN | 21/12/2026 |
| Giao diện tạm chạy dữ liệu mẫu, xử lý ngày trong dữ liệu mẫu | 22/12/2026 – 05/01/2027 |
| Báo cáo trước hội đồng | 06/01/2027 |
| Việc 2–5, backend và API, Việc 7 bản đầy đủ, Việc 8 | ĐATN |
| Bộ mock phủ đủ 11 mục | ĐATN (P5 chọn b) |

**G3. Đính chính.** Nhận xét ngày 09/12 có câu "dữ liệu kịch bản chưa có ca bị từ chối". Câu này chưa đúng: K4 (`run_scenarios.py`) thêm một kết luận "bị từ chối" cho lần phun thuốc của hộ A khi chạy kịch bản. Seed thì chưa có ca này, nhưng kịch bản đã có, nên không cần sửa seed.

**G4. Câu hỏi cho GVHD.**
- Ở ĐATN, trang QR có nên hiện kết luận về thời gian cách ly thuốc (đề xuất P1, Việc 4) không? Nếu hiện, có cần doanh nghiệp đồng ý trước không? Ở ĐACN nhóm chưa làm phần này; lõi vẫn tính kết luận cách ly và báo trong cảnh báo nội bộ.
