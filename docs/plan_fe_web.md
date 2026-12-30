# Plan mở rộng giao diện: khung website và các trang công khai

> Viết 17/12/2026. Mở rộng `plan_fe_qr.md`; phần nào không nói ở đây thì giữ như plan đó (công nghệ, token, hướng thiết kế "Xanh nông trại" ở mục 6, luật không dùng CDN).
> **Trạng thái:** làm luôn từ 17/12. Phần nào vượt phạm vi đánh giá ĐACN thì xem là làm trước cho ĐATN.

## 1. Vì sao có plan này

`plan_fe_qr.md` chỉ có trang người mua mở khi quét mã: ba màn của một lô và các màn lỗi. Khi chạy thử thì thiếu phần khung của một website:
- không có đầu trang điều hướng;
- không có chân trang;
- mở địa chỉ gốc mà không có mã thì chỉ thấy một thẻ trống;
- gõ sai đường dẫn cũng chỉ ra thẻ trống đó.

Plan này biến trang QR thành một website công khai nhỏ cho người mua, với trang lô vẫn là phần chính.

## 2. Làm gì, không làm gì (chốt 17/12)

**Không gắn với một sản phẩm.** Sản phẩm sẽ mở rộng (hiện có mè, dầu mè, lạc), nên chữ và hình của khung, trang chủ, trang giới thiệu chỉ nói "sản phẩm", "nông sản", "nơi trồng". Không viết "dầu mè", "chai", "ruộng" hay vẽ một sản phẩm cụ thể. Tên sản phẩm, quy cách chỉ đến từ dữ liệu của lô.

**Làm:**
- Đầu trang và chân trang trên mọi màn.
- Trang chủ tra cứu `/`, thay màn bắt đầu hiện tại.
- Trang giới thiệu `/gioi-thieu`.
- Đường dẫn tra cứu `/tra-cuu?ma=…`, để ô nhập mã có một địa chỉ thật.
- Trang "không có trang này" cho đường dẫn sai.

**Không làm:**
- Trang riêng giải thích cách đọc nhãn: phần giải thích vẫn nằm trong từng màn như hiện tại.
- Giao diện phía nhập liệu cho nông hộ, doanh nghiệp, người kiểm tra (vẫn là ĐATN).
- Tên thành viên trên trang công khai: chân trang chỉ ghi tên đồ án.

**Đạt khi:**
- Từ trang chủ nhập `QR-80` thì tới màn tóm tắt của lô.
- Nhập mã sai dạng thì báo ngay dưới ô, không chuyển trang.
- Đầu trang và chân trang giống nhau trên mọi màn.
- Đường dẫn lạ ra trang "không có trang này".
- Ba cỡ 390, 768, 1280 px không tràn ngang.
- Kiểm tra L10 vẫn đạt.

## 3. Bản đồ trang

| Đường dẫn | Trang | Ghi chú |
|---|---|---|
| `/` | Trang chủ tra cứu | Mới, thay `StartPage` |
| `/tra-cuu?ma=qr-80` | Không có giao diện riêng | Chuẩn hóa mã (bỏ khoảng trắng, viết hoa) rồi thay địa chỉ bằng `/q/QR-80`. Mã sai dạng thì về `/` kèm thông báo |
| `/q/{mã}`, `/q/{mã}/nguon`, `/q/{mã}/nhat-ky` | Ba màn của lô | Giữ nguyên |
| `/gioi-thieu` | Giới thiệu | Mới; có mốc `#du-lieu` cho phần dữ liệu và quyền riêng tư |
| `/ma-qr` | Mã QR mẫu | Thêm 30/12/2026, xem mục 11b. Chỉ có khi chạy dữ liệu mẫu; nối hệ thống thật thì thành "không có trang này" |
| đường dẫn khác | Không có trang này | Mới |

Chế độ dữ liệu mẫu (`?mock=…`) đi theo mọi liên kết như hiện nay. Server của ĐATN trả `index.html` cho mọi đường dẫn không phải API; `vite preview` đã làm như vậy.

