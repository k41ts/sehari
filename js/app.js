/* Dipakai di semua halaman: header, footer, kartu produk, keranjang. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
const cari = (id) => PRODUK.find((p) => p.id === id);
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const simpan = {
  baca(k, d) { try { return JSON.parse(localStorage.getItem('sehari.' + k)) ?? d; } catch { return d; } },
  tulis(k, v) { try { localStorage.setItem('sehari.' + k, JSON.stringify(v)); } catch { /* mode privat */ } },
};

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.7 });

const foto = (n, alt, sizes, attr = 'loading="lazy"') =>
  `<img src="assets/img/${n}-800.webp" srcset="assets/img/${n}-800.webp 800w, assets/img/${n}-1600.webp 1600w" sizes="${sizes}" alt="${alt}" decoding="async" ${attr}>`;

const kartu = (p, sizes = '(min-width: 900px) 25vw, 50vw') => `<article class="kartu" data-id="${p.id}">
  <a class="kartu-link" href="produk.html?id=${p.id}">
    <span class="kartu-foto">${foto(p.foto[0], `${p.nama} ${p.warna.toLowerCase()}`, sizes)}${p.foto[1] ? foto(p.foto[1], '', sizes, 'loading="lazy" class="foto-dua"') : ''}</span>
    <span class="kartu-nama">${p.nama}</span><span class="kartu-warna">${p.warna}</span><span class="kartu-harga">${rp(p.harga)}</span>
  </a></article>`;

/* harga berputar dari angka lama ke angka baru */
const angka = {};
function putar(kunci, el, n, tulis = rp) {
  const awal = angka[kunci] ?? n;
  gsap.killTweensOf(angka, kunci); angka[kunci] = n;
  if (tenang || awal === n) { el.textContent = tulis(n); return; }
  angka[kunci] = awal; el.textContent = tulis(awal);
  gsap.to(angka, { [kunci]: n, duration: 0.45, ease: 'power3.out', onUpdate: () => { el.textContent = tulis(Math.round(angka[kunci])); }, onComplete: () => { angka[kunci] = n; el.textContent = tulis(n); } });
}

/* ---------- keranjang ---------- */
const tas = {
  isi: simpan.baca('tas', []).filter((b) => cari(b.id)),
  get jumlah() { return this.isi.reduce((a, b) => a + b.qty, 0); },
  get subtotal() { return this.isi.reduce((a, b) => a + b.qty * cari(b.id).harga, 0); },
  tambah(id, ukuran) {
    const ada = this.isi.find((b) => b.id === id && b.ukuran === ukuran);
    if (ada) ada.qty = Math.min(9, ada.qty + 1); else this.isi.push({ id, ukuran, qty: 1 });
    this.simpan();
  },
  atur(i, qty) { if (qty < 1) this.isi.splice(i, 1); else this.isi[i].qty = Math.min(9, qty); this.simpan(); },
  kosongkan() { this.isi = []; this.simpan(); },
  simpan() { simpan.tulis('tas', this.isi); gambarTas(); document.dispatchEvent(new Event('tas')); },
};

const barisBarang = (b, i, ubah = true) => {
  const p = cari(b.id);
  return `<li class="baris"><a href="produk.html?id=${p.id}" tabindex="-1" aria-hidden="true">${foto(p.foto[0], '', '88px')}</a>
    <div><a class="baris-nama" href="produk.html?id=${p.id}">${p.nama}</a><p class="redup">${p.warna}, ${b.ukuran}</p>
    ${ubah ? `<div class="qty"><button type="button" data-qty="${i},-1" aria-label="Kurangi ${p.nama}">−</button><span>${b.qty}</span><button type="button" data-qty="${i},1" aria-label="Tambah ${p.nama}" ${b.qty > 8 ? 'disabled' : ''}>+</button></div>` : `<p class="redup">${b.qty} pcs</p>`}</div>
    <span class="baris-harga">${rp(p.harga * b.qty)}</span></li>`;
};

