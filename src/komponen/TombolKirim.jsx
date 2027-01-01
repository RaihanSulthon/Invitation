import { ulangi } from '../lib/bantuan.js';
import { WA } from '../pengaturan.js';
import { TautanLuar } from './Tombol.jsx';

/*
  Tombol kirim lewat WhatsApp.
  wajib: [id, label, nilai] yang harus terisi; yang kosong digoyang dan difokuskan
*/
export default function TombolKirim({ teks, wajib, onPesan, ...sisa }) {
  const kirim = (e) => {
    const kurang = wajib.find(([, , nilai]) => !nilai.trim());
    if (kurang) {
      e.preventDefault();
      const el = document.getElementById(kurang[0]);
      ulangi(el.parentNode, 'data-bad');
      el.focus();
      onPesan(`${kurang[1]} belum diisi.`);
      return;
    }
    ulangi(e.currentTarget, 'data-fly');
    onPesan(
      WA
        ? 'Pesan sudah siap di WhatsApp. Tinggal tekan kirim.'
        : 'Pesan sudah siap di WhatsApp. Pilih kontak mempelai atau keluarga, lalu tekan kirim.',
    );
  };
  return (
    <TautanLuar
      href={`https://wa.me/${WA}?text=${encodeURIComponent(teks)}`}
      onClick={kirim}
      className="data-fly:animate-[fly_1.1s_var(--ease-soft)]"
      {...sisa}
    />
  );
}
