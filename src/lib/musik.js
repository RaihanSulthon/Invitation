/* Musik: file lagu dari pengaturan.js, atau petikan lembut yang dibuat langsung oleh browser */
import { LAGU } from '../pengaturan.js';

const lagu = LAGU ? new Audio(LAGU) : null;
if (lagu) {
  lagu.loop = true;
  lagu.preload = 'auto';
}
let ac,
  out,
  playing = false,
  step = 0,
  when = 0,
  tm;
const chords = [
    [50, 57, 62, 66, 69],
    [47, 54, 59, 62, 66],
    [43, 50, 59, 62, 67],
    [45, 52, 61, 64, 69],
    [42, 54, 57, 62, 66],
    [43, 55, 59, 62, 69],
    [40, 55, 59, 64, 67],
    [45, 52, 57, 62, 64],
  ],
  pat = [0, 2, 3, 4, 3, 2, 1, 3],
  /* 0 = diam */
  tune = [
    78, 0, 76, 0, 74, 0, 0, 0, 71, 0, 74, 0, 78, 0, 0, 0,
    79, 0, 78, 0, 74, 0, 71, 0, 73, 0, 0, 0, 69, 0, 0, 0,
    81, 0, 78, 0, 74, 0, 0, 0, 79, 0, 0, 0, 78, 0, 76, 0,
    74, 0, 71, 0, 67, 0, 71, 0, 73, 0, 74, 0, 76, 0, 0, 0,
  ];
const note = (m, t, g, l) => {
  const f = 440 * 2 ** ((m - 69) / 12);
  for (const [k, a] of [
    [1, 1],
    [2, 0.32],
    [3, 0.1],
  ]) {
    const o = ac.createOscillator(),
      v = ac.createGain();
    o.frequency.value = f * k;
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(g * a, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.0001, t + l / k);
    o.connect(v).connect(out);
    o.start(t);
    o.stop(t + l);
  }
};
const feed = () => {
  while (when < ac.currentTime + 0.6) {
    const c = chords[(step >> 3) % 8];
    note(c[pat[step % 8]], when, 0.075, 2.2);
    if (step % 8 === 0) note(c[0] - 12, when, 0.07, 3.4);
    const n = tune[step % 64];
    if ((n && (step >> 6) % 2 === 0) || (n && step % 3 === 0)) note(n, when, 0.085, 2.8);
    step++;
    when += 0.31;
  }
};
/* nyalakan atau matikan; hasilnya: apakah musik sedang berbunyi */
export async function sound(on) {
  if (lagu) {
    try {
      if (on) await lagu.play();
      else lagu.pause();
      playing = on;
    } catch {
      playing = false;
    }
    return playing;
  }
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createGain();
      const d = ac.createDelay(1),
        fb = ac.createGain(),
        lp = ac.createBiquadFilter();
      d.delayTime.value = 0.37;
      fb.gain.value = 0.34;
      lp.frequency.value = 2300;
      out.connect(lp);
      lp.connect(ac.destination);
      lp.connect(d);
      d.connect(fb);
      fb.connect(d);
      fb.connect(ac.destination);
    }
    if (on) {
      await ac.resume();
      when = ac.currentTime + 0.1;
      out.gain.value = 0.9;
      clearInterval(tm);
      feed();
      tm = setInterval(feed, 200);
    } else {
      clearInterval(tm);
      await ac.suspend();
    }
    playing = on;
  } catch {
    playing = false;
  }
  return playing;
}
/* jeda saat tab disembunyikan */
export const ikutiTab = () => {
  const f = () => {
    if (!playing) return;
    if (lagu) document.hidden ? lagu.pause() : lagu.play().catch(() => {});
    else document.hidden ? ac.suspend() : ac.resume();
  };
  document.addEventListener('visibilitychange', f);
  return () => document.removeEventListener('visibilitychange', f);
};
