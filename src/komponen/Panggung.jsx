import Bunga from './Bunga.jsx';
import { cx } from '../lib/bantuan.js';

/* Gapura bunga; dipakai di pembuka dan penutup. Tingginya --H, dan 1em = 1% tinggi itu. */
export default function Panggung({ className, kelasBunga }) {
  return (
    <div
      className={cx(
        'absolute top-1/2 left-1/2 mt-[calc(var(--H)_/_-2)] ml-[calc(var(--H)_*_-0.64103)] h-(--H) w-[calc(var(--H)_*_1.2821)] origin-[50%_44%] text-[length:calc(var(--H)_/_100)] will-change-transform [--H:max(100svh,78vw)]',
        className,
      )}
    >
      <img className="size-full max-w-none" src="img/scene.jpg" alt="" />
      <Bunga jenis="arch" className={cx('inset-0 origin-[50%_44%]', kelasBunga)} />
    </div>
  );
}

/* kelas bersama pembuka dan penutup */
export const LAYAR = 'sticky top-0 h-svh overflow-hidden bg-[#e9dac3]';
export const KATA =
  'absolute inset-x-0 top-[calc(50%_-_max(100svh,78vw)_*_0.255)] z-3 text-center text-[length:max(17px,min(1.95svh_+_2px,21px))]/[1.35]';
export const SELUBUNG = 'pointer-events-none absolute inset-0 z-4 bg-ivory';

const NAMA =
  'm-0 pt-[.22em] pb-[.16em] font-imperial text-[length:calc(max(100svh,78vw)_*_0.088)]/[.8] font-normal [word-spacing:.16em]';
export function NamaBerdua({ as: Tag = 'p', className, ...sisa }) {
  return (
    <Tag className={cx(NAMA, className)} {...sisa}>
      <span className="block">Alya</span>
      <span className="block text-[.6em]/[.9]">&amp;</span>
      <span className="block">Bayu</span>
    </Tag>
  );
}
