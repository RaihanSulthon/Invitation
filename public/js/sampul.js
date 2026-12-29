/* Sampul */
document.body.classList.add('shut');
scrollTo(0, 0);
const enter = (e) => {
  if ($('#cover').classList.contains('opened')) return;
  // selesaikan dulu animasi masuk kartu, supaya animasi keluarnya selalu jalan
  $('.card').getAnimations().forEach((a) => a.finish());
  $('.card').offsetWidth;
  $('#cover').classList.add('opened');
  const b = $('#open').getBoundingClientRect();
  burst(b.x + b.width / 2, b.y + b.height / 2, 46);
  if (e) sound(true);
  setTimeout(() => {
    document.body.classList.remove('shut');
    watch();
  }, 1100);
  setTimeout(() => ($('#cover').style.display = 'none'), 3200);
};
$('#open').onclick = enter;
$('.card').onclick = enter;
