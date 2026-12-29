/* Tanda kasih */
let tt;
const toast = (t) => {
  $('#toast').textContent = t;
  $('#toast').classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => $('#toast').classList.remove('on'), 2400);
};
$('#env').onclick = () => $('#env').classList.toggle('on');
$('#gift').onclick = () => $('#gift').classList.toggle('on');
const io2 = new IntersectionObserver(
  (es) => {
    for (const e of es)
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('on'), 500);
        io2.unobserve(e.target);
      }
  },
  { threshold: 0.9 },
);
io2.observe($('#env'));
io2.observe($('#gift'));
for (const b of $$('.cp'))
  b.onclick = async () => {
    const el = $('#' + b.dataset.copy),
      s = b.lastElementChild.tagName === 'I' ? b.children[1] : b.children[1],
      old = b.dataset.t || (b.dataset.t = s.textContent);
    try {
      await navigator.clipboard.writeText(el.textContent.trim().replace(/\s+/g, ' '));
      b.classList.add('done');
      s.textContent = 'Tersalin';
      toast(b.dataset.copy === 'rek' ? 'Nomor rekening tersalin' : 'Alamat tersalin');
      setTimeout(() => {
        b.classList.remove('done');
        s.textContent = old;
      }, 2400);
    } catch {
      if (b.dataset.copy === 'rek') $('#env').classList.add('on');
      getSelection().selectAllChildren(el);
      toast('Teks sudah dipilih. Tekan lama untuk menyalin.');
    }
  };
