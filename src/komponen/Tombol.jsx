import { useRef, useState } from 'react';
import { calm, cx } from '../lib/bantuan.js';
import { burst } from '../lib/kelopak.js';
import { muncul } from '../lib/gulir.js';
import { kelasMuncul } from './Muncul.jsx';

const DASAR =
  'relative inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[99px] border-0 font-alegreya text-[18px]/[1.2] font-medium no-underline';
const GERAK =
  '[transition:transform_.35s_var(--ease-spring),background_.3s,box-shadow_.3s] hover:transform-[translateY(-3px)] active:transform-[scale(.95)]';
const RUPA = {
  penuh:
    'bg-ink text-ivory [box-shadow:0_8px_20px_-10px_#43382a99] hover:[box-shadow:0_14px_26px_-12px_#43382abb]',
  garis:
    'bg-transparent text-ink [box-shadow:inset_0_0_0_1.5px_var(--color-ink)] hover:bg-ink hover:text-ivory',
  selesai:
    'bg-leaf text-ivory [box-shadow:0_8px_20px_-10px_#43382a99] hover:[box-shadow:0_14px_26px_-12px_#43382abb]',
};
const UKURAN = { biasa: 'px-6.5 py-2.5', ikon: 'w-13 p-0' };

/*
  Tombol dengan riak dan semburan kelopak. Menjadi tautan bila diberi href.
  arah: muncul saat digulir (lihat Muncul.jsx); geraknya menggantikan gerak tombol biasa
*/
export default function Tombol({
  rupa = 'penuh',
  ukuran = 'biasa',
  arah,
  className,
  children,
  onClick,
  ...sisa
}) {
  const [riak, setRiak] = useState([]);
  const nomor = useRef(0);
  const Tag = sisa.href ? 'a' : 'button';

  const tekan = (e) => {
    if (calm) return;
    const q = e.currentTarget.getBoundingClientRect(),
      r = { id: nomor.current++, left: e.clientX - q.x, top: e.clientY - q.y };
    setRiak((s) => [...s, r]);
    setTimeout(() => setRiak((s) => s.filter((x) => x !== r)), 700);
  };
  const klik = (e) => {
    onClick?.(e);
    if (e.clientX) burst(e.clientX, e.clientY, 9);
  };

  return (
    <Tag
      ref={arah && muncul}
      className={cx(DASAR, arah ? kelasMuncul(arah) : GERAK, RUPA[rupa], UKURAN[ukuran], className)}
      onPointerDown={tekan}
      onClick={klik}
      {...sisa}
    >
      {children}
      {riak.map(({ id, left, top }) => (
        <i
          key={id}
          className="pointer-events-none absolute size-5 transform-[translate(-50%,-50%)_scale(0)] animate-[rip_.7s_ease-out_forwards] rounded-[50%] bg-[#fff] opacity-40"
          style={{ left, top }}
        />
      ))}
    </Tag>
  );
}

export function TautanLuar(props) {
  return <Tombol target="_blank" rel="noopener" {...props} />;
}
