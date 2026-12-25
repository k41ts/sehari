gsap.registerPlugin(Flip);
const rak = $('#rak');
const KATEGORI = ['Semua', ...new Set(PRODUK.map((p) => p.kategori))];
const dariUrl = () => { const k = new URLSearchParams(location.search).get('k'); return KATEGORI.includes(k) ? k : 'Semua'; };
let kategori = dariUrl();
rak.innerHTML = PRODUK.map((p) => kartu(p)).join('');
const semua = $$('.kartu', rak);

function susun(gerak) {
  const awal = gerak && !tenang ? Flip.getState(semua) : null;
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
  const aktif = $('#header [aria-current]'), nav = $('#header nav');
  nav.scrollTo({ left: aktif.offsetLeft - nav.offsetLeft - 16, behavior: awal ? 'smooth' : 'auto' });
  if (awal) Flip.from(awal, { duration: 0.5, ease: 'power3.inOut', absolute: true, onEnter: (e) => gsap.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.35 }), onComplete: () => gsap.set(semua, { clearProps: 'all' }) });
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
if (!tenang) gsap.from(semua.filter((k) => !k.hidden).slice(0, 8), { y: 20, autoAlpha: 0, stagger: 0.04, clearProps: 'all' });
