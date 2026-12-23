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
  const markierungen = () => { try { return JSON.parse(localStorage.getItem('ilm-markierungen') || '{}'); } catch { return {}; } };
  // Bereiche mit Eintrittscode: SHA-256 des Codes (der Code selbst steht nirgends im Code).
  const SPERRE = { dunya: '0de85a4ff2246df816f4d5b07974c9ae1d0dcd16cf50b1e450a70097511099cf' };
  const offen = id => { if (!SPERRE[id]) return true; try { return localStorage.getItem('ilm-offen-' + id) === SPERRE[id]; } catch { return false; } };
  async function sha256(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  const merkIcon = `<svg class="merk-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>`;
  // Eine Serie enthält entweder direkt Teile oder Gruppen mit Teilen (z. B. Matura → Bücher).
  const teileVon = s => s.gruppen ? s.gruppen.flatMap(g => g.teile) : s.teile;
  function finde(datei) {
    for (const b of D.bereiche) for (const s of b.serien) for (const l of s.gruppen || [s]) {
      const i = l.teile.findIndex(t => t.datei === datei);
      if (i >= 0) return { b, l, t: l.teile[i], i, pfad: `#/${b.id}/${s.id}${l === s ? '' : '/' + l.id}`, einzeln: l !== s };
    }
  }
  function weiterKarten() {
    const l = lesezeichen();
    const eintraege = Object.entries(l).map(([datei, p]) => ({ datei, p, ort: finde(datei) })).filter(e => e.ort && offen(e.ort.b.id)).sort((a, b) => b.p.zeit - a.p.zeit).slice(0, 3);
    if (!eintraege.length) return '';
    return `<h2>Weiterlesen</h2>` + eintraege.map(({ datei, p, ort }) => `<div class="karte weiter" style="--farbe:${ort.b.farbe}">
      <a class="zeile" href="${esc(datei)}#weiterlesen" data-zurueck="${esc(ort.pfad)}"><span class="nr">${merkIcon}</span>
        <div><h3>${esc(ort.t.titel)}</h3><p>${esc(ort.l.titel)}${ort.einzeln ? '' : ` · Teil ${ort.i + 1}`}${p.abschnitt ? ' · ' + esc(p.abschnitt) : ''}</p></div></a>
      <button class="weg" type="button" data-weg="${esc(datei)}" aria-label="Lesezeichen entfernen">✕</button></div>`).join('');
  }
  // Markierte Textstellen, nach Lernseite geordnet (zuletzt markierte Seite zuerst)
  const markierteSeiten = () => Object.entries(markierungen()).map(([datei, m]) => ({ datei, m, ort: finde(datei) }))
    .filter(e => e.m.length && e.ort && offen(e.ort.b.id)).sort((a, b) => Math.max(...b.m.map(x => x.zeit)) - Math.max(...a.m.map(x => x.zeit)));
  const stiftIcon = `<svg class="merk-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3.5l5 5L11 18H6v-5zM4 20h16v2H4z"/></svg>`;
  function markierKarte() {
    const n = markierteSeiten().reduce((a, e) => a + e.m.length, 0);
    return n ? `<h2>Markiert</h2><a class="karte" style="--farbe:#1f3fbf" href="#/markierungen"><div class="zeile"><span class="nr">${stiftIcon}</span>
      <div><h3>Meine Markierungen</h3><p>${n} ${n === 1 ? 'Textstelle' : 'Textstellen'}</p></div><span class="pfeil" aria-hidden="true">›</span></div></a>` : '';
  }
  function markierSeite() {
    const seiten = markierteSeiten();
    zeige(`<h1>Meine Markierungen</h1><p class="lead">${seiten.length ? 'Tippe auf eine Stelle, um sie in der Lernseite zu öffnen.' : 'Noch nichts markiert. Wähle in einer Lernseite Text aus und tippe auf eine Farbe.'}</p>` +
      seiten.map(({ datei, m, ort }) => `<h2>${esc(ort.t.titel)}</h2>` + [...m].sort((a, b) => a.pos - b.pos).map(x =>
        `<a class="karte zitat" data-farbe="${esc(x.farbe)}" href="${esc(datei)}#markierung-${esc(x.id)}"><p>${esc(x.zeig)}</p>${x.abschnitt ? `<small>${esc(x.abschnitt)}</small>` : ''}</a>`).join('')).join(''),
      'Markierungen', { text: 'Ilm', ziel: '#/' });
    app.querySelectorAll('.zitat').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('ilm-zurueck', '#/markierungen'); } catch {} }));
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
        const n = b.serien.reduce((a, s) => a + teileVon(s).length, 0);
        return `<a class="karte bereich" style="--farbe:${b.farbe}" href="#/${b.id}">
          <span class="zahl">${n} ${n === 1 ? 'Lernseite' : 'Lernseiten'}</span>
          <span class="ar" aria-hidden="true">${esc(b.arabisch)}</span>${muster}
          <h3>${esc(b.titel)}</h3><p>${esc(b.untertitel)}</p></a>`;
      }).join('') + weiterKarten() + markierKarte() + `<p class="fuss">Neue Lernseiten erscheinen hier automatisch.</p>`, 'Ilm');
    app.querySelectorAll('[data-zurueck]').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('ilm-zurueck', a.dataset.zurueck); } catch {} }));
    app.querySelectorAll('[data-weg]').forEach(k => k.addEventListener('click', () => {
      const l = lesezeichen(); delete l[k.dataset.weg];
      try { localStorage.setItem('ilm-lesezeichen', JSON.stringify(l)); } catch {}
      start();
    }));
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

  function ordner(b, x, ziel) {
    const g = gelesen(); const teile = teileVon(x);
    const fertig = teile.filter(t => g.includes(t.datei)).length;
    const leer = !teile.length;
    return `<a class="karte" style="--farbe:${b.farbe}" ${leer ? 'aria-disabled="true"' : `href="${esc(ziel)}"`}>
      <div class="zeile"><span class="nr">${x.nummer}</span><div><h3>${esc(x.titel)}</h3><p>${esc(x.beschreibung)}</p></div>
      ${leer ? '<span class="bald">Bald</span>' : '<span class="pfeil" aria-hidden="true">›</span>'}</div>
      ${leer ? '' : `<div class="fortschritt" style="--p:${Math.round(100 * fertig / teile.length)}%" title="${fertig} von ${teile.length} gelesen"><i></i></div>`}
    </a>`;
  }

  function bereich(b) {
    zeige(`<h1>${esc(b.titel)}</h1><p class="lead">${esc(b.untertitel)}</p><h2>Serien</h2>` +
      b.serien.map(s => ordner(b, s, `#/${b.id}/${s.id}`)).join(''), b.titel, { text: 'Ilm', ziel: '#/' });
  }

  function gruppen(b, s) {
    zeige(`<h1>${esc(s.titel)}</h1><p class="lead">${esc(s.beschreibung)}</p>` +
      s.gruppen.map(x => ordner(b, x, `#/${b.id}/${s.id}/${x.id}`)).join(''), s.titel, { text: b.titel, ziel: '#/' + b.id });
  }

  function liste(b, l, lead, zurueck) {
    const g = gelesen(); const lz = lesezeichen();
    zeige(`<h1>${esc(l.titel)}</h1><p class="lead">${esc(lead)}</p>` +
      l.teile.map((t, i) => `<a class="karte${g.includes(t.datei) ? ' erledigt' : ''}" style="--farbe:${b.farbe}" href="${esc(t.datei)}" data-datei="${esc(t.datei)}">
        <div class="zeile"><span class="nr">${g.includes(t.datei) ? '✓' : i + 1}</span><div><h3>${esc(t.titel)}</h3><p>${esc(t.kurz)}</p>${lz[t.datei] ? `<p class="merk">${merkIcon} Lesezeichen${lz[t.datei].abschnitt ? ': ' + esc(lz[t.datei].abschnitt) : ''}</p>` : ''}</div><span class="pfeil" aria-hidden="true">›</span></div></a>`).join(''),
      l.titel, zurueck);
    app.querySelectorAll('[data-datei]').forEach(a => a.addEventListener('click', () => {
      const gel = gelesen(); if (!gel.includes(a.dataset.datei)) gel.push(a.dataset.datei);
      try { localStorage.setItem('ilm-gelesen', JSON.stringify(gel)); sessionStorage.setItem('ilm-zurueck', location.hash); } catch {}
    }));
  }

  function route() {
    const [, bId, sId, gId] = location.hash.replace(/^#/, '').split('/');
    const b = D.bereiche.find(x => x.id === bId);
    const s = b && b.serien.find(x => x.id === sId && teileVon(x).length);
    const g = s && s.gruppen && s.gruppen.find(x => x.id === gId && x.teile.length);
    if (bId === 'markierungen') markierSeite();
    else if (b && !offen(b.id)) codeSeite(b);
    else if (g) liste(b, g, g.beschreibung, { text: s.titel, ziel: `#/${b.id}/${s.id}` });
    else if (s && s.gruppen) gruppen(b, s);
    else if (s) liste(b, s, `Serie ${s.nummer} · ${s.teile.length} Teile`, { text: b.titel, ziel: '#/' + b.id });
    else if (b) bereich(b); else start();
  }

  function kante() { bar.style.setProperty('--edge', window.scrollY > 24 ? 1 : 0); }
  addEventListener('scroll', kante, { passive: true });
  addEventListener('hashchange', route);
  route();

  try { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {}
})();
