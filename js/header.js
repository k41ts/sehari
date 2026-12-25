/* Dipasang tepat setelah <header>, supaya header sudah ada sejak halaman pertama kali tampil. */
const menu = [['koleksi.html', 'Semua'], ['koleksi.html?k=Kaos', 'Kaos'], ['koleksi.html?k=Sweater', 'Sweater'], ['koleksi.html?k=Bawahan', 'Bawahan']];
document.getElementById('header').innerHTML = `<a class="lewati" href="#isi">Langsung ke isi</a>
  <a class="logo" href="index.html">sehari</a>
  <nav aria-label="Kategori">${menu.map(([h, t]) => `<a href="${h}" data-k="${t}">${t}</a>`).join('')}</nav>
  <button class="tombol-menu" type="button" data-buka-menu>Menu</button>
  <button class="tombol-tas" type="button" data-buka-tas>Tas<span class="hitung" data-jumlah hidden>0</span></button>`;
