/* Efek tekan di semua tombol */
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.btn');
  if (!b || calm) return;
  const q = b.getBoundingClientRect(),
    i = document.createElement('i');
  i.className = 'rip';
  i.style.left = e.clientX - q.x + 'px';
  i.style.top = e.clientY - q.y + 'px';
  b.append(i);
  setTimeout(() => i.remove(), 700);
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('.btn,.gift,.env');
  if (b && e.clientX) burst(e.clientX, e.clientY, b.matches('.btn') ? 9 : 22);
});
