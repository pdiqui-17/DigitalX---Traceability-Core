# Kế hoạch v0.5.2: chuẩn bị lõi CSDL cho trang QR

> Chốt 01/12/2026, sau khi đối chiếu với code v0.5.1 (`db/`, `review/`). **Rà soát lại 02/12/2026** (Phụ lục D). **Sửa theo review PR #2 ngày 03/12/2026** (Phụ lục F). **Bổ sung 09/12/2026 theo nhận xét của GVHD về outline báo cáo** (Phụ lục G); cùng ngày nhóm chốt P1–P6 (Phụ lục B2).
> Người làm: Mạnh Dũng. Người duyệt: Duy Quý, Duy Đan.
> Căn cứ: `Project_Scope_Decision.txt` (SD-10, SD-12, SD-13, SD-14) và `D1_D2_schema_design.md` (mục 6A–6D, mục 8).
> Nếu file này và sổ quyết định nói khác nhau thì theo sổ quyết định.

**Cách đọc:** người duyệt chỉ cần đọc **Phần 1** (khoảng 2 phút). Người làm đọc thêm Phần 2 và các phụ lục.

---

# Phần 1 · Đọc nhanh

## Đợt này làm gì

Trang QR là điều kiện nghiệm thu (SD-14). Người mua quét mã trên chai, trang đọc dữ liệu từ lõi CSDL. Trước khi làm trang, lõi còn **4 chỗ hở**. Đợt này vá 4 chỗ đó rồi làm trang.

| Việc | Vấn đề hiện nay (nói đơn giản) | Sau khi làm |
|---|---|---|
| **1. Nhãn hiển thị** | Lõi chỉ có hai thông tin rời: "đủ ảnh chưa" và "đã xác minh chưa". Mỗi nơi tự ghép thành nhãn thì mỗi nơi hiện một kiểu. Ví dụ: hoạt động đã xác minh nhưng 0 ảnh, nơi này hiện "Đã xác minh", nơi kia hiện "Thiếu minh chứng". | Lõi trả sẵn đúng 1 trong 4 nhãn: *Bị từ chối*, *Thiếu minh chứng*, *Đã xác minh*, *Tự khai, chưa xác minh*. Mọi nơi dùng chung. |
| **2. Gỡ ảnh gắn nhầm** | Gắn nhầm ảnh vào sự kiện lô thì không gỡ được, và ảnh sai vẫn được tính là minh chứng. (Ảnh gắn vào lô đất, chứng nhận hay bản ghi lô cũng không gỡ được, nhưng hiện không view nào đếm các ảnh này.) | Có thể "rút" ảnh nhầm, ghi rõ ai rút, khi nào, vì sao. Không xóa gì. Ảnh đã rút không được tính nữa. |
| **3. Cấu hình minh chứng đổi về sau** | Thêm yêu cầu "đóng gói phải có ảnh" hôm nay thì chai đã in QR từ hôm qua tự chuyển sang "thiếu minh chứng", dù chai không đổi gì. | Yêu cầu mới có **ngày bắt đầu hiệu lực**, chỉ áp cho sự kiện ghi từ ngày đó. Chai cũ giữ nguyên kết luận. |
| **4. Cấu hình thuốc đổi về sau** | Thêm luật cách ly sau thu hoạch thì không biết luật có trước hay sau. Đổi loại vật tư từ "thuốc BVTV" sang "phân bón" thì vi phạm cách ly đã có **biến mất không dấu vết**. | Luật ghi lại ai thêm, thêm khi nào; luật thêm sau thu hoạch thì có cảnh báo nội bộ. Không đổi được loại vật tư đã dùng. Trang QR hiện kết luận cách ly. |
| **5. Truy vấn một chai cho nhanh** | Hiện mở 1 chai phải tính cho mọi lô trong hệ thống (1,5 giây ở 2.000 lô). | Truy vấn chỉ tính đúng lô được quét, mục tiêu dưới 100 ms (xem đề xuất P3). |
| **6. Trang QR** | Chưa có. | Quét mã → màn tóm tắt → xem nguồn → xem nhật ký. |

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

- **Thứ tự: 1 → 2 → 3 → 4 → 5 → 6**, đúng SD-14. Xong mỗi việc thì chạy lại toàn bộ kiểm thử trên cả SQLite và PostgreSQL rồi mới sang việc sau.
- **Đạt khi:**
  - `smoke_test` đạt 139/139 ca (103 ca cũ và 36 ca mới) trên cả SQLite và PostgreSQL. Vì P1 hoãn, bỏ Z6, Z7 nên còn **137/137**;
  - `review_tests` không còn phát hiện chưa xử lý;
  - mỗi truy vấn của trang QR chạy dưới 100 ms (p95) ở 2.000 lô, đo trên PostgreSQL (SQLite đo để đối chiếu). Theo P3 (duyệt 09/12), đây là mục tiêu nội bộ; báo cáo chỉ ghi số đo;
  - kiểm thử API của trang QR đạt 7/7 ca, chạy trên PostgreSQL;
  - quét được mã QR in ra bằng điện thoại thật.

## Quyết định cần người duyệt biết

1. **Đề xuất P1, hoãn sang ĐATN (nhóm quyết định 09/12): không làm ở ĐACN, đưa vào câu hỏi cho GVHD (Phụ lục G4).** Nội dung đề xuất giữ nguyên dưới đây để hỏi thầy. Trang QR hiện kết luận cách ly thuốc, ở mức một câu cho cả chai và cho từng nguồn:
   - *Không phát hiện vi phạm thời gian cách ly*;
   - *Có lần phun thuốc chưa đủ thời gian cách ly trước thu hoạch*;
   - *Chưa đủ thông tin về thời gian cách ly*.

   Khi luật cách ly dùng để đánh giá là giả định của nhóm (`is_assumption = 1`, hiện là **mọi** luật trong mock), trang ghi thêm một dòng: *Thời gian cách ly dùng để đánh giá là giả định, chưa đối chiếu nhãn thuốc.* Không có dòng này thì câu "Không phát hiện vi phạm" nói mạnh hơn dữ liệu cho phép (6A.1, mục 8 dòng 8).

   Trang không hiện tên thuốc và không hiện hộ nào vi phạm. Đây là thông tin an toàn mà người mua quan tâm nhất, và dữ liệu đã có sẵn sau Việc 4. Vì đây mới là plan, đề xuất này **chưa** ghi vào sổ quyết định. Khi được duyệt thì thêm **SD-19** vào sổ, do Duy Quý ký. Phần lõi của Việc 4 (ghi người thêm và thời điểm thêm luật, cảnh báo nội bộ, khóa loại vật tư) không phụ thuộc SD-19. Chỉ phần "Hiện trên trang QR" của Việc 4 chờ SD-19.

   **Ở ĐACN không làm** (vì P1 hoãn): view `v_harvest_phi_state`; các cột `phi_state`, `phi_label_text`, `phi_rule_assumed` trong A1, A2 và trong danh sách cột cho phép của API; ca Z6, Z7. Chưa thêm SD-19 vào sổ. Phần lõi của Việc 4 vẫn làm đủ.
