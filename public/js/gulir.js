/* Muncul & hilang mengikuti gulir */
let ready = false;
const seen = [...$$('.r,h2,.pen,.arch'), ...$$('main .fl')];
const io = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      if (e.isIntersecting) e.target.classList.add('go');
      else if (e.boundingClientRect.top > innerHeight * 0.9) e.target.classList.remove('go');
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);
const watch = () => {
  if (!ready) {
    ready = true;
    for (const e of seen) io.observe(e);
  }
};

const io3 = new IntersectionObserver((es) => {
  for (const e of es) e.target.classList.toggle('live', e.isIntersecting);
});
for (const e of $$('.fl')) io3.observe(e);

/* Ayat: diputar sekali saat bagiannya terlihat, tidak perlu terus digulir */
const ioAyat = new IntersectionObserver(
  (es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    $('#ayat').classList.add('baca');
    ioAyat.disconnect();
  },
  { threshold: 0.4 },
);
ioAyat.observe($('#verse'));

/* Mesin gulir: tiap [data-p] mendapat --p 0..1 */
const ps = $$('[data-p]').map((e) => ({ e, k: e.dataset.p, v: -1 }));
let vel = 0,
  last = 0;
const vineAt = () => {
  const p = $('#path'),
    s = p.querySelector('.vine'),
    P = s.firstElementChild,
    L = P.getTotalLength(),
    h = s.getBoundingClientRect().height;
  for (const i of p.querySelectorAll('[data-at]')) {
    const q = P.getPointAtLength(L * i.dataset.at);
    i.style.left = s.offsetLeft !== undefined ? s.offsetLeft + 'px' : '';
    const x = getComputedStyle(s).left;
    i.style.left = `calc(${x} + ${q.x}px)`;
    i.style.top = -10 + (q.y / 600) * h + 'px';
  }
};
function tick() {
  const H = innerHeight,
    y = scrollY;
  vel += (y - last - vel) * 0.2;
  last = y;
  for (const o of ps) {
    const b = o.e.getBoundingClientRect();
    if (b.bottom < -H || b.top > 2 * H) continue;
    let v =
      o.k === 'pin'
        ? -b.top / (b.height - H)
        : o.k === 'read'
          ? (H * 0.72 - b.top) / b.height
          : (H - b.top) / (H + b.height);
    v = calm ? 1 : clamp(0, v, 1);
    if (calm && o.e.id === 'hero') v = 0;
    if (Math.abs(v - o.v) > 0.0004) {
      o.v = v;
      o.e.style.setProperty('--p', v.toFixed(4));
    }
  }
  $('#prog').style.setProperty(
    '--s',
    clamp(0, y / (document.documentElement.scrollHeight - H || 1), 1).toFixed(4),
  );
}
