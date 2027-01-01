import { RENDA } from '../komponen/Bagian.jsx';
import Panggung, { KATA, LAYAR, NamaBerdua, SELUBUNG } from '../komponen/Panggung.jsx';
import { cx } from '../lib/bantuan.js';
import { gulir } from '../lib/gulir.js';

const jalan = gulir('pin');

/* Penutup: gapura yang sama, kali ini menjauh */
export default function Penutup() {
  return (
    <section
      ref={jalan}
      id="akhir"
      className={cx('relative h-[200svh] bg-ivory [--up:var(--color-beige)]', RENDA)}
    >
      <div className={LAYAR}>
        <Panggung className="transform-[scale(calc(1_+_(1_-_var(--p,1))_*_(1_-_var(--p,1))_*_2.6))]" />
        <div className={cx(SELUBUNG, 'opacity-[calc(1_-_var(--p,1)_*_3)]')} />
        <div className={cx(KATA, 'opacity-[calc((var(--p,1)_-_0.3)_*_3)]')}>
          <img
            className="mx-auto h-auto w-[calc(max(100svh,78vw)_*_0.12)]"
            src="img/logo.svg"
            width="1354"
            height="1635"
            alt="Logo AB"
          />
          <NamaBerdua />
          <p>30 Januari 2027</p>
        </div>
        <p className="absolute inset-x-5 bottom-[max(26px,4svh)] z-3 text-center font-italiana text-[length:clamp(23px,6.2vw,34px)]/[1.2] font-normal opacity-[calc((var(--p,1)_-_0.7)_*_4)]">
          We can't wait to see you
          <br />
          on our special day
        </p>
      </div>
    </section>
  );
}