2. **CSDL của trang QR là PostgreSQL.** SQLite chỉ còn dùng để chạy kiểm thử nhanh: SD-15 chốt mọi kiểm thử chạy cả hai hệ, và mỗi lần chạy trên SQLite chỉ mất vài giây. **Backend: tạm chốt NestJS (TypeScript) ngày 09/12** (P2), dùng driver `pg` và `zod` để kiểm dữ liệu trả ra; có thể đổi sau. Các ràng buộc ở Việc 6 vẫn áp dụng dù đổi công nghệ.
3. **Gỡ ảnh nhầm là thao tác một chiều.** Lỡ gỡ nhầm thì tải lại đúng file đó và gắn lại.

**Việc còn mở** (Phụ lục B2): ~~(1) duyệt đề xuất SD-19 rồi Duy Quý ký vào sổ~~ (P1 hoãn sang ĐATN, 09/12); ~~(2) nhóm chốt công nghệ backend~~ (tạm chốt NestJS, 09/12).

## Bổ sung 09/12: số liệu cho báo cáo ĐACN

GVHD nhận xét outline báo cáo. Bốn ý chạm tới plan này:

1. **Con số do nhóm tự đặt phải có căn cứ, nếu không thì chỉ báo cáo số đo.** Ngưỡng 100 ms chưa có căn cứ bên ngoài → đề xuất **P3**.
2. **Chương đánh giá phải kiểm được cả trạng thái xác minh (4 nhãn), không chỉ việc phát hiện thiếu bằng chứng**, và phải có số liệu kèm mẫu số. Kiểm thử hiện chỉ cho đạt / không đạt từng ca → đề xuất **Việc 7 (P4)**: gom số liệu cho chương đánh giá, không thêm logic mới.
3. **Quy trình canh tác mô phỏng quá ngắn so với quy trình gốc.** Seed mè có 3 loại hoạt động, quy trình Bình Thuận có 11 bước → đề xuất **P5**: làm bộ mock đủ 11 bước trong ĐACN, hoặc ghi thành giới hạn.
4. **Báo cáo phải tách rõ phần đã làm và phần dự kiến.** Trang QR, truy vấn một lô và nhãn hiển thị đều nằm trong plan này, chưa có trong code. Việc nào xong trước hạn nộp thì báo cáo ghi là đã làm, việc nào chưa xong thì ghi dự kiến → **P6**: chốt hạn nộp và mốc của từng việc.

Việc 1–6 **không đổi nội dung**. Phụ lục G đối chiếu từng việc với mục của outline báo cáo.

**Tình trạng 09/12:** P1 hoãn sang ĐATN; P2 tạm chốt NestJS; P3, P4 duyệt; P6 có hạn nộp 21/12/2026, báo cáo 06/01/2027. P5 chọn (b): không làm bộ mock 11 bước ở ĐACN. **Mục tiêu: cố xong Việc 1–7 trước hạn nộp 21/12/2026**; việc nào chưa xong thì báo cáo ghi là dự kiến, làm tiếp để kịp demo ngày 06/01/2027.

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

Fixture của `smoke_test` dùng các đối tượng sau: chai QR-80, QR-250 (mè), QR-LAC-200 (lạc); sự kiện gộp `e_gop`, sự kiện ép `e_ep`. Mọi sự kiện trong fixture có `recorded_at = 2026-11-25`.

---

## Việc 1 · Nhãn hiển thị (SD-13)

**Vấn đề.** Hai trục trạng thái nằm ở hai view: `v_activity_status` cho hoạt động, `v_lot_event_status` cho sự kiện lô. Chưa có chỗ nào ghép hai trục thành nhãn.

**Cách làm.** Thêm view `v_record_display_state`, ghép cả hoạt động và sự kiện lô. Xét các luật từ trên xuống, gặp luật đúng thì dừng:

| # | Điều kiện | Mã nhãn | Chữ hiển thị |
|---|---|---|---|
| 1 | Bị từ chối | `rejected` | Bị từ chối |
| 2 | Thiếu minh chứng hoặc thiếu đầu vào | `incomplete` | Thiếu minh chứng |
| 3 | Đủ (hoặc không yêu cầu) minh chứng, đã xác minh | `verified` | Đã xác minh |
| 4 | Đủ (hoặc không yêu cầu) minh chứng, chưa xác minh | `self_declared` | Tự khai, chưa xác minh |

- Luật 2 đứng trước luật 3, nên "đã xác minh nhưng 0 ảnh" sẽ ra *Thiếu minh chứng*.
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
| L10 | Tìm 4 chữ nhãn **trong chuỗi SQL/JS** (`'…'`, `"…"`), không tính chú thích, ở `gen_views.py`, `schema.sql`, `qr/` | mỗi chữ chỉ xuất hiện trong định nghĩa view này |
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
- Rút ảnh làm thiếu minh chứng thì nhãn tự thành *Thiếu minh chứng*. Nếu vẫn còn đủ ảnh thì nhãn giữ *Đã xác minh*, chỉ có cảnh báo nội bộ.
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

**Hiện trên trang QR** (đề xuất P1). **Hoãn sang ĐATN (09/12): không làm ở ĐACN.** Giữ thiết kế dưới đây để hỏi GVHD và làm ở ĐATN nếu được duyệt.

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
  - Thêm cột `phi_rule_assumed`: bằng 1 nếu có ít nhất một luật được áp cho các lần phun trước H mà `is_assumption = 1`. Trang dùng cột này để ghi dòng "luật là giả định" (Phần 1, quyết định 1).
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
  | A1 | Tên sản phẩm, khối lượng, đơn vị, quy cách; các tỷ lệ truy được / không truy được / đủ minh chứng / đã xác minh / chưa xác định; `trace_state`, `chain_evidence_state`; `phi_state`, `phi_label_text`, `phi_rule_assumed` (Việc 4) | `v_lot_current` ⋈ `v_lot_status`, lọc theo mã |
  | A2 | Mỗi nguồn: tỉnh, xã, tỷ lệ góp, trạng thái nguồn, trạng thái chu kỳ, tỷ lệ hoàn thành, `phi_state`, `phi_label_text`, `phi_rule_assumed`. **Không có** tên hộ, địa chỉ chi tiết, tọa độ | `v_lot_sources` ⟕ chu kỳ ⟕ lô đất ⟕ hộ ⟕ `v_cycle_completeness` ⟕ `v_harvest_phi_state` (theo `harvest_activity_id`). Phải là nối trái: dòng nguồn `untraceable` có `cycle_id` NULL, nối trong sẽ làm mất dòng này trong khi 6D yêu cầu hiện rõ phần không truy được |
  | A3 | Các dòng nhật ký kèm mã nhãn, chữ nhãn, mức công khai, vai trò người xác minh | `v_lot_timeline` ⟕ `v_record_display_state` |

  A1–A3 trả dữ liệu đầy đủ. Việc lọc thông tin công khai làm ở tầng API (Việc 6).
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
1. **Màn tóm tắt:** tên sản phẩm, % truy được, % đủ minh chứng, % đã xác minh, kết luận cách ly. Phần không truy được hiện rõ.
2. **Xem nguồn:** mỗi nguồn có tỉnh/xã, tỷ lệ góp, trạng thái chu kỳ, kết luận cách ly. Hộ hiện là "Nguồn 1, 2, …", không hiện tên.
3. **Xem nhật ký:** các việc theo thời gian, mỗi dòng kèm nhãn.

