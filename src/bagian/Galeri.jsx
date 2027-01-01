import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Bagian, { Bayangan, Isi } from '../komponen/Bagian.jsx';
import { Kanan, Kiri } from '../komponen/Ikon.jsx';
import Judul from '../komponen/Judul.jsx';
import Muncul, { kelasMuncul } from '../komponen/Muncul.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { FOTO } from '../data/galeri.js';
import { calm, clamp, cx, nanti } from '../lib/bantuan.js';
import { muncul } from '../lib/gulir.js';

const NAV = 'flex items-center justify-center gap-3.5';
const putar = (i) => (i + FOTO.length) % FOTO.length;

/* Galeri dan foto besar */
export default function Galeri() {
  const rail = useRef(null);
  const kotak = useRef(null);
  const [cur, setCur] = useState(0);

  useEffect(() => muncul(rail.current), []);

  /* foto miring dan mengecil sesuai jaraknya dari tengah (--k, --a) */
  useLayoutEffect(() => {
    const r = rail.current;
    const flow = () => {
      const m = r.scrollLeft + r.clientWidth / 2;
      let best = 1e9,
        dekat = 0;
      [...r.children].forEach((b, i) => {
        const k = (b.offsetLeft + b.offsetWidth / 2 - m - r.offsetLeft) / b.offsetWidth,
          c = clamp(-1, k, 1);
        if (!calm) {
          b.style.setProperty('--k', c.toFixed(3));
          b.style.setProperty('--a', Math.abs(c).toFixed(3));
        }
        if (Math.abs(k) < best) {
          best = Math.abs(k);
          dekat = i;
        }
      });
      setCur(dekat);
    };
    flow();
    r.addEventListener('scroll', flow, { passive: true });
    addEventListener('resize', flow);
    return () => {
      r.removeEventListener('scroll', flow);
      removeEventListener('resize', flow);
    };
  }, []);

  const goto = (i) => {
    const r = rail.current,
      b = r.children[putar(i)];
    r.scrollTo({
      left: b.offsetLeft - r.offsetLeft + b.offsetWidth / 2 - r.clientWidth / 2,
      behavior: calm ? 'auto' : 'smooth',
    });
  };
  const tombolPanah = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    goto(cur + d);
  };

  return (
    <>
      <Bagian id="galeri" warna="sand" renda="ivory" sisi="px-0">
        <Bayangan className="-top-10 -right-55" redup="opacity-20" />
        <Isi lebar="max-w-none">
          <Judul>Galeri</Judul>
          <div
            ref={rail}
            id="rail"
            tabIndex={0}
            aria-label="Galeri foto"
            onKeyDown={tombolPanah}
            className={cx(
              kelasMuncul('kabur'),
              'flex snap-x snap-mandatory gap-4.5 overflow-x-auto px-[calc(50%_-_min(33vw,170px))] pt-11 pb-10 perspective-[1100px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
            )}
          >
            {FOTO.map((f, i) => (
              <button
                key={f.src}
                onClick={() => (i === cur ? kotak.current.buka(i) : goto(i))}
                className="aspect-[0.82] w-[min(66vw,340px)] flex-none transform-[rotateY(calc(var(--k,0)_*_-34deg))_rotate(calc(var(--k,0)_*_3deg))_scale(calc(1_-_var(--a,0)_*_0.13))] cursor-zoom-in snap-center border-0 bg-ivory px-3 pt-3 pb-11.5 [box-shadow:0_22px_34px_-20px_#5e472a99]"
              >
                <img
                  className="size-full object-cover"
                  src={f.src}
                  width={f.lebar}
                  height={f.tinggi}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  alt={f.alt}
                  style={{ objectPosition: f.posisi }}
                />
              </button>
            ))}
          </div>
          <Muncul className={NAV}>
            <Tombol
              id="prev"
              ukuran="ikon"
              aria-label="Foto sebelumnya"
              onClick={() => goto(cur - 1)}
            >
              <Kiri />
            </Tombol>
            <div id="dots" className="flex gap-[5px]">
              {FOTO.map((f, i) => (
                <i
                  key={f.src}
                  className={cx(
                    'h-1.5 rounded-[9px] bg-ink [transition:.5s_var(--ease-spring)]',
                    i === cur ? 'w-5 opacity-100' : 'w-1.5 opacity-35',
                  )}
                />
              ))}
            </div>
            <Tombol
              id="next"
              ukuran="ikon"
              aria-label="Foto berikutnya"
              onClick={() => goto(cur + 1)}
            >
              <Kanan />
            </Tombol>
          </Muncul>
        </Isi>
      </Bagian>
      <FotoBesar ref={kotak} onGanti={goto} />
    </>
  );
}

