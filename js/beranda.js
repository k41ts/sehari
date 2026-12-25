const isi = (sel, ids, sizes) => { $(sel).innerHTML = ids.map((id) => kartu(cari(id), sizes)).join(''); };
isi('#baru', ['hoodie-mint', 'halfzip-hitam', 'boxy-abu', 'baggy-hitam', 'oversized-hitam', 'cargo-oker', 'washed-cokelat', 'boxy-putih'], '(min-width: 900px) 25vw, 78vw');
isi('#setelan', ['washed-abu', 'flare-biru']);
isi('#bawahan', ['flare-biru', 'bahan-taupe', 'jogger-mint', 'wide-hitam'], '(min-width: 900px) 25vw, 100vw');

if (!tenang) {
  munculkan('.grid .kartu, .setelan-isi > *');
  gsap.fromTo('.setelan-foto img', { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.setelan', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.matchMedia().add('(min-width: 56.01rem)', () => { gsap.fromTo('.lebar img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.lebar', start: 'top bottom', end: 'bottom top', scrub: true } }); });
}