**CSDL: PostgreSQL 18.**
- CSDL demo tên `traceability_qr`. Tên này cố ý không có hậu tố `_test`, để kiểm thử (vốn xóa rồi tạo lại CSDL `*_test`) không xóa nhầm CSDL demo.
- `qr/build_db.py` xóa và tạo lại `traceability_qr`, rồi nạp `schema.sql` → `triggers_postgres.sql` → `views_postgres.sql` → `seed_me.sql` → `seed_lac.sql` qua `dbtools`. `dbtools` cần thêm một tham số để nhận tên CSDL không có `_test`; chỉ `build_db.py` dùng tham số này.
- API kết nối bằng role riêng `qr_reader`, chỉ có quyền `SELECT`. Dù API có lỗi, cũng không ghi hay xóa được dữ liệu qua trang công khai.
- **Quyền của `qr_reader`.** A1–A3 là câu `WITH RECURSIVE` sinh từ mẫu (Việc 5), đọc thẳng **bảng gốc** (`lot`, `lot_input`, `lot_event`, `lot_revision`, `activity`, `activity_revision`…) chứ không chỉ đọc view. Vì vậy chỉ GRANT trên view là không đủ. Cách làm:
  - `gen_views.py` ghi kèm danh sách bảng và view mà A1–A3 thực sự đọc (lấy từ chính câu SQL sinh ra), vào đầu `queries_postgres.sql` dạng `-- reads: …`;
  - `qr/build_db.py` tạo role, chạy `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM qr_reader`, rồi `GRANT SELECT` đúng danh sách đó. Không dùng `GRANT SELECT ON ALL TABLES`;
  - view trong PostgreSQL chạy theo quyền của người tạo view, nên bảng chỉ được đọc qua view thì không cần GRANT riêng;
  - kiểm bằng W-QR7.
- **GRANT theo cột cho bảng chứa thông tin cá nhân (chốt mặc định 09/12).** GRANT theo bảng thì `qr_reader` đọc được mọi cột của bảng được cấp. Ví dụ A2 cần `farm` để lấy tỉnh/xã, nên đọc được cả tên hộ và `address_detail`. Vì vậy với `farm`, và với `agent` nếu bảng này có trong danh sách `-- reads:`, chỉ GRANT các cột mà A1–A3 thực sự dùng: khóa để nối, `province`, `commune` (`GRANT SELECT (farm_id, …, province, commune) ON farm`). Các bảng khác vẫn GRANT theo bảng. Danh sách cột cho phép ở tầng API vẫn là lớp chặn chính; GRANT theo cột là lớp thứ hai. Cái giá: mỗi lần A2 đổi cột của `farm` thì phải sửa danh sách GRANT; W-QR7 (d) sẽ báo nếu quên.

**Backend: tạm chốt NestJS (P2, 09/12), có thể đổi sau.**
- **Gợi ý cấu trúc:** `qr/server/` là một ứng dụng NestJS gồm `DbModule` (provider giữ pool `pg`, đọc `db/queries_postgres.sql` lúc khởi động và tách theo `-- name:`), `LotsModule` (controller cho ba đường dẫn JSON, service gọi truy vấn theo tên), `src/schemas.ts` (schema `zod` cho từng đường dẫn, chính là danh sách cột cho phép ở dưới). Trang tĩnh phục vụ bằng `@nestjs/serve-static`. Cấu hình lấy từ biến môi trường (`QR_DATABASE_URL`).
- **Mã lỗi:** dùng một exception filter chung để trả đúng `400 INVALID_CODE`, `404 LOT_NOT_FOUND`, `503 UNAVAILABLE` ở dạng JSON thống nhất; không để NestJS trả dạng lỗi mặc định.
- **Lưu ý khi nhờ AI sinh code:** tài liệu và ví dụ NestJS hay kèm `@nestjs/typeorm` hoặc Prisma. Prompt phải ghi rõ "không dùng ORM, chỉ dùng `pg`", và khi đọc lại phải kiểm `package.json` không có các gói này.
- **Dùng `zod` làm danh sách cột cho phép:** mỗi phản hồi đi qua schema `zod` trước khi trả. Cột không có trong schema bị bỏ, nên dù truy vấn trả thừa cột nội bộ thì API cũng không lộ ra.
- **Không dùng ORM quản lý schema** (Prisma, TypeORM): `schema.sql` có trigger và view, ORM tự sinh migration sẽ đè lên. `schema.sql` vẫn là nguồn duy nhất.
- Nếu nhóm chọn công nghệ khác, các ràng buộc dưới đây vẫn áp dụng.

Backend nào cũng phải theo các ràng buộc sau:
- đọc A1–A3 từ `db/queries_postgres.sql` theo tên, không chép truy vấn sang code;
- truyền mã QR bằng tham số `$1`, không ghép chuỗi SQL;
- theo đúng đường dẫn, mã lỗi và danh sách cột cho phép ở dưới. `qr/test_api.py` kiểm qua HTTP nên dùng được cho mọi backend.

**Các file.**

| File | Làm gì |
|---|---|
| `qr/build_db.py` | Tạo CSDL demo trên PostgreSQL (Python, dùng `dbtools`, không phụ thuộc backend) |
| `qr/server/` | Backend NestJS (tạm chốt 09/12; `pg`, `zod`), cổng 8000. Phục vụ cả trang tĩnh và API |
| `qr/static/index.html` | Trang tĩnh, JavaScript thuần |
| `qr/make_codes.py` | Sinh ảnh QR cho QR-80, QR-250, QR-LAC-200, trỏ tới `http://<IP-LAN>:8000/q/<mã>`. Cần gói `qrcode` |
| `qr/test_api.py` | Kiểm thử API qua HTTP, dùng thư viện chuẩn Python (`urllib`); so số liệu với view trên cùng CSDL qua `dbtools` |

**Đường dẫn.** `GET /q/{mã}` trả trang. `GET /v1/lots/{mã}`, `/v1/lots/{mã}/sources`, `/v1/lots/{mã}/timeline` trả JSON.