## 4. Khung chung

**Đầu trang** (`SiteHeader`):
- Nằm trên nền xanh rừng, liền với khối xanh của từng trang. Bên trái là chữ TerraTrace (về `/`); bên phải hai liên kết "Tra cứu" và "Giới thiệu", mục đang mở có `aria-current`.
- Chỉ có hai mục nên không cần nút menu trên điện thoại. (30/12/2026: khi chạy dữ liệu mẫu có thêm mục thứ ba "Mã QR mẫu", ẩn khi đầu trang hẹp hơn 30rem và vẫn có ở chân trang, nên vẫn không cần nút menu.)
- Đầu trang không dính khi cuộn. Ở trang lô, thanh tab vẫn dính như hiện tại, để điện thoại không bị hai thanh chiếm chỗ.
- Chip "Mã lô QR-80" đang nằm ở góc phải chuyển vào khối sản phẩm, dưới dòng quy cách.

**Chân trang** (`SiteFooter`), nền xanh đậm `--forest-deep`, bo góc trên 28 px để khép trang cùng kiểu khối đầu:
- Một câu TerraTrace là gì.
- Liên kết: Tra cứu, Giới thiệu, Dữ liệu và quyền riêng tư (`/gioi-thieu#du-lieu`).
- "Trang không đặt cookie và không gửi thông tin của bạn cho bên thứ ba." Câu này đúng với bản hiện tại: font tự đóng gói, không có công cụ đếm lượt xem. Nếu sau này thêm công cụ nào làm câu này sai thì phải sửa câu trước.
- Tên đồ án: "Đồ án chuyên ngành về truy xuất nguồn gốc nông sản, 2026."
- Dòng "dữ liệu mẫu" hiện có chuyển vào chân trang, chỉ hiện khi đang dùng dữ liệu mẫu.

**Bố cục chung** (`Layout`):
- Thứ tự: liên kết bỏ qua, đầu trang, phần riêng của từng trang (khối xanh và nội dung), chân trang.
- Chân trang luôn nằm đáy màn khi nội dung ngắn (khung cao tối thiểu 100dvh).

**Khi chuyển trang:**
- Cuộn về đầu trang, đặt tiêu đề tab (`Dầu mè rang, lô QR-80 | TerraTrace`, `Giới thiệu | TerraTrace`).
- Đưa focus tới tiêu đề chính để trình đọc màn hình đọc trang mới.
- Chuyển tab trong cùng một lô thì vẫn cuộn về đầu nhưng không chuyển focus, để người dùng bàn phím vẫn đứng ở thanh tab.
- Liên kết có mốc (`/gioi-thieu#du-lieu`) thì cuộn tới mốc đó.

## 5. Trang chủ tra cứu `/`

Việc chính: người không quét được mã (camera mờ, mở trên máy tính) vẫn tra được bằng mã chữ.

**Khối xanh:**
- Tiêu đề lớn "Xem sản phẩm của bạn đến từ đâu".
- Một câu phụ: "Quét mã QR trên nhãn sản phẩm, hoặc nhập mã lô in ngay dưới mã QR."
- Thẻ trắng tra cứu, đè lên mép dưới khối xanh. Ô "Mã lô" dùng `autocapitalize="characters"`, `spellcheck=false`, `autocomplete="off"`, chữ ví dụ "Ví dụ: QR-80". Nút "Tra cứu".
- Mã sai dạng (kiểm theo `PUBLIC_CODE_RE` trong `@trace/contracts`) thì báo ngay dưới ô: "Mã lô gồm chữ in hoa, số và dấu gạch, ví dụ QR-80." Có `aria-describedby` và `aria-invalid`.
- Mã đúng dạng mà không có lô nào thì để màn lô báo lỗi "không tìm thấy" như hiện có, không kiểm hai lần.

