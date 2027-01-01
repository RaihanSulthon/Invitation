import Ikon from '../komponen/Ikon.jsx';
import Muncul from '../komponen/Muncul.jsx';
import Panggung, { KATA, LAYAR, NamaBerdua, SELUBUNG } from '../komponen/Panggung.jsx';
import { cx } from '../lib/bantuan.js';
import { gulir, muncul } from '../lib/gulir.js';

const jalan = gulir('pin', 0);

/* Gapura bunga (pembuka): menggulir berarti berjalan masuk */
export default function Gapura() {
  return (
    <section ref={jalan} id="hero" className="relative h-[250svh] bg-ivory">
      <div className={LAYAR}>
        <Panggung
          className="transform-[scale(calc(1_+_var(--p,0)_*_var(--p,0)_*_3.2))]"
          kelasBunga="transform-[scale(calc(1_+_var(--p,0)_*_0.5))]"
        />
        <div
          className={cx(
            KATA,
            'transform-[translateY(calc(var(--p,0)_*_-90px))_scale(calc(1_+_var(--p,0)_*_0.5))] opacity-[calc(1_-_var(--p,0)_*_2.4)]',
          )}
        >
          <Muncul as="p" jeda="0.2s">
            We're getting
            <br />
            married!
          </Muncul>
          <NamaBerdua as="h1" ref={muncul} className="pena" style={{ '--d': '0.6s' }} />
          <Muncul as="p" jeda="1.5s">
            Meet us in
            <b className="mt-0.5 block font-italiana text-[length:max(19px,2.3svh)]/[1.2] font-normal">
              Banten,
              <br />
              Indonesia
            </b>
          </Muncul>
        </div>
        <div className={cx(SELUBUNG, 'opacity-[calc((var(--p,0)_-_0.52)_*_2.6)]')} />
        <div className="absolute inset-x-0 bottom-[max(22px,3svh)] z-5 text-center font-medium opacity-[calc(1_-_var(--p,0)_*_6)]">
          Gulir ke bawah
          <Ikon viewBox="0 0 26 34" ukuran="h-8.5 w-6.5" className="mx-auto mt-1 block">
            <path className="animate-[drop_1.8s_infinite]" d="M5 6l8 8 8-8" />
            <path className="animate-[drop_1.8s_.2s_infinite]" d="M5 17l8 8 8-8" />
          </Ikon>
        </div>
      </div>
    </section>
  );
}