**Luật ở tầng API.**
- Mã sai định dạng (`^[A-Z0-9][A-Z0-9-]{1,39}$`) → `400 INVALID_CODE`.
- Không có lô → `404 LOT_NOT_FOUND`. Cả ba đường dẫn đều kiểm.
- Lỗi CSDL → `503 UNAVAILABLE`.
- Mất mạng → trang hiện "Không kết nối được, thử lại", không hiện dữ liệu cũ.
- **Chỉ trả các cột trong danh sách cho phép** (QĐ14, QĐ15, 6A.3). Danh sách cấm cũ chưa đủ: A2 lấy từ `v_lot_sources` nên có `root_lot_id`, `source_lot_id`, `cycle_id`, `harvest_activity_id`; A1 có `lot_id`; ở `v_lot_timeline`, dòng `cycle_anchor` để `cycle_id` trong cột `detail`. Vì vậy dùng danh sách **cho phép**:

  | Đường dẫn | Cột được trả |
  |---|---|
  | `/v1/lots/{mã}` | `product_name`, `quantity`, `unit`, `packaging_spec`, `traced_share`, `untraceable_share`, `complete_share`, `verified_share`, `undetermined_share`, `trace_state`, `chain_evidence_state`, `phi_state`, `phi_label_text`, `phi_rule_assumed` |
  | `/sources` | `source_no` (API đánh số), `province`, `commune`, `share`, `source_status`, `cycle_state`, `completeness_ratio`, `phi_state`, `phi_label_text`, `phi_rule_assumed` |
  | `/timeline` | `at`, `time_precision`, `kind`, `detail` (NULL với `cycle_anchor`), `label_code`, `label_text`, `verifier_role`, `verified_at`; với `private`: `label_code`, `count`; với `observation` (gộp theo ngày): `at`, `kind`, `detail`, `count` |

- **Số thứ tự nguồn phải ổn định:** sắp theo `share` giảm dần, hòa thì theo `source_lot_id` (chỉ dùng để sắp, không trả ra). Nếu không, "Nguồn 1" có thể đổi hộ giữa hai lần quét.
- Hoạt động `private`: chỉ trả số lượng theo nhãn, không trả từng dòng.
- Không trả các dòng xác minh (`kind = 'verification'`) trong nhật ký. Kết luận đang hiệu lực đã nằm trong nhãn; lịch sử các kết luận bị thay là thông tin nội bộ.
- **Đủ 6 loại dòng của `v_lot_timeline`.** View có 6 giá trị `kind`; `v_record_display_state` chỉ có nhãn cho 2 loại (`activity`, `lot_event`). Luật cho từng loại:

  | `kind` | Trả ra? | `detail` | Nhãn |
  |---|---|---|---|
  | `cycle_anchor` | Có | NULL (vì là `cycle_id`) | Không có (NULL) |
  | `activity` | Có; loại `private` chỉ trả số đếm | Mã loại hoạt động | Có |
  | `lot_event` | Có | Loại sự kiện | Có |
  | `verification` | **Không** (xem trên) | | |
  | `observation` | Có | Loại cảm biến (`sensor_type`); không trả giá trị đo, không trả thiết bị | Không có (NULL) |
  | `lot_revision` | Có | `lot_created` / `lot_corrected` | Không có (NULL) |

  **Chốt mặc định 09/12** (trước đây ghi "cần trao đổi"):
  - `observation`: số đo cảm biến có thể rất nhiều dòng, làm nhật ký dài. **Gộp theo ngày và loại cảm biến**: mỗi ngày, mỗi `sensor_type` một dòng, gồm `at` (ngày), `kind = 'observation'`, `detail` (`sensor_type`), `count` (số lần đo). Gộp ở tầng API, không sửa A3. Vẫn không trả giá trị đo, không trả thiết bị.
  - `lot_revision`: bản ghi lô có trạng thái xác minh (`v_lot_revision_status`) nhưng không có nhãn trong `v_record_display_state`. Nếu muốn hiện "đã xác minh" cho dòng tạo/đính chính lô thì phải mở rộng view nhãn thêm loại thứ ba. **Không hiện** nhãn ở ĐACN, để `label_code` NULL.
  - Trang phải hiển thị được dòng không có nhãn, không được ngầm hiểu NULL là "Tự khai".

**Kiểm thử** (`qr/test_api.py`):

| Mã | Ca | Mong đợi |
|---|---|---|
| W-QR1 | A1–A3 cho QR-80, QR-250, QR-LAC-200 | `200`, số liệu trùng với view |
| W-QR2 | `qr-80!` | `400` |
| W-QR3 | `QR-KHONGCO` | `404` |
| W-QR4 | Dừng dịch vụ PostgreSQL, hoặc cấu hình sai mật khẩu | `503` |
| W-QR5 | Quét mọi phản hồi JSON của QR-80, QR-250, QR-LAC-200 | mọi khóa nằm trong danh sách cho phép; không khóa nào kết thúc bằng `_id`; không giá trị nào trùng một `lot_id`, `cycle_id`, `agent_id` có trong CSDL |
| W-QR6 | Hoạt động `private`; các loại dòng trong `/timeline` | chỉ có số đếm; `kind` chỉ thuộc 5 loại được trả ở bảng trên, không có `verification`; dòng `observation`, `lot_revision`, `cycle_anchor` có `label_code` NULL |
| W-QR7 | Kết nối bằng `qr_reader`: (a) chạy A1–A3; (b) `SELECT` từng bảng **không** có trong danh sách `-- reads:` (lấy từ danh sách bảng của CSDL trừ danh sách đó); (c) `INSERT`, `UPDATE`, `DELETE` một bảng được cấp; (d) `SELECT name, address_detail FROM farm` | (a) chạy được; (b), (c), (d) bị từ chối quyền |

**Nghiệm thu bằng tay:** điện thoại cùng mạng LAN quét mã in ra → màn tóm tắt → xem nguồn → xem nhật ký. Tắt máy chủ rồi bấm "Xem nhật ký" để thấy thông báo mất kết nối. Quay màn hình làm minh chứng. Kiểm tra đọc hết màn tóm tắt trong khoảng 30 giây (giả định UX, 6D).

---

## Việc 7 · Số liệu cho chương đánh giá (P4, duyệt 09/12)

**Vấn đề.** Bảng đánh giá của outline (mục 6.1) cần mỗi nội dung có số tình huống cài, số đúng, số báo nhầm. `smoke_test` và `run_scenarios` chỉ in đạt / không đạt từng ca. Muốn có số liệu thì hiện phải đếm tay từ log.

**Cách làm.** Thêm `db/eval_report.py`. Script chạy trên CSDL đã nạp seed và K1–K6, đọc view và truy vấn có sẵn, so với **đáp án ghi sẵn trong script**, rồi xuất `db/logs/eval_<hệ>.md`. Script không thêm view hay trigger nào. Làm sau Việc 6, vì cần nhãn (Việc 1), truy vấn một lô (Việc 5) và API (Việc 6).

