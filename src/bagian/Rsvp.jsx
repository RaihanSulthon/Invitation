import { useState } from 'react';
import Bagian, { Isi } from '../komponen/Bagian.jsx';
import { BungaSudut } from '../komponen/Bunga.jsx';
import { Kolom, Pesan, Pilihan } from '../komponen/Isian.jsx';
import Judul from '../komponen/Judul.jsx';
import TombolKirim from '../komponen/TombolKirim.jsx';
import { burst } from '../lib/kelopak.js';

/* Konfirmasi kehadiran → pesan WhatsApp */
export default function Rsvp() {
  const [nama, setNama] = useState('');
  const [hp, setHp] = useState('');
  const [tamu, setTamu] = useState('1');
  const [kehadiran, setKehadiran] = useState('Hadir');
  const [acara, setAcara] = useState('Resepsi');
  const [pesan, setPesan] = useState('');
  const hadir = kehadiran === 'Hadir';

  const teks =
    `Assalamu'alaikum, konfirmasi kehadiran pernikahan Alya & Bayu.\n\nNama: ${nama.trim()}\n${hp.trim() ? `No. HP: ${hp.trim()}\n` : ''}Kehadiran: ${kehadiran}` +
    (hadir ? `\nJumlah tamu: ${tamu}\nAcara: ${acara}` : '');

  const pilihKehadiran = (nilai, e) => {
    setKehadiran(nilai);
    if (nilai !== 'Hadir') return;
    const b = e.target.parentNode.getBoundingClientRect();
    burst(b.x + b.width / 2, b.y, 24);
  };

  return (
    /* di tablet, ruang atas-bawah ditambah supaya daun tidak menyentuh judul dan tombol */
    <Bagian
      id="rsvp"
      warna="ivory"
      renda="sand"
      atas="bunga"
      bawah="bunga"
      className="min-[500px]:max-[1024px]:pt-[min(40vw,295px)] min-[500px]:max-[1024px]:pb-[275px]"
    >
      <BungaSudut sudut="br" jenis="low" />
      <BungaSudut sudut="tl" jenis="low" />
      <Isi>
        <Judul>Konfirmasi kehadiran</Judul>
        <form
          id="f1"
          noValidate
          onSubmit={(e) => e.preventDefault()}
          className="relative mx-auto mt-11 mb-0 grid max-w-[540px] gap-5 text-left"
        >
          <Kolom
            arah="kiri"
            label="Nama"
            id="rn"
            name="nama"
            autoComplete="name"
            daun="img/bl1.webp"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
          <Kolom
            arah="kanan"
            label="Nomor handphone"
            id="rp"
            name="hp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+62"
            daun="img/bl2.webp"
            value={hp}
            onChange={(e) => setHp(e.target.value)}
          />
          <Kolom
            as="select"
            arah="kiri"
            label="Jumlah tamu"
            id="rj"
            sembunyi={!hadir}
            value={tamu}
            onChange={(e) => setTamu(e.target.value)}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </Kolom>
          <Pilihan
            judul="Kehadiran"
            arah="kanan"
            nama="h"
            pilihan={[
              ['h1', 'Hadir', 'Hadir'],
              ['h2', 'Berhalangan hadir', 'Berhalangan hadir'],
            ]}
            value={kehadiran}
            onPilih={pilihKehadiran}
          />
          <Pilihan
            id="evs"
            judul="Pilih acara"
            arah="kiri"
            nama="e"
            pilihan={[
              ['e1', 'Resepsi', 'Resepsi'],
              ['e2', 'Akad nikah', 'Akad nikah (keluarga)'],
              ['e3', 'Akad nikah dan resepsi', 'Keduanya'],
            ]}
            sembunyi={!hadir}
            value={acara}
            onPilih={setAcara}
          />
          <TombolKirim
            id="s1"
            arah="besar"
            teks={teks}
            wajib={[['rn', 'Nama', nama]]}
            onPesan={setPesan}
          >
            Kirim lewat WhatsApp
          </TombolKirim>
          <Pesan>{pesan}</Pesan>
        </form>
      </Isi>
    </Bagian>
  );
}