**Hình ảnh chính:**
- Một thẻ nhãn sản phẩm vẽ bằng SVG: mã QR, ngay dưới là mã chữ được khoanh lại, để chỉ chỗ tìm mã. Không vẽ chai, túi hay sản phẩm cụ thể nào.
- Vẽ tay trong code, không dùng ảnh ngoài.
- Trên máy tính nằm cạnh thẻ tra cứu; trên điện thoại nằm dưới thẻ, thu nhỏ.

**"Từ nơi trồng tới tay bạn":** ba bước đánh số, vì đây đúng là một trình tự:
1. Nông hộ ghi từng việc canh tác, kèm ảnh và phiếu.
2. Doanh nghiệp ghi các khâu thu mua, gộp lô, chế biến, đóng gói.
3. Người kiểm tra xác nhận một phần các ghi chép. Trang chỉ hiện đúng những gì đã được ghi, kể cả chỗ còn thiếu.

**"Thử với lô mẫu":**
- Thẻ cho từng lô mẫu: tên sản phẩm, quy cách, số nơi trồng, huy hiệu truy nguồn.
- Danh sách lấy từ lớp dữ liệu (`api.listSamples()`): chế độ dữ liệu mẫu trả các lô trong `mocks/`; khi có API thật thì trả danh sách rỗng và phần này tự ẩn. Trang không phải tự biết đang ở chế độ nào.

## 6. Trang giới thiệu `/gioi-thieu`

**Khối xanh:** gọn, chỉ có tiêu đề "Về TerraTrace" và một câu.

**Các phần** (mỗi phần một thẻ, cột chữ tối đa khoảng 40rem cho dễ đọc):

| Phần | Nội dung |
|---|---|
| TerraTrace là gì | Trang cho người mua xem một lô nông sản, hoặc sản phẩm chế biến từ nông sản, đi từ những nơi trồng nào, qua những khâu nào, và mỗi ghi chép đáng tin tới đâu |
| Ai ghi, ai kiểm tra | Ba vai: nông hộ, doanh nghiệp, người kiểm tra (kỹ thuật viên, kiểm định viên…), lấy cùng từ với `ROLE` trong `vocab.ts` |
| Trang cho biết gì, không cho biết gì | Ghi chép "được xác minh" nghĩa là có người khác kiểm tra hồ sơ của việc đó, không phải kết quả kiểm nghiệm chất lượng sản phẩm. Trang không phải giấy chứng nhận an toàn thực phẩm. Phần không rõ nguồn được nói thẳng, không bị giấu |
| Dữ liệu và quyền riêng tư (`#du-lieu`) | Không hiện tên nông hộ, chỉ hiện xã và tỉnh. Việc canh tác được đánh dấu riêng tư chỉ hiện số lượng. Trang không đặt cookie, không dùng dịch vụ bên ngoài |
| Về đồ án | Tên đồ án, năm; không tên người |

**Nội dung chữ:**
- Không viết nguyên văn bốn chữ nhãn: chữ nhãn chỉ đến từ dữ liệu, kiểm tra L10 sẽ bắt nếu vi phạm.
- Ý trong phần "không cho biết gì" phải khớp với giới hạn đã ghi trong báo cáo. Chỗ nào chưa chắc thì đánh dấu "cần trao đổi", không tự thêm.

## 7. Trang "không có trang này"

- Thẻ giống các màn lỗi hiện có.
- Câu: "Không có trang nào ở địa chỉ này. Nếu bạn vừa quét mã, hãy quét lại hoặc nhập mã lô ở trang chủ."
- Nút "Về trang chủ".

## 8. Cấu trúc code

**Điều hướng, tách hai file:**
- `apps/qr-web/src/router.ts`, gồm toàn hàm thuần:
  - kiểu `Route` = `home` | `about` | `lookup {typed}` | `lot {code, view}` | `notFound`;
  - `parse(pathname, search)`, `lotPath`, `normalizeCode`, `isValidCode`;
  - `keepParams` giữ `?mock=…` khi chuyển trang.
