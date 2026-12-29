/* Galeri */
const rail = $('#rail'),
  ph = [...rail.children],
  dots = $('#dots');
dots.innerHTML = ph.map(() => '<i></i>').join('');
let cur = 0;
const flow = () => {
  const m = rail.scrollLeft + rail.clientWidth / 2;
  let best = 1e9;
  ph.forEach((b, i) => {
    const k = (b.offsetLeft + b.offsetWidth / 2 - m - rail.offsetLeft) / b.offsetWidth,
      c = clamp(-1, k, 1);
    if (!calm) {
      b.style.setProperty('--k', c.toFixed(3));
      b.style.setProperty('--a', Math.abs(c).toFixed(3));
    }
    if (Math.abs(k) < best) {
      best = Math.abs(k);
      cur = i;
    }
  });
  [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cur));
};
const goto = (i) => {
  const b = ph[(i + ph.length) % ph.length];
  rail.scrollTo({
    left: b.offsetLeft - rail.offsetLeft + b.offsetWidth / 2 - rail.clientWidth / 2,
    behavior: calm ? 'auto' : 'smooth',
  });
};
rail.addEventListener('scroll', flow, { passive: true });
addEventListener('resize', flow);
flow();
$('#prev').onclick = () => goto(cur - 1);
$('#next').onclick = () => goto(cur + 1);
rail.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    goto(cur + 1);
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goto(cur - 1);
  }
});
const box = $('#box'),
  big = box.querySelector('img');
let at = 0;
const fill = (i) => {
  at = (i + ph.length) % ph.length;
  const t = ph[at].firstElementChild;
  big.src = t.src;
  big.alt = t.alt;
};
const turn = async (d) => {
  if (!calm) {
    big.style.setProperty('--sx', d * 60 + 'px');
    big.classList.add('slip');
  }
  fill(at + d);
  goto(at);
  try {
    await big.decode();
  } catch {}
  requestAnimationFrame(() => requestAnimationFrame(() => big.classList.remove('slip')));
};
$('#bp').onclick = () => turn(-1);
$('#bn').onclick = () => turn(1);
box.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') turn(1);
  if (e.key === 'ArrowLeft') turn(-1);
});
let sw = 0;
big.addEventListener('touchstart', (e) => (sw = e.touches[0].clientX), { passive: true });
big.addEventListener('touchend', (e) => {
  const d = e.changedTouches[0].clientX - sw;
  if (Math.abs(d) > 45) turn(d < 0 ? 1 : -1);
});
const closeBox = () => {
  box.classList.remove('on');
  setTimeout(() => box.close(), calm ? 0 : 320);
};
ph.forEach(
  (b, i) =>
    (b.onclick = () => {
      if (i !== cur) return goto(i);
      fill(i);
      box.showModal();
      requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('on')));
    }),
);
box.onclick = (e) => {
  if (e.target === box || e.target.id === 'shutbox') closeBox();
};
box.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeBox();
});
