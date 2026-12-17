const pctFmt = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });
const intFmt = new Intl.NumberFormat('vi-VN');

/** 0.375 → "37,5%". Làm tròn tới 0,1 để tổng các phần không lệch quá xa 100%. */
export function percent(share: number): string {
  return `${pctFmt.format(Math.round(share * 1000) / 10)}%`;
}

export function integer(n: number): string {
  return intFmt.format(n);
}
