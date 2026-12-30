/**
 * Đường vẽ SVG cho một ma trận QR (true là ô đen), đơn vị là một ô.
 * Gộp các ô đen liền nhau trên một hàng thành một hình chữ nhật: ít điểm vẽ, không hở khe giữa các ô.
 * Cùng cách vẽ với tools/make_codes.py.
 */
export function qrPath(data: readonly (readonly boolean[])[]): string {
  let d = '';
  data.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!row[x]) {
        x++;
        continue;
      }
      const start = x;
      while (x < row.length && row[x]) x++;
      d += `M${start} ${y}h${x - start}v1h-${x - start}z`;
    }
  });
  return d;
}
