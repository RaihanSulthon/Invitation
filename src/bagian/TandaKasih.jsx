import { useEffect, useRef, useState } from 'react';
import Bagian, { Isi } from '../komponen/Bagian.jsx';
import { BungaSudut } from '../komponen/Bunga.jsx';
import Ikon from '../komponen/Ikon.jsx';
import Judul from '../komponen/Judul.jsx';
import Muncul from '../komponen/Muncul.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { calm, clamp, cx } from '../lib/bantuan.js';
import { sekali } from '../lib/gulir.js';
import { burst } from '../lib/kelopak.js';

/* terbuka sendiri sekali saat terlihat, lalu bisa dibuka-tutup */
function useBukaan() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => sekali(ref.current, 0.9, () => setTimeout(() => setOn(true), 500)), []);
  const ganti = (e) => {
    setOn(!on);
    if (e.clientX) burst(e.clientX, e.clientY, 22);
  };
  return { ref, on, setOn, ganti };
}

function TombolSalin({ sumber, label, kabar, toast, onGagal }) {
  const [tersalin, setTersalin] = useState(false);
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(sumber.current.textContent.trim().replace(/\s+/g, ' '));
      setTersalin(true);
      toast(kabar);
      setTimeout(() => setTersalin(false), 2400);
    } catch {
      onGagal?.();
      getSelection().selectAllChildren(sumber.current);
      toast('Teks sudah dipilih. Tekan lama untuk menyalin.');
    }
  };
  const GARIS = '[transition:stroke-dashoffset_.5s_.1s]';
  return (
    <Tombol rupa={tersalin ? 'selesai' : 'penuh'} onClick={salin}>
      <Ikon>
        <path className={cx(GARIS, tersalin && 'opacity-0')} d="M9 9h11v11H9zM5 15H4V4h11v1" />
        <path
          className={cx(
            GARIS,
            '[stroke-dasharray:24]',
            tersalin ? '[stroke-dashoffset:0]' : '[stroke-dashoffset:24]',
          )}
          d="M5 13l5 5L20 7"
        />
      </Ikon>
      <span>{tersalin ? 'Tersalin' : label}</span>
    </Tombol>
  );
}

/* kedalaman lekuk V, dalam persen tinggi amplop: 0 = tepi atas rata */
const LEKUK = 58;
/* milidetik sejak amplop diketuk. Buka: setelah tutupnya (0,7 detik) terangkat.
   Tutup: rata dulu, baru tutupnya turun (mulai 0,5 detik). */
