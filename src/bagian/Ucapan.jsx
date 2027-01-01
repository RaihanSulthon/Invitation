import { useState } from 'react';
import Bagian, { Bayangan, Isi } from '../komponen/Bagian.jsx';
import Bunga from '../komponen/Bunga.jsx';
import { Kolom, Pesan } from '../komponen/Isian.jsx';
import Judul from '../komponen/Judul.jsx';
import Muncul from '../komponen/Muncul.jsx';
import TombolKirim from '../komponen/TombolKirim.jsx';

/* Ucapan & doa → pesan WhatsApp */
export default function Ucapan() {
  const [nama, setNama] = useState('');
  const [ucapan, setUcapan] = useState('');
  const [pesan, setPesan] = useState('');

  return (
    <Bagian id="ucap" warna="sand" renda="ivory">
      <Bayangan className="top-15 -left-50" />
      <Isi>
        <Judul>Ucapan & doa</Judul>
        <Muncul
          as="form"
          arah="lipat"
          id="f2"
          noValidate
          onSubmit={(e) => e.preventDefault()}
          className="relative mx-auto mt-26 mb-0 grid max-w-[540px] gap-5 rounded-[4px] bg-beige px-6 pt-14 pb-7 text-left [box-shadow:0_26px_44px_-30px_#6b522faa]"
        >
          <Bunga jenis="mini" className="-top-31 -left-7.5 size-50" />
          <Kolom
            label="Nama"
            id="un"
            autoComplete="name"
            daun="img/bl1.webp"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
          <Kolom
            as="textarea"
            label="Ucapan"
            id="ut"
            rows={4}
            daun="img/bl2.webp"
            value={ucapan}
            onChange={(e) => setUcapan(e.target.value)}
          />
          <TombolKirim
            id="s2"
            teks={`Ucapan & doa untuk Alya & Bayu\n\n${ucapan.trim()}\n\nDari: ${nama.trim()}`}
            wajib={[
              ['un', 'Nama', nama],
              ['ut', 'Ucapan', ucapan],
            ]}
            onPesan={setPesan}
          >
            Kirim ucapan lewat WhatsApp
          </TombolKirim>
          <Pesan>{pesan}</Pesan>
        </Muncul>
      </Isi>
    </Bagian>
  );
}
