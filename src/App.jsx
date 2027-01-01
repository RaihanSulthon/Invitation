import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Acara from './bagian/Acara.jsx';
import Ayat from './bagian/Ayat.jsx';
import Galeri from './bagian/Galeri.jsx';
import Gapura from './bagian/Gapura.jsx';
import HitungMundur from './bagian/HitungMundur.jsx';
import Mempelai from './bagian/Mempelai.jsx';
import Penutup from './bagian/Penutup.jsx';
import Rsvp from './bagian/Rsvp.jsx';
import Sampul from './bagian/Sampul.jsx';
import TandaKasih from './bagian/TandaKasih.jsx';
import { Kelopak, Progres, Toast, TombolMusik, useToast } from './bagian/Tetap.jsx';
import Ucapan from './bagian/Ucapan.jsx';
import { mulaiAmati, tick } from './lib/gulir.js';
import { fall } from './lib/kelopak.js';
import { ikutiTab, sound } from './lib/musik.js';

export default function App() {
  const [tertutup, setTertutup] = useState(true);
  const [musik, setMusik] = useState(false);
  const [kabar, toast] = useToast();

  /* selama sampul tertutup, halaman di belakangnya tidak bisa digulir */
  useLayoutEffect(() => {
    for (const k of ['h-svh', 'overflow-hidden']) document.body.classList.toggle(k, tertutup);
    if (tertutup) scrollTo(0, 0);
  }, [tertutup]);

  /* satu putaran untuk mesin gulir dan kelopak */
  useEffect(() => {
    let id;
    (function loop() {
      tick();
      fall();
      id = requestAnimationFrame(loop);
    })();
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(ikutiTab, []);

  const bunyikan = async (on) => setMusik(await sound(on));
  const masuk = useCallback(() => {
    setTertutup(false);
    mulaiAmati();
  }, []);

  return (
    <>
      <Sampul onBuka={() => bunyikan(true)} onMasuk={masuk} />
      <main>
        <Gapura />
        <HitungMundur />
        <Ayat />
        <Mempelai />
        <Galeri />
        <Acara />
        <Rsvp />
        <Ucapan />
        <TandaKasih toast={toast} />
        <Penutup />
      </main>
      <Progres tersembunyi={tertutup} />
      <TombolMusik tersembunyi={tertutup} menyala={musik} onClick={() => bunyikan(!musik)} />
      <Toast {...kabar} />
      <Kelopak />
    </>
  );
}
