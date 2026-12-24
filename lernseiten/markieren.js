// Textstellen in den Lernseiten mit Farbe markieren. Wird von zurueck.js geladen.
// Der Text wird dafür direkt in der Seite in <ilm-mark> eingefasst. Gespeichert wird der markierte Text
// mit etwas Umgebung, damit eine Markierung auch nach kleinen Textänderungen wiedergefunden wird.
(() => {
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
  stil.textContent = Object.entries(FARBEN).map(([id, [, f]]) => `ilm-mark[data-farbe=${id}]{background:${f};color:#121a33}`).join('\n') + `
ilm-mark{border-radius:3px;-webkit-box-decoration-break:clone;box-decoration-break:clone;cursor:pointer;-webkit-print-color-adjust:exact;print-color-adjust:exact}
ilm-mark sup.fn,ilm-mark .ts{color:inherit}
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
  const beobachter = new MutationObserver(aenderung);
  function male() {
    beobachter.disconnect();
    // Alte Einfassungen lösen, dann alles neu einfassen
    const eltern = new Set();
    document.querySelectorAll('ilm-mark,ilm-text').forEach(e => { eltern.add(e.parentNode); e.replaceWith(...e.childNodes); });
    eltern.forEach(e => e.normalize());
    seite = lies();
    gemalt = hier().map(m => ({ m, ort: finde(seite, m) })).filter(g => g.ort);
    const wer = []; // zu jedem Zeichen die Markierung, die oben liegt
    for (const g of gemalt) for (let k = g.ort[0]; k < g.ort[1]; k++) wer[k] = g.m;
    // Von hinten nach vorne, damit die vorderen Stellen im selben Textknoten gültig bleiben
    for (let e = seite.text.length - 1; e >= 0; e--) {
      if (!wer[e]) continue;
      let a = e;
      while (a > 0 && wer[a - 1] === wer[e] && seite.von[a - 1] === seite.von[e]) a--;
      if (seite.text.slice(a, e + 1).trim()) {
        const n = seite.knoten[seite.von[e]];
        // In Flex- und Grid-Kästen würde geteilter Text auseinanderfallen: zuerst als Ganzes einfassen.
        if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) { const t = document.createElement('ilm-text'); n.replaceWith(t); t.append(n); }
        const teil = n.splitText(seite.stelle[a]);
        teil.splitText(seite.stelle[e] + 1 - seite.stelle[a]);
        const mark = document.createElement('ilm-mark');
        mark.dataset.id = wer[e].id; mark.dataset.farbe = wer[e].farbe;
        teil.replaceWith(mark); mark.append(teil);
      }
      e = a;
    }
    // Leere Textreste vom Teilen entfernen
    document.querySelectorAll('ilm-mark').forEach(m => [m.previousSibling, m.nextSibling].forEach(n => { if (n && n.nodeType === 3 && !n.data) n.remove(); }));
    seite = lies();
    beobachter.observe(document.body, { childList: true, characterData: true, subtree: true });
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
      vor: s.text.slice(Math.max(0, a - UMGEBUNG), a), nach: s.text.slice(b, b + UMGEBUNG), zeit: Date.now()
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
  // Markierungen, die in der aktuellen Auswahl liegen
  const inAuswahl = () => auswahl ? gemalt.filter(g => g.ort[0] < auswahl[1] && g.ort[1] > auswahl[0]).map(g => g.m.id) : [];

  function zeige(rechteck) {
    leiste.querySelectorAll('[data-farbe]').forEach(k => k.setAttribute('aria-pressed', !!aktiv && aktiv.farbe === k.dataset.farbe));
    loeschen.style.display = aktiv || inAuswahl().length ? '' : 'none';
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
    } else if (auswahl && k === loeschen) {
      const weg = inAuswahl();
      speichere(hier().filter(m => !weg.includes(m.id)));
      male(); getSelection().removeAllRanges();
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
    const mark = e.target.closest('ilm-mark');
    const treffer = mark && !mark.closest('a,button,summary,label') && gemalt.find(g => g.m.id === mark.dataset.id);
    if (!treffer) { if (aktiv) zu(); return; }
    auswahl = null; aktiv = treffer.m;
    zeige({ top: e.clientY, bottom: e.clientY });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !leiste.hidden) zu(); });

  // Manche Teile der Seite (Reiter, Quiz) werden neu aufgebaut: dann neu einfärben
  let plan = 0;
  function aenderung(l) {
    if (plan || l.every(x => { const el = x.target.nodeType === 1 ? x.target : x.target.parentElement; return !el || el.closest(EIGENE + ',svg') || [...x.addedNodes, ...x.removedNodes].some(n => n.matches?.(EIGENE)); })) return;
    plan = setTimeout(() => { plan = 0; if (hier().length) male(); }, 150);
  }
  addEventListener('storage', e => { if (e.key === SCHLUESSEL) male(); });
  male();
})();
