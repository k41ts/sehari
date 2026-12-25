/* Transisi antar halaman. Cuma lewat http(s), karena browser nggak mendukungnya untuk file yang dibuka langsung. */
if (location.protocol.startsWith('http')) {
  document.head.insertAdjacentHTML('beforeend', '<link rel="preload" href="assets/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>'
    + (matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : '<style>@view-transition { navigation: auto; }</style>'));
}
/* Foto kartu yang diklik menyambung ke foto besar di halaman produk. Di perpindahan lain nggak ada foto yang ditandai,
   jadi nggak ada foto lama yang nyangkut di atas halaman baru. */
let kartuDiklik = null;
document.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) kartuDiklik = a.matches('.kartu-link') ? a.querySelector('.kartu-foto') : null; }, true);
const tandaiFoto = (el, t) => { if (!el) return; el.style.viewTransitionName = 'foto-produk'; const lepas = () => { el.style.viewTransitionName = ''; }; t.finished.then(lepas, lepas); };
/* boleh batal kapan saja (misalnya user cepat pindah), jadi jangan dianggap error */
const redam = (t) => [t.ready, t.finished, t.updateCallbackDone].forEach((p) => p?.catch(() => {}));
addEventListener('pageswap', (e) => {
  if (!e.viewTransition) return;
  redam(e.viewTransition);
  if (kartuDiklik && e.activation?.navigationType === 'push') { tandaiFoto(kartuDiklik, e.viewTransition); try { sessionStorage.setItem('sehari.sambung', '1'); } catch { /* mode privat */ } }
});
addEventListener('pagereveal', (e) => {
  let sambung = false;
  try { sambung = sessionStorage.getItem('sehari.sambung') === '1'; sessionStorage.removeItem('sehari.sambung'); } catch { /* mode privat */ }
  kartuDiklik = null;
  document.querySelectorAll('.kartu-foto').forEach((f) => { f.style.viewTransitionName = ''; });
  if (!e.viewTransition) return;
  redam(e.viewTransition);
  if (sambung) tandaiFoto(document.querySelector('.galeri li'), e.viewTransition);
});
