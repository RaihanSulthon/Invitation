export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const clamp = (a, b, c) => Math.min(c, Math.max(a, b));

/* gabungkan nama kelas, lewati yang kosong */
export const cx = (...k) => k.filter(Boolean).join(' ');

/* jalankan f setelah browser sempat menggambar keadaan sekarang */
export const nanti = (f) => requestAnimationFrame(() => requestAnimationFrame(f));

/* pasang atribut penanda dari awal supaya animasinya selalu mulai ulang */
export const ulangi = (el, atribut) => {
  el.removeAttribute(atribut);
  void el.offsetWidth;
  el.setAttribute(atribut, '');
};
