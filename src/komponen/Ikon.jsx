import { cx } from '../lib/bantuan.js';

/* Ikon garis */
export default function Ikon({
  viewBox = '0 0 24 24',
  ukuran = 'size-[21px]',
  className,
  children,
}) {
  return (
    <svg
      viewBox={viewBox}
      className={cx('flex-none', ukuran, className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const Kiri = () => (
  <Ikon>
    <path d="M15 5l-7 7 7 7" />
  </Ikon>
);
export const Kanan = () => (
  <Ikon>
    <path d="M9 5l7 7-7 7" />
  </Ikon>
);
export const Pin = () => (
  <Ikon className="inline-block animate-[hop_2.2s_infinite]">
    <path d="M12 21s7-6.4 7-11.5A7 7 0 0 0 5 9.500C5 14.600 12 21 12 21Z" />
    <circle cx="12" cy="9.500" r="2.500" />
  </Ikon>
);
