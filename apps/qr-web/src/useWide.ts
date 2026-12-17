import { useEffect, useState } from 'preact/hooks';

/** true khi màn hình rộng từ `minRem` trở lên. Chỉ dùng khi CSS không tự làm được (vd mở sẵn <details>). */
export function useWide(minRem = 64): boolean {
  const query = `(min-width: ${minRem}rem)`;
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return wide;
}
