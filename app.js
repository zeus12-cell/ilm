(() => {
  const D = window.ILM;
  const app = document.getElementById('app');
  const bar = document.getElementById('bar');
  const zur = document.getElementById('zurueck');
  const zurText = document.getElementById('zurueck-text');
  const barTitel = document.getElementById('bar-titel');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const gelesen = () => { try { return JSON.parse(localStorage.getItem('ilm-gelesen') || '[]'); } catch { return []; } };
  const lesezeichen = () => { try { return JSON.parse(localStorage.getItem('ilm-lesezeichen') || '{}'); } catch { return {}; } };
  // Bereiche mit Eintrittscode: SHA-256 des Codes (der Code selbst steht nirgends im Code).
  const SPERRE = { dunya: '0de85a4ff2246df816f4d5b07974c9ae1d0dcd16cf50b1e450a70097511099cf' };
  const offen = id => { if (!SPERRE[id]) return true; try { return localStorage.getItem('ilm-offen-' + id) === SPERRE[id]; } catch { return false; } };
  async function sha256(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  const merkIcon = `<svg class="merk-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>`;
  function finde(datei) {
    for (const b of D.bereiche) for (const s of b.serien) { const i = s.teile.findIndex(t => t.datei === datei); if (i >= 0) return { b, s, t: s.teile[i], i }; }
  }
  function weiterKarten() {
    const l = lesezeichen();
    const eintraege = Object.entries(l).map(([datei, p]) => ({ datei, p, ort: finde(datei) })).filter(e => e.ort && offen(e.ort.b.id)).sort((a, b) => b.p.zeit - a.p.zeit).slice(0, 3);
    if (!eintraege.length) return '';
    return `<h2>Weiterlesen</h2>` + eintraege.map(({ datei, p, ort }) => `<div class="karte weiter" style="--farbe:${ort.b.farbe}">
      <a class="zeile" href="${esc(datei)}#weiterlesen" data-zurueck="#/${ort.b.id}/${ort.s.id}"><span class="nr">${merkIcon}</span>
        <div><h3>${esc(ort.t.titel)}</h3><p>${esc(ort.s.titel)} · Teil ${ort.i + 1}${p.abschnitt ? ' · ' + esc(p.abschnitt) : ''}</p></div></a>
      <button class="weg" type="button" data-weg="${esc(datei)}" aria-label="Lesezeichen entfernen">✕</button></div>`).join('');
  }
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
      }).join('') + weiterKarten() + `<p class="fuss">Neue Lernseiten erscheinen hier automatisch.</p>`, 'Ilm');
    app.querySelectorAll('[data-zurueck]').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('ilm-zurueck', a.dataset.zurueck); } catch {} }));
    app.querySelectorAll('[data-weg]').forEach(k => k.addEventListener('click', () => {
      const l = lesezeichen(); delete l[k.dataset.weg];
      try { localStorage.setItem('ilm-lesezeichen', JSON.stringify(l)); } catch {}
      start();
    }));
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

  function codeSeite(b) {
    zeige(`<div class="code" style="--farbe:${b.farbe}">
      <span class="schloss" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none"/></svg></span>
      <h1>${esc(b.titel)}</h1><p class="lead">Gib den Eintrittscode ein.</p>
      <form id="code-form" autocomplete="off">
        <input id="code-feld" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="12" aria-label="Eintrittscode" autocomplete="off" enterkeyhint="go">
        <button type="submit">Öffnen</button>
      </form>
      <p class="code-fehler" id="code-fehler" aria-live="assertive"></p></div>`, b.titel, { text: 'Ilm', ziel: '#/' });
    const feld = document.getElementById('code-feld');
    const fehler = document.getElementById('code-fehler');
    const form = document.getElementById('code-form');
    setTimeout(() => feld.focus(), 50);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (await sha256(feld.value.trim()) === SPERRE[b.id]) {
        try { localStorage.setItem('ilm-offen-' + b.id, SPERRE[b.id]); } catch {}
        bereich(b);
      } else {
        fehler.textContent = 'Falscher Code. Versuch es nochmal.';
        feld.value = '';
        form.classList.remove('wackeln'); void form.offsetWidth; form.classList.add('wackeln');
        if (navigator.vibrate) navigator.vibrate(40);
        feld.focus();
      }
    });
  }

  function serie(b, s) {
    const g = gelesen(); const lz = lesezeichen();
    zeige(`<h1>${esc(s.titel)}</h1><p class="lead">Serie ${s.nummer} · ${s.teile.length} Teile</p>` +
      s.teile.map((t, i) => `<a class="karte${g.includes(t.datei) ? ' erledigt' : ''}" style="--farbe:${b.farbe}" href="${esc(t.datei)}" data-datei="${esc(t.datei)}">
        <div class="zeile"><span class="nr">${g.includes(t.datei) ? '✓' : i + 1}</span><div><h3>${esc(t.titel)}</h3><p>${esc(t.kurz)}</p>${lz[t.datei] ? `<p class="merk">${merkIcon} Lesezeichen${lz[t.datei].abschnitt ? ': ' + esc(lz[t.datei].abschnitt) : ''}</p>` : ''}</div><span class="pfeil" aria-hidden="true">›</span></div></a>`).join(''),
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
    if (b && !offen(b.id)) codeSeite(b); else if (s) serie(b, s); else if (b) bereich(b); else start();
  }

  function kante() { bar.style.setProperty('--edge', window.scrollY > 24 ? 1 : 0); }
  addEventListener('scroll', kante, { passive: true });
  addEventListener('hashchange', route);
  route();

  try { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {}
})();
