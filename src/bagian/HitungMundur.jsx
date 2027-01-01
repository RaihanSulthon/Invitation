import { useEffect, useState } from 'react';
import Bagian, { Isi } from '../komponen/Bagian.jsx';
import Bunga from '../komponen/Bunga.jsx';
import Judul from '../komponen/Judul.jsx';
import Muncul from '../komponen/Muncul.jsx';
import { cx } from '../lib/bantuan.js';
import { gulir } from '../lib/gulir.js';
import { DAY } from '../pengaturan.js';

const lihat = gulir('view');
const sisa = () => (Math.max(0, DAY - Date.now()) / 1000) | 0;
const z = (n) => String(n | 0).padStart(2, '0');

/* Angka yang berputar seperti penghitung mekanis */
function Gulungan({ angka, rapat, className, ...lain }) {
  return (
    <div className={cx('flex justify-center font-italiana font-normal', className)} {...lain}>
      {[...angka].map((d, i) => (
        <div
          key={`${angka.length}-${i}`}
          className={cx('h-[1.3em] overflow-hidden leading-[1.3]', rapat)}
        >
          <span
            className="block [transition:transform_.9s_var(--ease-spring)]"
            style={{ transform: `translateY(-${d * 1.3}em)` }}
          >
            {[...'0123456789'].map((n) => (
              <i key={n} className="block h-[1.3em] text-center not-italic">
                {n}
              </i>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function Satuan({ angka, nama, ...lain }) {
  return (
    <Muncul className="w-[86px]" {...lain}>
      <Gulungan angka={angka} rapat="mx-[-.03em]" className="text-[50px]/[1] tabular-nums" />
      <p className="text-soft">{nama}</p>
    </Muncul>
  );
}

export default function HitungMundur() {
  const [t, setT] = useState(sisa);
  useEffect(() => {
    const id = setInterval(() => setT(sisa()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Bagian ref={lihat} id="hitung" warna="ivory">
      <Isi>
        <Judul>Menghitung hari</Judul>
        <Muncul as="p" className="mt-3 text-balance">
          Counting down the days&hellip;
        </Muncul>
        <div className="relative mx-auto mt-6.5 mb-0 grid aspect-square w-[min(88vw,500px)] place-content-center">
          <Bunga
            jenis="wreath"
            className="inset-0 transform-[rotate(calc(var(--p,0)_*_150deg_-_60deg))]"
          />
          <Gulungan
            angka={z(t / 86400)}
            rapat="mx-[-.06em]"
            className="relative z-2 text-[length:clamp(92px,26vw,150px)]/[1]"
            aria-hidden="true"
          />
          <p className="relative z-2 font-italiana text-[30px]/[1] font-normal text-balance">hari</p>
        </div>
        <div className="mt-8.5 flex justify-center gap-[clamp(14px,5vw,44px)]" aria-hidden="true">
          <Satuan arah="kiri" angka={z((t / 3600) % 24)} nama="jam" />
          <Satuan jeda="0.12s" angka={z((t / 60) % 60)} nama="menit" />
          <Satuan arah="kanan" jeda="0.24s" angka={z(t % 60)} nama="detik" />
        </div>
        <Muncul as="p" className="mt-6.5 text-balance">
          {t ? 'menuju resepsi, Sabtu 30 Januari 2027 pukul 19.00 WIB' : 'Hari bahagia kami telah tiba'}
        </Muncul>
      </Isi>
    </Bagian>
  );
}
