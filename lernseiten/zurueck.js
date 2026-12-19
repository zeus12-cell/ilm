// Fügt jeder Lernseite einen Zurück-Knopf zur App hinzu.
(() => {
  let ziel = '#/'; try { ziel = sessionStorage.getItem('ilm-zurueck') || '#/'; } catch {}
  const a = document.createElement('a');
  a.href = '../index.html' + ziel;
  a.textContent = '‹ Ilm';
  a.setAttribute('aria-label', 'Zurück zur App');
  a.style.cssText = 'position:fixed;z-index:9999;left:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));padding:10px 16px;min-height:44px;border-radius:99px;font:600 16px/24px Figtree,-apple-system,system-ui,sans-serif;text-decoration:none;color:#fff;background:rgba(18,26,51,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 6px 20px rgba(0,0,0,.2)';
  document.body.appendChild(a);
})();
