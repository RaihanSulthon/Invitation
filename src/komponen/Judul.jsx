import { Fragment } from 'react';
import { muncul } from '../lib/gulir.js';

const HURUF =
  'inline-block whitespace-pre opacity-0 transform-[translateY(.7em)_rotate(9deg)] [transition:opacity_.6s_calc(var(--i)*38ms),transform_.9s_var(--ease-spring)_calc(var(--i)*38ms)] group-data-go/judul:opacity-100 group-data-go/judul:transform-none';

/* Judul bagian: muncul huruf demi huruf */
export default function Judul({ children: teks }) {
  let i = 0;
  return (
    <h2
      ref={muncul}
      aria-label={teks}
      className="group/judul m-0 font-italiana text-[length:clamp(36px,9vw,56px)]/[1.08] font-normal text-balance"
    >
      {teks.split(' ').map((kata, k) => (
        <Fragment key={k}>
          {k > 0 && ' '}
          <b className="font-normal whitespace-nowrap" aria-hidden="true">
            {[...kata].map((c, n) => (
              <span key={n} className={HURUF} style={{ '--i': i++ }}>
                {c}
              </span>
            ))}
          </b>
        </Fragment>
      ))}
    </h2>
  );
}