| Nội dung đánh giá (outline 6.1) | Đáp án lấy từ | Kết quả đọc từ | Ca đã có |
|---|---|---|---|
| Truy xuất nguồn chính xác | Seed mè: hộ A, B, C góp 400 / 350 / 250 kg → 40 / 35 / 25% | A2 của QR-80, QR-250 | K1, K2 |
| Phát hiện bằng chứng còn thiếu | Các tình huống cài trong seed: hộ B sửa bản ghi mà chưa gắn lại ảnh, hộ C không ghi bón thúc | `v_cycle_completeness`, `v_activity_status` | K3 |
| Phân loại 4 nhãn | Mỗi bản ghi trong kịch bản có nhãn mong đợi, ghi trong script; ca bị từ chối lấy từ K4 | `v_record_display_state` | L1–L6, K4 |
| Lịch sử dữ liệu | Sửa bản ghi và thêm cấu hình về sau | Bản cũ còn đủ; kết luận của chai đã in không đổi | K5, Y1, V2, Z1–Z3 |
| Thông tin qua gộp lô | Số nguồn và trạng thái bằng chứng trước gộp | So sánh sau gộp, ép, đóng chai; phần không truy được phải hiện ra | K1, K3 |
| Khả năng cấu hình | Thêm cây lạc chỉ bằng INSERT | Số lệnh DDL = 0; truy vấn cho kết quả đúng | K6 |
| Nhất quán giữa các bên đọc (V5) | Kết quả lọc từ view | A1–A3 và API cho cùng kết quả | Q1–Q3, W-QR1 |
| Thời gian truy vấn | Không có đáp án; chỉ ghi số đo | Trung vị, p95 của A1–A3 ở 2.000 lô; **tách riêng** thời gian tính cả view cho mọi lô | perf |

- Mỗi dòng xuất ra gồm số tình huống, số đúng, số báo nhầm. Riêng thời gian truy vấn xuất số đo kèm quy mô dữ liệu.
- Điều kiện "100%, sai lệch 0" chỉ có nghĩa trên dữ liệu đã biết đáp án. Script ghi rõ câu này ở đầu file xuất.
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
| Trang QR chạy trên SQLite | Sản phẩm dùng PostgreSQL; SQLite chỉ dùng cho kiểm thử |
| Bộ mock mè đủ 11 bước | Theo P5 (chọn b, 09/12): không làm ở ĐACN, ghi giới hạn trong báo cáo; chuyển sang ĐATN, làm cùng dữ liệu thật |

## Giới hạn sau v0.5.2

Ghi vào mục 8 của `D1_D2_schema_design.md`.

| # | Giới hạn | Hướng sau |
|---|---|---|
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

---

# Phụ lục

## A. Danh sách sửa file

**Quy tắc chung.**
- Trigger và view có phép tính ngày hoặc so thời điểm thì sửa qua `gen_triggers.py` và `gen_views.py`. Không sửa tay `*_sqlite.sql`, `*_postgres.sql`, `queries_*.sql`. Đổi dòng phiên bản ở đầu các file sinh và `schema.sql` thành v0.5.2.
- Cột mới luôn thêm vào **cuối** bảng và sửa thẳng `CREATE TABLE`, không dùng `ALTER`, vì mọi bài kiểm tra đều tạo CSDL mới từ đầu.
- Mọi lệnh INSERT mới viết trong đợt này đều ghi rõ tên cột.

**Thứ tự view sau đợt này.**
- `schema.sql`: `v_activity_current`, `v_lot_current`, `v_verification_effective`, `v_evidence_link_effective`, `v_activity_status`, `v_lot_revision_status`, `v_lot_destinations`, `v_cycle_anchor_current`.
- `views_<hệ>.sql`: `v_lot_event_status`, `v_lot_sources`, `v_lot_ancestors`, `v_lot_chain_events`, `v_cycle_expected`, `v_cycle_completeness`, `v_phi_violations`, `v_harvest_phi_state`, `v_lot_status`, `v_integrity_issues`, `v_lot_timeline`, `v_record_display_state`. `v_phi_violations` chuyển lên trước `v_lot_status`, vì `v_lot_status` cần `v_harvest_phi_state` để tính `phi_state` của chai. `v_phi_violations` chỉ đọc bảng và `v_activity_current` nên chuyển được.
- Trigger chỉ đọc `v_activity_current` và `v_verification_effective`, đều vẫn ở `schema.sql`. Vì vậy thứ tự nạp `schema → triggers → views` giữ nguyên.

**Kiểm thử cũ phải sửa.** Hai bảng `evidence_requirement` và `material_crop_rule` có thêm cột, nên mọi `INSERT … VALUES` viết theo vị trí cột sẽ lỗi vì sai số cột. Trong `review_tests`, các ca viết kiểu `not ok or a == b` sẽ **báo đạt giả**: INSERT hỏng vì sai số cột, và ca hiểu nhầm là đã bị chặn đúng.
- `smoke_test.py`:
  - dòng 78–81, 84, 88–89, 215–217: thêm giá trị cho cột mới;
  - dòng 261: viết lại V2;
  - dòng 344 (C12), 457, 464 (W1 và ca kế tiếp): thêm giá trị cho cột mới;
  - thêm `evidence_link_retraction` vào `_base_tables` của F15, nếu không F15 sẽ báo có bảng lạ;
  - V3 viết lại tạo sự kiện ép `e_ep2`, tức là thêm một cạnh dùng lô đầu vào. Kiểm các ca chạy **sau** V3 có đếm cạnh hoặc lô đích không (F8 "truy xuôi → 4 lô", `over_consumption`). Nếu có, cho `e_ep2` dùng một lô đầu vào riêng tạo ngay trong ca.
- `review_tests.py`:
  - `base_fixture` dòng 68–72;
  - ca RV1 (dòng 391), RV14 (477), RV15 (490): khi mong bị chặn thì phải kiểm **lý do** bị chặn; khi mong được nhận thì phải kiểm INSERT **thành công**;
  - bỏ RV14, RV15 khỏi `KNOWN_LIMITS`. Sau đợt này còn 4 giới hạn đã ghi: G2, G4, RV5, RV8;
  - **bộ sinh dữ liệu `perf`** (200 hộ / 2.000 lô) cũng INSERT vào `evidence_requirement`, `material_crop_rule`: sửa cùng lúc, nếu không Việc 5 không đo được.

**Số ca `smoke_test`:** 103 ca cũ (V2, V3 viết lại, không tăng số ca) + L1–L11 + X1–X11 + Y1–Y3 + Z1–Z7 + Q1–Q4 = **139**. P1 hoãn nên bỏ Z6, Z7: còn **137**. K1–K6 vẫn 6/6. Log ở `db/logs/`.