const WAKTU_LEKUK = { buka: { tunda: 700, lama: 800 }, tutup: { tunda: 0, lama: 500 } };
const bentukDepan = (dalam) => `M0 0 50 ${dalam} 100 0V90H0Z`;
const halus = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/*
  Sisi depan amplop; tepi atasnya melekuk menjadi V setelah amplop terbuka.
  Bentuknya digambar ulang tiap frame sebagai SVG, bukan kotak yang dipotong clip-path:
  Chrome mengabaikan clip-path di sini selama kertas di belakangnya bergerak,
  sehingga lekuknya muncul mendadak.
*/
function DepanAmplop({ on }) {
  const bentuk = useRef(null);
  const dalam = useRef(0);

  useEffect(() => {
    const atur = (d) => {
      dalam.current = d;
      bentuk.current.setAttribute('d', bentukDepan(d.toFixed(2)));
    };
    const dari = dalam.current,
      ke = on ? LEKUK : 0;
    if (calm || dari === ke) {
      atur(ke);
      return;
    }
    const { tunda, lama } = on ? WAKTU_LEKUK.buka : WAKTU_LEKUK.tutup,
      mulai = performance.now() + tunda;
    let id;
    const gambar = (kini) => {
      const t = clamp(0, (kini - mulai) / lama, 1);
      atur(dari + (ke - dari) * halus(t));
      if (t < 1) id = requestAnimationFrame(gambar);
    };
    id = requestAnimationFrame(gambar);
    return () => cancelAnimationFrame(id);
  }, [on]);

  return (
    <svg className="absolute inset-x-0 bottom-0 z-2 size-full" aria-hidden="true">
      {/* satu gradasi yang sama, sekali dalam satuan viewBox (V) dan sekali dalam tinggi amplop (kotak) */}
      <defs>
        {[
          ['depan-amplop-v', 100],
          ['depan-amplop', '100%'],
        ].map(([id, tinggi]) => (
          <linearGradient key={id} id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={tinggi}>
            <stop stopColor="#e9dac1" />
            <stop offset="1" stopColor="#dcc8a8" />
          </linearGradient>
        ))}
      </defs>
      {/* lekuk V ikut melebar bersama amplop; kotak di bawahnya menjaga sudut tetap bulat 6px */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={bentuk} fill="url(#depan-amplop-v)" d={bentukDepan(0)} />
      </svg>
      <rect y="58%" width="100%" height="42%" rx="6" fill="url(#depan-amplop)" />
    </svg>
  );
}

function Amplop({ bukaan: { ref, on, ganti }, rekening }) {
  return (
    <button
      ref={ref}
      id="env"
      aria-label="Buka atau tutup amplop rekening"
      onClick={ganti}
      className="relative mx-auto mt-30 mb-6.5 block h-[210px] w-[min(84vw,360px)] cursor-pointer border-0 bg-transparent p-0 text-inherit perspective-[900px] [font:inherit]"
    >
      <span className="absolute inset-0 rounded-[6px] bg-[#cdb491]" />
      <span
        className={cx(
          'absolute inset-x-4 top-3 z-1 h-48 rounded-[6px] bg-ivory px-3 py-5 [box-shadow:0_6px_14px_-8px_#5e472a88]',
          on
            ? 'transform-[translateY(-84px)] [transition:transform_1.1s_var(--ease-soft)_.55s]'
            : '[transition:transform_1.1s_var(--ease-soft)_.1s]',
        )}
      >
        <img
          className="mx-auto h-7.5 w-auto"
          src="img/bca.svg"
          width="1000"
          height="313"
          alt="BCA"
        />
        <strong
          ref={rekening}
          id="rek"
          className="block font-alegreya text-[length:clamp(29px,8.4vw,34px)]/[1.35] font-bold lining-nums tabular-nums"
        >
          4750181266
        </strong>
        A.N. FAUZAN
      </span>
      <DepanAmplop on={on} />
      <span
        className={cx(
          'absolute inset-x-0 top-0 h-[62%] origin-top [filter:drop-shadow(0_3px_3px_#5e472a44)]',
          on
            ? 'z-0 transform-[rotateX(180deg)] [transition:transform_.7s_ease-in-out,z-index_0s_.35s]'
            : 'z-3 [transition:transform_.7s_ease-in-out_.5s,z-index_0s_.8s]',
        )}
      >
        <i className="absolute inset-0 bg-[#f1e6d3] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      </span>
      <img
        className={cx(
          'absolute top-[91px] right-auto left-1/2 z-4 -ml-8.5 size-17 [filter:drop-shadow(0_3px_3px_#5d401c66)]',
          on
            ? 'transform-[scale(0)_rotate(160deg)] [transition:transform_.5s_var(--ease-spring)]'
            : '[transition:transform_.5s_var(--ease-spring)_.9s]',
        )}
        src="img/segel-kecil.webp"
        alt=""
      />
    </button>
  );
}

function Kado({ bukaan: { ref, on, ganti } }) {
  return (
    <button
      ref={ref}
      id="gift"
      aria-label="Buka kado"
      onClick={ganti}
      className={cx(
        'relative mx-auto mt-0 mb-6.5 block size-[190px] cursor-pointer border-0 bg-transparent p-0',
        !on && 'animate-[wig_3.4s_infinite]',
      )}
    >
      <svg className="size-full overflow-visible" viewBox="0 0 190 190" aria-hidden="true">
        <ellipse cx="98" cy="176" rx="78" ry="8" fill="#43382a22" />
        <path fill="#f7efe2" d="M28 82H162V174H28Z" />
        <path fill="#e3d2b6" d="M118 82H162V174H118Z" />
        <path fill="#a97f4c" d="M84 82H106V174H84Z" />
        <path d="M28 82H162V90H28Z" fill="#43382a22" />
        <g
          className={cx(
            'origin-[14%_90%] [transform-box:fill-box] [transition:transform_.8s_var(--ease-spring)]',
            on && 'transform-[translateY(-30px)_rotate(-17deg)]',
          )}
        >
          <path fill="#fffaf1" d="M20 60H170V84H20Z" />
          <path fill="#ead9bd" d="M120 60H170V84H120Z" />
          <path fill="#b98d58" d="M84 60H106V84H84Z" />
          <path
            fill="none"
            stroke="#b98d58"
            strokeWidth="8"
            strokeLinejoin="round"
            d="M95 58C70 20 40 30 52 48 60 58 80 58 95 58 120 20 150 30 138 48 130 58 110 58 95 58Z"
          />
        </g>
      </svg>
      <img
        className={cx(
          'absolute top-6.5 left-1/2 -ml-11.5 w-23 [transition:.8s_var(--ease-spring)]',
          on
            ? 'transform-[translateY(-14px)_rotate(25deg)] opacity-100'
            : 'transform-[scale(.2)] opacity-0',
        )}
        src="img/rose1.webp"
        alt=""
      />
    </button>
  );
}

/* Amplop rekening dan kado */
export default function TandaKasih({ toast }) {
  const amplop = useBukaan();
  const kado = useBukaan();
  const rekening = useRef(null);
  const alamat = useRef(null);

  return (
    /* jarak tambahan dan bunga kanan bawah yang lebih kecil di layar sedang: supaya daun tidak menyentuh tulisan */
    <Bagian
      id="kasih"
      warna="sand"
      renda="beige"
      atas="bunga"
      bawah="bunga"
      className="max-[820px]:pb-[clamp(190px,52vw,260px)] min-[700px]:max-[1024px]:pt-[225px] min-[820px]:max-[1440px]:pb-[300px]"
    >
      <BungaSudut sudut="tl" jenis="low" />
      <BungaSudut
        sudut="br"
        jenis="corner"
        lebar="w-[min(48vw,380px)] min-[820px]:max-[1440px]:w-[280px]"
      />
      <Isi>
        <Judul>Tanda kasih</Judul>
        <Muncul as="p" className="mx-auto mt-5 mb-0 max-w-[34em] text-balance">
          Kehadiran dan doa-doa Anda sudah merupakan hadiah yang sangat berharga bagi kami. Jika Anda
          ingin memberikan tanda kasih, Anda dapat melakukannya melalui pilihan-pilihan di bawah ini.
          Terima kasih atas kasih sayang dan kebaikan Anda.
        </Muncul>
        <div className="mt-15 grid gap-20 min-[820px]:grid-cols-[1fr_1fr] min-[820px]:items-end">
          <Muncul arah="kiri">
            <Amplop bukaan={amplop} rekening={rekening} />
            <TombolSalin
              sumber={rekening}
              label="Salin nomor rekening"
              kabar="Nomor rekening tersalin"
              toast={toast}
              onGagal={() => amplop.setOn(true)}
            />
          </Muncul>
          <Muncul arah="kanan">
            <Kado bukaan={kado} />
            <h3 className="m-0 mb-1.5 text-[20px]">Alamat pengiriman hadiah</h3>
            <p ref={alamat} id="adr" className="mx-auto mt-0 mb-5.5 max-w-[21em]">
              Jl. Puyuh Timur II, Blok EG3, No. 4, Sektor 5, Bintaro Jaya, Pondok Aren, Kota Tangerang
              Selatan, Banten, 15222
            </p>
            <TombolSalin
              sumber={alamat}
              label="Salin alamat"
              kabar="Alamat tersalin"
              toast={toast}
            />
          </Muncul>
        </div>
      </Isi>
    </Bagian>
  );
}
