const rak = $('#rak');
const KATEGORI = ['Semua', ...new Set(PRODUK.map((p) => p.kategori))];
const dariUrl = () => { const k = new URLSearchParams(location.search).get('k'); return KATEGORI.includes(k) ? k : 'Semua'; };
let kategori = dariUrl();
rak.innerHTML = PRODUK.map((p) => kartu(p)).join('');
const semua = $$('.kartu', rak);

function susun(gerak) {
  const daftar = PRODUK.filter((p) => kategori === 'Semua' || p.kategori === kategori);
  const urut = $('#urut').value;
  if (urut) daftar.sort((a, b) => (urut === 'murah' ? a.harga - b.harga : b.harga - a.harga));
  semua.forEach((k) => { k.hidden = true; });
  /* versi HP: tiap kartu ke-5 selebar layar, dan kartu terakhir ikut lebar kalau sendirian */
  const lebar = (i) => i % 5 === 0 || (i === daftar.length - 1 && i % 5 % 2 === 1);
  daftar.forEach((p, i) => {
    const k = semua.find((x) => x.dataset.id === p.id);
    k.hidden = false; k.classList.toggle('besar', lebar(i));
    $$('img', k).forEach((f) => { f.sizes = `(min-width: 900px) 25vw, ${lebar(i) ? 100 : 50}vw`; });
    rak.append(k);
  });
  $('#judul').textContent = kategori; document.title = `${kategori} | sehari`;
  $('#banyak').textContent = `${daftar.length} produk`;
  $$('#header [data-k]').forEach((a) => (a.dataset.k === kategori ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  geserNav(gerak && !tenang);
  masuk(gerak ? 10 : 20);
}
/* versi HP: kategori aktif digeser ke tepi kiri */
function geserNav(halus) {
  const nav = $('#header nav');
  nav.scrollTo({ left: $('[aria-current]', nav).offsetLeft - nav.offsetLeft - 16, behavior: halus ? 'smooth' : 'instant' });
}
/* kartu muncul di tempatnya. Kalau diklik lagi sebelum selesai, yang lama dibuang dulu */
function masuk(y) {
  if (tenang) return;
  gsap.killTweensOf(semua); gsap.set(semua, { clearProps: 'transform,opacity' });
  gsap.fromTo($$('.kartu:not([hidden])', rak).slice(0, 8), { y, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.02, clearProps: 'transform,opacity' });
}
/* di halaman ini menu atas menyaring langsung, tanpa muat ulang */
$('#header nav').addEventListener('click', (e) => {
  const a = e.target.closest('[data-k]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (a.dataset.k === kategori) return;
  kategori = a.dataset.k;
  history.pushState(null, '', a.getAttribute('href'));
  scrollTo(0, 0); susun(true);
});
addEventListener('popstate', () => { kategori = dariUrl(); susun(false); });
$('#urut').addEventListener('change', () => susun(true));
susun(false);
/* lebar huruf baru pasti setelah font termuat */
document.fonts.ready.then(() => geserNav(false));