function gambarTas() {
  $$('[data-jumlah]').forEach((e) => { e.textContent = tas.jumlah; e.hidden = !tas.jumlah; });
  const kosong = !tas.isi.length, kurang = BEBAS_ONGKIR - tas.subtotal;
  $('#tas-isi').innerHTML = kosong
    ? '<p>Tas kamu masih kosong.</p><a class="tombol" href="koleksi.html">Belanja sekarang</a>'
    : `<ul>${tas.isi.map((b, i) => barisBarang(b, i)).join('')}</ul>`;
  $('#tas-bawah').hidden = kosong;
  putar('tas', $('#tas-total'), tas.subtotal);
  $('#tas-ongkir').textContent = kurang > 0 ? `Kurang ${rp(kurang)} lagi buat gratis ongkir` : 'Kamu dapat gratis ongkir';
}
const bukaTas = () => {
  const d = $('#tas');
  if (d.open) return;
  d.showModal();
  if (!tenang) gsap.from('#tas-isi .baris, #tas-bawah > *', { x: 36, autoAlpha: 0, duration: 0.45, stagger: 0.05, delay: 0.08, clearProps: 'all' });
};
/* foto produk terbang ke tombol Tas, lalu laci kebuka */
function terbangKeTas(img) {
  const tujuan = $('#header .tombol-tas'), a = img.getBoundingClientRect(), b = tujuan.getBoundingClientRect();
  const kelihatan = a.bottom > 80 && a.top < innerHeight;
  if (tenang || !kelihatan) return bukaTas();
  const lebar = Math.min(a.width, 220), tinggi = lebar * 1.25;
  const k = Object.assign(document.createElement('img'), { src: img.currentSrc || img.src, alt: '', className: 'terbang' });
  Object.assign(k.style, { width: lebar + 'px', height: tinggi + 'px' });
  document.body.append(k);
  const x = a.left + (a.width - lebar) / 2, y = Math.max(70, Math.min(a.top + (a.height - tinggi) / 2, innerHeight - tinggi - 20));
  gsap.timeline({ onComplete: () => k.remove() })
    .fromTo(k, { x, y, scale: 0.94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.14 })
    .to(k, { x: b.left + b.width / 2 - lebar / 2, duration: 0.46, ease: 'power2.inOut' }, 0.14)
    .to(k, { y: b.top + b.height / 2 - tinggi / 2, scale: 0.1, rotation: 10, duration: 0.46, ease: 'power3.inOut' }, 0.14)
    .to(k, { autoAlpha: 0, duration: 0.08 }, 0.54)
    .fromTo('#header .hitung', { scale: 1.7 }, { scale: 1, duration: 0.5, ease: 'back.out(2.5)', clearProps: 'all', immediateRender: false }, 0.56)
    .call(bukaTas, null, 0.72);
}
const tutupTas = () => {
  const d = $('#tas');
  if (!d.open || d.classList.contains('tutup')) return;
  d.classList.add('tutup');
  setTimeout(() => { d.classList.remove('tutup'); d.close(); }, tenang ? 0 : 220);
};

/* ---------- header, footer, laci ---------- */
const menu = [['koleksi.html', 'Semua'], ['koleksi.html?k=Kaos', 'Kaos'], ['koleksi.html?k=Sweater', 'Sweater'], ['koleksi.html?k=Bawahan', 'Bawahan']];
$('#header').innerHTML = `<a class="lewati" href="#isi">Langsung ke isi</a>
  <a class="logo" href="index.html">sehari</a>
  <nav aria-label="Kategori">${menu.map(([h, t]) => `<a href="${h}" data-k="${t}">${t}</a>`).join('')}</nav>
  <button class="tombol-menu" type="button" data-buka-menu>Menu</button>
  <button class="tombol-tas" type="button" data-buka-tas>Tas<span class="hitung" data-jumlah hidden>0</span></button>`;