- `apps/qr-web/src/nav.tsx`, phần đụng tới trình duyệt:
  - `NavProvider` lo history, cuộn và focus;
  - `useNav()`, `Link`, `useTitle()`.
- `app.tsx` chỉ còn chọn trang theo route.

**Thư mục:**

```
apps/qr-web/src/
  router.ts                 Route, parse, lotPath, normalizeCode, keepParams
  nav.tsx                   NavProvider, useNav, Link, useTitle
  layout/                   Layout, SiteHeader, SiteFooter
  pages/
    HomePage.tsx            mới
    AboutPage.tsx           mới
    NotFoundPage.tsx        mới
    lot/                    LotLayout (khối xanh + tab + tải dữ liệu),
                            SummaryPage, SourcesPage, TimelinePage,
                            ErrorPage, LoadingPage (chuyển vào từ pages/)
  components/
    lot/                    giữ như hiện tại
    home/                   LookupForm, BottleLabelArt, HowItWorks, SampleLots
  api/                      thêm listSamples()
```

- `StartPage.tsx` bị xóa: trang chủ thay nó.
- Phần tải dữ liệu lô đang nằm trong `app.tsx` chuyển vào `LotLayout`, để các trang không phải lô không giữ trạng thái tải.

**Tầng 1** (`packages/ui`):
- Thêm `TextField`: nhãn, ô nhập, dòng gợi ý, dòng lỗi, tự nối `aria-describedby`.
- Không thêm `LinkButton`: `Button` vốn đã thành `<a>` khi có `href`, nay nhận thêm `onNavigate` (giống `Tabs`) để chuyển trang tại chỗ, và thêm kiểu `gold`, `type="submit"`. Chuyển trang vẫn không dùng `<button>`.
- Không thêm gì khác. Đầu trang và chân trang thuộc riêng website này nên ở `apps/qr-web/src/layout/`, không đưa vào `packages/ui`.

**Tên app:**
- Giữ `apps/qr-web`: việc chính của website vẫn là tra một lô qua mã QR.
- Trang quản trị ĐATN đã có tên riêng `apps/admin-web`, nên không bị lẫn.
- Không đổi tên để tránh sửa lại plan v0.5.2 Việc 6 và kiểm tra L10.

## 9. Thiết kế

- Dùng hệ token "Hồ sơ xanh nông trại" đã cập nhật ở `plan_fe_qr.md` mục 6: nền sáng `#f6f7f4`, đầu trang và chân trang sạch với đường kẻ mảnh (không dùng khối xanh bo 28 px kẹp hai đầu trang).
- Trang chủ trên máy tính ưu tiên bố cục 2 cột: bên trái là tiêu đề, thẻ tra cứu và lối vào nhanh các lô mẫu; bên phải là hình nhãn sản phẩm.
- Phần quy trình 3 bước dùng dải ngang phân tách bằng đường kẻ mảnh thay vì các thẻ đổ bóng rời rạc.
- Không chữ in hoa làm nhãn, không dấu chấm giữa để nối chữ, không gắn mũi tên vào chữ liên kết.

| Cỡ màn | Trang chủ | Giới thiệu |
|---|---|---|
| Dưới 768 px | Một cột: tiêu đề, thẻ tra cứu, lô mẫu, hình nhãn sản phẩm, ba bước xếp dọc | Một cột |
| 768–1023 px | Ba bước thành ba cột; lô mẫu hai cột | Như điện thoại, lề rộng hơn |
| Từ 1024 px | Hero hai cột: tiêu đề, thẻ tra cứu + lô mẫu bên trái; hình nhãn sản phẩm bên phải. Dải ba bước bên dưới | Cột chữ giữa trang, mục lục các phần dính bên trái |

## 10. Các bước

