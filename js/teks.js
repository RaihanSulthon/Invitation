/* Judul per huruf, ayat per kata */
for (const h of $$('h2')) {
  const t = h.textContent.trim().replace(/\s+/g, ' ');
  h.setAttribute('aria-label', t);
  let i = 0;
  h.innerHTML = t
    .split(' ')
    .map(
      (w) =>
        `<b style="font-weight:400;white-space:nowrap" aria-hidden="true">${[...w].map((c) => `<span style="--i:${i++}">${c === '&' ? '&amp;' : c}</span>`).join('')}</b>`,
    )
    .join(' ');
}
const V = $('#verse');
V.innerHTML = V.textContent.trim().split(/\s+/)
  .map((w, i) => `<span style="--i:${i}">${w}</span>`)
  .join(' ');
V.style.setProperty('--n', V.children.length);
$('#path').insertAdjacentHTML(
  'beforeend',
  [0.08, 0.24, 0.42, 0.6, 0.78, 0.95]
    .map((t, i) => `<img src="img/${i % 2 ? 'bl2' : 'bl1'}.webp" alt="" style="--at:${t}" data-at="${t}">`)
    .join(''),
);
