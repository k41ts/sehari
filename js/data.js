/* Semua produk ada di sini. Ganti isinya dengan produk asli klien.
   foto: nama file di assets/img tanpa ukuran. Foto pertama jadi foto utama, foto kedua muncul saat hover. */
const S = ['S', 'M', 'L', 'XL'];
const PINGGANG = ['28', '30', '32', '34'];
const PRODUK = [
  { id: 'hoodie-mint', nama: 'Hoodie Basic', warna: 'Mint', harga: 349000, kategori: 'Sweater', ukuran: S, foto: ['hoodie-1', 'hoodie-2', 'jogger-2'], ket: 'Hoodie polos dengan saku depan dan tali yang senada. Warnanya lembut, gampang dipasangin sama celana gelap.', detail: ['Katun fleece 330 gsm', 'Bagian dalam disikat halus', 'Potongan reguler'] },
  { id: 'boxy-putih', nama: 'Kaos Boxy', warna: 'Putih', harga: 159000, kategori: 'Kaos', ukuran: S, habis: ['S'], foto: ['boxy-putih-1', 'boxy-putih-2'], ket: 'Lebar di badan, pas di panjang. Bahannya tebal jadi nggak nerawang.', detail: ['Katun 240 gsm', 'Kerah rib rapat', 'Potongan boxy, bahu turun'] },
  { id: 'cargo-oker', nama: 'Celana Cargo', warna: 'Oker', harga: 329000, kategori: 'Bawahan', ukuran: S, foto: ['cargo-2', 'cargo-1', 'boxy-putih-2'], ket: 'Enam kantong samping dan ujung yang bisa diserut. Jatuhnya ringan, enak dibawa jalan.', detail: ['Katun twill ringan', 'Kantong tempel di kedua sisi', 'Ujung kaki berkaret'] },
  { id: 'washed-abu', nama: 'Kaos Washed', warna: 'Abu tua', harga: 179000, kategori: 'Kaos', ukuran: S, foto: ['washed-abu-1', 'washed-abu-2', 'washed-abu-3'], ket: 'Dicuci dulu sebelum dijual, jadi warnanya sudah pudar dan kainnya langsung lembut.', detail: ['Katun 220 gsm', 'Garment washed', 'Potongan oversized'] },
  { id: 'halfzip-hitam', nama: 'Rajut Half Zip', warna: 'Hitam', harga: 379000, kategori: 'Sweater', ukuran: ['M', 'L', 'XL'], foto: ['halfzip-2', 'halfzip-1'], ket: 'Rajut bertekstur dengan resleting sampai dada. Rapi buat kerja, santai buat nongkrong.', detail: ['Rajut katun akrilik', 'Resleting logam', 'Ujung lengan rib'] },
  { id: 'flare-biru', nama: 'Jeans Flare', warna: 'Biru medium', harga: 359000, kategori: 'Bawahan', ukuran: PINGGANG, foto: ['flare-1', 'flare-2', 'washed-abu-3'], ket: 'Pas di paha, melebar mulai lutut. Bikin kaki kelihatan lebih panjang.', detail: ['Denim stretch 11 oz', 'Pinggang sedang', 'Panjang kaki 80 cm'] },
  { id: 'oversized-hitam', nama: 'Kaos Oversized', warna: 'Hitam', harga: 169000, kategori: 'Kaos', ukuran: S, foto: ['polos-hitam-1', 'polos-hitam-2'], ket: 'Hitam polos, bahu turun, lengan sampai siku. Gampang dipasangin sama apa aja.', detail: ['Katun 200 gsm', 'Lengan sampai siku', 'Potongan oversized'] },
  { id: 'oversized-putih', nama: 'Kaos Oversized', warna: 'Putih', harga: 169000, kategori: 'Kaos', ukuran: S, foto: ['oversized-2', 'oversized-1', 'oversized-3'], ket: 'Lebih panjang dan lebih lega dari Kaos Boxy. Ambil ukuran biasa kamu, longgarnya sudah dihitung.', detail: ['Katun 200 gsm', 'Lengan sampai siku', 'Potongan oversized'] },
  { id: 'jogger-mint', nama: 'Jogger Basic', warna: 'Mint', harga: 299000, kategori: 'Bawahan', ukuran: S, foto: ['jogger-1', 'jogger-2'], ket: 'Pasangan Hoodie Basic. Bisa dipakai satu set atau dipisah.', detail: ['Katun fleece 330 gsm', 'Pinggang karet dengan tali', 'Saku samping'] },
  { id: 'boxy-abu', nama: 'Kaos Boxy', warna: 'Abu muda', harga: 159000, kategori: 'Kaos', ukuran: S, foto: ['boxy-abu-1'], ket: 'Kaos Boxy yang sama, warna abu muda yang adem dan nggak cepat kelihatan kotor.', detail: ['Katun 240 gsm', 'Kerah rib rapat', 'Potongan boxy, bahu turun'] },
  { id: 'baggy-hitam', nama: 'Jeans Baggy', warna: 'Hitam pudar', harga: 369000, kategori: 'Bawahan', ukuran: PINGGANG, habis: ['28'], foto: ['baggy-1', 'polos-hitam-2'], ket: 'Longgar dari pinggang sampai bawah, numpuk sedikit di sepatu.', detail: ['Denim 13 oz', 'Jahitan samping kontras', 'Panjang kaki 82 cm'] },
  { id: 'washed-cokelat', nama: 'Kaos Washed', warna: 'Cokelat', harga: 179000, kategori: 'Kaos', ukuran: S, foto: ['washed-cokelat-1', 'washed-cokelat-2'], ket: 'Cokelat pudar dengan jahitan gelap di ujung lengan.', detail: ['Katun 220 gsm', 'Garment washed', 'Potongan reguler'] },
  { id: 'bahan-taupe', nama: 'Celana Bahan', warna: 'Taupe', harga: 339000, kategori: 'Bawahan', ukuran: PINGGANG, foto: ['bahan-1', 'bahan-2', 'halfzip-2'], ket: 'Celana rapi yang longgarnya pas. Cocok sama loafers, cocok juga sama sneakers.', detail: ['Poliester viscose', 'Potongan lurus', 'Saku samping dan belakang'] },
  { id: 'acid-cokelat', nama: 'Kaos Acid Wash', warna: 'Cokelat tua', harga: 189000, kategori: 'Kaos', ukuran: S, foto: ['acid-1', 'acid-2'], ket: 'Proses cucinya bikin corak tiap potong beda. Yang kamu terima nggak akan persis sama dengan foto.', detail: ['Katun 220 gsm', 'Acid wash', 'Potongan boxy'] },
  { id: 'wide-hitam', nama: 'Celana Wide Leg', warna: 'Hitam', harga: 319000, kategori: 'Bawahan', ukuran: S, foto: ['wide-1', 'wide-2'], ket: 'Pinggang tinggi, kaki lebar, jatuhnya lurus.', detail: ['Poliester viscose', 'Pinggang tinggi', 'Kancing kait depan'] },
  { id: 'boxy-hitam', nama: 'Kaos Aksen Dada', warna: 'Hitam', harga: 169000, kategori: 'Kaos', ukuran: S, foto: ['boxy-hitam-1', 'boxy-hitam-2'], ket: 'Kaos hitam dengan tulisan putih kecil melintang di dada.', detail: ['Katun 240 gsm', 'Aksen sablon di dada', 'Potongan boxy'] },
];
/* Dipakai bareng di foto yang sama. */
const SETELAN = [['hoodie-mint', 'jogger-mint'], ['boxy-putih', 'cargo-oker'], ['washed-abu', 'flare-biru'], ['halfzip-hitam', 'bahan-taupe'], ['oversized-hitam', 'baggy-hitam'], ['washed-cokelat', 'wide-hitam']];
/* Ukuran baju jadi, dalam cm. Angka contoh. */
const PANDUAN = {
  atasan: { kolom: ['Lebar dada', 'Panjang'], isi: { S: [54, 68], M: [57, 70], L: [60, 72], XL: [63, 74] } },
  celana: { kolom: ['Lingkar pinggang', 'Panjang'], isi: { S: [68, 98], M: [74, 100], L: [80, 102], XL: [86, 104], 28: [72, 102], 30: [77, 104], 32: [82, 106], 34: [87, 108] } },
};
const KURIR = [
  { id: 'reguler', nama: 'Reguler', ket: '2–4 hari kerja', ongkir: 18000 },
  { id: 'kilat', nama: 'Kilat', ket: 'Besok sampai', ongkir: 36000 },
  { id: 'instan', nama: 'Instan', ket: '3 jam, khusus Jabodetabek', ongkir: 45000 },
];
const BAYAR = [
  { id: 'qris', nama: 'QRIS', ket: 'GoPay, OVO, DANA, ShopeePay, semua m-banking', lanjut: 'Di situs asli, kode QR muncul di sini.' },
  { id: 'va', nama: 'Transfer virtual account', ket: 'BCA, Mandiri, BNI, BRI', lanjut: 'Di situs asli, nomor virtual account muncul di sini.' },
  { id: 'cod', nama: 'Bayar di tempat', ket: 'Tunai ke kurir', lanjut: 'Siapkan uang tunai saat paket datang.' },
];
const BEBAS_ONGKIR = 500000;
/* false: form checkout boleh diisi apa saja, termasuk dikosongkan (buat tester).
   Ganti ke true kalau nama, email, nomor, dan alamat sudah harus dicek. */
const WAJIB_ISI = false;
