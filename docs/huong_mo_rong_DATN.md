# Hướng mở rộng ĐATN (không làm ở v0.5.2)

> Tách từ `plan_v0.5.2_qr.md` (Phụ lục E cũ) ngày 15/12/2026. Nội dung giữ nguyên.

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

## Đề xuất kiến trúc (17/12/2026, chưa chốt)

> Phân tích ngày 17/12, khi cân nhắc thêm AI và blockchain ở ĐATN. Kiến trúc là đề xuất, chưa ghi vào sổ quyết định. Riêng bố cục repo (monorepo `apps/`, `packages/`, `tools/`) Mạnh Dũng đã chốt 17/12, ghi ở `plan_v0.5.2_qr.md` Việc 6.

**Tên gọi:** mô hình client–server. Phía máy chủ tổ chức theo kiến trúc phân tầng, triển khai dạng nguyên khối chia module (modular monolith), chạy hai tiến trình từ cùng một codebase: API và worker. Nghiệp vụ truy xuất nằm trong CSDL. Phía trình duyệt là ứng dụng một trang (SPA), chia component ba tầng.

```
 [Điện thoại người mua]          [Trình duyệt quản trị]
   Trang QR (Preact, tĩnh)         Trang quản trị (Preact)
        │ HTTP, chỉ đọc                  │ HTTP, có đăng nhập
        ▼                                ▼
 ┌──────────────── Máy chủ (một codebase) ────────────────┐
 │  Tiến trình API                 Tiến trình worker       │
 │  role CSDL chỉ đọc              role ghi vài bảng       │
 │  không giữ khóa nào             giữ khóa AI, khóa ví    │
 │  controller → service           hàng đợi → module       │
 │        → truy vấn có tên              → adapter         │
 └────────┬───────────────────────────────┬────────────────┘
          ▼                               ▼             ▼
   [PostgreSQL: bảng chỉ ghi thêm,   [API model AI]  [Mạng blockchain]
    view, trigger, bảng hàng đợi]
```

**Từng phần:**

1. **Client–server.** Hai client là trang QR công khai và trang quản trị. Worker là client của API model AI và của một node blockchain. Mạng blockchain là P2P, nhưng hệ thống không vì thế mà thành P2P.
2. **Tầng dữ liệu.** PostgreSQL là nguồn sự thật duy nhất. Bảng chỉ ghi thêm. Tỷ lệ, hai trục trạng thái và nhãn nằm trong view và trigger như lõi hiện tại. ĐATN thêm bảng hàng đợi và `anchor_batch`.
3. **Backend phân tầng, chia theo module.**
   ```
   apps/server/src/
     modules/   lots (API đọc) · anchoring (neo blockchain) · ai-review · jobs (hàng đợi)
     adapters/  llm/ · chain/   (mỗi cái có bản thật và bản giả để kiểm thử)
     main.api.ts · main.worker.ts
   ```
   - Trong mỗi module: controller → service → truy vấn SQL có tên. Không dùng ORM.
   - Backend mỏng: không tính lại nghiệp vụ, chỉ gọi truy vấn, lọc theo danh sách cột cho phép, đổi mã lỗi.
   - Chia theo module, không theo tầng, để 3 người làm song song.
4. **Hai tiến trình.**

   | | API | Worker |
   |---|---|---|
   | Việc | Phục vụ trang và các đường dẫn JSON | Gọi AI, gom hash và neo lên chuỗi, việc định kỳ |
   | Quyền CSDL | Chỉ đọc | Chỉ ghi `verification`, `anchor_batch`, hàng đợi |
   | Khóa bí mật | Không | Khóa API model, khóa ví |
   | Khi dịch vụ ngoài lỗi | Không bị ảnh hưởng | Thử lại sau |

   Tách tiến trình vì worker giữ bí mật và gọi dịch vụ ngoài, còn trang QR phải luôn mở được.
5. **Hàng đợi.** Bảng PostgreSQL với `SELECT … FOR UPDATE SKIP LOCKED` và `LISTEN/NOTIFY`, không cần Redis hay Kafka. Nếu phần AI cần Python thì thêm một worker Python đọc cùng bảng.
6. **Frontend: hai SPA dùng chung gói.**
   ```
   packages/contracts/  schemas.ts (kiểu ở mốc 2, zod ở ĐATN), dùng chung với server
   packages/ui/         hệ thống thiết kế: tokens, font, component tầng 1 (có từ mốc 2)
   apps/qr-web/         trang QR: lot/ → pages/; thêm verify/ để tự kiểm bằng chứng Merkle
   apps/admin-web/      trang quản trị: nhập liệu, duyệt kết quả AI, theo dõi các lần neo
   ```
   - Trang QR tự tính hash và kiểm bằng chứng neo, để người mua không cần tin máy chủ ở phần "không bị sửa sau khi neo". Nghiệp vụ truy xuất vẫn không đưa xuống client.
   - Trang không gọi `fetch` trực tiếp; mọi lời gọi qua `api/`.

**ĐACN và ĐATN:**

| Phần | ĐACN (mốc 2) | ĐATN |
|---|---|---|
| Trang QR | Có, đọc JSON mẫu | Gọi API; hiện và tự kiểm bằng chứng neo; hiện nhãn kết quả AI |
| `packages/contracts` | Kiểu TypeScript | Schema `zod` |
| Tiến trình API | Chưa | Có |
| Worker, hàng đợi, adapter | Chưa | Có |
| `packages/ui` | Có (tầng 1 của trang QR) | Dùng lại cho trang quản trị |
| Trang quản trị | Chưa | Có |

ĐACN là tập con của ĐATN: chỉ thêm vào, không làm lại.

**Không chọn:**
- Microservice: vài endpoint, một người code chính, demo LAN; tách dịch vụ thêm việc mà không thêm lợi ích.
- MVC render ở máy chủ: trang phải chạy được với dữ liệu mẫu trước khi có backend.
- Chia code theo tầng kỹ thuật: khó chia việc cho 3 người.
- Đưa nghiệp vụ lên backend: nghiệp vụ đã kiểm trong SQL trên cả hai hệ CSDL; chép sang JS thành hai bản logic.

**Rủi ro:** demo LAN không có internet nên phải neo trước buổi demo, trang tự kiểm với gốc cây đã lưu, tra chuỗi thật bằng 4G; tên model đặt trong cấu hình, giới hạn số lần gọi, không ghi khóa vào repo.

**Câu cho báo cáo:** "Hệ thống theo mô hình client–server. Phía máy chủ tổ chức theo kiến trúc phân tầng, triển khai dạng nguyên khối chia module, gồm một tiến trình phục vụ API chỉ đọc và một tiến trình chạy nền xử lý các việc gọi dịch vụ ngoài. Nghiệp vụ truy xuất đặt trong cơ sở dữ liệu dưới dạng view và trigger. Phía trình duyệt là ứng dụng một trang, chia component theo ba tầng." Báo cáo ĐACN bỏ phần tiến trình chạy nền.
