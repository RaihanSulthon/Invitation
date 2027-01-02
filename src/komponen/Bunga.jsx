import { O, SETS } from '../data/bunga.js';
import { cx } from '../lib/bantuan.js';
import { hidup, muncul } from '../lib/gulir.js';

/* Rangkaian bunga: tumbuh lalu berayun. Susunannya ada di data/bunga.js */
const TANGKAI =
  'absolute block origin-(--o) transform-[translate(var(--t))_rotate(calc(var(--r)_-_70deg))_scale(0)] [transition:transform_1.3s_var(--ease-spring)_var(--d)] group-data-go/bunga:transform-[translate(var(--t))_rotate(var(--r))_scale(var(--fx,1),1)]';
const GAMBAR =
  'w-full max-w-none origin-(--o) animate-[sway_5.5s_ease-in-out_var(--d)_infinite_alternate_paused] group-data-live/bunga:[animation-play-state:running]';

const amati = (el) => {
  const a = muncul(el),
    b = hidup(el);
  return () => {
    a();
    b();
  };
};

/* mekar: sudah tumbuh sejak awal (dipakai di sampul) */
export default function Bunga({ jenis, mekar = false, lapis = 'z-1', className }) {
  const u = jenis === 'arch' ? 'em' : '%';
  return (
    <div
      ref={mekar ? hidup : amati}
      data-go={mekar ? '' : undefined}
      className={cx('group/bunga pointer-events-none absolute', lapis, className)}
    >
      {SETS[jenis].map(([n, x, y, w, r, fx], i) => {
        const o = O[n] || '50% 50%',
          [a, b] = o.split(' ');
        return (
          <i
            key={i}
            className={TANGKAI}
            style={{
              left: x + u,
              top: y + u,
              width: w + u,
              '--o': o,
              '--t': `-${a},-${b}`,
              '--r': `${r}deg`,
              '--d': `${(i * 0.055).toFixed(2)}s`,
              ...(fx && { '--fx': '-1' }),
            }}
          >
            <img className={GAMBAR} src={`img/${n}.webp`} alt="" />
          </i>
        );
      })}
    </div>
  );
}

/* Rangkaian di sudut bagian. z-4: di atas renda (z-3), supaya tidak terpotong di batas antarbagian */
const SUDUT = {
  tl: 'top-0 left-0',
  tr: 'top-0 right-0 transform-[scaleX(-1)]',
  bl: 'bottom-0 left-0 transform-[scaleY(-1)]',
  br: 'right-0 bottom-0 transform-[scale(-1)]',
};
export function BungaSudut({ sudut, lebar = 'w-[min(48vw,380px)]', lapis = 'z-4', ...sisa }) {
  return <Bunga lapis={lapis} className={cx('aspect-square', lebar, SUDUT[sudut])} {...sisa} />;
}