**Tài liệu phải cập nhật.**
- `CHANGELOG.md`: thêm mục `[v0.5.2]`.
- `D1_D2_schema_design.md`:
  - đổi tên `v_activity_display_state` thành `v_record_display_state` ở 6A.2, 6B (A3), 6C, 6D, mục 8 dòng 13, mục 9;
  - 6A.2: thêm `not_required`, ghi "đã cài";
  - 6A.4: thêm `CHECK` cho `reason` và luật của `replacement_link_id`, ghi "đã cài";
  - 6B: ghi rõ các cột của A1, A2 như ở Việc 5, kể cả `phi_state`;
  - 6D: màn tóm tắt và màn nguồn có kết luận cách ly; CSDL của trang là PostgreSQL;
  - mục 7: số kiểm thử mới;
  - mục 8: dòng 1, 7c, 7e, 12, 13, 20, 21 chuyển sang "đã xử lý" kèm giới hạn còn lại; thêm các dòng trong bảng giới hạn ở trên;
  - mục 9: bỏ các việc đã xong;
  - mục 0.3: bỏ "truy vấn tham số hóa cho một lô" khỏi danh sách ĐATN;
  - 6A.3: thêm "vai trò người xác minh bị khóa khi đã xác minh".
- `docs/diagrams/qr_sequence.mmd`: đổi tên view.
- `Project_Scope_Decision.txt`: thêm ghi chú có ngày dưới SD-13 (tên view, phủ cả sự kiện lô, `not_required` xếp như `complete`) và dưới SD-14 (tên view). Không sửa nội dung quyết định. Thêm **SD-19**: trang QR hiện kết luận cách ly (3 mức như ở Việc 4), không hiện tên thuốc hay hộ vi phạm. Duy Quý ký.
- `plan.md` dòng 82: đổi tên view.
- Sơ đồ lớp: chạy lại `gen_diagram.py` để sinh `class_diagram.mmd` (bản đối chiếu với `schema.sql`), rồi **cập nhật tay** `class_diagram.svg` theo bản đó: thêm bảng `evidence_link_retraction`, cột `valid_from` của `evidence_requirement`, cột `recorded_by`, `recorded_at` của `material_crop_rule`. Rà lại để svg khớp với `.mmd`.
- `README.md`: giới thiệu `queries_<hệ>.sql`, thư mục `qr/` và lệnh chạy trang.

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
| Q8 | Thứ tự 1 → 2 → 3 → 4 → 5 → 6, đúng SD-14 | Phần 1 |
| Q9 | Trang QR dùng PostgreSQL, role chỉ đọc; SQLite chỉ để kiểm thử. Backend nào cũng phải theo ràng buộc ở Việc 6 (công nghệ backend: P2, tạm chốt NestJS 09/12); lọc thông tin công khai theo danh sách cột cho phép | Việc 6 |
| Q10 | Khóa `agent.role` khi agent đã xác minh; luật cách ly giả định phải được nói ra trên trang (khi P1 được duyệt) | Việc 1, Việc 4 |

## B2. Đề xuất chưa chốt

Chưa ghi vào sổ quyết định vì đây mới là plan. Cả hai phải được duyệt trước khi bắt đầu Việc 6.

| # | Đề xuất | Khi được duyệt | Ở đâu |
|---|---|---|---|
| P1 | **Hoãn sang ĐATN (nhóm quyết định 09/12), đưa vào câu hỏi cho GVHD (G4).** Trang QR hiện kết luận cách ly 3 mức, không hiện tên thuốc hay hộ vi phạm; ghi rõ khi luật là giả định | Thêm **SD-19** vào sổ, Duy Quý ký | Phần 1, Việc 4 |
| P2 | **Tạm chốt 09/12: NestJS** (TypeScript, `pg`, `zod`, không ORM). Có thể đổi sau | Nếu đổi thì vẫn theo ràng buộc ở Việc 6 | Việc 6 |
| P3 | **Duyệt 09/12.** Ngưỡng 100 ms giữ làm **mục tiêu kỹ thuật nội bộ**, dùng để phát hiện truy vấn chậm. Báo cáo chỉ ghi số đo (trung vị, p95, quy mô dữ liệu), không ghi "đạt ngưỡng 100 ms" khi chưa có căn cứ bên ngoài | Sửa Q7: ngưỡng chỉ là điều kiện nội bộ. Nếu không duyệt thì Q7 giữ nguyên và báo cáo phải nêu căn cứ của con số | Phần 1, Việc 5, Phụ lục G |
| P4 | **Duyệt 09/12.** Việc 7: script gom số liệu cho chương đánh giá | Làm sau Việc 6 | Việc 7 |
| P5 | **Chọn (b) ngày 09/12.** Không làm bộ mock 11 bước ở ĐACN. Báo cáo: mục 4.2 phân tích đủ 11 bước từ tài liệu quy trình; mục 5.3 trình bày cách biểu diễn quy trình ở mức tổng quát, cấu hình mè rút gọn đưa vào phụ lục; mục 6.5 ghi giới hạn "quy trình mô phỏng rút gọn (3 loại hoạt động)"; chương 7 đưa bộ mock đủ 11 bước vào kế hoạch ĐATN. Bộ mock mè đủ 11 bước: (a) làm trong ĐACN, trước khi viết outline 4.2 và 5.3; hoặc (b) ghi giới hạn "quy trình mô phỏng rút gọn", bỏ phần trình bày chi tiết cấu hình quy trình mè khỏi nội dung chính | Nhóm chọn (a) hoặc (b) | Không làm, Phụ lục G |
| P6 | **Đã có hạn (09/12): nộp báo cáo 21/12/2026, báo cáo trước hội đồng 06/01/2027.** Mốc từng việc: xem G2. Hạn nộp báo cáo ĐACN và mốc của từng việc 1–7; việc nào chưa xong trước hạn thì báo cáo ghi là dự kiến | Nhóm ghi ngày vào bảng mốc | Phụ lục G |

## C. Thay đổi so với bản nháp 30/11

