/* Gemeinsame Hilfen aller Missionen: Hinweise an gesperrten Knöpfen, Fachbegriffe zum Antippen, Mission neu starten */
(function () {
  if (window.parent !== window) document.documentElement.classList.add('eingebettet');
  // 1) Hinweise an gesperrten „Weiter“-Knöpfen
  function hinweise() {
    document.querySelectorAll('button[id^="to"]').forEach((b) => {
      let h = b.nextElementSibling && b.nextElementSibling.classList.contains('sperrhinweis') ? b.nextElementSibling : null;
      if (b.disabled && !h) { h = document.createElement('span'); h.className = 'sperrhinweis'; h.textContent = '🔒 wird frei, sobald dieser Teil fertig ist'; b.after(h); }
      if (!b.disabled && h) h.remove();
    });
  }
  hinweise();
  new MutationObserver(hinweise).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['disabled'] });

  // 2) Fachbegriffe
  const G = {
    'Intensität': 'Wie schnell eine Maschine arbeitet: Stück pro Stunde. λ = x / T.',
    'Optimalintensität': 'Das Tempo, bei dem ein Stück am wenigsten kostet (Minimum der variablen Stückkosten).',
    'Potentialfaktor': 'Wird genutzt, aber nicht verbraucht – z. B. Maschine, Gebäude, Arbeitskraft.',
    'Repetierfaktor': 'Wird verbraucht und muss immer wieder beschafft werden – Roh-, Hilfs- und Betriebsstoffe.',
    'limitational': 'Die Faktoren stehen in einem festen Verhältnis. Der knappste Faktor begrenzt die Menge.',
    'substitutional': 'Ein Faktor kann einen anderen ersetzen (Typ A).',
    'Verbrauchsfunktion': 'Zeigt, wie viel von einem Faktor je Stück verbraucht wird – abhängig von der Intensität λ.',
    'variablen Stückkosten': 'Kosten, die für jedes einzelne Stück anfallen (Strom, Material, Lohn …), Zeichen k_v.',
    'Fixkosten': 'Kosten, die immer anfallen – auch wenn nichts produziert wird (Halle, Maschine, Gehälter).',
    'Kapazität': 'Die Menge, die eine Anlage in einer bestimmten Zeit schaffen kann: x = T · λ · n.',
    'Teilminimum': 'Das Minimum eines einzelnen Faktors. Für die Entscheidung zählt aber das Minimum der Summe.',
    'aggregieren': 'Zusammenfassen: Die bewerteten Verbrauchsfunktionen werden addiert.',
    'monetäre Verbrauchsfunktion': 'Verbrauchsfunktion mal Faktorpreis: zeigt den Verbrauch je Stück in Euro, k = v · q.',
    'aggregierte monetäre Verbrauchsfunktion': 'Summe aller monetären Verbrauchsfunktionen = variable Stückkostenfunktion k_v(λ).',
    'Kostenfunktion': 'Gesamtkosten in Abhängigkeit von der Menge: K(x) = K_f + k_v · x.',
    'gebrochen-rational': 'Eine Funktion, bei der die Variable im Nenner steht, z. B. 24/λ.',
    'Gültigkeitsbereich': 'Für welche Mengen eine Formel gilt, z. B. 0 ≤ x ≤ 400.',
    'zeitliche Anpassung': 'Die Arbeitszeit T wird verändert (Überstunden, Kurzarbeit, Schichten).',
    'intensitätsmäßige Anpassung': 'Das Tempo λ der Maschine wird verändert.',
    'quantitative Anpassung': 'Die Anzahl n der Anlagen wird verändert.'
  };
  const keys = Object.keys(G).sort((a, b) => b.length - a.length);
  const re = new RegExp('(' + keys.map((k) => k.replace(/[-]/g, '\\-')).join('|') + ')', 'i');
  let pop = null;
  const schliessen = () => { if (pop) { pop.remove(); pop = null; } };
  function markiere(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => {
      const p = n.parentElement; if (!p || !re.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      if (p.closest('button,input,textarea,select,label,svg,h1,h2,h3,.begriff,.gpop,script,style,.opt,.fb')) return NodeFilter.FILTER_REJECT;
      if (!p.closest('p,li,.say,.kbub,.sb')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT; } });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const m = n.nodeValue.match(re); if (!m) return;
      const key = keys.find((k) => k.toLowerCase() === m[1].toLowerCase()); if (!key) return;
      const block = n.parentElement.closest('p,li,.say,.kbub,.sb'); if (block && block.dataset.gl && block.dataset.gl.split('|').includes(key)) return;
      if (block) block.dataset.gl = (block.dataset.gl ? block.dataset.gl + '|' : '') + key;
      const vor = n.nodeValue.slice(0, m.index), nach = n.nodeValue.slice(m.index + m[1].length);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'begriff'; b.textContent = m[1]; b.dataset.key = key; b.setAttribute('aria-label', m[1] + ' – Erklärung anzeigen');
      const frag = document.createDocumentFragment(); if (vor) frag.append(vor); frag.append(b); if (nach) frag.append(nach);
      n.replaceWith(frag);
    });
  }
  let busy = false;
  const lauf = () => { if (busy) return; busy = true; obs.disconnect(); try { markiere(document.querySelector('main') || document.body); } finally { obs.observe(document.body, { childList: true, subtree: true }); busy = false; } };
  const obs = new MutationObserver(() => { clearTimeout(lauf.t); lauf.t = setTimeout(lauf, 120); });
  lauf();
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.begriff');
    if (!b) { if (!e.target.closest('.gpop')) schliessen(); return; }
    e.preventDefault(); schliessen();
    pop = document.createElement('div'); pop.className = 'gpop'; pop.setAttribute('role', 'tooltip');
    pop.innerHTML = '<b></b><span></span>'; pop.querySelector('b').textContent = b.dataset.key; pop.querySelector('span').textContent = G[b.dataset.key];
    document.body.appendChild(pop);
    const r = b.getBoundingClientRect(), w = pop.offsetWidth;
    pop.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + 'px';
    pop.style.top = (r.bottom + 6 + pop.offsetHeight > window.innerHeight ? r.top - pop.offsetHeight - 6 : r.bottom + 6) + 'px';
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') schliessen(); });
  window.addEventListener('scroll', schliessen, { passive: true });

  // 3) Mission neu starten
  const m = location.pathname.match(/mission(\d)\.html/);
  let gespeichert = false; try { gespeichert = m && localStorage.getItem('typb-mission' + m[1]) !== null; } catch (e) { /* */ }
  if (m && gespeichert) {
    const key = 'typb-mission' + m[1];
    const b = document.createElement('button'); b.className = 'neustart'; b.type = 'button'; b.textContent = '↺ Mission neu starten';
    let sicher = false;
    b.addEventListener('click', () => {
      if (sicher) { try { localStorage.removeItem(key); } catch (e) { /* */ } location.reload(); return; }
      sicher = true; b.textContent = 'Wirklich? Ihr Stand in dieser Mission geht verloren – zum Bestätigen noch einmal tippen.';
      setTimeout(() => { sicher = false; b.textContent = '↺ Mission neu starten'; }, 6000);
    });
    (document.querySelector('main') || document.body).appendChild(b);
  }
})();

// Schieberegler ohne eigene −/+ Knöpfe bekommen welche (wichtig fürs Handy)
(function () {
  function ausstatten(root) {
    const liste = [...root.querySelectorAll('input[type=range]')];
    if (root.matches && root.matches('input[type=range]')) liste.push(root);
    liste.forEach((r) => {
      const nb = (e) => e && e.tagName === 'BUTTON';
      if (r.dataset.regler || nb(r.previousElementSibling) || nb(r.nextElementSibling)) return;
      r.dataset.regler = '1';
      const w = document.createElement('div'); w.className = 'regler';
      r.parentNode.insertBefore(w, r);
      const mk = (d, t) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'rs'; b.textContent = t; b.setAttribute('aria-label', d < 0 ? 'weniger' : 'mehr');
        b.addEventListener('click', () => { const st = Number(r.step) || 1; const v = Math.min(Number(r.max), Math.max(Number(r.min), Number(r.value) + d * st)); if (v === Number(r.value)) return; r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); });
        return b; };
      w.append(mk(-1, '−'), r, mk(1, '+'));
    });
  }
  ausstatten(document);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) ausstatten(n); }))).observe(document.body, { childList: true, subtree: true });
})();
