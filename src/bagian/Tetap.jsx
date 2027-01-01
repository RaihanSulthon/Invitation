/* Elemen yang selalu di layar: progres, musik, notifikasi, kelopak */
import { useCallback, useEffect, useRef, useState } from 'react';
import { cx } from '../lib/bantuan.js';
import { progres } from '../lib/gulir.js';
import { mulaiKelopak } from '../lib/kelopak.js';

export function Progres({ tersembunyi }) {
  return (
    <div
      ref={progres}
      id="prog"
      aria-hidden="true"
      className={cx(
        'fixed top-[14svh] right-[9px] z-30 h-[60svh] w-0.5 rounded-[2px] bg-[#a97f4c44]',
        tersembunyi && 'invisible',
      )}
    >
      <i className="absolute inset-0 origin-top-left transform-[scaleY(var(--s,0))] bg-honey" />
      <img
        className="absolute top-[calc(var(--s,0)_*_100%)] left-px w-7.5 max-w-none -translate-1/2 rotate-[calc(var(--s,0)_*_1080deg)]"
        src="img/bl1.webp"
        alt=""
      />
    </div>
  );
}

const BATANG = [
  'animate-[eq_.9s_ease-in-out_infinite_alternate]',
  'animate-[eq_.9s_ease-in-out_-.5s_infinite_alternate]',
  'animate-[eq_.9s_ease-in-out_-.2s_infinite_alternate]',
];
export function TombolMusik({ tersembunyi, menyala, onClick }) {
  return (
    <button
      id="snd"
      aria-label="Musik"
      aria-pressed={menyala}
      onClick={onClick}
      className={cx(
        'fixed right-3.5 bottom-[calc(16px_+_env(safe-area-inset-bottom,0px))] z-30 flex size-[50px] cursor-pointer items-center justify-center gap-[3px] rounded-[50%] border-0 bg-ivory [box-shadow:0_8px_22px_-8px_#43382a99,inset_0_0_0_1.5px_#cdb68f] [transition:transform_.4s_var(--ease-spring)] active:transform-[scale(.85)]',
        tersembunyi && 'invisible',
      )}
    >
      {BATANG.map((gerak) => (
        <i
          key={gerak}
          className={cx('h-5 w-[3px] transform-[scaleY(.2)] rounded-[3px] bg-ink', menyala && gerak)}
        />
      ))}
    </button>
  );
}

export function useToast() {
  const [teks, setTeks] = useState('');
  const [on, setOn] = useState(false);
  const tt = useRef(0);
  const toast = useCallback((t) => {
    setTeks(t);
    setOn(true);
    clearTimeout(tt.current);
    tt.current = setTimeout(() => setOn(false), 2400);
  }, []);
  return [{ teks, on }, toast];
}
export function Toast({ teks, on }) {
  return (
    <div
      id="toast"
      role="status"
      className={cx(
        'pointer-events-none fixed bottom-21 left-1/2 z-45 max-w-[86vw] -translate-x-1/2 rounded-[99px] bg-ink px-5.5 py-3 text-center text-ivory [transition:.55s_var(--ease-spring)]',
        on ? 'opacity-100' : 'transform-[translateY(140px)_scale(.7)] opacity-0',
      )}
    >
      {teks}
    </div>
  );
}

export function Kelopak() {
  return (
    <canvas
      ref={mulaiKelopak}
      id="petals"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 size-full"
    />
  );
}
