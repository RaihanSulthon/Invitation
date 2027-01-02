import { Fragment, useEffect, useRef, useState } from 'react';
import Bagian, { Bayangan, Isi } from '../komponen/Bagian.jsx';
import { BungaSudut } from '../komponen/Bunga.jsx';
import { sekali } from '../lib/gulir.js';

const AYAT =
  'Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.'.split(
    ' ',
  );
/* kata muncul bergantian begitu bagian ini terlihat, total sekitar 2,5 detik (bersama nama surat, lihat pena-ayat di index.css) */
const KATA =
  'inline-block opacity-0 transform-[translateY(.35em)] group-data-baca/ayat:opacity-100 group-data-baca/ayat:transform-none group-data-baca/ayat:[transition:opacity_.6s_ease-out_calc(var(--i)_/_var(--n)_*_1.4s),transform_.6s_var(--ease-soft)_calc(var(--i)_/_var(--n)_*_1.4s)]';

/* Ayat Ar-Rum 21: diputar sekali saat bagiannya terlihat, tidak perlu terus digulir */
export default function Ayat() {
  const [baca, setBaca] = useState(false);
  const kutipan = useRef(null);
  useEffect(() => sekali(kutipan.current, 0.4, () => setBaca(true)), []);

  return (
    <Bagian
      id="ayat"
      warna="beige"
      renda="ivory"
      atas="nol"
      bawah="nol"
      sisi="p-0"
      className="group/ayat"
      data-baca={baca ? '' : undefined}
    >
      {/* di bawah 1200px tulisan selebar layar, jadi jarak atas-bawahnya mengikuti tinggi bunga di sudut */}
      <div className="relative grid min-h-svh place-items-center px-6.5 py-22.5 max-[1200px]:pt-[min(39vw,300px)] max-[1200px]:pb-[min(34vw,180px)]">
        <Bayangan className="-top-15 -left-35" />
        <BungaSudut sudut="tr" jenis="low" />
        <BungaSudut sudut="bl" jenis="low" />
        <Isi>
          <blockquote
            ref={kutipan}
            className="m-0 max-w-[21em] font-italiana text-[length:clamp(25px,6.4vw,38px)]/[1.36] font-normal text-pretty"
            style={{ '--n': AYAT.length }}
          >
            {AYAT.map((w, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                <span className={KATA} style={{ '--i': i }}>
                  {w}
                </span>
              </Fragment>
            ))}
          </blockquote>
          <cite className="pena-ayat mt-5.5 block pt-[.12em] pb-[.22em] font-imperial text-[length:clamp(44px,12vw,60px)]/[1.1] font-normal not-italic">
            Ar-Rum: 21
          </cite>
        </Isi>
      </div>
    </Bagian>
  );
}
