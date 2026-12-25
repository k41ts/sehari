const p = cari(new URLSearchParams(location.search).get('id')) || PRODUK[0];
const pasangan = (SETELAN.find((s) => s.includes(p.id)) || []).filter((id) => id !== p.id);
const skor = (x) => (pasangan.includes(x.id) ? 2 : 0) + ((x.kategori === 'Bawahan') !== (p.kategori === 'Bawahan') ? 1 : 0);
const lain = PRODUK.filter((x) => x.id !== p.id).sort((a, b) => skor(b) - skor(a)).slice(0, 4);
const panduan = PANDUAN[p.kategori === 'Bawahan' ? 'celana' : 'atasan'];
const habis = (u) => (p.habis || []).includes(u);
document.title = `${p.nama} ${p.warna} | sehari`;
$('#produk').innerHTML = `<div class="produk">
  <ul class="galeri galeri-${Math.min(p.foto.length, 3)}" ${p.foto.length > 1 ? `tabindex="0" aria-label="Foto ${p.nama}"` : ''}>${p.foto.map((f, i) => `<li>${foto(f, i ? `${p.nama}, foto ${i + 1}` : `${p.nama} ${p.warna.toLowerCase()}`, '(min-width: 900px) 60vw, 100vw', i ? 'loading="lazy"' : 'fetchpriority="high"')}</li>`).join('')}</ul>
  ${p.foto.length > 1 ? `<p class="urutan" aria-hidden="true">1/${p.foto.length}</p>` : ''}
  <div class="info"><h1>${p.nama}</h1><p class="info-harga">${rp(p.harga)}</p><p class="redup">${p.warna}</p><p class="info-ket">${p.ket}</p>
    <form id="beli" novalidate><fieldset><legend>Ukuran</legend><div class="ukuran">${p.ukuran.map((u) => `<label><input type="radio" name="ukuran" value="${u}" ${habis(u) ? 'disabled' : ''} ${p.ukuran.length === 1 ? 'checked' : ''} aria-label="${u}${habis(u) ? ', habis' : ''}"><span>${u}</span></label>`).join('')}</div></fieldset>
      <p class="galat" id="galat" role="alert" hidden>Pilih ukuran dulu ya.</p>
      <button class="tombol penuh" type="submit">Masukkan ke tas</button></form>
    <details open><summary>Detail</summary><ul>${p.detail.map((d) => `<li>${d}</li>`).join('')}</ul></details>
    <details><summary>Panduan ukuran</summary><div><table><thead><tr><th scope="col">Ukuran</th>${panduan.kolom.map((k) => `<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${p.ukuran.map((u) => `<tr><th scope="row">${u}</th>${panduan.isi[u].map((n) => `<td>${n} cm</td>`).join('')}</tr>`).join('')}</tbody></table><p class="redup catatan">Diukur dari baju jadi, selisih 1–2 cm itu wajar.</p></div></details>
    <details><summary>Pengiriman dan tukar ukuran</summary><p>Reguler 2–4 hari kerja. Gratis ongkir mulai ${rp(BEBAS_ONGKIR)}. Ukuran bisa ditukar dalam 14 hari selama label masih terpasang.</p></details>
  </div></div>
  <section aria-labelledby="j-lain"><div class="kepala"><h2 id="j-lain">Cocok dipakai bareng</h2></div><div class="grid">${lain.map((x) => kartu(x)).join('')}</div></section>`;
$('.galeri').addEventListener('scroll', (e) => { $('.urutan').textContent = `${Math.round(e.target.scrollLeft / e.target.clientWidth) + 1}/${p.foto.length}`; }, { passive: true });
const form = $('#beli');
form.addEventListener('change', () => { $('#galat').hidden = true; });
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = form.querySelector('input:checked')?.value;
  if (!u) { $('#galat').hidden = false; $('input:enabled', form).focus(); if (!tenang) gsap.fromTo('.ukuran', { x: 0 }, { keyframes: { x: [0, -8, 7, -4, 0] }, duration: 0.32, clearProps: 'x' }); return; }
  tas.tambah(p.id, u);
  const g = $('.galeri'), n = g.scrollWidth > g.clientWidth + 4 ? Math.round(g.scrollLeft / g.clientWidth) : 0;
  terbangKeTas($$('img', g)[n]);
});
if (!tenang) gsap.from('.info > *', { y: 14, autoAlpha: 0, stagger: 0.05, duration: 0.6, clearProps: 'all' });
munculkan('.galeri li:not(:first-child), .grid .kartu');