1. Tách `router.ts`, `nav.tsx`, `Layout`, `SiteHeader`, `SiteFooter`, `LotLayout`. Chuyển các trang lô vào `pages/lot/`. Kiểm tra ba màn lô vẫn y như trước.
2. `TextField` ở `packages/ui`; `Button` nhận `onNavigate`.
3. Trang chủ: form tra cứu và đường dẫn `/tra-cuu`, hình nhãn sản phẩm, ba bước, lô mẫu (`listSamples`).
4. Trang giới thiệu (bản nháp chữ), trang "không có trang này".
5. Thêm ảnh chụp vào `screenshot.mjs`:
   - trang chủ 390, 768, 1280 px;
   - trang chủ báo mã sai, 390 px;
   - giới thiệu 390 và 1280 px;
   - không có trang này, 390 px.
   Rồi tự soát, sửa, chụp lại.
6. Chạy typecheck, build, smoke test (L10), soát theo web-design-guidelines (focus, nhãn ô nhập, tương phản).
7. Cập nhật `plan_fe_qr.md` (mục 1 trỏ sang plan này, mục 8 thư mục), `CHANGELOG.md`.

Thứ tự này để bước 1 xong là trang lô vẫn chạy, các trang mới thêm dần trên khung đã có.

## 11. Đã làm (17/12)

- Đủ các bước 1–6:
  - khung chung (đầu trang, chân trang);
  - trang chủ, gồm ô tra cứu, hình nhãn sản phẩm, ba bước và lô mẫu;
  - đường dẫn `/tra-cuu`;
  - trang giới thiệu có mục lục dính bên trái trên máy tính;
  - trang "không có trang này";
  - các màn lỗi mã có thêm nút "Nhập mã ở trang chủ".
- Ảnh chụp: 28 màn ở 390, 768, 1280 px, không tràn ngang.
- Typecheck qua; smoke test 114/114, gồm L10.
- Đã kiểm `/tra-cuu?ma= qr-80 ` → trang lô QR-80; mã sai dạng → trang chủ giữ chữ đã gõ, báo lỗi dưới ô.
- Hình nhãn sản phẩm: trên điện thoại thu nhỏ nằm cạnh lời chú thích, để không đẩy nội dung xuống.

## 11b. Thêm 30/12/2026: trang Mã QR mẫu `/ma-qr`

- Để quét thử khi trình bày: mỗi lô mẫu một mã QR cỡ lớn, mã chữ ngay dưới, tên sản phẩm và quy cách lấy từ dữ liệu, nút "Mở trang lô".
- Chỉ có khi chạy dữ liệu mẫu, giống phần "Thử với lô mẫu" ở trang chủ. Liên kết ở đầu trang (ẩn khi hẹp hơn 30rem) và ở chân trang.
- Mã chứa địa chỉ đang mở trang cộng `/q/<mã>`, vẽ bằng thư viện `uqr` (MIT, tự đóng gói, chỉ tải khi mở trang này). Mức chịu hỏng M, mã hóa cả chuỗi một kiểu, giống hệt từng ô với mã in của `tools/make_codes.py` khi cùng địa chỉ (đã so 30/12).
- Mở trang bằng địa chỉ điện thoại vào được (dòng Network của `npm run preview`, chọn card Wi-Fi), không phải localhost.
- Dòng mô tả lô mẫu tách thành `format/sample.ts`, dùng chung với trang chủ. Class đầu trang Giới thiệu đổi thành `.q-head*` để hai trang dùng chung.

## 12. Cần trao đổi

- **Mã chữ in dưới mã QR:** trang chủ hướng dẫn "nhập mã lô in ngay dưới mã QR", nên `tools/make_codes.py` phải in mã chữ dưới ảnh QR. Cần chốt cùng lúc làm script đó. Đã làm 30/12/2026: script in mã chữ ngay dưới mã QR, chữ đậm, số 0 có gạch chéo để không lẫn với chữ O.
- **Câu chữ trang giới thiệu:** phần "không cho biết gì" phải khớp với giới hạn ghi trong báo cáo.
- **Báo cáo:** có đưa trang chủ và trang giới thiệu vào phần mô tả giao diện không. Plan này không tự thêm.
