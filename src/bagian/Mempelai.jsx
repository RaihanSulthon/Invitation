import Bagian, { Isi } from '../komponen/Bagian.jsx';
import Bunga from '../komponen/Bunga.jsx';
import Judul from '../komponen/Judul.jsx';
import Muncul from '../komponen/Muncul.jsx';
import { cx } from '../lib/bantuan.js';
import { gulir, muncul } from '../lib/gulir.js';

const lihat = gulir('view');
const bingkai = (el) => {
  const a = muncul(el),
    b = lihat(el);
  return () => {
    a();
    b();
  };
};

/* tirai di depan foto, tersibak saat bingkainya terlihat */
const TIRAI =
  "before:absolute before:inset-y-0 before:left-0 before:z-2 before:w-[50.5%] before:origin-top-left before:content-[''] before:[background:repeating-linear-gradient(90deg,#f6eee1_0_9px,#e6d7bf_15px,#f6eee1_23px)] before:[transition:transform_1.7s_cubic-bezier(.7,0,.2,1)_.25s] group-data-go/bingkai:before:transform-[scaleX(0)_skewY(8deg)] " +
  "after:absolute after:inset-y-0 after:right-0 after:z-2 after:w-[50.5%] after:origin-top-right after:content-[''] after:[background:repeating-linear-gradient(90deg,#f6eee1_0_9px,#e6d7bf_15px,#f6eee1_23px)] after:[transition:transform_1.7s_cubic-bezier(.7,0,.2,1)_.25s] group-data-go/bingkai:after:transform-[scaleX(0)_skewY(8deg)]";

function Profil({ foto, alt, posisi, peran, nama, anak, ayah, ibu, balik }) {
  return (
    <div
      className={cx(
        'grid items-center gap-8.5 max-[820px]:gap-[clamp(50px,12.5vw,64px)] min-[820px]:grid-cols-[1fr_1fr]',
        balik ? 'mt-27.5' : 'mt-16',
      )}
    >
      <div
        ref={bingkai}
        className={cx(
          "group/bingkai relative m-auto aspect-[4/5] w-[min(76vw,380px)] before:absolute before:-inset-[13px] before:rounded-[999px_999px_14px_14px] before:border-[1.5px] before:border-[#cdb68f] before:content-['']",
          balik && 'min-[820px]:order-2',
        )}
      >
        <div
          className={cx(
            'absolute inset-0 overflow-hidden rounded-[999px_999px_6px_6px] bg-sand',
            TIRAI,
          )}
        >
          <img
            className="h-[118%] w-full transform-[translateY(calc(var(--p,0.5)_*_-15%))_scale(1.04)] object-cover"
            src={foto}
            alt={alt}
            style={{ objectPosition: posisi }}
          />
        </div>
        <Bunga
          jenis="bouq"
          lapis="z-4"
          className={cx(
            'bottom-[-17%] aspect-square w-[64%]',
            balik ? 'right-[-20%] transform-[scaleX(-1)]' : 'left-[-20%]',
          )}
        />
      </div>
      <div>
        <Muncul as="p" className="text-[19px]">
          {peran}
        </Muncul>
        <h3
          ref={muncul}
          className="pena m-0 pt-[.12em] pb-[.22em] font-imperial text-[length:clamp(47px,13vw,68px)]/[.95] font-normal [word-spacing:.16em]"
        >
          {nama}
        </h3>
        <Muncul as="p" jeda="0.25s" className="mt-2.5 text-[19px]">
          {anak} dari
          <br />
          <b>{ayah}</b>
          <br />
          &amp; <b>{ibu}</b>
        </Muncul>
      </div>
    </div>
  );
}

/* Profil mempelai */
export default function Mempelai() {
  return (
    <Bagian id="mempelai" warna="ivory" renda="beige">
      <Isi>
        <Judul>Kedua Mempelai</Judul>
        <Profil
          foto="img/bride.jpg"
          alt="Foto Alya"
          posisi="58% 50%"
          peran="The bride"
          nama="Alya Nabila Nur Fadiah"
          anak="Putri"
          ayah="Bapak Fauzan"
          ibu="Ibu Endang Tri Siswanti Handayani"
        />
        <Profil
          balik
          foto="img/groom.jpg"
          alt="Foto Bayu"
          posisi="62% 50%"
          peran="The groom"
          nama="Bayu Septialdy Naratama Putra"
          anak="Putra"
          ayah="Bapak Rd. Moh. Aif Ernalaga"
          ibu="Ibu Yuliana Tresnawati"
        />
      </Isi>
    </Bagian>
  );
}