/* Foto besar; dibuka lewat ref: ref.current.buka(i) */
function FotoBesar({ ref, onGanti }) {
  const dialog = useRef(null);
  const gambar = useRef(null);
  const sentuh = useRef(0);
  const [at, setAt] = useState(null);
  const [on, setOn] = useState(false);
  /* arah geser foto yang baru masuk: 1, -1, atau 0 bila sudah di tempat */
  const [slip, setSlip] = useState(0);

  useLayoutEffect(() => {
    ref.current = {
      buka(i) {
        setAt(i);
        dialog.current.showModal();
        nanti(() => setOn(true));
      },
    };
  }, [ref]);

  /* foto baru ditahan di samping sampai siap digambar, lalu meluncur ke tengah */
  useEffect(() => {
    if (!slip) return;
    let batal = false;
    gambar.current
      .decode()
      .catch(() => {})
      .then(() => nanti(() => batal || setSlip(0)));
    return () => {
      batal = true;
    };
  }, [at, slip]);

  const turn = (d) => {
    const i = putar(at + d);
    if (!calm) setSlip(d);
    setAt(i);
    onGanti(i);
  };
  const tutup = () => {
    setOn(false);
    setTimeout(() => dialog.current.close(), calm ? 0 : 320);
  };
  const foto = FOTO[at];

  return (
    <dialog
      ref={dialog}
      id="box"
      aria-label="Foto"
      onClick={(e) => e.target === dialog.current && tutup()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') turn(1);
        if (e.key === 'ArrowLeft') turn(-1);
      }}
      onCancel={(e) => {
        e.preventDefault();
        tutup();
      }}
      className={cx(
        'fixed inset-0 m-0 size-full max-h-none max-w-none place-content-center justify-items-center gap-4.5 border-0 bg-[#fffdf9f2] p-5 [transition:opacity_.35s] open:grid',
        on ? 'opacity-100' : 'opacity-0',
      )}
    >
      <img
        ref={gambar}
        src={foto?.src}
        alt={foto?.alt ?? ''}
        onTouchStart={(e) => (sentuh.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - sentuh.current;
          if (Math.abs(d) > 45) turn(d < 0 ? 1 : -1);
        }}
        style={{ '--sx': `${slip * 60}px` }}
        className={cx(
          'max-h-[76svh] w-auto max-w-[min(92vw,680px)] border-10 border-[#fff] [box-shadow:0_30px_60px_-24px_#5e472aaa]',
          on && slip
            ? 'transform-[translateX(var(--sx))_rotate(4deg)] opacity-0 [transition:none]'
            : '[transition:transform_.65s_var(--ease-spring),opacity_.4s]',
          !on && 'transform-[scale(.5)_rotate(-8deg)]',
        )}
      />
      <div className={NAV}>
        <Tombol id="bp" ukuran="ikon" aria-label="Foto sebelumnya" onClick={() => turn(-1)}>
          <Kiri />
        </Tombol>
        <Tombol id="shutbox" onClick={tutup}>
          Tutup
        </Tombol>
        <Tombol id="bn" ukuran="ikon" aria-label="Foto berikutnya" onClick={() => turn(1)}>
          <Kanan />
        </Tombol>
      </div>
    </dialog>
  );
}
