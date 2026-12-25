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
const petak = ([id, l, t, ac, k]) => `<div class="petak ${k}"><label for="${id}">${l}</label>${t === 'textarea' ? `<textarea id="${id}" name="${id}" rows="3" autocomplete="${ac}" required aria-describedby="g-${id}"></textarea>` : `<input id="${id}" name="${id}" type="${t}" autocomplete="${ac}" ${id === 'pos' ? 'inputmode="numeric" maxlength="5"' : ''} required aria-describedby="g-${id}">`}<p class="galat" id="g-${id}"></p></div>`;
const opsi = (nama, daftar) => `<div class="opsi">${daftar.map((o, i) => `<label><input type="radio" name="${nama}" value="${o.id}" ${i ? '' : 'checked'}><span>${o.nama}<small>${o.ket}</small></span><span data-ongkir="${o.ongkir === undefined ? '' : o.id}"></span></label>`).join('')}</div>`;
const biaya = (k) => (k.id === 'reguler' && tas.subtotal >= BEBAS_ONGKIR ? 0 : k.ongkir);
const kurir = () => KURIR.find((k) => k.id === $('[name=kurir]:checked').value);
const hargaOngkir = (k) => (biaya(k) ? rp(biaya(k)) : 'Gratis');
const aman = (s) => { const e = document.createElement('i'); e.textContent = s; return e.innerHTML; };
const rincian = (barang, ongkir, total) => `<ul>${barang}</ul><dl><dt>Subtotal</dt><dd>${rp(tas.subtotal)}</dd><dt>Ongkir</dt><dd>${ongkir ? rp(ongkir) : 'Gratis'}</dd><dt class="total">Total</dt><dd class="total">${rp(total)}</dd></dl>`;

function kosong() { akar.innerHTML = '<div class="kosong"><h1>Tas kamu masih kosong</h1><p>Pilih baju dulu, nanti lanjut bayar di sini.</p><a class="tombol" href="koleksi.html">Belanja sekarang</a></div>'; }
function nota() {
  if (!tas.isi.length) return kosong();
  const o = biaya(kurir()), t = tas.subtotal + o;
  $('#nota').innerHTML = rincian(tas.isi.map((b, i) => barisBarang(b, i)).join(''), o, t);
  $('#nota-total').textContent = rp(t);
  KURIR.forEach((k) => { $(`[data-ongkir="${k.id}"]`).textContent = hargaOngkir(k); });
  $('#kirim').textContent = `Pesan sekarang, ${rp(t)}`;
}
function periksa([id, , , , , uji]) {
  const e = $('#' + id), h = uji(e.value.trim()), g = $('#g-' + id);
  e.setAttribute('aria-invalid', h !== true); g.textContent = h === true ? '' : h;
  return h === true;
}
function selesai(d) {
  const k = kurir(), o = biaya(k), b = BAYAR.find((x) => x.id === d.get('bayar'));
  const isi = rincian(tas.isi.map((x, i) => barisBarang(x, i, false)).join(''), o, tas.subtotal + o);
  akar.innerHTML = `<div class="kasir"><div class="kasir-form"><h1 tabindex="-1">Pesanan kamu masuk</h1><p>Makasih, ${aman(d.get('nama'))}. Di situs asli, konfirmasi dikirim ke ${aman(d.get('email'))}.</p>
    <dl class="hasil"><dt>Pembayaran</dt><dd>${b.nama}. ${b.lanjut}</dd><dt>Pengiriman</dt><dd>${k.nama}, ${k.ket.toLowerCase()}</dd><dt>Alamat</dt><dd>${aman(d.get('alamat'))}, ${aman(d.get('kota'))} ${aman(d.get('pos'))}</dd></dl>
    <p class="demo">Ini situs demo. Nggak ada tagihan, email, atau paket yang beneran dikirim.</p><a class="tombol" href="koleksi.html">Lanjut belanja</a></div>
    <aside class="nota" aria-label="Ringkasan pesanan"><div>${isi}</div></aside></div>`;
  document.removeEventListener('tas', nota); tas.kosongkan();
  document.title = 'Pesanan masuk | sehari'; scrollTo(0, 0); $('h1', akar).focus({ preventScroll: true });
  if (!tenang) gsap.from('.kasir-form > *', { y: 16, autoAlpha: 0, stagger: 0.07, clearProps: 'all' });
}
if (!tas.isi.length) kosong();
else {
  akar.innerHTML = `<div class="kasir"><form class="kasir-form" id="form" novalidate><h1>Checkout</h1><p class="demo">Mode demo. Nggak ada pembayaran asli, dan data yang kamu isi nggak dikirim ke mana-mana.</p>
    <fieldset><legend>Penerima</legend><div class="petak-grid">${PENERIMA.map(petak).join('')}</div></fieldset>
    <fieldset><legend>Alamat</legend><div class="petak-grid">${ALAMAT.map(petak).join('')}</div></fieldset>
    <fieldset><legend>Pengiriman</legend>${opsi('kurir', KURIR)}</fieldset>
    <fieldset><legend>Pembayaran</legend>${opsi('bayar', BAYAR)}</fieldset>
    <button class="tombol penuh" id="kirim" type="submit"></button></form>
    <aside class="nota" aria-label="Ringkasan pesanan"><details open><summary>Pesanan kamu <span id="nota-total"></span></summary><div id="nota"></div></details></aside></div>`;
  if (matchMedia('(max-width: 56rem)').matches) $('.nota details').open = false;
  nota(); document.addEventListener('tas', nota);
  const f = $('#form');
  f.addEventListener('change', (e) => { if (e.target.name === 'kurir') nota(); const d = isian.find((x) => x[0] === e.target.name); if (d) periksa(d); });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const salah = isian.filter((d) => !periksa(d));
    if (salah.length) return $('#' + salah[0][0]).focus();
    selesai(new FormData(f));
  });
}
