import { cx } from '../lib/bantuan.js';
import Muncul from './Muncul.jsx';

const KOLOM =
  "relative data-bad:animate-[shake_.45s] group/kolom after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:transform-[scaleX(0)] after:bg-honey after:content-[''] after:[transition:transform_.6s_var(--ease-soft)] focus-within:after:transform-none";
const KOTAK =
  'mt-1 min-h-[50px] w-full resize-y appearance-none rounded-none border-0 border-b-[1.5px] border-[#b9a27e] px-0.5 py-[11px] font-alegreya text-[19px]/[1.4] font-normal text-ink outline-none';

/*
  Satu isian berlabel. as: input, textarea, atau select.
  daun: gambar yang mekar saat kolom dipilih atau sudah terisi
  arah: muncul saat digulir (lihat Muncul.jsx)
*/
export function Kolom({ as: Tag = 'input', label, daun, arah, sembunyi, id, value, ...sisa }) {
  const Bungkus = arah ? Muncul : 'div';
  return (
    <Bungkus
      {...(arah && { arah })}
      className={KOLOM}
      style={sembunyi ? { display: 'none' } : undefined}
    >
      <label className="p-0 font-medium" htmlFor={id}>
        {label}
      </label>
      <Tag
        id={id}
        value={value}
        className={cx(KOTAK, Tag === 'select' ? 'panah-pilihan' : 'bg-transparent')}
        {...sisa}
      />
      {daun && (
        <img
          className={cx(
            'pointer-events-none absolute right-7 bottom-1.5 w-[38px] [transition:transform_.7s_var(--ease-spring)]',
            !value.trim() &&
              'transform-[scale(0)_rotate(-160deg)] group-focus-within/kolom:transform-none',
          )}
          src={daun}
          alt=""
        />
      )}
    </Bungkus>
  );
}

/* Pilihan berbentuk kapsul. pilihan: [id, nilai, teks] */
export function Pilihan({ judul, arah, nama, pilihan, value, onPilih, sembunyi, ...sisa }) {
  return (
    <Muncul
      as="fieldset"
      arah={arah}
      className="m-0 border-0 p-0"
      style={sembunyi ? { display: 'none' } : undefined}
      {...sisa}
    >
      <legend className="p-0 font-medium">{judul}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2.5">
        {pilihan.map(([id, nilai, teks]) => (
          <label key={id} className="relative cursor-pointer p-0 font-medium">
            <input
              type="radio"
              className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
              name={nama}
              id={id}
              value={nilai}
              checked={value === nilai}
              onChange={(e) => onPilih(nilai, e)}
            />
            <span className="flex min-h-[46px] items-center rounded-[99px] px-5 py-2 [box-shadow:inset_0_0_0_1.5px_#b9a27e] [transition:.35s_var(--ease-spring)] peer-checked:transform-[scale(1.05)] peer-checked:bg-ink peer-checked:text-ivory peer-checked:[box-shadow:none] peer-focus-visible:[outline:3px_solid_var(--color-honey)] peer-focus-visible:[outline-offset:2px]">
              {teks}
            </span>
          </label>
        ))}
      </div>
    </Muncul>
  );
}

export function Pesan({ children }) {
  return (
    <p className="min-h-[1.6em] text-center font-medium" role="status">
      {children}
    </p>
  );
}