| # | Bản 30/11 | Bản này | Lý do |
|---|---|---|---|
| 1 | View nhãn chỉ cho hoạt động (`v_activity_display_state`) | `v_record_display_state`, cho cả hoạt động và sự kiện lô | Nhật ký có dòng sự kiện lô; nếu không, trang phải tự ghép nhãn, trái SD-13. SD-13 chỉ nêu tên view làm ví dụ |
| 2 | Bảng nhãn có 4 dòng | Thêm `not_required`, xếp như `complete` | Bảng cũ để giá trị này ra NULL |
| 3 | Sửa phép đếm trong từng view | Thêm `v_evidence_link_effective` | Điều kiện "liên kết còn hiệu lực" chỉ nằm một chỗ |
| 4 | Có `replacement_link_id` nhưng chưa có luật | Giữ (SD-10), thêm luật cùng đích, không dùng để đếm | Ảnh thay thế là một liên kết mới nên đã tự được đếm |
| 5 | Chặn `valid_from` trước "ngày ghi" | Chặn khi đã có sự kiện cùng loại ghi từ `valid_from` | Bảng không có cột ngày ghi; nếu so với ngày hiện tại thì seed không nạp được |
| 6 | Chỉ chuyển `v_lot_event_status` sang `gen_views.py` | Chuyển cùng `v_lot_chain_events` | PostgreSQL không tạo được view trỏ tới view chưa tồn tại |
| 7 | Lọc `valid_from` ở nhánh `missing_evidence` | Lọc ở cả nhánh `not_required` | Nếu không, sự kiện cũ vẫn đổi trạng thái |
| 8 | Sửa nhánh `missing_phi_rule` | Thêm nhánh `phi_rule_added_after_harvest` | Nhánh cũ chỉ có dòng khi **chưa** có luật |
| 9 | Truy vấn một lô viết tay | Sinh view và truy vấn từ cùng một logic | Tránh hai bản logic lệch nhau |
| 10 | Cờ cách ly hiện trên QR | Hiện kết luận 3 mức qua `v_harvest_phi_state`, tính theo từng đợt thu hoạch; luật thêm sau thu hoạch xếp "chưa đủ thông tin" | Thông tin an toàn quan trọng nhất với người mua; dữ liệu đã sẵn |
| 11 | Mục 6 là câu hỏi mở | Đã chốt phần còn lại; kết luận cách ly trên trang (P1) và công nghệ backend (P2) vẫn là đề xuất | Đủ căn cứ để chốt phần còn lại |
| 12 | Chỉ xử lý RV14, RV15 | Rà mọi bảng cấu hình; thêm chặn đổi loại vật tư đã dùng (Z5) | Cùng loại lỗi với RV14, RV15; tìm ra khi tổng quát hóa ngày 01/12 |
| 13 | Trang demo chạy Python + SQLite | Trang chạy PostgreSQL; backend tạm đề xuất TypeScript | Sản phẩm dùng PostgreSQL; các file Python chỉ là công cụ sinh code và kiểm thử, không phải backend; ba người cùng code |

## D. Sửa sau rà soát 02/12

| # | Vấn đề tìm thấy | Sửa | Ở đâu |
|---|---|---|---|
| 1 | Danh sách trường cấm ở API thiếu `root_lot_id`, `source_lot_id`, `cycle_id`, `harvest_activity_id`; `detail` của dòng `cycle_anchor` chứa `cycle_id` | Đổi sang danh sách cột **cho phép** theo từng đường dẫn; W-QR5 kiểm cả tên khóa lẫn giá trị | Việc 6 |
| 2 | Câu "không còn bảng cấu hình nào…" quá mạnh: `agent.role` (hiện trên QR) và `certification` không có trigger | Khóa `agent.role` khi đã xác minh (L11); `certification` ghi giới hạn vì không lên trang | Phần 1, Việc 1 |
| 3 | Mọi luật cách ly trong mock là giả định, nhưng trang sẽ nói "Không phát hiện vi phạm" như một sự thật | Cột `phi_rule_assumed`; trang ghi rõ luật là giả định | Phần 1, Việc 4 |
| 4 | Lô không truy được nguồn nào thì mức "nặng nhất" là rỗng, dễ bị hiện thành "không vi phạm" | `phi_state` NULL → "Không đánh giá được" | Việc 4 |
| 5 | `dbtools` đi qua `psql`, không truyền được `$1` cho Q1–Q4 | `PREPARE … EXECUTE`, dùng chung cho kiểm thử và đo | Việc 5 |
| 6 | "Không đạt thì thêm index" không cứu được trường hợp `v_cycle_completeness` tính cho mọi chu kỳ | Đường lui: đưa phần chu kỳ vào mẫu sinh | Việc 5 |
| 7 | "Nguồn 1, 2, …" có thể đổi hộ giữa hai lần quét | Thứ tự sắp cố định | Việc 6 |
| 8 | Nhỏ: X7 thiếu ca "thay thế chính nó"; L10 tìm cả trong chú thích; V3 có thể làm đổi ca chạy sau; bộ sinh `perf` cần cột mới; nghĩa của `summary`/`detail` | Đã ghi vào từng chỗ | Việc 1, 2, Phụ lục A |
| 9 | A2 ghi nối trong (⋈) nên mất dòng nguồn `untraceable` (`cycle_id` NULL) | Đổi sang nối trái | Việc 5 |
| 10 | Danh sách cột cho phép của A1 có `quantity`, `unit` nhưng bảng nội dung A1 không có | Thêm vào A1 (đã kiểm: `v_lot_current` có hai cột này) | Việc 5 |
| 11 | ~~Tiêu đề vẫn ghi Duy Đan là người duyệt~~ | ~~Chỉ Duy Quý duyệt~~. Đã bỏ: người duyệt là Duy Quý, Duy Đan (F1) | Đầu file |
| 12 | Backend để trống | Tạm đề xuất TypeScript (`pg`, `zod`), chưa chốt | Phần 1, Việc 6 |

## E. Hướng mở rộng ĐATN (không làm đợt này)

Ghi lại để thiết kế đợt này không chặn đường về sau.

| Hướng | Cách làm | Vì sao lõi hiện tại đã sẵn sàng |
|---|---|---|
| **Blockchain** | Không đưa dữ liệu lên chuỗi. Mỗi ngày gom hash của các bản ghi mới (minh chứng, xác minh, sự kiện lô) thành cây Merkle, ghi gốc cây lên một mạng phí thấp (L2 của Ethereum) bằng `viem`. Bảng `anchor_batch` lưu từng lần neo; trang QR hiện "đã neo lúc …" kèm bằng chứng để tự kiểm | Các bảng chỉ ghi thêm; minh chứng đã có `sha256` |
| **AI** | Gọi model qua API (Claude có SDK TypeScript chính thức), chạy nền, không nằm trên đường mở trang QR. Kết quả ghi thành một dòng `verification` với người xác minh là agent loại hệ thống. Tên model đặt trong cấu hình. Ứng dụng: đọc phiếu cân, phát hiện ảnh dùng lại, phát hiện số liệu bất thường, giải thích kết quả cho người mua | Mô hình hai trục và `verifier_role` đã phân biệt được ai xác minh |
| **Worker chạy nền** | Cùng codebase với backend, hàng đợi là một bảng PostgreSQL (`LISTEN/NOTIFY`). Chưa cần microservice hay Kafka | PostgreSQL là nguồn sự thật duy nhất |
| **Chia việc 3 người** | Chia theo module, không theo tầng. A: lõi CSDL và API đọc (A1–A7). B: nhập liệu và tải minh chứng. C: frontend (trang QR, trang quản trị). Hợp đồng OpenAPI viết từ mục 6B trước, rồi mỗi người code theo hợp đồng | A1–A3 đã có đặc tả cột và mã lỗi |

