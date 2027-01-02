import { useLayoutEffect, useRef, useState } from 'react';
import Bagian, { Isi } from '../komponen/Bagian.jsx';
import { BungaSudut } from '../komponen/Bunga.jsx';
import { Pin } from '../komponen/Ikon.jsx';
import Judul from '../komponen/Judul.jsx';
import Muncul from '../komponen/Muncul.jsx';
import { TautanLuar } from '../komponen/Tombol.jsx';
import { gulir } from '../lib/gulir.js';

const baca = gulir('read');
const PETA = 'https://maps.app.goo.gl/Hh2kg4vAgJ1q6HUs8';

/* titik daun di sepanjang sulur, 0 = pangkal, 1 = ujung */
const DAUN = [0.08, 0.24, 0.42, 0.6, 0.78, 0.95];

/* Sulur yang tumbuh saat digulir, dengan daun yang menempel di lekuknya.
   Kartu acara (children) berada di atas garisnya, tetapi di bawah daunnya. */
function Sulur({ children }) {
  const svg = useRef(null);
  const garis = useRef(null);
  const [titik, setTitik] = useState([]);

  useLayoutEffect(() => {
    const ukur = () => {
      const P = garis.current,
        L = P.getTotalLength(),
        h = svg.current.getBoundingClientRect().height,
        x = getComputedStyle(svg.current).left;
      setTitik(
        DAUN.map((t) => {
          const q = P.getPointAtLength(L * t);
          return { left: `calc(${x} + ${q.x}px)`, top: -10 + (q.y / 600) * h };
        }),
      );
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(svg.current);
    addEventListener('resize', ukur);
    return () => {
      ro.disconnect();
      removeEventListener('resize', ukur);
    };
  }, []);

  return (
    <>
      <svg
        ref={svg}
        className="absolute -top-2.5 -left-3.5 h-[calc(100%_+_20px)] w-16 overflow-visible min-[860px]:left-[calc(50%_-_32px)]"
        viewBox="0 0 64 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={garis}
          pathLength="1"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="1"
          className="stroke-leaf stroke-[2.4] [stroke-dashoffset:calc(1_-_var(--p,1))]"
          d="M32 0C70 60-10 110 30 170S62 270 32 320-6 420 34 480 50 560 32 600"
        />
      </svg>
      {children}
      {DAUN.map((t, i) => (
        <img
          key={t}
          className="absolute z-2 w-11 -translate-1/2 scale-[clamp(0,(var(--p,1)_-_var(--at))_*_9,1)] rotate-[calc(var(--p,1)_*_200deg)]"
          src={`img/${i % 2 ? 'bl2' : 'bl1'}.webp`}
          alt=""
          style={{ '--at': t, ...titik[i] }}
        />
      ))}
    </>
  );
}

function KartuAcara({ nama, catatan, jam, kalender }) {
  return (
    <Muncul
      as="article"
      arah="lipat"
      className="relative rounded-[4px_60px_4px_60px] bg-ivory px-6.5 pt-8.5 pb-8 [box-shadow:0_24px_44px_-30px_#6b522faa,inset_0_0_0_1.5px_#dcc9ab]"
    >
      <h3 className="m-0 font-imperial text-[length:clamp(44px,12vw,58px)]/[1] font-normal">
        {nama}
      </h3>
      {catatan && <em className="text-soft not-italic">{catatan}</em>}
      <p className="mt-3.5">Sabtu, 30 Januari 2027</p>
      <p className="mt-1 mb-4 font-italiana text-[length:clamp(30px,8vw,40px)]/[1.1] font-normal">
        {jam}
      </p>
      <b className="text-[20px]">Graha Paramita II Bintaro</b>
      <p>
        PPG5+9QG, Pondok Pucung, Pondok Aren, South Tangerang City, Banten 15229, Indonesia
      </p>
      <div className="mt-5.5 flex flex-wrap gap-3">
        <TautanLuar href={PETA}>
          <Pin />
          Lihat lokasi
        </TautanLuar>
        <TautanLuar rupa="garis" href={kalender}>
          Simpan tanggal
        </TautanLuar>
      </div>
    </Muncul>
  );
}

/* Akad nikah dan resepsi. Jam di tautan kalender ditulis dalam UTC (WIB dikurangi 7 jam). */
export default function Acara() {
  return (
    /* di tablet, ruang atas-bawah ditambah supaya daun tidak menyentuh judul dan kartu */
    <Bagian
      id="acara"
      warna="beige"
      renda="sand"
      atas="bunga"
      className="min-[500px]:max-[1024px]:pt-[min(40vw,285px)] min-[500px]:max-[1024px]:pb-[125px]"
    >
      <BungaSudut sudut="tr" jenis="corner" lebar="w-[min(40vw,290px)]" />
      <Isi>
        <Judul>Rangkaian acara</Judul>
        <div
          ref={baca}
          id="path"
          className="relative mt-14 grid gap-11 pl-14.5 text-left min-[860px]:grid-cols-[1fr_1fr] min-[860px]:gap-x-30 min-[860px]:pl-0"
        >
          <Sulur>
            <KartuAcara
              nama="Akad nikah"
              catatan="Hanya dihadiri oleh keluarga"
              jam="15.00 – 17.00 WIB"
              kalender="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad%20Nikah%20Alya%20%26%20Bayu&dates=20270130T080000Z/20270130T100000Z&location=Graha%20Paramita%20II%20Bintaro"
            />
            <KartuAcara
              nama="Resepsi"
              jam="19.00 – 21.00 WIB"
              kalender="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi%20Pernikahan%20Alya%20%26%20Bayu&dates=20270130T120000Z/20270130T140000Z&location=Graha%20Paramita%20II%20Bintaro"
            />
          </Sulur>
        </div>
      </Isi>
    </Bagian>
  );
}
