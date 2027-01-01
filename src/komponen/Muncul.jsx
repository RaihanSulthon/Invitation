import { cx } from '../lib/bantuan.js';
import { muncul } from '../lib/gulir.js';

/* Muncul saat digulir, dari arah yang dipilih */
const DASAR =
  'opacity-0 [transition:opacity_.9s_var(--ease-soft)_var(--d,0s),transform_1.1s_var(--ease-soft)_var(--d,0s),filter_.9s_var(--d,0s)] data-go:opacity-100 data-go:transform-none data-go:[filter:none]';
const ARAH = {
  bawah: 'transform-[translateY(46px)]',
  kiri: 'transform-[translateX(-60px)_rotate(-4deg)]',
  kanan: 'transform-[translateX(60px)_rotate(4deg)]',
  besar: 'transform-[scale(.7)]',
  lipat: 'origin-top transform-[perspective(900px)_rotateX(-80deg)]',
  kabur: '[filter:blur(12px)] transform-[scale(1.08)]',
};
export const kelasMuncul = (arah = 'bawah') => `${DASAR} ${ARAH[arah]}`;

/* jeda: waktu tunggu sebelum mulai, mis. "0.2s" */
export default function Muncul({ as: Tag = 'div', arah, jeda, className, style, ...sisa }) {
  return (
    <Tag
      ref={muncul}
      className={cx(kelasMuncul(arah), className)}
      style={jeda ? { '--d': jeda, ...style } : style}
      {...sisa}
    />
  );
}