**Hai câu hội đồng chắc chắn hỏi:**
- Blockchain chỉ chứng minh dữ liệu **không bị sửa sau khi neo**, không chứng minh dữ liệu **đúng lúc nhập**. Phần đúng lúc nhập là việc của minh chứng và xác minh (đóng góp C1).
- Kết luận của AI có tính là "Đã xác minh" không? Đề xuất: **không**, dùng nhãn riêng. Cần ghi thành quyết định mới trong sổ khi làm.

**Nếu sau này bỏ SQLite** (cần sửa SD-15): logic một lô có thể chuyển thành hàm SQL trong PostgreSQL, view và API cùng gọi hàm đó. Khi đó bỏ được `gen_views.py`, `gen_triggers.py` mà vẫn giữ một bản logic.

## F. Sửa theo review PR #2 (03/12)

| # | Góp ý | Cách xử lý | Ở đâu |
|---|---|---|---|
| F1 | Người duyệt ghi khác nhau ở các chỗ | Người duyệt là Duy Quý, Duy Đan; D11 không còn hiệu lực. SD-19 vẫn do Duy Quý ký | Đầu file, Phụ lục D |
| F2 | Phụ lục B xếp SD-19 vào "đã chốt" khi SD-19 chưa có trong sổ | Đây mới là plan nên chưa ghi vào sổ. Tách phần hiện kết luận cách ly ra khỏi Q6 thành đề xuất P1 | Phần 1, Phụ lục B, B2, C11 |
| F3 | TypeScript chưa được chốt | Chuyển thành đề xuất P2; Q9 chỉ giữ các ràng buộc chung cho mọi backend | Phần 1, Phụ lục B, B2 |
| F4 | Hai bản class diagram sẽ lệch nhau | Chốt `class_diagram.svg` là bản chính, cập nhật tay vì dễ đọc hơn sau mỗi lần sửa schema. `gen_diagram.py` chỉ sinh `class_diagram.mmd` để đối chiếu. Đã xóa `class_diagram.png` và các sơ đồ con `cd_*` | Phụ lục A, `D1_D2_schema_design.md`, `README.md`, `gen_diagram.py` |
| F5 | Việc 2 nói quá phạm vi | Ghi rõ: chỉ ảnh của hoạt động và sự kiện lô được đếm; rút ảnh ở lô đất, chứng nhận, bản ghi lô chỉ để ghi lại | Phần 1, Việc 2 |
| F6 | Nhật ký có 6 loại dòng, plan chỉ quy định 3 | Thêm bảng luật cho đủ 6 loại; `observation`, `lot_revision` ghi "cần trao đổi"; mở rộng W-QR6 | Việc 6 |
| F7 | Luật thêm sau thu hoạch làm lô kẹt ở "Chưa đủ thông tin" | Ghi giới hạn ở Việc 4 và dòng 9 bảng giới hạn | Việc 4, Giới hạn |
| F8 | Chưa rõ `qr_reader` được GRANT trên gì | GRANT đúng danh sách bảng/view mà A1–A3 đọc, sinh cùng truy vấn; thêm W-QR7; GRANT theo cột ghi "cần trao đổi" | Việc 6, Giới hạn dòng 10 |

## G. Bổ sung theo nhận xét GVHD về outline báo cáo (09/12)

**G1. Việc trong plan ↔ mục của outline báo cáo.** Dùng để biết mục nào của báo cáo đang chờ việc nào. Trong báo cáo, mã ca kiểm thử, tên view và số phiên bản chỉ xuất hiện ở mục hiện thực (5.7) và phụ lục.

| Việc | Mục outline dùng kết quả | Minh chứng |
|---|---|---|
| 1 · Nhãn hiển thị | 5.4 (quy tắc ra 4 nhãn), 5.6, 6.3 (phân loại nhãn) | L1–L11, K4, Việc 7 |
| 2 · Gỡ ảnh gắn nhầm | 5.4 (rút bằng chứng gắn nhầm) | X1–X11 |
| 3 · Ngày hiệu lực | 5.4, 6.3 (cấu hình đổi về sau không đổi kết luận đã công bố) | Y1–Y3, V2, V3 |
| 4 · Cấu hình thuốc | 5.3 (luật cách ly), 5.6 (nếu P1 được duyệt) | Z1–Z7 |
| 5 · Truy vấn một chai | 5.6, 6.3 (nhất quán giữa các bên đọc), 6.4 (thời gian) | Q1–Q4, perf |
| 6 · Trang QR | 5.6, 6.4 (chạy trên điện thoại) | W-QR1–W-QR7, video quay màn hình |
| 7 · Số liệu đánh giá | 6.3, 6.4 | `db/logs/eval_<hệ>.md` |
| K1–K6 (đã có) | 6.3, 6.4 (khả năng cấu hình) | `run_scenarios.py` |

**G2. Mốc thời gian** (P6). Mốc từng việc là đề xuất ngày 09/12; nhóm sửa nếu không hợp. Báo cáo viết song song với code. Ưu tiên Việc 1, 5, 7, vì chương 6 cần số liệu từ ba việc này.

| Mốc | Ngày |
|---|---|
| Hạn nộp báo cáo ĐACN | 21/12/2026 |
| Báo cáo trước hội đồng | 06/01/2027 |
| Xong Việc 1–2 | 12/12/2026 |
| Xong Việc 3–4 | 14/12/2026 |
| Xong Việc 5 | 16/12/2026 |
| Xong Việc 6 | 18/12/2026 |
| Xong Việc 7, chèn số liệu vào chương 6 | 19/12/2026 |
| Rà soát và hoàn thiện báo cáo | 20–21/12/2026 |
| Làm nốt việc chưa xong, chuẩn bị demo | 22/12/2026 – 05/01/2027 |
| Bộ mock 11 bước | Không làm ở ĐACN (P5 chọn b) |

**G3. Đính chính.** Nhận xét ngày 09/12 có câu "dữ liệu kịch bản chưa có ca bị từ chối". Câu này chưa đúng: K4 (`run_scenarios.py`) thêm một kết luận "bị từ chối" cho lần phun thuốc của hộ A khi chạy kịch bản. Seed thì chưa có ca này, nhưng kịch bản đã có, nên không cần sửa seed.

**G4. Câu hỏi cho GVHD.**
- Ở ĐATN, trang QR có nên hiện kết luận về thời gian cách ly thuốc (đề xuất P1, Việc 4) không? Nếu hiện, có cần doanh nghiệp đồng ý trước không? Ở ĐACN nhóm chưa làm phần này; lõi vẫn tính kết luận cách ly và báo trong cảnh báo nội bộ.
