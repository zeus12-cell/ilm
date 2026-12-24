// Textstellen in den Lernseiten mit Farbe markieren. Wird von zurueck.js geladen.
// Die Seite selbst wird nicht verändert (CSS Custom Highlight API). Gespeichert wird der markierte Text
// mit etwas Umgebung, damit eine Markierung auch nach kleinen Textänderungen wiedergefunden wird.
(() => {
  if (!window.CSS || !CSS.highlights || !window.Highlight) return;
  const SCHLUESSEL = 'ilm-markierungen';
  const FARBEN = { gelb: ['Gelb', '#ffe066'], gruen: ['Grün', '#a5e8b0'], blau: ['Blau', '#a9d3ff'], rosa: ['Rosa', '#ffb8d2'] };
  const UMGEBUNG = 40;
  const datei = 'lernseiten/' + decodeURIComponent(location.pathname.split('/').pop() || '');
  const alle = () => { try { return JSON.parse(localStorage.getItem(SCHLUESSEL) || '{}'); } catch { return {}; } };
  const hier = () => alle()[datei] || [];
  function speichere(liste) {
    const a = alle();
    if (liste.length) a[datei] = liste; else delete a[datei];
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(a)); return true; } catch { melde('Markierung konnte nicht gespeichert werden'); return false; }
  }

  const stil = document.createElement('style');
  stil.textContent = Object.entries(FARBEN).map(([id, [, f]]) => `::highlight(ilm-${id}){background-color:${f};color:#121a33}`).join('\n') + `
.ilm-farben{position:fixed;z-index:10001;left:50%;transform:translateX(-50%);bottom:calc(70px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:2px;padding:4px 8px;border-radius:99px;
  color:#fff;background:rgba(18,26,51,.92);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 10px 30px rgba(0,0,0,.3);-webkit-user-select:none;user-select:none;touch-action:manipulation}
.ilm-farben[hidden]{display:none}
.ilm-farben.oben{bottom:auto;top:calc(64px + env(safe-area-inset-top,0px))}
.ilm-farben button{display:grid;place-items:center;min-width:46px;height:46px;padding:0;border:0;border-radius:99px;background:none;color:inherit;font:600 15px Figtree,-apple-system,system-ui,sans-serif;cursor:pointer}
.ilm-farben button:focus-visible{outline:3px solid #fff;outline-offset:-3px}
.ilm-farben i{display:block;width:28px;height:28px;border-radius:50%;background:var(--f)}
.ilm-farben [aria-pressed=true] i{box-shadow:0 0 0 3px #121a33,0 0 0 5px #fff}
.ilm-farben .loeschen{padding:0 12px}
@media print{.ilm-farben{display:none}}`;
  document.head.appendChild(stil);

  function melde(text) {
    document.querySelectorAll('.ilm-meldung').forEach(m => m.remove());
    const m = document.createElement('div');
    m.className = 'ilm-meldung'; m.setAttribute('role', 'status'); m.textContent = text;
    document.body.appendChild(m);
    setTimeout(() => m.remove(), 2600);
  }

  // Ganzer Seitentext als eine Zeichenkette; zu jedem Zeichen ist bekannt, wo es auf der Seite steht.
  const EIGENE = '.ilm-knopf,.ilm-weiter,.ilm-meldung,.ilm-farben';
  const AUSGENOMMEN = `script,style,noscript,svg,button,input,textarea,select,${EIGENE}`;
  function lies() {
    const knoten = [], von = [], stelle = [];
    let text = '';
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (n.parentElement.closest(AUSGENOMMEN)) continue;
      const nr = knoten.push(n) - 1;
      for (let i = 0; i < n.data.length; i++) {
        const leer = /\s/.test(n.data[i]);
        if (leer && (!text || text.endsWith(' '))) continue;
        text += leer ? ' ' : n.data[i]; von.push(nr); stelle.push(i);
      }
    }
    return { text, knoten, von, stelle };
  }

  // Von einer Auswahl zu Anfang und Ende im Seitentext
  function ausAuswahl(s, r) {
    let a = -1, b = -1;
    const drin = s.knoten.map(n => r.intersectsNode(n));
    for (let k = 0; k < s.text.length; k++) {
      const n = s.knoten[s.von[k]];
      if (!drin[s.von[k]] || (n === r.startContainer && s.stelle[k] < r.startOffset) || (n === r.endContainer && s.stelle[k] >= r.endOffset)) continue;
      if (a < 0) a = k;
      b = k + 1;
    }
    while (a < b && s.text[a] === ' ') a++;
    while (b > a && s.text[b - 1] === ' ') b--;
    return a >= 0 && b > a ? [a, b] : null;
  }

  // Pro Textknoten ein Bereich, damit nur Text gefärbt wird und keine ganzen Kästen
  function bereiche(s, [a, b]) {
    const liste = [];
    for (let k = a; k < b;) {
      const nr = s.von[k]; let e = k;
      while (e + 1 < b && s.von[e + 1] === nr) e++;
      if (s.text.slice(k, e + 1).trim()) {
        const r = document.createRange();
        r.setStart(s.knoten[nr], s.stelle[k]); r.setEnd(s.knoten[nr], s.stelle[e] + 1);
        liste.push(r);
      }
      k = e + 1;
    }
    return liste;
  }

  const gleichHinten = (x, y) => { let i = 0; while (i < x.length && i < y.length && x[x.length - 1 - i] === y[y.length - 1 - i]) i++; return i; };
  const gleichVorne = (x, y) => { let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++; return i; };
  function stellen(text, suche) {
    const l = []; if (!suche) return l;
    for (let i = text.indexOf(suche); i >= 0; i = text.indexOf(suche, i + 1)) l.push(i);
    return l;
  }

  function finde(s, m) {
    // 1. Gleicher Text: bei mehreren Treffern zählt die Umgebung, dann die Nähe zur alten Stelle.
    let best = null;
    for (const a of stellen(s.text, m.text)) {
      const b = a + m.text.length;
      const passt = gleichHinten(s.text.slice(Math.max(0, a - UMGEBUNG), a), m.vor) + gleichVorne(s.text.slice(b, b + UMGEBUNG), m.nach);
      const wert = passt - Math.abs(a - m.pos) / 1e6;
      if (!best || wert > best.wert) best = { wert, passt, ort: [a, b] };
    }
    if (best && (best.passt >= 6 || m.text.length >= 20)) return best.ort;
    // 2. Text wurde geändert: zwischen gleichem Anfang und gleichem Ende suchen.
    const max = m.text.length * 1.5 + 30, min = m.text.length * .5 - 10;
    const paare = [[m.vor.slice(-20), m.nach.slice(0, 20), false]];
    if (m.text.length >= 40) paare.push([m.text.slice(0, 16), m.text.slice(-16), true], [m.vor.slice(-20), m.text.slice(-16), 'ende'], [m.text.slice(0, 16), m.nach.slice(0, 20), 'anfang']);
    for (const [links, rechts, innen] of paare) {
      if (links.length < 10 || rechts.length < 10) continue;
      let nah = null;
      for (const l of stellen(s.text, links)) {
        const a = innen === true || innen === 'anfang' ? l : l + links.length;
        const r = s.text.indexOf(rechts, l + links.length);
        if (r < 0) continue;
        const b = innen === true || innen === 'ende' ? r + rechts.length : r;
        if (b <= a || b - a > max || b - a < min) continue;
        if (!nah || Math.abs(a - m.pos) < Math.abs(nah[0] - m.pos)) nah = [a, b];
      }
      if (nah) return nah;
    }
    return null;
  }

  let seite, gemalt = [];
  function male() {
    seite = lies();
    gemalt = hier().map(m => { const ort = finde(seite, m); return ort && { m, ort, r: bereiche(seite, ort) }; }).filter(Boolean);
    for (const f in FARBEN) {
      const h = new Highlight();
      gemalt.forEach(g => { if (g.m.farbe === f) g.r.forEach(r => h.add(r)); });
      CSS.highlights.set('ilm-' + f, h);
    }
  }

  // Lesbarer Text für die Übersicht: ohne Fussnotenzahlen, mit Abstand zwischen Absätzen
  const block = n => n.parentElement.closest('p,li,h1,h2,h3,h4,td,th,small,blockquote,cite,figcaption,summary,div,section');
  function lesbar(s, ort) {
    let t = '', vorher = null;
    for (const r of bereiche(s, ort)) {
      const n = r.startContainer;
      if (n.parentElement.closest('sup.fn')) continue;
      if (vorher && vorher !== block(n)) t += ' ';
      t += r.toString(); vorher = block(n);
    }
    return t.replace(/\s+/g, ' ').trim();
  }
  function abschnitt(n) {
    const h = n.parentElement.closest('section')?.querySelector('h2');
    if (!h) return '';
    const k = h.cloneNode(true); k.querySelectorAll('sup').forEach(x => x.remove());
    return k.textContent.trim();
  }

  function markiere([a, b], farbe) {
    // Überlappt die Auswahl eine Markierung in derselben Farbe, wird daraus eine; ganz überdeckte fallen weg.
    const entfernt = new Set(); let weg;
    do {
      weg = gemalt.filter(g => g.ort[0] < b && g.ort[1] > a && (g.m.farbe === farbe || (g.ort[0] >= a && g.ort[1] <= b)));
      gemalt = gemalt.filter(g => !weg.includes(g));
      for (const g of weg) { a = Math.min(a, g.ort[0]); b = Math.max(b, g.ort[1]); }
      weg.forEach(g => entfernt.add(g.m.id));
    } while (weg.length);
    const s = seite;
    const neu = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), farbe, text: s.text.slice(a, b), pos: a,
      vor: s.text.slice(Math.max(0, a - UMGEBUNG), a), nach: s.text.slice(b, b + UMGEBUNG),
      zeig: lesbar(s, [a, b]).slice(0, 400), abschnitt: abschnitt(s.knoten[s.von[a]]), zeit: Date.now()
    };
    speichere([...hier().filter(m => !entfernt.has(m.id)), neu]);
    male();
  }

  // Farbleiste: erscheint bei einer Textauswahl oder beim Tippen auf eine Markierung
  const leiste = document.createElement('div');
  leiste.className = 'ilm-farben'; leiste.hidden = true;
  leiste.setAttribute('role', 'toolbar'); leiste.setAttribute('aria-label', 'Markieren');
  leiste.innerHTML = Object.entries(FARBEN).map(([id, [name, f]]) => `<button type="button" data-farbe="${id}" aria-label="${name} markieren"><i style="--f:${f}"></i></button>`).join('') +
    '<button type="button" class="loeschen">Löschen</button>';
  document.body.appendChild(leiste);
  const loeschen = leiste.querySelector('.loeschen');
  let auswahl = null, aktiv = null;

  function zeige(rechteck) {
    leiste.querySelectorAll('[data-farbe]').forEach(k => k.setAttribute('aria-pressed', !!aktiv && aktiv.farbe === k.dataset.farbe));
    loeschen.style.display = aktiv ? '' : 'none';
    leiste.hidden = false;
    leiste.classList.toggle('oben', rechteck.bottom > innerHeight - 130 && rechteck.top > 130);
  }
  function zu() { leiste.hidden = true; auswahl = aktiv = null; }

  function pruefe() {
    const sel = getSelection();
    const r = sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0) : null;
    const ort = r && ausAuswahl(seite = lies(), r);
    if (!ort) { if (auswahl) zu(); return; }
    auswahl = ort; aktiv = null;
    zeige(r.getBoundingClientRect());
  }
  let warte;
  document.addEventListener('selectionchange', () => { clearTimeout(warte); warte = setTimeout(pruefe, 200); });

  function waehle(k) {
    if (aktiv) {
      const id = aktiv.id;
      speichere(k === loeschen ? hier().filter(m => m.id !== id) : hier().map(m => m.id === id ? { ...m, farbe: k.dataset.farbe } : m));
      male();
    } else if (auswahl) {
      male(); markiere(auswahl, k.dataset.farbe);
      getSelection().removeAllRanges();
    }
    zu();
  }
  // Schon beim Berühren reagieren, nicht erst beim Klick: Auf dem iPhone hebt ein Tippen zuerst die Auswahl auf,
  // und der Klick kommt dann oft gar nicht mehr an. preventDefault hält die Auswahl und verhindert einen Klick darunter.
  const druecke = e => { e.preventDefault(); const k = e.target.closest('button'); if (k) waehle(k); };
  leiste.addEventListener('touchstart', druecke, { passive: false });
  leiste.addEventListener('mousedown', druecke);
  leiste.addEventListener('click', e => { const k = e.target.closest('button'); if (k && !leiste.hidden) waehle(k); }); // Tastatur, VoiceOver

  // Tippen auf eine Markierung. Nicht über click: Den löst das iPhone auf normalem Text nicht aus.
  let start = null;
  document.addEventListener('pointerdown', e => {
    start = e.isPrimary && getSelection().isCollapsed && !e.target.closest(EIGENE) ? { x: e.clientX, y: e.clientY, zeit: Date.now() } : null;
  });
  document.addEventListener('pointercancel', () => { start = null; });
  document.addEventListener('pointerup', e => {
    const s = start; start = null;
    if (!s || Date.now() - s.zeit > 500 || Math.hypot(e.clientX - s.x, e.clientY - s.y) > 10 || !getSelection().isCollapsed) return;
    const treffer = e.target.closest('a,button,summary,input,label') ? null :
      [...gemalt].reverse().find(g => g.r.some(r => [...r.getClientRects()].some(q => e.clientX >= q.left - 4 && e.clientX <= q.right + 4 && e.clientY >= q.top - 5 && e.clientY <= q.bottom + 5)));
    if (!treffer) { if (aktiv) zu(); return; }
    auswahl = null; aktiv = treffer.m;
    zeige({ top: e.clientY, bottom: e.clientY });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !leiste.hidden) zu(); });

  // Manche Teile der Seite (Reiter, Quiz) werden neu aufgebaut: dann neu einfärben
  let plan = 0;
  new MutationObserver(l => {
    if (plan || l.every(x => { const el = x.target.nodeType === 1 ? x.target : x.target.parentElement; return !el || el.closest(EIGENE + ',svg') || [...x.addedNodes, ...x.removedNodes].some(n => n.matches?.(EIGENE)); })) return;
    plan = setTimeout(() => { plan = 0; male(); }, 150);
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
  addEventListener('storage', e => { if (e.key === SCHLUESSEL) male(); });
  male();

  // Aus der Übersicht in der App direkt zur Markierung springen
  const ziel = location.hash.match(/^#markierung-(\w+)$/);
  if (ziel) {
    history.replaceState(null, '', location.pathname + location.search);
    const los = () => setTimeout(() => {
      const g = gemalt.find(x => x.m.id === ziel[1]);
      if (!g) { melde('Diese Stelle wurde im Text geändert'); return; }
      for (let d = g.r[0].startContainer.parentElement.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
      const glatt = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      scrollTo({ top: scrollY + g.r[0].getBoundingClientRect().top - innerHeight * .3, behavior: glatt });
    }, 60);
    if (document.readyState === 'complete') los(); else addEventListener('load', los, { once: true });
  }
})();
