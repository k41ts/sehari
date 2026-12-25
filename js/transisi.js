/* Transisi antar halaman. Cuma lewat http(s), karena browser nggak mendukungnya untuk file yang dibuka langsung. */
if (location.protocol.startsWith('http') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.head.insertAdjacentHTML('beforeend', '<style>@view-transition { navigation: auto; }</style>');
}
/* boleh batal kapan saja (misalnya user cepat pindah), jadi jangan dianggap error */
for (const n of ['pageswap', 'pagereveal']) addEventListener(n, (e) => { const t = e.viewTransition; if (t) [t.ready, t.finished, t.updateCallbackDone].forEach((p) => p?.catch(() => {})); });
