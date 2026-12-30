"""Sinh mã QR để in cho các lô (plan v0.5.2 Việc 11).

Mỗi mã QR chứa địa chỉ <gốc>/q/<mã lô>. Ngay dưới mã in mã lô bằng chữ, để người mua gõ tay
ở trang chủ khi không quét được (trang chủ hướng dẫn "nhập mã lô in ngay dưới mã QR").

Địa chỉ gốc là tham số, không viết cứng: lúc demo là IP của máy chạy preview, lúc triển khai thật
là tên miền. Cách sinh ảnh giống nhau ở cả hai lúc. Dạng /q/<mã> và quy tắc mã lô là phần không
được đổi: trang đọc đúng dạng này, và quy tắc mã đọc thẳng từ @trace/contracts.

Mã QR đã in thì không sửa được: mã dán lên sản phẩm thật chỉ in khi đã có tên miền dùng lâu dài.

Chạy:  python tools/make_codes.py --lan                         IP máy này, cổng 8000, các lô có dữ liệu mẫu
       python tools/make_codes.py --base https://<tên miền> QR-80 QR-250
Kết quả ở tools/out/qr/: mỗi lô một file <mã>.svg, và in.html gom tất cả để in (giữ tỉ lệ 100%).
Cần gói qrcode: python -m pip install qrcode
"""
from __future__ import annotations

import argparse
import html
import re
import socket
import sys
from pathlib import Path

for stream in (sys.stdout, sys.stderr):  # thông báo tiếng Việt, kể cả thông báo lỗi, trên console Windows
    stream.reconfigure(encoding="utf-8")

try:
    import qrcode
    from qrcode.constants import ERROR_CORRECT_M
except ImportError:
    sys.exit("Thiếu gói qrcode: python -m pip install qrcode")

ROOT = Path(__file__).resolve().parent.parent
CONTRACTS = ROOT / "packages" / "contracts" / "src" / "index.ts"
MOCKS = ROOT / "apps" / "qr-web" / "src" / "mocks"
OUT = ROOT / "tools" / "out" / "qr"
PREVIEW_PORT = 8000  # cổng của npm run preview
BORDER = 4           # vùng trắng quanh mã, tính bằng ô: chuẩn QR yêu cầu 4 ô


def public_code_re() -> re.Pattern[str]:
    """Quy tắc mã lô, đọc từ @trace/contracts để trang và script không lệch nhau."""
    m = re.search(r"PUBLIC_CODE_RE\s*=\s*/(.+)/([a-z]*)\s*;", CONTRACTS.read_text(encoding="utf-8"))
    if not m:
        sys.exit(f"Không tìm thấy PUBLIC_CODE_RE trong {CONTRACTS.relative_to(ROOT)}")
    return re.compile(m.group(1), re.IGNORECASE if "i" in m.group(2) else 0)


def sample_codes() -> list[str]:
    """Các lô có dữ liệu mẫu, giống mockCodes() của trang (không gồm bộ kiểm thử trong mocks/test/)."""
    return sorted(p.stem for p in MOCKS.glob("*.json"))


def lan_ip() -> str | None:
    """IP của máy trong mạng nội bộ: hỏi hệ điều hành sẽ đi ra bằng card mạng nào (UDP, không gửi gói)."""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try:
            s.connect(("10.255.255.255", 1))
            ip = s.getsockname()[0]
        except OSError:
            return None
    return None if ip.startswith("127.") else ip


def base_url(args: argparse.Namespace) -> str:
    if args.lan:
        ip = lan_ip()
        if not ip:
            sys.exit("Không tìm được IP của máy. Xem IP bằng ipconfig rồi chạy lại với --base http://<IP>:8000")
        return f"http://{ip}:{PREVIEW_PORT}"
    base = args.base.strip().rstrip("/")
    m = re.match(r"https?://([^/:\s]+)", base)
    if not m:
        sys.exit("--base phải bắt đầu bằng http:// hoặc https://, ví dụ http://192.168.1.5:8000")
    if m.group(1) == "localhost" or m.group(1).startswith("127."):
        sys.exit("Điện thoại không mở được localhost của máy tính. Dùng --lan, hoặc --base với IP của máy.")
    return base


