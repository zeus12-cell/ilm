// Fügt jeder Lernseite einen Zurück-Knopf zur App und einen Lesezeichen-Knopf hinzu und lädt das Markieren (markieren.js).
(() => {
  const SCHLUESSEL = 'ilm-lesezeichen';
  const datei = 'lernseiten/' + decodeURIComponent(location.pathname.split('/').pop() || '');
  // Dunya-Lernseiten nur mit Eintrittscode (siehe SPERRE in app.js).
  const SPERRE = { dunya: '0de85a4ff2246df816f4d5b07974c9ae1d0dcd16cf50b1e450a70097511099cf' };
  for (const id in SPERRE) {
    let ok = false; try { ok = localStorage.getItem('ilm-offen-' + id) === SPERRE[id]; } catch {}
    if (datei.startsWith('lernseiten/' + id + '-') && !ok) { document.documentElement.style.visibility = 'hidden'; location.replace('../index.html#/' + id); return; }
  }
  const alle = () => { try { return JSON.parse(localStorage.getItem(SCHLUESSEL) || '{}'); } catch { return {}; } };
  const speichere = l => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(l)); return true; } catch { return false; } };

  const stil = document.createElement('style');
  stil.textContent = `
.ilm-knopf{position:fixed;z-index:9999;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:6px;padding:10px 16px;min-height:44px;border:0;border-radius:99px;
  font:600 16px/24px Figtree,-apple-system,system-ui,sans-serif;text-decoration:none;color:#fff;background:rgba(18,26,51,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);
  box-shadow:0 6px 20px rgba(0,0,0,.2);cursor:pointer;transition:transform .16s cubic-bezier(.23,1,.32,1)}
.ilm-knopf:active{transform:scale(.95)}
.ilm-knopf svg{width:18px;height:18px;flex:none}
.ilm-zur{left:12px}
.ilm-merk{right:12px}
.ilm-merk[aria-pressed=true]{background:rgba(31,63,191,.88)}
.ilm-weiter{position:fixed;z-index:9999;left:50%;transform:translateX(-50%);bottom:calc(70px + env(safe-area-inset-bottom,0px));width:min(440px,calc(100vw - 24px));
  display:flex;align-items:center;gap:6px;padding:6px 6px 6px 16px;border-radius:20px;color:#fff;background:rgba(18,26,51,.86);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);
  box-shadow:0 10px 30px rgba(0,0,0,.25);font:15px/1.3 Figtree,-apple-system,system-ui,sans-serif;animation:ilmRein .35s cubic-bezier(.32,.72,0,1) both}
.ilm-weiter span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ilm-weiter b{font-weight:600}
.ilm-weiter button{flex:none;min-height:40px;border:0;border-radius:14px;padding:0 14px;font:600 15px Figtree,-apple-system,system-ui,sans-serif;cursor:pointer;color:#fff;background:#1f3fbf}
.ilm-weiter button.zu{background:none;padding:0 10px;font-size:20px;opacity:.75}
.ilm-meldung{position:fixed;z-index:10000;left:50%;top:calc(14px + env(safe-area-inset-top,0px));transform:translateX(-50%);max-width:calc(100vw - 24px);padding:10px 16px;border-radius:99px;
  color:#fff;background:rgba(18,26,51,.88);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);font:600 15px/1.3 Figtree,-apple-system,system-ui,sans-serif;
  box-shadow:0 6px 20px rgba(0,0,0,.2);pointer-events:none;animation:ilmMeldung 2.4s ease both;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@keyframes ilmRein{from{opacity:0;transform:translate(-50%,16px)}}
@keyframes ilmMeldung{0%{opacity:0;transform:translate(-50%,-8px)}10%,80%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.ilm-weiter,.ilm-meldung{animation-duration:.01s}}
@media print{.ilm-knopf,.ilm-weiter{display:none}}`;
  document.head.appendChild(stil);

  // Zurück zur App
  let ziel = '#/'; try { ziel = sessionStorage.getItem('ilm-zurueck') || '#/'; } catch {}
  const zur = document.createElement('a');
  zur.className = 'ilm-knopf ilm-zur';
  zur.href = '../index.html' + ziel;
  zur.textContent = '‹ Ilm';
  zur.setAttribute('aria-label', 'Zurück zur App');
  document.body.appendChild(zur);

  // Markieren
  const mark = document.createElement('script');
  mark.src = 'markieren.js';
  document.body.appendChild(mark);

  // Lesezeichen
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z" fill="FILL" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  const merk = document.createElement('button');
  merk.type = 'button';
  merk.className = 'ilm-knopf ilm-merk';
  const zeichne = () => {
    const da = !!alle()[datei];
    merk.setAttribute('aria-pressed', da);
    merk.innerHTML = ICON.replace('FILL', da ? 'currentColor' : 'none') + '<span>Merken</span>';
    merk.setAttribute('aria-label', da ? 'Lesezeichen hierher versetzen' : 'Lesezeichen setzen');
  };
  zeichne();
  document.body.appendChild(merk);

  const eigene = el => el.closest('.ilm-knopf,.ilm-weiter,.ilm-meldung');
  const punkte = () => [...document.querySelectorAll('h1,h2,h3,h4,p,li,figure,table,blockquote,summary,pre,img')].filter(el => !eigene(el));

  function abschnitt(el) {
    const sec = el.closest('section');
    const h = sec && sec.querySelector('h2');
    if (h) return h.textContent.trim();
    let titel = '';
    for (const x of document.querySelectorAll('h1,h2')) {
      if (x.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING || x === el) titel = x.textContent.trim(); else break;
    }
    return titel;
  }

  function hierStehen() {
    const oben = 60;
    const liste = punkte();
    let idx = liste.findIndex(el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > oben; });
    if (idx < 0) idx = 0;
    const el = liste[idx];
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    return { idx, off: el ? Math.round(el.getBoundingClientRect().top) : 0, anteil: scrollY / max, abschnitt: el ? abschnitt(el) : '', zeit: Date.now() };
  }

  function melde(text) {
    document.querySelectorAll('.ilm-meldung').forEach(m => m.remove());
    const m = document.createElement('div');
    m.className = 'ilm-meldung'; m.setAttribute('role', 'status'); m.textContent = text;
    document.body.appendChild(m);
    setTimeout(() => m.remove(), 2600);
  }

  merk.addEventListener('click', () => {
    const l = alle(); const p = hierStehen(); l[datei] = p;
    if (!speichere(l)) { melde('Lesezeichen konnte nicht gespeichert werden'); return; }
    zeichne(); weiterWeg();
    melde(p.abschnitt ? `Lesezeichen gesetzt: ${p.abschnitt}` : 'Lesezeichen gesetzt');
  });

  function springe(p) {
    const el = punkte()[p.idx];
    const glatt = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (el) scrollTo({ top: scrollY + el.getBoundingClientRect().top - p.off, behavior: glatt });
    else scrollTo({ top: p.anteil * (document.documentElement.scrollHeight - innerHeight), behavior: glatt });
  }

  // Beim Öffnen: anbieten, dort weiterzulesen, wo das Lesezeichen liegt
  let leiste = null;
  function weiterWeg() { if (leiste) { leiste.remove(); leiste = null; } }
  const p = alle()[datei];
  if (p) {
    if (location.hash === '#weiterlesen') {
      history.replaceState(null, '', location.pathname + location.search);
      const los = () => springe(p);
      if (document.readyState === 'complete') setTimeout(los, 50); else addEventListener('load', () => setTimeout(los, 50), { once: true });
    } else if (!location.hash) {
      leiste = document.createElement('div');
      leiste.className = 'ilm-weiter';
      const t = document.createElement('span');
      t.innerHTML = 'Weiterlesen bei <b></b>';
      t.querySelector('b').textContent = p.abschnitt || 'deinem Lesezeichen';
      const ja = document.createElement('button'); ja.type = 'button'; ja.textContent = 'Springen';
      const nein = document.createElement('button'); nein.type = 'button'; nein.className = 'zu'; nein.textContent = '✕'; nein.setAttribute('aria-label', 'Schliessen');
      ja.addEventListener('click', () => { springe(p); weiterWeg(); });
      nein.addEventListener('click', weiterWeg);
      leiste.append(t, ja, nein);
      document.body.appendChild(leiste);
    }
  }
})();
