const akar = $('#kasir');
const PENERIMA = [
  ['nama', 'Nama lengkap', 'text', 'name', '', (v) => v.length > 2 || 'Isi nama penerima.'],
  ['email', 'Email', 'email', 'email', 'separuh hp-penuh', (v) => /^\S+@\S+\.\S+$/.test(v) || 'Cek lagi emailnya, contoh: nama@email.com.'],
  ['hp', 'Nomor WhatsApp', 'tel', 'tel', 'separuh hp-penuh', (v) => /^(\+?62|0)8\d{7,11}$/.test(v.replace(/[\s-]/g, '')) || 'Nomor diawali 08, 10 sampai 13 angka.'],
];
const ALAMAT = [
  ['alamat', 'Alamat lengkap', 'textarea', 'street-address', '', (v) => v.length > 9 || 'Isi nama jalan, nomor, dan RT/RW.'],
  ['kota', 'Kota atau kabupaten', 'text', 'address-level2', 'separuh', (v) => v.length > 2 || 'Isi kota tujuan.'],
  ['pos', 'Kode pos', 'text', 'postal-code', 'separuh', (v) => /^\d{5}$/.test(v) || 'Harus 5 angka.'],
];
const isian = [...PENERIMA, ...ALAMAT];
const petak = ([id, l, t, ac, k]) => `<div class="petak ${k}"><label for="${id}">${l}</label>${t === 'textarea' ? `<textarea id="${id}" name="${id}" rows="3" autocomplete="${ac}" ${WAJIB_ISI ? 'required' : ''} aria-describedby="g-${id}"></textarea>` : `<input id="${id}" name="${id}" type="${t}" autocomplete="${ac}" ${WAJIB_ISI ? `required ${id === 'pos' ? 'inputmode="numeric" maxlength="5"' : ''}` : ''} aria-describedby="g-${id}">`}<p class="galat" id="g-${id}"></p></div>`;
const opsi = (nama, daftar) => `<div class="opsi"><i class="penanda" aria-hidden="true"></i>${daftar.map((o, i) => `<label><input type="radio" name="${nama}" value="${o.id}" ${i ? '' : 'checked'}><span>${o.nama}<small>${o.ket}</small></span><span data-ongkir="${o.ongkir === undefined ? '' : o.id}"></span></label>`).join('')}</div>`;
const biaya = (k) => (k.id === 'reguler' && tas.subtotal >= BEBAS_ONGKIR ? 0 : k.ongkir);
const kurir = () => KURIR.find((k) => k.id === $('[name=kurir]:checked').value);
const hargaOngkir = (k) => (biaya(k) ? rp(biaya(k)) : 'Gratis');
const aman = (s) => { const e = document.createElement('i'); e.textContent = s; return e.innerHTML; };
const rincian = (barang, ongkir, total) => `<ul>${barang}</ul><dl><dt>Subtotal</dt><dd>${rp(tas.subtotal)}</dd><dt>Ongkir</dt><dd>${ongkir ? rp(ongkir) : 'Gratis'}</dd><dt class="total">Total</dt><dd class="total" data-total>${rp(total)}</dd></dl>`;

function kosong() { akar.innerHTML = '<div class="kosong"><h1>Tas kamu masih kosong</h1><p>Pilih baju dulu, nanti lanjut bayar di sini.</p><a class="tombol" href="koleksi.html">Belanja sekarang</a></div>'; }
function nota() {
  if (!tas.isi.length) return kosong();
  const o = biaya(kurir()), t = tas.subtotal + o;
  $('#nota').innerHTML = rincian(tas.isi.map((b, i) => barisBarang(b, i)).join(''), o, t);
  putar('nota', $('#nota-total'), t, (n) => { $('#nota [data-total]').textContent = rp(n); return rp(n); });
  KURIR.forEach((k) => { $(`[data-ongkir="${k.id}"]`).textContent = hargaOngkir(k); });
  tombol();
}