def qr_svg(url: str, code: str, width_mm: float) -> str:
    """Một mã QR kèm mã chữ bên dưới. Đơn vị vẽ là ô của mã; width_mm là cạnh mã khi in."""
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_M, border=BORDER)
    # Mã hóa cả địa chỉ một kiểu (byte), không tách đoạn số cho gọn: mã in giống hệt từng ô với mã
    # trang "Mã QR mẫu" vẽ bằng uqr (cùng mức M, viền 4 ô), và máy đọc nào cũng hiểu.
    qr.add_data(url, optimize=0)
    qr.make(fit=True)
    matrix = qr.get_matrix()  # đã gồm vùng trắng BORDER ô mỗi bên
    n = len(matrix)

    # Gộp các ô đen liền nhau trên một hàng thành một hình chữ nhật: file nhỏ, không hở khe khi in.
    parts = []
    for y, row in enumerate(matrix):
        x = 0
        while x < n:
            if row[x]:
                start = x
                while x < n and row[x]:
                    x += 1
                parts.append(f"M{start} {y}h{x - start}v1h-{x - start}z")
            else:
                x += 1

    # Mã chữ nằm dưới vùng trắng, không lấn vào mã. Mã dài thì thu nhỏ chữ cho vừa bề ngang.
    font = n * 0.11
    font = min(font, n * 0.9 / (len(code) * 0.6))
    height = n + font * 1.1
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width_mm:g}mm" height="{width_mm * height / n:.2f}mm" '
        f'viewBox="0 0 {n} {height:.3f}" role="img" aria-label="Mã QR của lô {html.escape(code)}">\n'
        f'  <rect width="{n}" height="{height:.3f}" fill="white"/>\n'
        f'  <path d="{"".join(parts)}" fill="black" shape-rendering="crispEdges"/>\n'
        f'  <text x="{n / 2:g}" y="{n + font * 0.8:.3f}" font-size="{font:.3f}" font-weight="700" '
        "font-family=\"Consolas, 'Cascadia Mono', 'DejaVu Sans Mono', monospace\" "
        f'text-anchor="middle" fill="black">{html.escape(code)}</text>\n'
        "</svg>\n"
    )


def sheet(items: list[tuple[str, str, str]], base: str) -> str:
    """Trang in gom các mã. Dòng hướng dẫn chỉ hiện trên màn hình, không ra giấy."""
    figures = "\n".join(f'<figure title="{html.escape(url)}">\n{svg}</figure>' for _, url, svg in items)
    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>Mã QR để in</title>
<style>
  @page {{ size: A4; margin: 15mm; }}
  body {{ margin: 15mm; font-family: system-ui, sans-serif; }}
  .note {{ margin: 0 0 8mm; color: dimgray; }}
  .codes {{ display: flex; flex-wrap: wrap; gap: 8mm; }}
  figure {{ margin: 0; padding: 4mm; border: 0.2mm dashed silver; break-inside: avoid; }}
  svg {{ display: block; }}
  @media print {{ body {{ margin: 0; }} .note {{ display: none; }} }}
</style>
</head>
<body>
<p class="note">Mỗi mã trỏ tới {html.escape(base)}/q/&lt;mã lô&gt;. Khi in, để tỉ lệ 100% (không co cho vừa trang).</p>
<div class="codes">
{figures}
</div>
</body>
</html>
"""


def main() -> None:
    ap = argparse.ArgumentParser(description="Sinh mã QR để in cho các lô.")
    where = ap.add_mutually_exclusive_group(required=True)
    where.add_argument("--base", help="địa chỉ gốc của trang, ví dụ https://<tên miền> hoặc http://192.168.1.5:8000")
    where.add_argument("--lan", action="store_true", help=f"dùng IP của máy này, cổng {PREVIEW_PORT} (npm run preview)")
    ap.add_argument("codes", nargs="*", help="mã lô; bỏ trống thì lấy các lô có dữ liệu mẫu")
    ap.add_argument("--size", type=float, default=40, help="cạnh mã QR khi in, tính bằng mm (mặc định 40)")
    ap.add_argument("--out", type=Path, default=OUT, help="thư mục ghi kết quả (mặc định tools/out/qr)")
    args = ap.parse_args()

    if not 15 <= args.size <= 200:
        sys.exit("--size phải trong khoảng 15 đến 200 mm; dưới 15 mm điện thoại khó quét")
    base = base_url(args)
    rule = public_code_re()
    samples = sample_codes()
    codes = list(dict.fromkeys(c.strip().upper() for c in args.codes)) or samples
    bad = [c for c in codes if not rule.fullmatch(c)]
    if bad:
        sys.exit(f"Mã lô sai dạng: {', '.join(bad)}. Mã gồm chữ in hoa, số và dấu gạch, ví dụ QR-80.")

    args.out.mkdir(parents=True, exist_ok=True)
    items = []
    for code in codes:
        url = f"{base}/q/{code}"
        svg = qr_svg(url, code, args.size)
        (args.out / f"{code}.svg").write_text(svg, encoding="utf-8")
        items.append((code, url, svg))
        note = "" if not args.lan or code in samples else "  (trang chưa có dữ liệu mẫu cho mã này)"
        print(f"  {code:<12} {url}{note}")
    (args.out / "in.html").write_text(sheet(items, base), encoding="utf-8")

    shown = args.out.relative_to(ROOT) if args.out.is_relative_to(ROOT) else args.out
    print(f"\n{len(items)} mã QR ở {shown}. Mở in.html để in, giữ tỉ lệ 100%.")


if __name__ == "__main__":
    main()
