import { cx } from '../lib/bantuan.js';

/* tepi renda antar bagian; warnanya (--up) mengikuti bagian di atasnya */
export const RENDA =
  "before:absolute before:inset-x-0 before:-top-px before:z-3 before:h-[15px] before:content-[''] before:[background:radial-gradient(circle_at_13px_0,var(--up)_12px,transparent_12.6px)_0_0/26px_15px_repeat-x]";

const WARNA = { ivory: 'bg-ivory', beige: 'bg-beige', sand: 'bg-sand' };
const RENDA_DARI = {
  ivory: '[--up:var(--color-ivory)]',
  beige: '[--up:var(--color-beige)]',
  sand: '[--up:var(--color-sand)]',
};
const ATAS = { biasa: 'pt-[clamp(88px,15vw,150px)]', bunga: 'pt-[clamp(150px,41vw,190px)]' };
const BAWAH = { biasa: 'pb-[clamp(88px,15vw,150px)]', bunga: 'pb-[clamp(170px,46vw,230px)]' };

/*
  Satu bagian halaman.
  renda: warna bagian di atasnya
  atas, bawah: "bunga" memberi ruang untuk rangkaian bunga di sudut; "nol" tanpa jarak
*/
export default function Bagian({
  warna,
  renda,
  atas = 'biasa',
  bawah = 'biasa',
  sisi = 'px-[max(20px,5vw)]',
  className,
  ...sisa
}) {
  return (
    <section
      className={cx(
        /* hanya sisi kiri-kanan yang dipotong: bunga di sudut boleh melewati batas atas-bawah */
        'relative overflow-x-clip text-center',
        WARNA[warna],
        renda && RENDA,
        RENDA_DARI[renda],
        ATAS[atas],
        BAWAH[bawah],
        sisi,
        className,
      )}
      {...sisa}
    />
  );
}

export function Isi({ lebar = 'max-w-[1040px]', ...sisa }) {
  return <div className={cx('relative z-2 m-auto', lebar)} {...sisa} />;
}

/* bayangan daun yang bergerak pelan; tidak boleh keluar dari bagiannya */
export function Bayangan({ className, redup = 'opacity-17' }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <img
        className={cx(
          'absolute w-[max(720px,70vw)] max-w-none animate-[shade_9s_ease-in-out_infinite_alternate]',
          redup,
          className,
        )}
        src="img/shade.webp"
        alt=""
      />
    </div>
  );
}