$('#footer').innerHTML = `<div class="footer-grid">
    <div><a class="logo" href="index.html">sehari</a><p>Baju santai buat dipakai tiap hari.</p></div>
    <ul>${menu.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
    <ul><li>Kirim 2–4 hari kerja</li><li>Tukar ukuran 14 hari</li><li>QRIS, transfer, COD</li></ul>
  </div><p class="kredit">Situs demo. Nama brand, harga, dan stok cuma contoh. Foto: <a href="https://unsplash.com/@antonkwibowo">Anton K Wibowo</a> dan <a href="https://unsplash.com/@arrogant_7007">otabek xatipov</a> di Unsplash, <a href="https://www.pexels.com/@shvets-production">SHVETS production</a> di Pexels.</p>`;
document.body.insertAdjacentHTML('beforeend', `<dialog id="tas" class="laci" aria-labelledby="tas-judul"><div class="laci-dalam">
  <header><h2 id="tas-judul">Tas kamu</h2><button type="button" data-tutup-tas>Tutup</button></header>
  <div id="tas-isi"></div>
  <footer id="tas-bawah"><p class="dua"><span>Subtotal</span><strong id="tas-total"></strong></p><p class="redup" id="tas-ongkir"></p><a class="tombol penuh" href="checkout.html">Checkout</a></footer></div></dialog>`);
document.body.insertAdjacentHTML('beforeend', `<dialog id="menu" class="menu" aria-label="Menu"><div class="menu-atas"><a class="logo" href="index.html">sehari</a><button type="button" data-tutup-menu>Tutup</button></div>
  <ul>${menu.map(([h, t]) => `<li><a href="${h}">${t}<small>${t === 'Semua' ? PRODUK.length : PRODUK.filter((p) => p.kategori === t).length}</small></a></li>`).join('')}</ul>
  <p>Gratis ongkir mulai ${rp(BEBAS_ONGKIR)}</p></dialog>`);
gambarTas();

/* di beranda versi HP, header menumpang di atas foto sampai di-scroll */
const cekAtas = () => $('#header').classList.toggle('turun', scrollY > 24);
addEventListener('scroll', cekAtas, { passive: true }); cekAtas();
matchMedia('(min-width: 56.01rem)').addEventListener('change', () => $('#menu').close());

document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-qty]');
  if (q) { const [i, d] = q.dataset.qty.split(',').map(Number); const wadah = q.closest('#nota') ? '#nota' : '#tas';
    tas.atur(i, tas.isi[i].qty + d);
    ($(`${wadah} [data-qty="${i},${d}"]:enabled`) || $(`${wadah} button, ${wadah} a.tombol`))?.focus();
  }
  if (e.target.closest('[data-buka-tas]')) bukaTas();
  if (e.target.closest('[data-buka-menu]')) {
    $('#menu').showModal();
    if (!tenang) gsap.from('#menu li a', { yPercent: 105, duration: 0.6, stagger: 0.05, ease: 'expo.out', clearProps: 'all' });
  }
  if (e.target.closest('[data-tutup-menu]')) $('#menu').close();
  if (e.target.closest('[data-tutup-tas]') || e.target.id === 'tas') tutupTas();
});
$('#tas').addEventListener('cancel', (e) => { e.preventDefault(); tutupTas(); });

/* foto kartu yang diklik menyambung ke foto di halaman produk */
document.addEventListener('click', (e) => {
  const a = e.target.closest('.kartu-link');
  if (!a) return;
  $$('.kartu-foto').forEach((f) => { f.style.viewTransitionName = ''; });
  $('.kartu-foto', a).style.viewTransitionName = 'foto-produk';
});

/* ---------- gerak ---------- */
function munculkan(selektor) {
  if (tenang) return;
  const el = $$(selektor).filter((e) => e.getBoundingClientRect().top > innerHeight * 0.9);
  if (!el.length) return;
  gsap.set(el, { autoAlpha: 0, y: 24 });
  ScrollTrigger.batch(el, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: 0.06, clearProps: 'all' }) });
}
