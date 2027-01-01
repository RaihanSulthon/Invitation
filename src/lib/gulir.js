/*
  Muncul & hilang mengikuti gulir.

  Semua yang berubah tiap frame ditulis langsung ke elemen (atribut data-* dan variabel CSS),
  bukan lewat state React, supaya menggulir tidak memicu render ulang.
  Fungsi muncul, hidup, dan gulir(...) dipakai sebagai ref: <div ref={muncul}>.
*/
import { calm, clamp } from './bantuan.js';

/* data-go: elemen sudah masuk layar. Baru diamati setelah sampul dibuka. */
let siap = false;
const seen = new Set();
const io = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      if (e.isIntersecting) e.target.setAttribute('data-go', '');
      else if (e.boundingClientRect.top > innerHeight * 0.9) e.target.removeAttribute('data-go');
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);
export const muncul = (el) => {
  seen.add(el);
  if (siap) io.observe(el);
  return () => {
    seen.delete(el);
    io.unobserve(el);
  };
};
export const mulaiAmati = () => {
  if (siap) return;
  siap = true;
  for (const e of seen) io.observe(e);
};

/* data-live: bunga sedang terlihat, jadi ayunannya dijalankan */
const ioHidup = new IntersectionObserver((es) => {
  for (const e of es) e.target.toggleAttribute('data-live', e.isIntersecting);
});
export const hidup = (el) => {
  ioHidup.observe(el);
  return () => ioHidup.unobserve(el);
};

/* panggil f sekali saat elemen terlihat */
export const sekali = (el, threshold, f) => {
  const o = new IntersectionObserver(
    (es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      o.disconnect();
      f();
    },
    { threshold },
  );
  o.observe(el);
  return () => o.disconnect();
};

/* Mesin gulir: tiap elemen terdaftar mendapat --p 0..1 */
const ps = new Set();
const posisi = {
  pin: (b, H) => -b.top / (b.height - H),
  read: (b, H) => (H * 0.72 - b.top) / b.height,
  view: (b, H) => (H - b.top) / (H + b.height),
};
/* diam: nilai tetap bagi yang memilih "kurangi gerakan" */
export const gulir =
  (k, diam = 1) =>
  (e) => {
    const o = { e, k, diam, v: -1 };
    ps.add(o);
    return () => ps.delete(o);
  };

/* progres seluruh halaman: --s 0..1 */
let prog = null;
export const progres = (el) => {
  prog = el;
  return () => (prog = null);
};

export const laju = { vel: 0 };
let last = 0;
export function tick() {
  const H = innerHeight,
    y = scrollY;
  laju.vel += (y - last - laju.vel) * 0.2;
  last = y;
  for (const o of ps) {
    const b = o.e.getBoundingClientRect();
    if (b.bottom < -H || b.top > 2 * H) continue;
    const v = calm ? o.diam : clamp(0, posisi[o.k](b, H), 1);
    if (Math.abs(v - o.v) > 0.0004) {
      o.v = v;
      o.e.style.setProperty('--p', v.toFixed(4));
    }
  }
  prog?.style.setProperty(
    '--s',
    clamp(0, y / (document.documentElement.scrollHeight - H || 1), 1).toFixed(4),
  );
}
