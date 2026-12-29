/* Hitung mundur */
const reel = (el, s) => {
  if (el.children.length !== s.length)
    el.innerHTML = [...s]
      .map(
        () => `<div class="reel"><span>${[...'0123456789'].map((d) => `<i>${d}</i>`).join('')}</span></div>`,
      )
      .join('');
  [...s].forEach((d, i) => (el.children[i].firstChild.style.transform = `translateY(-${d * 1.3}em)`));
};
const count = () => {
  let t = (Math.max(0, DAY - Date.now()) / 1000) | 0;
  const z = (n) => String(n).padStart(2, '0');
  reel($('#cd'), z((t / 86400) | 0));
  reel($('#ch'), z(((t / 3600) % 24) | 0));
  reel($('#cm'), z(((t / 60) % 60) | 0));
  reel($('#cs'), z(t % 60));
  if (!t) $('#cnote').textContent = 'Hari bahagia kami telah tiba';
};
count();
setInterval(count, 1000);
