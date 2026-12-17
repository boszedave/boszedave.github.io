// Only the four original entry points negotiate language. Explicit choices take precedence.
(() => {
  if (new URLSearchParams(location.search).has('lang')) return;
  const choices = [...document.querySelectorAll('.lang a[hreflang]')];
  for (const tag of navigator.languages || [navigator.language]) {
    const language = tag.split('-')[0];
    const code = language === 'pt' ? (/^pt-PT/i.test(tag) ? 'pt-PT' : 'pt-BR')
               : language === 'zh' ? 'zh-Hant' : language;
    const match = choices.find(link => link.hreflang === code);
    if (!match) continue;
    if (code !== 'en') location.replace(match.href + location.hash);
    break;
  }
})();
