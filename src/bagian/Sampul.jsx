import { useEffect, useRef, useState } from 'react';
import { BungaSudut } from '../komponen/Bunga.jsx';
import { cx } from '../lib/bantuan.js';
import { burst } from '../lib/kelopak.js';

const PINTU =
  'absolute inset-y-0 w-[50.1%] overflow-hidden bg-beige backface-hidden [transition:transform_2.1s_cubic-bezier(.65,0,.25,1)_.9s]';
const PANEL =
  'absolute inset-4.5 border-[1.5px] border-[#d6c3a5] [box-shadow:1px_1px_0_#fff,inset_1px_1px_0_#fff]';
const BELAHAN =
  'origin-center [transform-box:fill-box] [transition:transform_.85s_cubic-bezier(.3,0,.75,.7),opacity_.35s_.5s]';
const LENGKUNG = 'M52 74C18 76 0 44 16 25 24 17.5 34 23 30 31 26 38 14 31 17 20 20 11 34 8 51 12';
const GORESAN = 'animate-[gores_.9s_ease-in-out_1.1s_backwards]';

/* Sampul: pintu ganda, kartu, segel */
export default function Sampul({ onBuka, onMasuk }) {
  const [dibuka, setDibuka] = useState(false);
  const [selesai, setSelesai] = useState(false);
  const kartu = useRef(null);
  const segel = useRef(null);

  const buka = () => {
    if (dibuka) return;
    // selesaikan dulu animasi masuk kartu, supaya animasi keluarnya selalu jalan
    kartu.current.getAnimations().forEach((a) => a.finish());
    void kartu.current.offsetWidth;
    setDibuka(true);
    const b = segel.current.getBoundingClientRect();
    burst(b.x + b.width / 2, b.y + b.height / 2, 46);
    onBuka();
  };

  useEffect(() => {
    if (!dibuka) return;
    const a = setTimeout(onMasuk, 1100),
      b = setTimeout(() => setSelesai(true), 3200);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [dibuka, onMasuk]);

  if (selesai) return null;
  return (
    <div
      id="cover"
      className={cx(
        'fixed inset-0 z-50 perspective-[1500px] [transition:visibility_0s_3s]',
        dibuka && 'pointer-events-none invisible',
      )}
    >
      <div
        className={cx(
          PINTU,
          'left-0 origin-left [box-shadow:inset_-1px_0_0_#cbb798,inset_-34px_0_50px_-30px_#a98c6455]',
          dibuka && 'transform-[rotateY(-112deg)]',
        )}
      >
        <div className={cx(PANEL, 'right-0 rounded-tl-[180px] border-r-0')} />
        <BungaSudut mekar lapis="z-1" sudut="tl" jenis="corner" lebar="w-[min(56vw,400px)]" />
        <BungaSudut mekar lapis="z-1" sudut="bl" jenis="low" lebar="w-[min(56vw,400px)]" />
      </div>
      <div
        className={cx(
          PINTU,
          'right-0 origin-right [box-shadow:inset_1px_0_0_#fff,inset_34px_0_50px_-30px_#a98c6433]',
          dibuka && 'transform-[rotateY(112deg)]',
        )}
      >
        <div className={cx(PANEL, 'left-0 rounded-tr-[180px] border-l-0')} />
        <BungaSudut mekar lapis="z-1" sudut="tr" jenis="low" lebar="w-[min(56vw,400px)]" />
        <BungaSudut mekar lapis="z-1" sudut="br" jenis="corner" lebar="w-[min(56vw,400px)]" />
      </div>

      {/* naik 40px: di bawah kartu ada segel, panah, dan petunjuk.
          cardin memakai backwards, bukan both, agar tidak mengunci kartu saat animasi buka */}
      <div
        ref={kartu}
        onClick={buka}
        className={cx(
          'absolute top-[calc(50%_-_40px)] left-1/2 z-5 ml-[calc(min(82vw,370px)_/_-2)] w-[min(82vw,370px)] -translate-y-1/2 animate-[cardin_1.4s_var(--ease-soft)_backwards] rounded-[200px_200px_10px_10px] bg-ivory px-5.5 pt-11.5 pb-21 text-center [box-shadow:0_1px_0_#fff,0_26px_50px_-22px_#6b522f99,inset_0_0_0_9px_var(--color-ivory),inset_0_0_0_10px_#dcc9ab] [transition:transform_1.1s_cubic-bezier(.6,-.3,.7,.4)_.6s,opacity_.5s_1.2s]',
          dibuka && 'transform-[translateY(-120vh)_rotate(5deg)] opacity-0',
        )}
      >
        <p>The wedding of</p>
        <p className="font-imperial text-[length:clamp(58px,17vw,76px)]/[.86] font-normal [word-spacing:.16em]">
          Alya<i className="block text-[.55em]/[1.1] text-honey not-italic">&amp;</i>Bayu
        </p>
        <p className="mt-3.5">Sabtu, 30 Januari 2027</p>
        <button
          ref={segel}
          id="open"
          aria-label="Buka undangan"
          className="absolute -bottom-[63px] left-1/2 -ml-[63px] size-[126px] cursor-pointer border-0 bg-transparent p-0 [transition:transform_.5s_var(--ease-spring)]"
        >
          <svg
            viewBox="0 0 104 104"
            className={cx(
              'size-full animate-[beat_2.4s_ease-in-out_infinite] overflow-visible [filter:drop-shadow(0_6px_7px_#5d401c80)]',
            )}
            style={dibuka ? { animationPlayState: 'paused' } : undefined}
          >
            <defs>
              <image id="wax" href="img/segel.webp" width="104" height="104" />
              <clipPath id="ha">
                <path d="M0 0H56L48 26 57 50 46 74 53 104H0Z" />
              </clipPath>
              <clipPath id="hb">
                <path d="M104 0H56L48 26 57 50 46 74 53 104H104Z" />
              </clipPath>
            </defs>
            <g
              className={cx(
                BELAHAN,
                dibuka && 'transform-[translate(-46px,60px)_rotate(-60deg)] opacity-0',
              )}
            >
              <use href="#wax" clipPath="url(#ha)" />
            </g>
            <g
              className={cx(
                BELAHAN,
                dibuka && 'transform-[translate(46px,70px)_rotate(70deg)] opacity-0',
              )}
            >
              <use href="#wax" clipPath="url(#hb)" />
            </g>
            {/* segel utuh menutupi garis retak, hilang saat dibuka */}
            <use className={cx(dibuka && 'invisible')} href="#wax" />
          </svg>
        </button>
        <p
          className={cx(
            'absolute inset-x-0 top-[calc(100%_+_79px)] cursor-pointer font-medium [transition:opacity_.25s]',
            dibuka && 'opacity-0',
          )}
        >
          {/* panah goresan pena: ditulis sekali, lalu bergerak pelan ke arah segel */}
          <svg
            viewBox="0 0 58 70"
            aria-hidden="true"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute right-[calc(50%_+_51px)] bottom-6.5 h-[75px] w-[62px] animate-[tunjuk_1.5s_ease-in-out_2.4s_infinite] overflow-visible stroke-[#8a6434] stroke-[2.3]"
          >
            <path
              pathLength="1"
              strokeDasharray="1"
              className={cx(GORESAN, 'stroke-beige stroke-7')}
              d={LENGKUNG}
            />
            <path pathLength="1" strokeDasharray="1" className={GORESAN} d={LENGKUNG} />
            <path
              pathLength="1"
              strokeDasharray="1"
              className="animate-[gores_.35s_ease-out_1.95s_backwards]"
              d="M42 2.500C45 7.500 48 10.500 53 12.300 48.500 14.500 44.500 17.500 42 22"
            />
          </svg>
          <span className="relative inline-block rounded-[99px] bg-ivory px-6 py-[7px] whitespace-nowrap [box-shadow:0_0_0_1px_#dcc9ab,0_8px_18px_-10px_#6b522f99]">
            Ketuk di sini
          </span>
        </p>
      </div>
    </div>
  );
}
