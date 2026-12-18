/*
 * Hình một thẻ nhãn sản phẩm: mã QR, ngay dưới là mã chữ được khoanh lại, để chỉ chỗ tìm mã lô.
 * Không vẽ một sản phẩm cụ thể (chai, túi…) vì website dùng chung cho mọi loại nông sản.
 * Vẽ tay bằng SVG, không dùng ảnh ngoài. Ô QR là hoa văn cố định (không quét được), chỉ để minh họa.
 */

const N = 21;

/** Ma trận QR minh họa: ba ô định vị ở góc, phần còn lại sinh giả ngẫu nhiên nhưng cố định. */
function qrPath(x0: number, y0: number, cell: number): string {
  const finder = (r: number, c: number) => {
    for (const [fr, fc] of [[0, 0], [0, N - 7], [N - 7, 0]] as const) {
      const dr = r - fr;
      const dc = c - fc;
      if (dr >= -1 && dr <= 7 && dc >= -1 && dc <= 7) {
        if (dr < 0 || dr > 6 || dc < 0 || dc > 6) return 0; // viền trắng quanh ô định vị
        return Math.min(dr, dc, 6 - dr, 6 - dc) === 1 ? 0 : 1;
      }
    }
    return -1;
  };
  let seed = 80;
  const rand = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  let d = '';
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const f = finder(r, c);
      const on = f === -1 ? rand() < 0.48 : f === 1;
      if (on) d += `M${(x0 + c * cell).toFixed(2)} ${(y0 + r * cell).toFixed(2)}h${cell}v${cell}h-${cell}z`;
    }
  }
  return d;
}

/** Thẻ nhãn: hai góc trên vát, có lỗ xỏ dây. */
const TAG = 'M60 44L94 22H146L180 44V270Q180 288 162 288H78Q60 288 60 270Z';

export function ProductLabelArt({ code = 'QR-80' }: { code?: string }) {
  const cell = 3.6;
  const qrSize = cell * N;
  return (
    <figure class="q-art">
      <svg viewBox="0 0 240 300" role="img" aria-labelledby="art-cap" class="q-art-svg">
        <g transform="rotate(-5 120 150)">
          {/* dây treo */}
          <path d="M120 -4C96 10 142 22 120 40" fill="none" stroke="var(--gold-1)" stroke-width="2.5" stroke-linecap="round" />
          <path d={TAG} fill="var(--surface)" stroke="var(--rule)" stroke-width="1.5" />
          <circle cx="120" cy="40" r="7" fill="var(--forest)" />
          <rect x="88" y="62" width="64" height="7" rx="3.5" fill="var(--forest)" />
          <rect x="100" y="76" width="40" height="4" rx="2" fill="var(--hull)" />
          <path d={qrPath(120 - qrSize / 2, 92, cell)} fill="var(--ink)" />
          <text x="120" y="194" text-anchor="middle" class="q-art-code">{code}</text>
          {/* vòng khoanh mã chữ */}
          <rect x="81" y="176" width="78" height="26" rx="13" fill="none" stroke="var(--gold-1)" stroke-width="2.5" />
          <rect x="80" y="226" width="80" height="4" rx="2" fill="var(--hull)" />
          <rect x="80" y="238" width="56" height="4" rx="2" fill="var(--hull)" />
          <rect x="80" y="250" width="68" height="4" rx="2" fill="var(--hull)" />
        </g>
        <path d="M168 186H204" stroke="var(--gold-2)" stroke-width="2" stroke-linecap="round" stroke-dasharray="0 6" />
        <circle cx="212" cy="186" r="5" fill="var(--gold-2)" />
      </svg>
      <figcaption id="art-cap" class="q-art-cap">Mã lô in ngay dưới mã QR trên nhãn sản phẩm.</figcaption>
    </figure>
  );
}
