(() => {
  const D = window.ILM;
  const app = document.getElementById('app');
  const bar = document.getElementById('bar');
  const zur = document.getElementById('zurueck');
  const zurText = document.getElementById('zurueck-text');
  const barTitel = document.getElementById('bar-titel');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const gelesen = () => { try { return JSON.parse(localStorage.getItem('ilm-gelesen') || '[]'); } catch { return []; } };
  const muster = `<svg class="muster" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4"><rect x="20" y="20" width="60" height="60"/><rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="14"/></g></svg>`;
  let tiefe = 0;

  function zeige(html, titel, zurueck) {
    const neu = location.hash.split('/').length;
    const rueckwaerts = neu < tiefe; tiefe = neu;
    app.innerHTML = `<div class="screen${rueckwaerts ? ' zur' : ''}">${html}</div>`;
    barTitel.textContent = titel || '';
    zur.hidden = !zurueck;
    if (zurueck) { zurText.textContent = zurueck.text; zur.onclick = () => { location.hash = zurueck.ziel; }; }
    window.scrollTo(0, 0); kante();
  }

  function start() {
    zeige(`<h1>Ilm</h1><p class="lead">Lernseiten zu Videos, in zwei Wissensbereichen.</p>` +
      D.bereiche.map(b => {
        const n = b.serien.reduce((a, s) => a + s.teile.length, 0);
        return `<a class="karte bereich" style="--farbe:${b.farbe}" href="#/${b.id}">
          <span class="zahl">${n} ${n === 1 ? 'Lernseite' : 'Lernseiten'}</span>
          <span class="ar" aria-hidden="true">${esc(b.arabisch)}</span>${muster}
          <h3>${esc(b.titel)}</h3><p>${esc(b.untertitel)}</p></a>`;
      }).join('') + `<p class="fuss">Neue Lernseiten erscheinen hier automatisch.</p>`, 'Ilm');
  }

  function bereich(b) {
    const g = gelesen();
    zeige(`<h1>${esc(b.titel)}</h1><p class="lead">${esc(b.untertitel)}</p><h2>Serien</h2>` +
      b.serien.map(s => {
        const fertig = s.teile.filter(t => g.includes(t.datei)).length;
        const leer = !s.teile.length;
        return `<a class="karte" style="--farbe:${b.farbe}" ${leer ? 'aria-disabled="true"' : `href="#/${b.id}/${s.id}"`}>
          <div class="zeile"><span class="nr">${s.nummer}</span><div><h3>${esc(s.titel)}</h3><p>${esc(s.beschreibung)}</p></div>
          ${leer ? '<span class="bald">Bald</span>' : '<span class="pfeil" aria-hidden="true">›</span>'}</div>
          ${leer ? '' : `<div class="fortschritt" style="--p:${Math.round(100 * fertig / s.teile.length)}%" title="${fertig} von ${s.teile.length} gelesen"><i></i></div>`}
        </a>`;
      }).join(''), b.titel, { text: 'Ilm', ziel: '#/' });
  }

  function serie(b, s) {
    const g = gelesen();
    zeige(`<h1>${esc(s.titel)}</h1><p class="lead">Serie ${s.nummer} · ${s.teile.length} Teile</p>` +
      s.teile.map((t, i) => `<a class="karte${g.includes(t.datei) ? ' erledigt' : ''}" style="--farbe:${b.farbe}" href="${esc(t.datei)}" data-datei="${esc(t.datei)}">
        <div class="zeile"><span class="nr">${g.includes(t.datei) ? '✓' : i + 1}</span><div><h3>${esc(t.titel)}</h3><p>${esc(t.kurz)}</p></div><span class="pfeil" aria-hidden="true">›</span></div></a>`).join(''),
      s.titel, { text: b.titel, ziel: '#/' + b.id });
    app.querySelectorAll('[data-datei]').forEach(a => a.addEventListener('click', () => {
      const l = gelesen(); if (!l.includes(a.dataset.datei)) l.push(a.dataset.datei);
      try { localStorage.setItem('ilm-gelesen', JSON.stringify(l)); sessionStorage.setItem('ilm-zurueck', location.hash); } catch {}
    }));
  }

  function route() {
    const [, bId, sId] = location.hash.replace(/^#/, '').split('/');
    const b = D.bereiche.find(x => x.id === bId);
    const s = b && b.serien.find(x => x.id === sId && x.teile.length);
    if (s) serie(b, s); else if (b) bereich(b); else start();
  }

  function kante() { bar.style.setProperty('--edge', window.scrollY > 24 ? 1 : 0); }
  addEventListener('scroll', kante, { passive: true });
  addEventListener('hashchange', route);
  route();

  try { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {}
})();
