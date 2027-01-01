/* Kelopak: jatuh pelan, terdorong saat digulir, menyembur saat ditekan */
import { calm } from './bantuan.js';
import { laju } from './gulir.js';

const pics = [1, 2, 3].map((i) => {
  const m = new Image();
  m.src = `img/pet${i}.webp`;
  return m;
});
const dpr = Math.min(2, devicePixelRatio || 1);
let C,
  X,
  P = [],
  W,
  Hh;

const size = () => {
  W = innerWidth;
  Hh = innerHeight;
  C.width = W * dpr;
  C.height = Hh * dpr;
};
const side = () => {
  const a = Math.random() ** 1.9 * 0.42 * W;
  return Math.random() < 0.5 ? a : W - a;
};
const mk = (o = {}) => ({
  x: side(),
  y: -30 - Math.random() * Hh,
  vx: 0,
  vy: 0.5 + Math.random() * 0.7,
  r: Math.random() * 6,
  vr: (Math.random() - 0.5) * 0.03,
  s: 6 + Math.random() * 8,
  f: Math.random() * 6,
  i: (Math.random() * 3) | 0,
  ...o,
});

export const burst = (x, y, n = 18) => {
  if (calm) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      v = 3 + Math.random() * 8;
    P.push(
      mk({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 4,
        b: 1,
        s: 9 + Math.random() * 12,
        vr: (Math.random() - 0.5) * 0.2,
      }),
    );
  }
};

export function fall() {
  if (calm || document.hidden) return;
  X.setTransform(dpr, 0, 0, dpr, 0, 0);
  X.clearRect(0, 0, W, Hh);
  P = P.filter((p) => {
    p.f += 0.02;
    p.vx *= 0.95;
    p.vy += ((p.b ? 3.4 : 0.8) - p.vy) * 0.045;
    p.x += p.vx + Math.sin(p.f) * 0.7;
    p.y += p.vy - (p.b ? 0 : (laju.vel * 0.16 * p.s) / 20);
    p.r += p.vr;
    if (p.y > Hh + 40) {
      if (p.b) return false;
      p.y = -30;
      p.x = side();
    }
    if (p.y < -Hh - 60) p.y = Hh;
    const m = pics[p.i];
    if (p.y > -40 && m.complete && m.width) {
      X.save();
      X.translate(p.x, p.y);
      X.rotate(p.r);
      X.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.f * 1.3)));
      X.drawImage(m, -p.s, (-p.s * m.height) / m.width, p.s * 2, (p.s * 2 * m.height) / m.width);
      X.restore();
    }
    return true;
  });
}

export const mulaiKelopak = (kanvas) => {
  C = kanvas;
  X = C.getContext('2d');
  size();
  addEventListener('resize', size);
  if (!calm) P = [...Array(W < 700 ? 9 : 20)].map(() => mk());
  return () => removeEventListener('resize', size);
};