/* ---------- langkah (tablet dan HP) ---------- */
const TAHAP = ['Alamat', 'Kirim', 'Bayar'];
const hp = matchMedia('(max-width: 56rem)');
let kini = 0, sibuk = false;
function tombol() {
  $('#kirim span').textContent = hp.matches && kini < 2 ? ['Lanjut ke pengiriman', 'Lanjut ke pembayaran'][kini] : `Pesan sekarang, ${rp(tas.subtotal + biaya(kurir()))}`;
}
/* bingkai hitam yang bergeser ke pilihan aktif */
function tandai(gerak) {
  $$('.opsi').forEach((o) => {
    const l = $('label:has(:checked)', o), m = $('.penanda', o);
    if (!l.offsetHeight) return;
    gsap.to(m, { y: l.offsetTop, duration: gerak && !tenang ? 0.32 : 0, ease: 'power3.out', overwrite: true });
    m.style.height = l.offsetHeight + 'px';
  });
}
function keTahap(n) {
  const maju = n > kini, dari = $$('.tahap')[kini], ke = $$('.tahap')[n];
  kini = n;
  $$('.tahap').forEach((t) => t.classList.toggle('aktif', t === ke));
  $$('.progres button').forEach((b, i) => { b.disabled = i > n; if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  tombol(); tandai(false);
  if (!hp.matches || dari === ke) return;
  scrollTo({ top: 0, behavior: 'auto' });
  $('legend', ke).focus({ preventScroll: true });
  gsap.to('.progres i', { scaleX: (n + 1) / 3, duration: tenang ? 0 : 0.5, ease: 'power3.out' });
  if (!tenang) {
    gsap.fromTo($$('.petak, legend, .opsi label', ke), { x: maju ? 56 : -56, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.42, stagger: 0.035, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity,visibility' });
    gsap.fromTo($$('.penanda', ke), { opacity: 0 }, { opacity: 1, duration: 0.25, delay: 0.3 });
  }
}

/* ---------- pesan: tombol memuat, layar menutup, centang tergambar, layar kebuka ---------- */
function rayakan(d) {
  if (tenang) return selesai(d);
  const btn = $('#kirim'), r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const jauh = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 20;
  const lap = document.createElement('div');
  lap.className = 'tirai'; lap.setAttribute('role', 'status');
  lap.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" pathLength="1"/><path d="M37 62 L54 78 L85 44" pathLength="1"/></svg><p><span>Pesanan masuk</span></p>';
  document.body.append(lap);
  btn.classList.add('memuat'); $('span', btn).textContent = 'Sebentar ya';
  gsap.timeline({ onComplete: () => lap.remove() })
    .fromTo('#kirim i', { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' })
    .fromTo(lap, { autoAlpha: 1, clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${jauh}px at ${cx}px ${cy}px)`, duration: 0.6, ease: 'power3.inOut' }, 0.7)
    .fromTo('.tirai circle', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' }, 1.1)
    .fromTo('.tirai path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, ease: 'power3.out' }, 1.5)
    .fromTo('.tirai svg', { scale: 1 }, { keyframes: { scale: [1, 1.1, 1] }, duration: 0.4 }, 1.6)
    .fromTo('.tirai p span', { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'expo.out' }, 1.45)
    .call(() => selesai(d), null, 1.9)
    .set(lap, { clipPath: 'inset(0% 0% 0% 0%)' }, 2.35)
    .to(lap, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.65, ease: 'power4.inOut' }, 2.4);
}
function periksa([id, , , , , uji]) {
  const e = $('#' + id), h = !WAJIB_ISI || uji(e.value.trim()), g = $('#g-' + id);
  e.setAttribute('aria-invalid', h !== true); g.textContent = h === true ? '' : h;
  return h === true;
}
function selesai(d) {
  const k = kurir(), o = biaya(k), b = BAYAR.find((x) => x.id === d.get('bayar'));
  const v = (n) => aman(d.get(n).trim()), alamat = [v('alamat'), `${v('kota')} ${v('pos')}`.trim()].filter(Boolean).join(', ');
  const isi = rincian(tas.isi.map((x, i) => barisBarang(x, i, false)).join(''), o, tas.subtotal + o);
  akar.innerHTML = `<div class="kasir jadi"><div class="kasir-form"><h1 tabindex="-1">Pesanan kamu masuk</h1><p>Makasih${v('nama') ? `, ${v('nama')}` : ''}. Di situs asli, konfirmasi dikirim ke ${v('email') || 'email kamu'}.</p>
    <dl class="hasil"><dt>Pembayaran</dt><dd>${b.nama}. ${b.lanjut}</dd><dt>Pengiriman</dt><dd>${k.nama}, ${k.ket.toLowerCase()}</dd>${alamat ? `<dt>Alamat</dt><dd>${alamat}</dd>` : ''}</dl>
    <p class="demo">Ini situs demo. Nggak ada tagihan, email, atau paket yang beneran dikirim.</p><a class="tombol" href="koleksi.html">Lanjut belanja</a></div>
    <aside class="nota" aria-label="Ringkasan pesanan"><div>${isi}</div></aside></div>`;
  document.removeEventListener('tas', nota); tas.kosongkan();
  document.title = 'Pesanan masuk | sehari'; scrollTo(0, 0); $('h1', akar).focus({ preventScroll: true });
  if (kini) { history.scrollRestoration = 'manual'; history.go(-kini); }
  if (!tenang) gsap.from('.kasir-form > *, .nota .baris, .nota dl', { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.06, delay: 0.75, clearProps: 'all' });
}
if (!tas.isi.length) kosong();
else {
  akar.innerHTML = `<div class="kasir"><form class="kasir-form" id="form" novalidate><h1>Checkout</h1>
    <div class="progres"><ol>${TAHAP.map((t, i) => `<li><button type="button" data-tahap="${i}" ${i ? 'disabled' : 'aria-current="step"'}>${t}</button></li>`).join('')}</ol><i aria-hidden="true"></i></div>
    <p class="demo">${WAJIB_ISI ? 'Mode demo. Nggak ada pembayaran asli, dan data yang kamu isi nggak dikirim ke mana-mana.' : 'Mode demo. Isi asal atau kosongin juga boleh, datanya nggak dikirim ke mana-mana.'}</p>
    <div class="tahap aktif"><fieldset><legend tabindex="-1">Penerima</legend><div class="petak-grid">${PENERIMA.map(petak).join('')}</div></fieldset>
    <fieldset><legend tabindex="-1">Alamat</legend><div class="petak-grid">${ALAMAT.map(petak).join('')}</div></fieldset></div>
    <div class="tahap"><fieldset><legend tabindex="-1">Pengiriman</legend>${opsi('kurir', KURIR)}</fieldset></div>
    <div class="tahap"><fieldset><legend tabindex="-1">Pembayaran</legend>${opsi('bayar', BAYAR)}</fieldset></div>
    <div class="aksi"><button class="tombol penuh" id="kirim" type="submit"><i aria-hidden="true"></i><span></span></button></div></form>
    <aside class="nota" aria-label="Ringkasan pesanan"><details open><summary>Pesanan kamu <span id="nota-total"></span></summary><div id="nota"></div></details></aside></div>`;
  if (matchMedia('(max-width: 56rem)').matches) $('.nota details').open = false;
  nota(); document.addEventListener('tas', nota); tandai(false);
  gsap.set('.progres i', { scaleX: 1 / 3 });
  hp.addEventListener('change', () => { if ($('#form')) { tombol(); tandai(false); } });
  addEventListener('resize', () => { if ($('#form')) tandai(false); });
  document.fonts.ready.then(() => { if ($('#form')) tandai(false); });
  /* tiap langkah masuk riwayat, jadi tombol Back di HP mundur satu langkah */
  history.replaceState({ tahap: 0 }, '');
  addEventListener('popstate', (e) => { if ($('#form') && !sibuk) keTahap(e.state?.tahap ?? 0); });
  if (!tenang) gsap.from('.kasir-form > h1, .progres, .demo, .tahap.aktif .petak, .nota summary', { y: 22, autoAlpha: 0, duration: 0.6, stagger: 0.04, clearProps: 'opacity,visibility,transform' });
  const f = $('#form');
  $('.progres').addEventListener('click', (e) => { const n = e.target.closest('[data-tahap]')?.dataset.tahap; if (n !== undefined && +n < kini) history.go(n - kini); });
  f.addEventListener('change', (e) => { if (e.target.type === 'radio') tandai(true); if (e.target.name === 'kurir') nota(); const d = isian.find((x) => x[0] === e.target.name); if (d) periksa(d); });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sibuk) return;
    const salah = isian.filter((d) => !periksa(d));
    if (salah.length) return $('#' + salah[0][0]).focus();
    if (hp.matches && kini < 2) { history.pushState({ tahap: kini + 1 }, ''); return keTahap(kini + 1); }
    sibuk = true; rayakan(new FormData(f));
  });
}
