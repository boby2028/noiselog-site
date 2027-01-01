(() => {
  const key = 'noiselog-language-v1';
  const url = new URL(location.href);
  const explicit = url.searchParams.get('lang');
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  function remember(value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }
  if (explicit === 'zh' || explicit === 'en') {
    choice = explicit;
    if (remember(choice)) {
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-language], a.lang[hreflang]');
    if (!link) return;
    const lang = link.lang === 'en' ? 'en' : 'zh';
    const target = new URL(link.href);
    if (link.dataset.language && location.hash && document.getElementById(location.hash.slice(1))) target.hash = location.hash;
    if (!remember(lang) && location.protocol !== 'file:') target.searchParams.set('lang', lang);
    link.href = target.href;
  }, true);
})();
