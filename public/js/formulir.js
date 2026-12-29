/* RSVP & ucapan → pesan WhatsApp */
const val = (i) => $('#' + i).value.trim(),
  pick = (n) => $(`input[name=${n}]:checked`).value,
  wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const text1 = () =>
  `Assalamu'alaikum, konfirmasi kehadiran pernikahan Alya & Bayu.\n\nNama: ${val('rn')}\n${val('rp') ? `No. HP: ${val('rp')}\n` : ''}Kehadiran: ${pick('h')}` +
  (pick('h') === 'Hadir' ? `\nJumlah tamu: ${val('rj')}\nAcara: ${pick('e')}` : '');
const text2 = () => `Ucapan & doa untuk Alya & Bayu\n\n${val('ut')}\n\nDari: ${val('un')}`;
const sync = () => {
  $('#s1').href = wa(text1());
  $('#s2').href = wa(text2());
  $('#evs').style.display = $('#h1').checked ? '' : 'none';
  $('#rj').parentNode.style.display = $('#h1').checked ? '' : 'none';
  for (const f of $$('.fld')) f.classList.toggle('ok', !!f.querySelector('input,textarea')?.value.trim());
};
for (const f of ['#f1', '#f2']) {
  $(f).addEventListener('input', sync);
  $(f).addEventListener('submit', (e) => e.preventDefault());
}
$('#h1').addEventListener('change', () => {
  const b = $('#h1').parentNode.getBoundingClientRect();
  burst(b.x + b.width / 2, b.y, 24);
});
const send = (btn, msg, need) =>
  $(btn).addEventListener('click', (e) => {
    const miss = need.find((i) => !val(i));
    if (miss) {
      e.preventDefault();
      const f = $('#' + miss).parentNode;
      f.classList.remove('bad');
      void f.offsetWidth;
      f.classList.add('bad');
      $('#' + miss).focus();
      $(msg).textContent = `${f.querySelector('label').textContent} belum diisi.`;
      return;
    }
    sync();
    $(btn).classList.remove('fly');
    void $(btn).offsetWidth;
    $(btn).classList.add('fly');
    $(msg).textContent = WA
      ? 'Pesan sudah siap di WhatsApp. Tinggal tekan kirim.'
      : 'Pesan sudah siap di WhatsApp. Pilih kontak mempelai atau keluarga, lalu tekan kirim.';
  });
send('#s1', '#m1', ['rn']);
send('#s2', '#m2', ['un', 'ut']);
sync();
