/* DRUCKREIF – Folien-Navigation der Stations-Seiten
   - eine feste Leiste oben: ‹ zurück · Fortschritt · vor ›
   - zurück immer, vor bis zur weitesten erreichten Folie, Lehrkraft frei
   - eine besuchte Folie bleibt, wie sie war: gelöste Aufgaben bleiben gelöst
   - auf der letzten Folie wird „vor ›“ zu „Station X ›“: Es löst den Abschluss-Knopf der Folie aus
     (Stempel + zurück zum Laufzettel). Ohne Abschluss-Knopf ist es gesperrt; die Lehrkraft darf immer.
   - meldet der App, wo man gerade ist (für den Frage-Knopf)
   gehe(fn) öffnet die nächste Folie; gehe(fn, true) baut sie neu auf (z. B. nach einem geänderten Tipp). */
window.Folien = function (folge, klang) {
  const $ = (s) => document.querySelector(s);
  const lehrkraft = (() => { try { return !!JSON.parse(localStorage.getItem('druckreif-v1') || '{}').lehrkraft; } catch (e) { return false; } })();
  const nav = $('.folien-nav'), folie = $('#folie'), schritte = $('.schritte');
  const zurueck = $('#eins-zurueck'), vor = $('#eins-vor');
  const stNr = (document.title.match(/Station (\d+)/) || [])[1];
  const teil = /Verstehen/.test(document.title) ? 'Verstehen' : 'Erkunden';
  if (schritte && nav && !nav.contains(schritte)) nav.insertBefore(schritte, vor);
  zurueck.innerHTML = '‹<span class="breit-nur">&nbsp;zurück</span>'; zurueck.setAttribute('aria-label', 'Folie zurück');
  const vorNormal = () => { vor.innerHTML = '<span class="breit-nur">vor&nbsp;</span>›'; vor.setAttribute('aria-label', 'Folie vor'); vor.classList.remove('ziel'); };
  vorNormal();

  const verlauf = [], gespeichert = []; let pos = -1;
  const sichern = () => {
    if (pos < 0) return;
    const f = document.createDocumentFragment();
    while (folie.firstChild) f.appendChild(folie.firstChild);
    gespeichert[pos] = { f, s: schritte ? schritte.innerHTML : '' };
  };
  const melde = () => {
    if (window.parent === window) return;
    const titel = (folie.querySelector('.aufgabe-titel') || {}).textContent || '';
    const frage = [...folie.querySelectorAll('.frage')].map((e) => e.textContent.trim()).pop() || '';
    parent.postMessage({ druckreif: 'ort', teil, text: `Folie ${pos + 1}${titel ? ' – ' + titel.trim() : ''}`, frage }, '*');
  };
  const oeffnen = (p) => {
    pos = p;
    const g = gespeichert[p];
    if (g) { folie.innerHTML = ''; folie.appendChild(g.f); if (schritte) schritte.innerHTML = g.s; gespeichert[p] = null; }
    else verlauf[p]();
    knopf(); window.scrollTo({ top: 0 }); melde();
  };
  const naechste = () => { for (let i = pos; i >= 0; i--) { const j = folge.indexOf(verlauf[i]); if (j >= 0) return folge[j + 1] || null; } return null; };
  const abschluss = () => [...folie.querySelectorAll('button')].find((b) => /abschließen/.test(b.textContent) && !b.disabled && b.offsetParent !== null);
  const letzte = () => pos >= 0 && pos === verlauf.length - 1 && !naechste();
  const knopf = () => {
    zurueck.disabled = pos <= 0;
    if (letzte() && stNr !== undefined) {
      const a = abschluss();
      vor.innerHTML = `Station ${stNr}&nbsp;›`; vor.setAttribute('aria-label', a ? `${teil} abschließen und zurück zu Station ${stNr}` : `Zurück zu Station ${stNr}`);
      vor.classList.toggle('ziel', !!a);
      vor.disabled = !(a || lehrkraft);
    } else {
      vorNormal();
      vor.disabled = !(pos < verlauf.length - 1 || (lehrkraft && naechste()));
    }
  };
  new MutationObserver(() => knopf()).observe(folie, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'class'] });

  function gehe(fn, neu) {
    sichern();
    if (verlauf[pos + 1] !== fn || neu) { verlauf.length = pos + 1; gespeichert.length = pos + 1; verlauf.push(fn); }
    oeffnen(pos + 1);
  }
  zurueck.onclick = () => { if (pos > 0) { if (klang) klang(); sichern(); oeffnen(pos - 1); } };
  vor.onclick = () => {
    if (letzte() && stNr !== undefined) {
      const a = abschluss();
      if (a) return a.click();
      if (lehrkraft && window.parent !== window) return parent.postMessage({ druckreif: 'zur-station', station: Number(stNr) }, '*');
      return;
    }
    if (pos < verlauf.length - 1) { if (klang) klang(); sichern(); return oeffnen(pos + 1); }
    const n = lehrkraft && naechste();
    if (n) { if (klang) klang(); gehe(n); }
  };
  return gehe;
};
