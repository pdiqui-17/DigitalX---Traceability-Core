/** Bộ icon nhỏ viết sẵn bằng SVG (không dùng font icon qua CDN). Nét 1.75, khung 20×20. */
const PATHS = {
  check: 'M4.5 10.5l3.5 3.5 7.5-8',
  alert: 'M10 6.5v4.5M10 13.75v.01M8.6 3.4L2.3 14.5A1.6 1.6 0 003.7 17h12.6a1.6 1.6 0 001.4-2.5L11.4 3.4a1.6 1.6 0 00-2.8 0z',
  cross: 'M5.5 5.5l9 9M14.5 5.5l-9 9',
  dash: 'M5.5 10h9',
  info: 'M10 9v5M10 6.25v.01M10 17.5a7.5 7.5 0 100-15 7.5 7.5 0 000 15z',
  search: 'M9 15.5a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM17.5 17.5l-3.9-3.9',
  offline: 'M2.5 7.5a11 11 0 0115 0M5 10.5a7 7 0 0110 0M7.75 13.5a3 3 0 014.5 0M10 16.5v.01M3 3l14 14',
  clock: 'M10 5.5V10l3 2M10 17.5a7.5 7.5 0 100-15 7.5 7.5 0 000 15z',
  pin: 'M10 17.5s5.5-4.6 5.5-9a5.5 5.5 0 10-11 0c0 4.4 5.5 9 5.5 9zM10 10.25a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z',
  calendar: 'M4.5 5h11a1 1 0 011 1v9.5a1 1 0 01-1 1h-11a1 1 0 01-1-1V6a1 1 0 011-1zM3.5 8.5h13M7 3v3M13 3v3',
  chevron: 'M8 5l5 5-5 5',
  image: 'M3.5 4.5h13a1 1 0 011 1v9a1 1 0 01-1 1h-13a1 1 0 01-1-1v-9a1 1 0 011-1zM2.75 13.25l4-4 3.5 3.5 2.25-2.25 4.75 4.25M13.25 8v.01',
  doc: 'M6 2.75h5.5l3.5 3.5v10a1 1 0 01-1 1H6a1 1 0 01-1-1V3.75a1 1 0 011-1zM11.5 2.75v3.5H15M7.75 10.5h4.5M7.75 13.5h4.5',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, label }: { name: IconName; size?: number; label?: string }) {
  return (
    <svg
      class="t-icon"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
