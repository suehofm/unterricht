(() => {
  'use strict';
  const D = window.TYPB;
  // Lehrkraft-Modus: index.html?lehrkraft schaltet alle Teile der Missionen frei, ?lehrkraft=0 schaltet ihn aus
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('lehrkraft')) { if (q.get('lehrkraft') === '0') localStorage.removeItem('typb-lehrkraft'); else setTimeout(() => lehrkraftAnmelden(), 300); }
  } catch (e) { /* ohne Speicher */ }
  // Lehrkraft-Modus nur mit Passwort (gespeichert ist nur der SHA-256-Fingerabdruck, nicht das Passwort selbst)
  const LK_HASH = 'e87b56c57cd1595e29cf8f77b39a88d1d169db1ce8db098c1366d448161ed133';
  async function sha256(t) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  function lehrkraftAnmelden() {
    overlay(`<h2>Lehrkraft-Modus</h2><p>Bitte das Passwort eingeben. Im Lehrkraft-Modus sind alle Stationen und Teile freigeschaltet.</p>
      <form id="lkform"><input id="lkpw" type="password" autocomplete="current-password" aria-label="Passwort" style="width:100%;font:inherit;padding:10px;border:2.5px solid var(--ink);border-radius:12px">
      <div id="lkfb"></div><div class="row" style="margin-top:10px"><button class="btn" type="submit">Anmelden</button><button class="btn ghost" type="button" data-close>Abbrechen</button></div></form>`, (ov) => {
      const inp = ov.querySelector('#lkpw'); inp.focus();
      ov.querySelector('#lkform').addEventListener('submit', async (e) => {
        e.preventDefault();
        let ok = false;
        try { ok = (await sha256(inp.value)) === LK_HASH; } catch (err) { ok = false; }
        if (ok) { try { localStorage.setItem('typb-lehrkraft', '1'); } catch (err) { /* ohne Speicher */ } ov.remove(); render(); }
        else { ov.querySelector('#lkfb').innerHTML = '<div class="fb no" style="margin-top:8px">Das Passwort stimmt nicht.</div>'; inp.select(); }
      });
    });
  }
  const app = document.getElementById('app');
  const KEY = 'typb-fortschritt-v1';

  // ---------- Speicher (nur auf diesem Gerät) ----------
  const leer = () => ({ diag: {}, schritt: {}, satz: {}, missionDone: {}, abzeichenGesehen: {}, name: '' });
  let P;
  try { P = Object.assign(leer(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { P = leer(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* privater Modus: Fortschritt nur für diese Sitzung */ } };

  const istLehrkraft = () => { try { return localStorage.getItem('typb-lehrkraft') === '1'; } catch (e) { return false; } };
  // ---------- Hilfen ----------
  // Nachlesen-Hinweis: „Skript 2.3 …“ wird zum Link auf den Abschnitt in skript.html
function nachlesenLink(text, prefix) {
  const m = /^Skript (\d)(?:\.(\d+))?/.exec(text);
  if (!m) return `<span class="nachlesen">📖 ${prefix}${esc(text)}</span>`;
  const id = 'k' + m[1] + (m[2] ? '-' + m[2] : '');
  return `<a class="nachlesen" href="skript.html#${id}" target="_blank" rel="noopener">📖 ${prefix}${esc(text)}</a>`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zahl = (s) => { const t = String(s).trim().replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'); return t === '' ? NaN : Number(t); };
  const fmt = (n) => String(n).replace('.', ',');
  const station = (nr) => D.stationen.find((s) => s.nr === nr);
  const aufgaben = (nr, rolle, stufe) => D.aufgaben.filter((a) => a.station === nr && a.rolle === rolle && a.geprueft && (!stufe || a.stufe === stufe));

  // Kompetenzcheck: abwechselnd Satz A und Satz B (falls vorhanden)
  function checkSatz(nr) {
    const alle = aufgaben(nr, 'diagnose');
    if (!alle.some((a) => a.satz)) return alle;
    const letzter = (P.satz || {})[nr];
    const naechster = letzter === 'A' ? 'B' : 'A';
    const l = alle.filter((a) => a.satz === naechster);
    return l.length ? l : alle.filter((a) => a.satz === 'A');
  }
  // Ampel je Kann-ID: grau / rot / gelb / gruen
  function ampel(kid) {
    const e = P.diag[kid] || [];
    if (!e.length) return 'grau';
    const last = e[e.length - 1];
    if (!last.ok) return 'rot';
    const prev = e[e.length - 2];
    if (prev && prev.ok && !prev.hilfe && !last.hilfe) return 'gruen';
    return 'gelb';
  }
  // Zustand eines Maschinenelements
  function zustand(st) {
    const a = st.kann.map(ampel);
    if (a.every((x) => x === 'grau')) return 'offen';
    if (a.some((x) => x === 'rot' || x === 'gelb')) return 'stoerung';
    if (a.every((x) => x === 'gruen')) return 'laeuft';
    return 'aufbau';
  }
  const zText = { offen: 'noch nicht gebaut', stoerung: 'Störung – Wiederholung nötig', laeuft: 'läuft', aufbau: 'im Aufbau' };
  const zFarbe = { offen: 'var(--muted)', stoerung: 'var(--red)', laeuft: 'var(--green)', aufbau: 'var(--blue)' };
  const verfuegbar = (st) => aufgaben(st.nr, 'diagnose').length > 0 || !!st.mission;
  // Kompetenzcheck einer Station erledigt (einmal durchgeführt – egal mit welchem Ergebnis)
  const checkErledigt = (st) => !!(P.checkDone || {})[st.nr] || st.kann.every((k) => ampel(k) !== 'grau');
  // Freigabe nach und nach: Station n erst, wenn der Kompetenzcheck von Station n-1 erledigt ist
  const vorgaenger = (st) => { const i = D.stationen.indexOf(st); return i > 0 ? D.stationen[i - 1] : null; };
  const freigegeben = (st) => verfuegbar(st) && (istLehrkraft() || !vorgaenger(st) || checkErledigt(vorgaenger(st)));
  // als Nächstes: erste freigegebene Station ohne erledigten Check, sonst erste mit Störung
  const naechsteStation = () => D.stationen.find((x) => freigegeben(x) && !checkErledigt(x)) || D.stationen.find((x) => freigegeben(x) && zustand(x) !== 'laeuft');

  function stufe() {
    const g = D.kann.filter((k) => ampel(k.id) === 'gruen').length;
    if (g >= 10) return ['Produktionsprofi', 4];
    if (g >= 6) return ['Schichtleitung', 3];
    if (g >= 3) return ['Assistenz der Produktionsleitung', 2];
    return ['Neu im Team', 1];
  }

  // ---------- Zeichnungen (Comic-Stil) ----------
  const ICON = {
    lager: '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="46" rx="4" fill="#fff" stroke="#1E2633" stroke-width="3"/><line x1="6" y1="33" x2="58" y2="33" stroke="#1E2633" stroke-width="3"/><rect x="11" y="18" width="18" height="11" rx="2" fill="#C9CFD8" stroke="#1E2633" stroke-width="2.5"/><rect x="33" y="21" width="20" height="8" rx="2" fill="#F5C400" stroke="#1E2633" stroke-width="2.5"/><rect x="11" y="39" width="42" height="5" rx="2" fill="#DDE3EA" stroke="#1E2633" stroke-width="2"/><rect x="11" y="46" width="42" height="5" rx="2" fill="#DDE3EA" stroke="#1E2633" stroke-width="2"/></svg>',
    biege: '<svg viewBox="0 0 64 64"><rect x="4" y="44" width="30" height="7" rx="3.5" fill="#C9CFD8" stroke="#1E2633" stroke-width="2.5"/><rect x="28" y="12" width="26" height="40" rx="6" fill="#2D4FA0" stroke="#1E2633" stroke-width="3"/><rect x="33" y="18" width="16" height="9" rx="2" fill="#1E2633"/><circle cx="50" cy="8" r="4" fill="#2E9E5B" stroke="#1E2633" stroke-width="2"/><rect x="46" y="38" width="16" height="6" rx="3" fill="#F5C400" stroke="#1E2633" stroke-width="2" transform="rotate(-25 47 41)"/><rect x="8" y="38" width="14" height="5" rx="2" fill="#DDE3EA" stroke="#1E2633" stroke-width="2"/></svg>',
    sensor: '<svg viewBox="0 0 64 64"><path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#1E2633" stroke-width="10"/><path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#2E9E5B" stroke-width="5"/><path d="M10 44 A22 22 0 0 1 17 28" fill="none" stroke="#D7263D" stroke-width="5"/><path d="M47 28 A22 22 0 0 1 54 44" fill="none" stroke="#F28C28" stroke-width="5"/><line x1="32" y1="44" x2="42" y2="28" stroke="#1E2633" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="44" r="4" fill="#1E2633"/><rect x="18" y="50" width="28" height="8" rx="2" fill="#F5C400" stroke="#1E2633" stroke-width="2.5"/></svg>',
    rechner: '<svg viewBox="0 0 64 64"><rect x="6" y="8" width="52" height="38" rx="5" fill="#1E2633"/><rect x="10" y="12" width="44" height="30" rx="3" fill="#EEF1F4"/><path d="M14 20 Q32 46 50 20" fill="none" stroke="#2D4FA0" stroke-width="3.5"/><circle cx="32" cy="33" r="3.5" fill="#F5C400" stroke="#1E2633" stroke-width="2"/><rect x="26" y="46" width="12" height="7" fill="#1E2633"/><rect x="18" y="53" width="28" height="5" rx="2" fill="#1E2633"/></svg>',
    uhr: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="24" fill="#fff" stroke="#1E2633" stroke-width="3.5"/><path d="M32 34 L32 10 A24 24 0 0 1 56 34 Z" fill="#F5C400" opacity=".55"/><line x1="32" y1="34" x2="32" y2="18" stroke="#1E2633" stroke-width="4" stroke-linecap="round"/><line x1="32" y1="34" x2="44" y2="40" stroke="#1E2633" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="34" r="3.5" fill="#1E2633"/><rect x="26" y="3" width="12" height="6" rx="2" fill="#2D4FA0" stroke="#1E2633" stroke-width="2"/></svg>',
    pult: '<svg viewBox="0 0 64 64"><path d="M6 52 L14 22 H50 L58 52 Z" fill="#2D4FA0" stroke="#1E2633" stroke-width="3" stroke-linejoin="round"/><circle cx="22" cy="32" r="4" fill="#2E9E5B" stroke="#1E2633" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="#F5C400" stroke="#1E2633" stroke-width="2"/><circle cx="42" cy="32" r="4" fill="#D7263D" stroke="#1E2633" stroke-width="2"/><rect x="16" y="41" width="32" height="6" rx="2" fill="#EEF1F4" stroke="#1E2633" stroke-width="2"/><polyline points="19,46 25,43 31,45 37,42 45,42" fill="none" stroke="#2D4FA0" stroke-width="1.8"/></svg>'
  };
  const BADGE = '<svg viewBox="0 0 40 40" aria-label="Abzeichen"><circle cx="20" cy="17" r="13" fill="#F5C400" stroke="#1E2633" stroke-width="3"/><path d="M13 28 L10 38 L16 35 L20 39 L20 30 Z M27 28 L30 38 L24 35 L20 39 L20 30 Z" fill="#2D4FA0" stroke="#1E2633" stroke-width="2" stroke-linejoin="round"/><path d="M14 17 l4 4 l8 -8" fill="none" stroke="#1E2633" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const AVATAR = '<img src="img/becker.jpg" alt="Frau Becker, Produktionsleiterin">';

  // ---------- Overlays ----------
  function overlay(html, onReady) {
    const ov = document.createElement('div');
    ov.className = 'ov';
    ov.innerHTML = '<div class="card" role="dialog" aria-modal="true">' + html + '</div>';
    ov.addEventListener('click', (e) => { if (e.target === ov || e.target.closest('[data-close]')) ov.remove(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { ov.remove(); document.removeEventListener('keydown', k); } });
    document.body.appendChild(ov);
    if (onReady) onReady(ov);
    const f = ov.querySelector('input,button'); if (f) f.focus();
  }

  // ---------- Ausweisfoto / Avatar (bleibt nur auf diesem Gerät) ----------
  const AVAS = [
    ['#F1C9A5', '#3B2A20', 'kurz', '#2D4FA0'], ['#E0AC85', '#C9A13B', 'lang', '#2E9E5B'], ['#8D5A3B', '#1E1A18', 'locken', '#F28C28'],
    ['#F6D7BE', '#A3462B', 'zopf', '#D7263D'], ['#C68B5E', '#1E1A18', 'kurz', '#6B4FA0'], ['#F1C9A5', '#8A8F99', 'glatze', '#F5C400']
  ];
  function avaSvg(i) {
    const [haut, haar, art, shirt] = AVAS[i % AVAS.length];
    const h = { kurz: `<path d="M9 16c0-8 5-11 11-11s11 3 11 11c-3-3-7-4-11-4s-8 1-11 4z" fill="${haar}"/>`,
      lang: `<path d="M8 18c0-9 5-13 12-13s12 4 12 13v10h-4V17c-2-2-5-3-8-3s-6 1-8 3v11H8z" fill="${haar}"/>`,
      locken: `<g fill="${haar}"><circle cx="12" cy="11" r="5"/><circle cx="20" cy="8" r="6"/><circle cx="28" cy="11" r="5"/><circle cx="10" cy="17" r="3.5"/><circle cx="30" cy="17" r="3.5"/></g>`,
      zopf: `<path d="M9 16c0-8 5-11 11-11s11 3 11 11c-3-3-7-4-11-4s-8 1-11 4z" fill="${haar}"/><circle cx="31" cy="9" r="4.5" fill="${haar}"/>`,
      glatze: `<path d="M10 17c1-2 2-3 3-3M30 17c-1-2-2-3-3-3" stroke="${haar}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` }[art];
    return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 40c1-9 7-13 15-13s14 4 15 13z" fill="${shirt}" stroke="#1E2633" stroke-width="2"/><circle cx="20" cy="17" r="10" fill="${haut}" stroke="#1E2633" stroke-width="2"/>${h}<circle cx="16.5" cy="18" r="1.3" fill="#1E2633"/><circle cx="23.5" cy="18" r="1.3" fill="#1E2633"/><path d="M16.5 22.5q3.5 2.5 7 0" stroke="#1E2633" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
  }
  const LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h11a2 2 0 0 1 2 2v6H8V6" fill="none" stroke="#F5C400" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 12h16M7 12l-2 8M17 12l2 8M8 16h8" fill="none" stroke="#F5C400" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const DEKO = '<svg class="deko" viewBox="0 0 120 130" aria-hidden="true"><g fill="none" stroke="#9FB2D6" stroke-width="1.6"><path d="M38 14h44a6 6 0 0 1 6 6v46H34V20a6 6 0 0 1 4-6z"/><path d="M26 70h70a5 5 0 0 1 0 10H26a5 5 0 0 1 0-10z"/><path d="M22 58h12M88 58h12M61 80v24M38 110l23-6 23 6M38 110v6M84 110v6M61 104v12"/><path d="M10 14v104M8 14h4M8 118h4M38 6h50M38 4v4M88 4v4" stroke-dasharray="2 3"/></g></svg><svg class="swoosh" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 C70 50 130 30 200 0 V60Z" fill="#F5C400"/><path d="M40 60 C100 52 150 36 200 18 V60Z" fill="#2D4FA0"/></svg><span class="clip" aria-hidden="true"></span>';
  const PERSON = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="8" fill="#DDE3EA" stroke="#1E2633" stroke-width="2.5"/><path d="M6 38c1-9 7-13 14-13s13 4 14 13" fill="#DDE3EA" stroke="#1E2633" stroke-width="2.5"/></svg>';
  const ausweisBild = () => P.foto ? `<img src="${P.foto}" alt="Ausweisfoto">` : (P.avatar !== undefined && P.avatar !== null ? avaSvg(P.avatar) : PERSON);
  function fotoVerkleinern(datei, fertig) {
    const r = new FileReader();
    r.onload = () => { const img = new Image(); img.onload = () => {
      const g = 240, c = document.createElement('canvas'); c.width = g; c.height = g;
      const m = Math.min(img.width, img.height), sx = (img.width - m) / 2, sy = (img.height - m) / 2;
      c.getContext('2d').drawImage(img, sx, sy, m, m, 0, 0, g, g);
      fertig(c.toDataURL('image/jpeg', 0.8));
    }; img.src = r.result; };
    r.readAsDataURL(datei);
  }
  function willkommen() {
    overlay(`<div class="willk"><div class="willk-bild"><img src="img/gebaeude.jpg" alt="Firmengebäude der Bürodesign GmbH mit Werkhalle"><img class="willk-becker" src="img/becker.jpg" alt="Frau Becker, Produktionsleiterin"></div><div class="schritt">1 von 3</div>
      <h2>Herzlich willkommen bei der Bürodesign GmbH!</h2>
      <p>Ich bin <b>Frau Becker</b>, Produktionsleiterin. Ab heute sind Sie meine <b>Assistenz</b>.</p>
      <p>Wir fertigen Fußgestelle für Bürotische. Unsere Werkhalle wird gerade ausgebaut – und Sie helfen mir dabei: Station für Station bringen wir die Fertigung in Gang, vom Materiallager bis zum Controlling.</p>
      <p>Zuerst bekommen Sie Ihren <b>Werksausweis</b>.</p></div>
      <div class="row"><button class="btn" id="w1">Weiter zum Werksausweis →</button><button class="btn ghost small" id="wskip">Überspringen</button></div>`, (ov) => {
      ov.querySelector('#wskip').addEventListener('click', () => { P.begruesst = true; save(); ov.remove(); render(); });
      ov.querySelector('#w1').addEventListener('click', () => { ov.remove(); ausweisDialog(true); });
    });
  }
  function berichtsheftInfo() {
    overlay(`<div class="willk"><div class="schritt">3 von 3</div>
      <h2>So behalten Sie den Überblick</h2>
      <div class="info3">
        <div><span>🪪</span><p><b>Werksausweis:</b> Auf der Vorderseite sammeln Sie <b>Berechtigungen</b> – eine pro Station. Drehen Sie ihn um, sehen Sie Ihre <b>Kann-Liste</b> mit Ampeln: grau = offen, rot = üben, gelb = fast sicher, grün = sicher.</p></div>
        <div><span>📄</span><p><b>Berichtsheft:</b> Wie in der Ausbildung halten Sie fest, was Sie gelernt haben. Mit dem Knopf „Berichtsheft“ erstellen Sie eine Seite und schicken sie per E-Mail an Ihre Lehrkraft (${esc(KONTAKT.name)}).</p></div>
        <div><span>✉</span><p><b>Fragen:</b> Wenn Sie nicht weiterkommen, tippen Sie oben auf „? Hilfe“ und dann auf „Frage an die Lehrkraft“. ${esc(KONTAKT.name)} antwortet während der Unterrichtszeit.</p></div>
        <div><span>🏭</span><p><b>Werkhalle:</b> Jede Station ist ein Foto. Es wird bunt, sobald Sie die Station sicher beherrschen.</p></div>
      </div></div>
      <div class="row"><button class="btn" id="w3">Los geht’s!</button></div>`, (ov) => {
      ov.querySelector('#w3').addEventListener('click', () => { P.begruesst = true; save(); ov.remove(); render(); });
    });
  }
  function ausweisDialog(start) {
    overlay(`${start ? '<div class="schritt">2 von 3</div>' : ''}<h2>${start ? 'Ihr Werksausweis' : 'Mein Werksausweis'}</h2>
      <div class="field"><label for="aname"><b>Name auf dem Ausweis</b></label><input id="aname" autocomplete="name" value="${esc(P.name || '')}" placeholder="Assistenz der Produktionsleitung"></div>
      <p style="margin:12px 0 4px"><b>Foto</b></p>
      <div class="row" style="margin-top:0">
        <label class="btn small">Foto aufnehmen<input type="file" accept="image/*" capture="user" id="fcam" hidden></label>
        <label class="btn small ghost">Bild auswählen<input type="file" accept="image/*" id="fdat" hidden></label>
      </div>
      <div id="fvor"></div>
      <p style="margin:12px 0 4px"><b>… oder einen Avatar wählen</b></p>
      <div class="avawahl">${AVAS.map((_, i) => `<button class="ava${!P.foto && P.avatar === i ? ' an' : ''}" data-ava="${i}" aria-label="Avatar ${i + 1}">${avaSvg(i)}</button>`).join('')}</div>
      <p class="note">Foto, Avatar und Name bleiben nur auf diesem Gerät gespeichert. Nichts wird hochgeladen.</p>
      <div class="row"><button class="btn" id="aok">${start ? 'Weiter →' : 'Fertig'}</button>${start ? '' : '<button class="btn ghost small" id="aweg">Foto/Avatar entfernen</button>'}</div>${start ? '<p class="note">Alles lässt sich später ändern: Tippen Sie einfach auf das Bild auf Ihrem Ausweis.</p>' : ''}`, (ov) => {
      const name = () => { P.name = ov.querySelector('#aname').value.trim().slice(0, 40); save(); };
      const zu = () => { name(); ov.remove(); if (start) berichtsheftInfo(); else render(); };
      const markiere = () => { ov.querySelectorAll('[data-ava]').forEach((b) => b.classList.toggle('an', !P.foto && P.avatar === Number(b.dataset.ava))); ov.querySelector('#fvor').innerHTML = P.foto ? `<img src="${P.foto}" alt="Ihr Ausweisfoto" style="width:90px;height:90px;object-fit:cover;border-radius:12px;margin-top:8px">` : ''; };
      const nimm = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; fotoVerkleinern(f, (url) => { P.foto = url; P.avatar = null; save(); if (start) markiere(); else zu(); }); };
      ov.querySelector('#fcam').addEventListener('change', nimm);
      ov.querySelector('#fdat').addEventListener('change', nimm);
      ov.querySelectorAll('[data-ava]').forEach((b) => b.addEventListener('click', () => { P.avatar = Number(b.dataset.ava); P.foto = null; save(); if (start) markiere(); else zu(); }));
      const weg = ov.querySelector('#aweg'); if (weg) weg.addEventListener('click', () => { P.foto = null; P.avatar = null; save(); zu(); });
      ov.querySelector('#aok').addEventListener('click', zu);
      markiere();
    });
  }

  function notationKarte() {
    overlay(`<h2>Notations-Karte</h2>
      <p class="note">In Skript, Lehrbuch und Abitur heißen dieselben Größen manchmal unterschiedlich.</p>
      <table>
        <tr><th>Größe</th><th>Zeichen</th><th>Einheit (Beispiel)</th></tr>
        <tr><td>Intensität</td><td><b>λ</b> = <b>d</b> (Abitur), manchmal auch x</td><td>Stück/h</td></tr>
        <tr><td>Menge</td><td><b>x</b></td><td>Stück</td></tr>
        <tr><td>Zeit</td><td><b>T</b></td><td>h</td></tr>
        <tr><td>Anzahl Maschinen</td><td><b>n</b></td><td>–</td></tr>
        <tr><td>Verbrauch je Stück</td><td><b>v</b> (Produktionskoeffizient)</td><td>kWh/Stück</td></tr>
        <tr><td>Faktoreinsatz gesamt</td><td><b>r</b> = v · x</td><td>kWh</td></tr>
        <tr><td>Kosten je Stück</td><td><b>k</b> = v · q (q = Faktorpreis)</td><td>€/Stück</td></tr>
        <tr><td>Gesamtkosten</td><td><b>K</b></td><td>€</td></tr>
      </table>
      <p><b>Merke:</b> λ = x / T &nbsp;·&nbsp; x = T · λ · n</p>
      <div class="row"><button class="btn" data-close>Schließen</button></div>`);
  }

  function datenblattHtml() {
    const d = D.datenblatt; if (!d) return '';
    const f = (n) => n.toFixed(2).replace('.', ',');
    const zone = (l) => (l < 4 ? 'rot' : l > 11 ? 'orange' : 'gruen');
    let band = ''; for (let l = 2; l <= 15; l++) band += `<span class="z ${zone(l)}">${l}</span>`;
    return `<div class="dblatt">
      <div class="dbkopf">Bürodesign GmbH · Produktion</div>
      <h2>${esc(d.titel)}</h2>
      <p class="note">${esc(d.produkt)}</p>
      <div class="dbsec"><h3>⚙️ Tempo (Intensität λ, Gestelle pro Stunde)</h3>
        <div class="band3">${band}</div>
        <div class="bandlg"><span><i class="z rot"></i>zu langsam: hakt, Ausschuss</span><span><i class="z gruen"></i>empfohlen 4–11</span><span><i class="z orange"></i>Überlastung: Hitze, Verschleiß</span></div>
        <p class="note">λmin = 2 · λmax = 15</p></div>
      <div class="dbgrid">
        <div class="dbsec"><h3>📏 Material</h3><div class="dbbig">3,2 m</div><p>Aluprofil je Gestell – bei jedem Tempo gleich</p></div>
        <div class="dbsec"><h3>👷 Personal</h3><div class="dbbig">2 × 12 €/h</div><p>zwei Bediener im Zeitlohn</p></div>
      </div>
      <div class="dbgrid">
        <div class="dbsec"><h3>⚡ Strom</h3><p class="warn">Achtung: Verbrauch <b>pro Stunde</b>, nicht je Gestell!</p>
          <table><tr><th>λ</th><th>kWh pro Stunde</th></tr>${d.strom.lam.map((l, i) => `<tr><td>${l}</td><td>${f(d.strom.kwhProStunde[i])}</td></tr>`).join('')}</table></div>
        <div class="dbsec"><h3>🔧 Wartung</h3><p>Vorgeschriebene Wartungszeit <b>je Gestell</b>:</p>
          <table><tr><th>Tempo</th><th>min je Gestell</th></tr>${d.wartung.zeilen.map((r) => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')}</table></div>
      </div>
      ${d.zeit ? `<div class="dbsec"><h3>🕗 Arbeitszeit (ab Station 4)</h3><table>${d.zeit.map((r) => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')}</table></div>` : ''}
      ${d.preise ? `<div class="dbsec"><h3>💶 Preise (ab Station 3)</h3><table><tr><th>Faktor</th><th>Preis</th></tr>${d.preise.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div>` : ''}
      <p class="note">${esc(d.hinweis)}</p></div>`;
  }
  function datenblatt() { overlay(datenblattHtml() + '<div class="row"><button class="btn" data-close>Schließen</button></div>'); }

  // ---------- Berichtsheft ----------
  function passDialog() {
    overlay(`<h2>Berichtsheft</h2>
      <p class="note">Die Berichtsheft-Seite wird als Bild auf diesem Gerät erzeugt. Verschickt wird sie nur, wenn Sie selbst auf „Senden“ tippen.</p>
      <div class="field"><label for="pname"><b>Ihr Name</b></label><input id="pname" autocomplete="name" value="${esc(P.name || '')}"></div>
      <div class="err" id="perr" hidden>Bitte zuerst einen Namen eingeben.</div>
      <div class="row"><button class="btn" id="pmake">Seite erstellen</button><button class="btn ghost" data-close>Abbrechen</button></div>
      <div id="pout"></div>`, (ov) => {
      const inp = ov.querySelector('#pname'), err = ov.querySelector('#perr');
      inp.addEventListener('input', () => { err.hidden = true; });
      ov.querySelector('#pmake').addEventListener('click', () => {
        const n = inp.value.trim();
        if (!n) { err.hidden = false; inp.focus(); return; }
        P.name = n; save();
        const url = passBild(n);
        const datei = 'Berichtsheft_TypB_' + n.replace(/[^A-Za-zÄÖÜäöüß0-9]+/g, '_') + '.png';
        ov.querySelector('#pout').innerHTML = `<img src="${url}" alt="Berichtsheft von ${esc(n)}"><div class="row"><button class="btn" id="psend">✉ Per E-Mail senden</button><a class="btn ghost" href="${url}" download="${datei}">Bild speichern</a></div><p class="note" id="pnote">„Senden“ öffnet Ihr eigenes E-Mail-Programm (z. B. IServ-Mail). Auf dem Handy wird das Bild direkt angehängt; am PC speichern Sie es zuerst und hängen es an die E-Mail an.</p>`;
        ov.querySelector('#psend').addEventListener('click', async () => {
          const betreff = 'Berichtsheft Typ B – ' + n;
          const text = 'Hallo ' + KONTAKT.name + ',\n\nanbei mein Berichtsheft zur Produktionsfunktion Typ B.\n\n' + kannText() + '\n\nViele Grüße\n' + n;
          try {
            const blob = await (await fetch(url)).blob();
            const file = new File([blob], datei, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: betreff, text }); return; }
          } catch (e) { if (e && e.name === 'AbortError') return; }
          const a = document.createElement('a'); a.href = url; a.download = datei; document.body.appendChild(a); a.click(); a.remove();
          location.href = mailto(betreff, text + '\n\n(Bild „' + datei + '“ bitte anhängen – es wurde gerade gespeichert.)');
          ov.querySelector('#pnote').innerHTML = 'Das Bild wurde gespeichert. Bitte hängen Sie <b>' + esc(datei) + '</b> an die E-Mail an.';
        });
      });
    });
  }

  // Kontakt der Lehrkraft: Standard aus data.js (TYPB.kontakt), änderbar per Link ?mail=…&lehrer=… (wird auf dem Gerät gemerkt)
  const KONTAKT = (() => {
    let k = Object.assign({ mail: 's.hofmann@ks-ldk.de', name: 'Frau Hofmann' }, D.kontakt || {});
    try {
      const q = new URLSearchParams(location.search), m = q.get('mail'), n = q.get('lehrer');
      if (m && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) localStorage.setItem('typb-kontakt', JSON.stringify({ mail: m, name: n || 'Ihre Lehrkraft' }));
      const g = JSON.parse(localStorage.getItem('typb-kontakt') || 'null'); if (g && g.mail) k = g;
    } catch (e) { /* */ }
    return k;
  })();
  const LEHRKRAFT_MAIL = KONTAKT.mail;
  const mailto = (betreff, text) => 'mailto:' + LEHRKRAFT_MAIL + '?subject=' + encodeURIComponent(betreff) + '&body=' + encodeURIComponent(text);
  const ampelWort = { grau: 'offen', rot: 'üben', gelb: 'fast sicher', gruen: 'sicher' };
  function kannText() { return D.kann.map((k) => `${k.id} ${k.kurz}: ${ampelWort[ampel(k.id)]}`).join('\n'); }
  function frageDialog() {
    const m = location.hash.match(/^#\/station\/(\d)/), st = m ? station(Number(m[1])) : null;
    overlay(`<h2>Frage stellen</h2>
      <p class="note">Sie kommen nicht weiter? Schreiben Sie Ihre Frage. Die E-Mail geht über Ihr eigenes E-Mail-Programm (z. B. IServ-Mail) an ${LEHRKRAFT_MAIL}. ${esc(KONTAKT.name)} antwortet während der Unterrichtszeit.</p>
      <div class="field"><label for="fname"><b>Ihr Name</b></label><input id="fname" autocomplete="name" value="${esc(P.name || '')}"></div>
      <div class="field"><label for="fwo"><b>Wo hängen Sie?</b></label><input id="fwo" value="${st ? esc('Station ' + st.nr + ' – ' + st.element) : 'Startschirm'}"></div>
      <div class="field"><label for="ftext"><b>Ihre Frage</b></label><textarea id="ftext" rows="4" style="font:inherit;padding:8px;border:3px solid var(--ink);border-radius:12px"></textarea></div>
      <div class="err" id="ferr" hidden>Bitte schreiben Sie zuerst Ihre Frage.</div>
      <div class="row"><button class="btn" id="fsend">✉ E-Mail öffnen</button><button class="btn ghost" id="fcopy">Text kopieren</button><button class="btn ghost" data-close>Abbrechen</button></div><div id="fhin"></div>`, (ov) => {
      ov.querySelector('#fcopy').addEventListener('click', async () => { const t = ov.querySelector('#ftext').value.trim(); const n = ov.querySelector('#fname').value.trim(); const wo = ov.querySelector('#fwo').value.trim(); const txt = 'An: ' + LEHRKRAFT_MAIL + '\nBetreff: Frage Typ-B-App – ' + wo + '\n\n' + t + '\n\n' + n; try { await navigator.clipboard.writeText(txt); ov.querySelector('#fhin').innerHTML = '<div class="fb ok">Kopiert! Öffnen Sie IServ-Mail, fügen Sie den Text ein und schicken Sie ihn an ' + esc(LEHRKRAFT_MAIL) + '.</div>'; } catch (e) { ov.querySelector('#fhin').innerHTML = '<div class="fb hint">Kopieren ging nicht – markieren Sie Ihre Frage und kopieren Sie sie selbst. Adresse: ' + esc(LEHRKRAFT_MAIL) + '</div>'; } });
      ov.querySelector('#fsend').addEventListener('click', () => {
        const t = ov.querySelector('#ftext').value.trim(), n = ov.querySelector('#fname').value.trim(), wo = ov.querySelector('#fwo').value.trim();
        if (!t) { ov.querySelector('#ferr').hidden = false; return; }
        if (n) { P.name = n; save(); }
        ov.querySelector('#fhin').innerHTML = '<div class="fb hint">Öffnet sich kein E-Mail-Programm? Dann tippen Sie auf „Text kopieren“ und schicken Sie die Frage über IServ-Mail.</div>';
        location.href = mailto('Frage Typ-B-App – ' + wo, 'Hallo ' + KONTAKT.name + ',\n\n' + t + '\n\n(' + wo + ')\n\nViele Grüße\n' + (n || ''));
      });
    });
  }

  function passBild(name) {
    const W = 1080, H = 1400, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const F = (w, s) => `${w} ${s}px Nunito, system-ui, sans-serif`;
    const B = (s) => `800 ${s}px "Baloo 2", system-ui, sans-serif`;
    g.fillStyle = '#EEF1F4'; g.fillRect(0, 0, W, H);
    const box = (x, y, w, h, fill, shadow) => { g.fillStyle = shadow; rr(x + 10, y + 10, w, h, 28); g.fill(); g.fillStyle = fill; rr(x, y, w, h, 28); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1E2633'; g.stroke(); };
    function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    box(50, 50, W - 100, H - 100, '#fff', '#1E2633');
    g.fillStyle = '#2D4FA0'; g.font = F(800, 28); g.fillText('BÜRODESIGN GMBH · PRODUKTIONSLEITUNG', 100, 130);
    g.fillStyle = '#1E2633'; g.font = B(64); g.fillText('Berichtsheft', 100, 205);
    g.font = F(700, 32); g.fillText('Produktionsfunktion Typ B', 100, 250);
    g.font = F(800, 34); g.fillText(name, 100, 320);
    g.fillStyle = '#4A5568'; g.font = F(400, 28);
    const d = new Date();
    g.fillText(d.toLocaleDateString('de-DE') + ' · Auftragsstufe: ' + stufe()[0], 100, 362);
    const farbe = { grau: '#FFFFFF', rot: '#D7263D', gelb: '#F5C400', gruen: '#2E9E5B' };
    const wort = { grau: 'noch offen', rot: 'üben', gelb: 'fast sicher', gruen: 'sicher' };
    let y = 420;
    D.kann.forEach((k) => {
      const a = ampel(k.id);
      g.beginPath(); g.arc(122, y - 11, 17, 0, Math.PI * 2); g.fillStyle = farbe[a]; g.fill(); g.lineWidth = 5; g.strokeStyle = '#1E2633'; g.stroke();
      g.fillStyle = '#1E2633'; g.font = F(800, 30); g.fillText(k.id, 158, y);
      g.font = F(400, 30); g.fillText(k.kurz, 240, y);
      g.fillStyle = '#4A5568'; g.font = F(700, 26); g.textAlign = 'right'; g.fillText(wort[a], W - 110, y); g.textAlign = 'left';
      y += 54;
    });
    y += 10;
    g.fillStyle = '#1E2633'; g.font = B(36); g.fillText('Berechtigungen', 100, y + 20);
    let x = 100; y += 50;
    D.stationen.forEach((s) => {
      const ok = zustand(s) === 'laeuft';
      g.beginPath(); g.arc(x + 40, y + 40, 36, 0, Math.PI * 2); g.fillStyle = ok ? '#F5C400' : '#EEF1F4'; g.fill(); g.lineWidth = 5; g.strokeStyle = ok ? '#1E2633' : '#A7B0BC'; g.stroke();
      g.fillStyle = ok ? '#1E2633' : '#A7B0BC'; g.font = B(34); g.textAlign = 'center'; g.fillText(String(s.nr), x + 40, y + 52); g.textAlign = 'left';
      x += 145;
    });
    g.fillStyle = '#4A5568'; g.font = F(400, 22);
    g.fillText('● sicher = die letzten zwei Aufgaben im Kompetenzcheck ohne Hilfe richtig', 100, H - 95);
    return c.toDataURL('image/png');
  }

  // ---------- Seiten ----------
  function beckerSagt() {
    const stoer = D.stationen.find((s) => zustand(s) === 'stoerung');
    if (stoer) return `Das Element „${stoer.element}“ meldet eine Störung. Schauen Sie sich Station ${stoer.nr} bitte noch einmal an – dort gibt es Wiederholungsaufgaben.`;
    const nichtsGemacht = D.kann.every((k) => ampel(k.id) === 'grau');
    if (nichtsGemacht) return 'Willkommen bei Bürodesign! Sie sind ab heute meine Assistenz. Unsere Halle wird gerade ausgebaut – fangen Sie im Materiallager an (Station 0): Was fließt eigentlich alles in ein Gestell hinein?';
    const naechste = naechsteStation();
    const lob = D.stationen.some((s) => zustand(s) === 'laeuft') ? 'Gute Arbeit! ' : '';
    if (naechste) return lob + (naechste.weiter || `Als Nächstes: Station ${naechste.nr} – ${naechste.element} (${naechste.thema}).`);
    return 'Alle verfügbaren Elemente laufen. Die nächsten Stationen sind im Bau – ich melde mich, sobald es weitergeht!';
  }

  function seiteStart() {
    const [stName] = stufe();
    const leg = '<div class="legend"><span><i class="lamp grau"></i>offen</span><span><i class="lamp rot"></i>üben</span><span><i class="lamp gelb"></i>fast sicher</span><span><i class="lamp gruen"></i>sicher</span></div>';
    return `
      ${topbar('Werkhalle', false)}
      <h1 class="sr">Lern-App Produktionsfunktion Typ B</h1>
      <div class="kopf">
      <section class="chefin" aria-label="Nachricht der Produktionsleiterin">
        <div class="avatar">${AVATAR}</div>
        <div class="bubble"><div class="who">Frau Becker, Produktionsleitung</div><p>${esc(beckerSagt())}</p></div>
      </section>
        <section class="idkarte bild" aria-label="Werksausweis">
          <div class="flip" id="flip">
            <div class="seite vorne">
              <button class="person" id="ausweis" aria-label="Foto oder Avatar und Namen ändern">${ausweisBild()}<span class="stift" aria-hidden="true">✎</span></button>
              <div class="daten">
                <div class="nm">${esc(P.name || 'Assistenz der Produktionsleitung')}</div>
                <div class="stufe">Stufe: ${esc(stName)}</div>
                <div class="bilanz">${(() => { const g = D.kann.filter((k) => ampel(k.id) === 'gruen').length; return `<b>${g}</b> von ${D.kann.length} Kompetenzen sicher`; })()}</div><div class="ber"><b>Berechtigungen</b><div class="badges">${D.stationen.map((s) => zustand(s) === 'laeuft' ? `<span class="bd an" title="Station ${s.nr}: ${esc(s.element)}">${BADGE}</span>` : `<span class="bd" title="Station ${s.nr}: noch keine Berechtigung">${s.nr}</span>`).join('')}</div></div>
              </div>
            </div>
            <div class="seite hinten">
              <ul class="ampeln">
                ${D.kann.map((k) => `<li title="${esc(k.text)}"><i class="lamp ${ampel(k.id)}" aria-label="${ampel(k.id)}"></i><span class="kid">${k.id}</span><span class="t">${esc(k.kurz)}</span></li>`).join('')}
              </ul>
            </div>
          </div>
          ${leg}
          <div class="row ausweisknoepfe"><button class="btn small ghost" data-flip>↻ Umdrehen</button><button class="btn small ghost" id="pass">📄 Berichtsheft</button><button class="btn small ghost" id="kliste">📖 Kann-Liste ausführlich</button></div>
        </section>
      ${(() => { const n = naechsteStation(); if (!n) return ''; const begonnen = (P.schritt || {})[n.nr] > 0 || (P.missionDone || {})[n.nr]; return `<a class="weiter-cta" href="#/station/${n.nr}"><span>${begonnen ? 'Weitermachen' : 'Los geht’s'}</span><b>Station ${n.nr} · ${esc(n.element)} →</b></a>`; })()}
      </div>
        <section class="werkhalle" aria-labelledby="wh">
          <h2 id="wh">Werkhalle</h2>
          <div class="kacheln">
            ${(() => { const nx = naechsteStation(); return D.stationen.map((s) => { const z = zustand(s), ok = freigegeben(s), imBau = !verfuegbar(s), next = nx && nx.nr === s.nr;
              const schild = !ok ? (imBau ? '<span class="schild zu">🔒 im Bau</span>' : '<span class="schild zu">🔒 gesperrt</span>') : z === 'laeuft' ? '<span class="schild ok">✓ erledigt</span>' : z === 'stoerung' ? '<span class="schild st">! wiederholen</span>' : next ? `<span class="schild go">${(P.schritt || {})[s.nr] > 0 ? 'Weiter' : 'Start'} →</span>` : '';
              return `<button class="k ${z}${ok ? '' : ' gesperrt'}${next ? ' next' : ''}" ${ok ? `data-st="${s.nr}"` : 'disabled'} aria-label="Station ${s.nr} – ${esc(s.element)}: ${ok ? (next ? 'als Nächstes' : zText[z]) : imBau ? 'im Bau, noch gesperrt' : 'gesperrt – erst den Kompetenzcheck von Station ' + (s.nr - 1) + ' erledigen'}">
              <span class="bild">${s.bild ? `<img class="foto" src="${s.bild}" alt="">` : ICON[s.icon]}</span>
              <span class="nr">${s.nr}</span>${schild}
              <span class="cap">${esc(s.element)}</span>
            </button>`; }).join(''); })()}
          </div>
          <p class="note" style="margin:8px 2px 0;color:#fff">Die nächste Station wird frei, sobald Sie den Kompetenzcheck der vorherigen erledigt haben. Sicher beherrschte Stationen werden bunt und bekommen ein ✓.</p>
        </section>
      `;
  }

  function seiteHalle() {
    const els = D.stationen.map((s, i) => {
      const z = zustand(s);
      const lamps = s.kann.map((k) => `<i class="lamp ${ampel(k)}" title="${k}"></i>`).join('');
      const bandAn = i > 0 && zustand(D.stationen[i - 1]) !== 'offen' && z !== 'offen';
      return (i > 0 ? `<div class="band ${bandAn ? '' : 'off'}" aria-hidden="true"></div>` : '') +
        `<button class="el ${z}${z === 'offen' && verfuegbar(s) ? ' bereit' : ''}" data-st="${s.nr}">
          <span class="ic">${s.bild ? `<img class="foto" src="${s.bild}" alt="${esc(s.element)}">` : ICON[s.icon]}</span>
          <span><span class="nm">${s.nr} · ${esc(s.element)}</span><br><span class="th">${esc(s.thema)}</span>
          <span class="st" style="color:${zFarbe[z]}">${z === 'offen' && verfuegbar(s) ? 'bereit – hier geht es los' : zText[z]} <span class="lamps">${lamps}</span>${verfuegbar(s) ? '' : ' <span style="color:var(--muted)">· Station im Bau</span>'}</span></span>
          ${z === 'laeuft' ? `<span class="badge">${BADGE}</span>` : ''}
        </button>`;
    }).join('');
    return `${topbar('Werkhalle', true)}
      <h1>Werkhalle</h1>
      <p class="note">Jede Station baut ein Element der Anlage. Es läuft, wenn alle Fähigkeiten der Station auf dem Werksausweis grün sind.</p>
      <div class="halle">${els}</div>`;
  }

  const SCHRITTE = ['Auftrag', 'Erkunden', 'Üben', 'Kompetenzcheck'];
  function seiteStation(nr, schritt) {
    const s = station(nr);
    if (!s) return seiteStart();
    if (verfuegbar(s) && !freigegeben(s)) {
      const v = vorgaenger(s);
      return `${topbar('Station ' + nr, true)}
        <h1>${nr} · ${esc(s.element)}</h1>
        <section class="card bau"><div class="big" aria-hidden="true">🔒</div><h2>Noch gesperrt</h2>
        <p>Diese Station wird frei, sobald Sie den <b>Kompetenzcheck von Station ${v.nr} (${esc(v.element)})</b> erledigt haben.</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/station/${v.nr}">Zu Station ${v.nr}</a><a class="btn ghost" href="#/">Zur Werkhalle</a></div></section>`;
    }
    if (!verfuegbar(s)) {
      return `${topbar('Station ' + nr, true)}
        <h1>${nr} · ${esc(s.element)}</h1>
        <section class="card bau"><div class="big" aria-hidden="true">🚧</div><h2>Station im Bau</h2>
        <p>${esc(s.thema)} – hier wird bald gebaut. Der Kompetenzcheck folgt mit der Station.</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/">Zur Werkhalle</a></div></section>`;
    }
    const cur = Math.max(0, Math.min(3, schritt ?? P.schritt[nr] ?? 0));
    P.schritt[nr] = cur; save();
    const done = (i) => i < cur;
    const band = `<ol class="foerder" aria-label="Ablauf der Station">${SCHRITTE.map((t, i) => `${i ? '<li aria-hidden="true"><span class="link"></span></li>' : ''}<li><button class="step ${i === cur ? 'cur' : ''} ${done(i) ? 'done' : ''}" data-go="${i}" ${i === cur ? 'aria-current="step"' : ''}><span class="no">${done(i) ? '✓' : i + 1}</span>${t}</button></li>`).join('')}</ol>`;
    let body = '';
    if (cur === 0) {
      body = `<section class="card auftrag">
          ${s.hero ? `<div class="hero${s.heroHoch?' hoch':''}"><img src="${s.hero}" alt="" style="object-position:${s.heroPos||'center'}"></div>` : ''}
          <div class="chefin"><div class="avatar" style="width:72px;height:72px">${AVATAR}</div>
          <div class="bubble"><div class="who">Auftrag von Frau Becker</div><p>„${esc(s.auftrag)}“</p></div></div>
          ${s.auftragHinweis ? `<p>${esc(s.auftragHinweis)}</p>` : ''}
          ${s.nachlesen ? nachlesenLink(s.nachlesen, 'Nachlesen: ') : ''}
          <div class="row"><button class="btn" data-go="1">Los geht's</button>
          <button class="btn ghost small express" data-go="3">Schon sicher? Direkt zum Kompetenzcheck</button></div>
        </section>`;
    } else if (cur === 1) {
      body = s.mission
        ? `<iframe class="mission" id="mission" src="${s.mission}" title="Mission der Station ${nr}"></iframe>
           <div class="row"><button class="btn" data-go="2" id="mdone" ${s.missionPflicht && !(P.missionDone || {})[nr] && !istLehrkraft() ? 'disabled' : ''}>Mission erledigt – weiter</button>${s.missionPflicht && !(P.missionDone || {})[nr] && !istLehrkraft() ? '<span class="note" id="mnote">🔒 Wird frei, sobald Sie die Mission bis zum Ende bearbeitet haben.</span>' : ''}</div>`
        : `<section class="card"><p>Die Mission für diese Station ist noch im Bau.</p><div class="row"><button class="btn" data-go="2">Weiter</button></div></section>`;
    } else if (cur === 2) {
      body = `<section class="card" id="taskbox"></section>`;
    } else {
      body = `<section class="card" id="taskbox"></section>`;
    }
    return `${topbar('Station ' + nr + ' · ' + s.thema, true)}
      <h1>${nr} · ${esc(s.element)}</h1>
      ${band}
      ${body}`;
  }

  function topbar(wo, zurueck) {
    return `<header class="topbar">
      <span class="tl">${zurueck ? '<a class="back" href="#/" aria-label="Zurück zur Werkhalle">← Werkhalle</a>' : '<span class="marke">Bürodesign GmbH</span>'}</span>
      <span class="where">${esc(wo)}</span>
      <span class="tr hilfe"><button class="hbtn" data-hilfe aria-expanded="false" aria-haspopup="true">? Hilfe</button>
        <span class="hmenu" hidden role="menu">
          <button role="menuitem" data-datenblatt>📋 Datenblatt der Biegeanlage</button>
          <button role="menuitem" data-notation>🔣 Formelzeichen (λ, d, x …)</button>
          <button role="menuitem" data-frage>✉ Frage an die Lehrkraft</button>
          <button role="menuitem" data-intro>👋 Begrüßung ansehen</button>
        </span></span>
    </header>`;
  }

  // ---------- Aufgaben-Player ----------
  // modus: 'diagnose' (zählt für die Ampel) oder 'uebung'
  function player(box, liste, modus, fertig) {
    let i = 0; const res = [];
    function zeige() {
      const a = liste[i];
      let hilfe = 0, beantwortet = false, auswahl = null;
      const dots = liste.map((_, j) => `<i class="${j < i ? (modus === 'diagnose' ? 'done' : res[j].ok ? (res[j].hilfe ? 'help' : 'ok') : 'no') : j === i ? 'cur' : ''}"></i>`).join('');
      const eingabe = a.typ === 'zahl'
        ? `<div class="answer"><label class="sr" for="ans">Antwort</label><input id="ans" inputmode="decimal" autocomplete="off"><span class="unit">${esc(a.antwort.einheit || '')}</span></div>`
        : `<div class="opts" role="radiogroup">${a.optionen.map((o, j) => `<button class="opt" role="radio" aria-checked="false" data-o="${j}">${esc(o)}</button>`).join('')}</div>`;
      box.innerHTML = `<div class="task">
        <div class="meta"><span>${modus === 'diagnose' ? 'Kompetenzcheck' : 'Üben · ' + (a.stufe === 'basis' ? 'kleinschrittig' : 'abiturnah')} · ${a.kann.join(', ')}</span><span class="dots" aria-label="Aufgabe ${i + 1} von ${liste.length}">${dots}</span></div>
        ${a.bild ? `<img class="taskimg" src="${a.bild}" alt="Display von Maschine 3 mit Verbrauchsdaten">` : ''}
        <div class="say"><b>Frau Becker:</b> ${esc(a.chefin)}</div>
        <div class="q">${esc(a.frage)}</div>
        ${eingabe}
        <div class="err" id="err" hidden></div>
        <div id="fb"></div>
        <div class="row" id="ctl">
          <button class="btn" id="check">Prüfen</button>
          ${a.hilfen && a.hilfen.length ? '<button class="btn ghost small" id="tip">Tipp</button>' : ''}
        </div></div>`;
      const err = box.querySelector('#err'), fb = box.querySelector('#fb'), ans = box.querySelector('#ans');
      if (ans) { ans.addEventListener('input', () => { err.hidden = true; }); ans.addEventListener('keydown', (e) => { if (e.key === 'Enter') box.querySelector('#check').click(); }); ans.focus(); }
      box.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        if (beantwortet) return;
        box.querySelectorAll('.opt').forEach((x) => { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); });
        b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); auswahl = Number(b.dataset.o); err.hidden = true;
      }));
      const tip = box.querySelector('#tip');
      if (tip) tip.addEventListener('click', () => {
        if (hilfe >= a.hilfen.length) return;
        const letzte = hilfe === a.hilfen.length - 1;
        fb.innerHTML += `<div class="fb hint">${letzte && a.typ === 'zahl' ? 'Lösungsweg: ' : 'Tipp ' + (hilfe + 1) + ': '}${esc(a.hilfen[hilfe])}</div>`;
        hilfe++;
        if (hilfe >= a.hilfen.length) tip.remove();
      });
      box.querySelector('#check').addEventListener('click', () => {
        if (beantwortet) return;
        let ok, msg = '';
        if (a.typ === 'zahl') {
          const v = zahl(ans.value);
          if (Number.isNaN(v)) { err.textContent = 'Bitte zuerst eine Zahl eingeben.'; err.hidden = false; ans.focus(); return; }
          const tol = Math.max(a.antwort.toleranz || 0, 1e-9);
          ok = Math.abs(v - a.antwort.wert) <= tol;
          if (!ok) { const f = (a.fehler || []).find((f) => Math.abs(v - f.wert) <= Math.max(f.toleranz || 0, 1e-9)); if (f) msg = f.rueckmeldung; }
        } else {
          if (auswahl === null) { err.textContent = 'Bitte zuerst eine Antwort auswählen.'; err.hidden = false; return; }
          ok = auswahl === a.antwort.richtig;
          if (!ok) { const f = (a.fehler || []).find((f) => f.option === auswahl); if (f) msg = f.rueckmeldung; }
        }
        if (modus === 'uebung' && !ok) { // beim Üben darf man es erneut versuchen
          fb.innerHTML += `<div class="fb no">Noch nicht. ${esc(msg || 'Versuchen Sie es noch einmal – oder holen Sie sich einen Tipp.')}</div>`;
          return;
        }
        beantwortet = true;
        const loesung = a.typ === 'zahl' ? fmt(a.antwort.wert) + ' ' + (a.antwort.einheit || '') : a.optionen[a.antwort.richtig];
        const eingabe = a.typ === 'zahl' ? ans.value.trim() + ' ' + (a.antwort.einheit || '') : a.optionen[auswahl];
        res[i] = { ok, hilfe: hilfe > 0, a, msg, loesung, eingabe };
        if (modus === 'diagnose') a.kann.forEach((k) => { (P.diag[k] = P.diag[k] || []).push({ ok, hilfe: hilfe > 0, id: a.id, t: Date.now() }); P.diag[k] = P.diag[k].slice(-10); });
        save();
        if (modus === 'diagnose') { // Kompetenzcheck: keine Rückmeldung bis zur Auswertung
          if (ans) ans.disabled = true;
          fb.innerHTML = '<div class="fb hint">Antwort gespeichert.</div>';
          const c2 = box.querySelector('#ctl');
          c2.innerHTML = `<button class="btn" id="next">${i < liste.length - 1 ? 'Nächste Aufgabe' : 'Zur Auswertung'}</button>`;
          c2.querySelector('#next').addEventListener('click', () => { i++; if (i < liste.length) zeige(); else fertig(res); });
          c2.querySelector('#next').focus();
          return;
        }
        if (a.typ === 'auswahl') box.querySelectorAll('.opt').forEach((b) => { const j = Number(b.dataset.o); if (j === a.antwort.richtig) b.classList.add('right'); else if (j === auswahl) b.classList.add('wrong'); });
        fb.innerHTML += ok
          ? `<div class="fb ok">Richtig!${hilfe ? ' (mit Hilfe)' : ''}</div>`
          : `<div class="fb no">${esc(msg || 'Leider falsch.')} Richtig ist: <b>${esc(loesung)}</b></div>`;
        if (!ok && a.hilfen) fb.innerHTML += `<div class="fb hint">Lösungsweg: ${esc(a.hilfen[a.hilfen.length - 1])}</div>`;
        const ctl = box.querySelector('#ctl');
        ctl.innerHTML = `<button class="btn" id="next">${i < liste.length - 1 ? 'Nächste Aufgabe' : 'Auswertung'}</button>${a.nachlesen ? nachlesenLink(a.nachlesen, '') : ''}`;
        ctl.querySelector('#next').addEventListener('click', () => { i++; if (i < liste.length) zeige(); else fertig(res); });
        ctl.querySelector('#next').focus();
      });
    }
    zeige();
  }

  function startUeben(nr) {
    const box = document.getElementById('taskbox');
    const basis = aufgaben(nr, 'wiederholung', 'basis'), abi = aufgaben(nr, 'wiederholung', 'abinah');
    const ue = station(nr).ueben;
    box.innerHTML = `<h2>Üben</h2><p>Erst kleinschrittig, dann abiturnah. Hier dürfen Sie beliebig oft probieren – das zählt nicht für die Ampel.</p>
      ${ue ? `<img class="taskimg" src="${ue.bild}" alt="Display von Maschine 3"><p class="note">${esc(ue.text)}</p>` : ''}
      <div class="row"><button class="btn" id="u1">Stufe 1: kleinschrittig (${basis.length})</button><button class="btn ghost" id="u2">Stufe 2: abiturnah (${abi.length})</button></div>
      <div class="row"><button class="btn ghost small" data-go="3">Weiter zum Kompetenzcheck</button></div>`;
    const run = (l, label) => player(box, l, 'uebung', (r) => {
      box.innerHTML = `<h2>${label} geschafft</h2><p>${r.filter((x) => !x.hilfe).length} von ${r.length} ohne Tipp gelöst.</p>
        <div class="row"><button class="btn" id="again">Andere Stufe üben</button><button class="btn" data-go="3">Zum Kompetenzcheck</button></div>`;
      box.querySelector('#again').addEventListener('click', () => startUeben(nr));
    });
    box.querySelector('#u1').addEventListener('click', () => run(basis, 'Stufe 1'));
    box.querySelector('#u2').addEventListener('click', () => run(abi, 'Stufe 2'));
  }

  function startDiagnose(nr) {
    const s = station(nr), box = document.getElementById('taskbox');
    const liste = checkSatz(nr);
    box.innerHTML = `<h2>Kompetenzcheck</h2><p>${liste.length} kurze Aufgaben im Abiturstil. Tipps sind erlaubt, zählen aber als „mit Hilfe“.</p><div class="say"><b>Wichtig:</b> Während des Checks gibt es <b>keine Rückmeldung</b> – das ist Absicht, wie in einer Klausur. Am Ende sehen Sie jede Aufgabe mit Lösungsweg, und Ihr Werksausweis zeigt die Ampeln.</div>
      <div class="row"><button class="btn" id="go">Kompetenzcheck starten</button></div>`;
    box.querySelector('#go').addEventListener('click', () => { if (liste[0] && liste[0].satz) { P.satz = P.satz || {}; P.satz[nr] = liste[0].satz; save(); } player(box, liste, 'diagnose', (r) => {
      P.checkDone = P.checkDone || {}; P.checkDone[nr] = true; save();
      const z = zustand(s);
      const zeilen = s.kann.map((k) => { const kk = D.kann.find((x) => x.id === k); return `<li><i class="lamp ${ampel(k)}" style="display:inline-block;vertical-align:-2px"></i> <b>${k}</b> ${esc(kk.text)}</li>`; }).join('');
      const richtig = r.filter((x) => x.ok).length;
      let next = '';
      if (z === 'laeuft') next = `<div class="fb ok">Das Element „${esc(s.element)}“ läuft! Neue Berechtigung auf Ihrem Werksausweis: Station ${nr}.</div><div class="row"><a class="btn" href="#/">Zur Werkhalle</a></div>`;
      else if (z === 'stoerung') next = `<div class="fb no">Das Element „${esc(s.element)}“ meldet noch eine Störung. Üben Sie mit den Wiederholungsaufgaben und machen Sie dann den Kompetenzcheck noch einmal.</div><div class="row"><button class="btn" data-go="2">Wiederholung</button><button class="btn ghost" id="redo">Kompetenzcheck wiederholen</button></div>`;
      else next = `<div class="row"><button class="btn ghost" id="redo">Kompetenzcheck wiederholen</button><a class="btn" href="#/">Zur Werkhalle</a></div>`;
      const nachfolger = D.stationen[D.stationen.indexOf(s) + 1];
      if (nachfolger && verfuegbar(nachfolger)) next = `<p class="note" style="margin:10px 0 6px"><b>Station ${nachfolger.nr} · ${esc(nachfolger.element)}</b> ist jetzt freigegeben.${z === 'laeuft' ? '' : ' Tipp: Erst die Störung beheben, dann weiter.'}</p>` + next;
      const einzeln = r.map((x, j) => `<details class="rev ${x.ok ? 'ok' : 'no'}"${x.ok ? '' : ' open'}><summary>${x.ok ? '✓' : '✗'} Aufgabe ${j + 1}${x.hilfe ? ' (mit Tipp)' : ''}: ${esc(x.a.frage)}</summary>
        <p>Ihre Antwort: <b>${esc(x.eingabe)}</b>${x.ok ? '' : ` · richtig: <b>${esc(x.loesung)}</b>`}</p>
        ${!x.ok && x.msg ? `<p>${esc(x.msg)}</p>` : ''}${!x.ok && x.a.hilfen ? `<p class="note">Lösungsweg: ${esc(x.a.hilfen[x.a.hilfen.length - 1])}</p>` : ''}</details>`).join('');
      box.innerHTML = `<h2>Auswertung</h2><p>${richtig} von ${r.length} richtig, davon ${r.filter((x) => x.ok && !x.hilfe).length} ohne Hilfe.</p>${einzeln}<h3 style="margin-top:14px">Werksausweis · Kann-Liste</h3><ul class="summary" style="list-style:none;padding:0">${zeilen}</ul>${next}`;
      const redo = box.querySelector('#redo'); if (redo) redo.addEventListener('click', () => startDiagnose(nr));
    }); });
  }

  // ---------- Router ----------
  function render() {
    const h = location.hash || '#/';
    let m;
    if (h.startsWith('#/datenblatt')) app.innerHTML = topbar('Datenblatt', true) + '<section class="card">' + datenblattHtml() + '</section>';
    else if (h.startsWith('#/halle')) { location.replace('#/'); return; }
    else if ((m = h.match(/^#\/station\/(\d)(?:\/(\d))?/))) app.innerHTML = seiteStation(Number(m[1]), m[2] !== undefined ? Number(m[2]) : undefined);
    else app.innerHTML = seiteStart();
    window.scrollTo(0, 0);
    nachRender(m);
  }

  function nachRender(m) {
    app.querySelectorAll('[data-notation]').forEach((b) => b.addEventListener('click', notationKarte));
    app.querySelectorAll('[data-datenblatt]').forEach((b) => b.addEventListener('click', datenblatt));
    app.querySelectorAll('[data-frage]').forEach((b) => b.addEventListener('click', frageDialog));
    app.querySelectorAll('[data-intro]').forEach((b) => b.addEventListener('click', willkommen));
    const hb = app.querySelector('[data-hilfe]');
    if (hb) {
      const menu = hb.nextElementSibling;
      const zu = () => { menu.hidden = true; hb.setAttribute('aria-expanded', 'false'); };
      hb.addEventListener('click', (e) => { e.stopPropagation(); const auf = menu.hidden; menu.hidden = !auf; hb.setAttribute('aria-expanded', String(auf)); if (auf) menu.querySelector('button').focus(); });
      menu.addEventListener('click', zu);
      document.addEventListener('click', (e) => { if (!e.target.closest('.hilfe')) zu(); });
      menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') { zu(); hb.focus(); } });
    }
    app.querySelectorAll('[data-flip]').forEach((b) => b.addEventListener('click', () => { const f = app.querySelector('#flip'); f.classList.toggle('um'); P.ausweisHinten = f.classList.contains('um');  }));
    if (P.ausweisHinten) { const f = app.querySelector('#flip'); if (f) f.classList.add('um'); }
    const aw = app.querySelector('#ausweis'); if (aw) aw.addEventListener('click', () => ausweisDialog(false));
    if (aw && !P.begruesst && !document.querySelector('.ov')) willkommen();
    const pass = app.querySelector('#pass'); if (pass) pass.addEventListener('click', passDialog);
    const kl = app.querySelector('#kliste'); if (kl) kl.addEventListener('click', kannListe);
    app.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/station/' + b.dataset.st; }));
    if (m) {
      const nr = Number(m[1]);
      app.addEventListener('click', goHandler);
      const cur = P.schritt[nr];
      if (cur === 2 && document.getElementById('taskbox')) startUeben(nr);
      if (cur === 3 && document.getElementById('taskbox')) startDiagnose(nr);
      const fr = document.getElementById('mission');
      if (fr) fr.addEventListener('load', () => {
        try {
          const doc = fr.contentDocument;
          const fit = () => { const hgt = Math.ceil(doc.body.getBoundingClientRect().height); if (hgt > 200) fr.style.height = (hgt + 24) + 'px'; };
          fit(); new ResizeObserver(fit).observe(doc.body);
        } catch (e) { /* lokal geöffnet: feste Höhe */ }
      });
    }
  }
  function goHandler(e) {
    const b = e.target.closest('[data-go]'); if (!b) return;
    const m = (location.hash || '').match(/^#\/station\/(\d)/); if (!m) return;
    location.hash = '#/station/' + m[1] + '/' + b.dataset.go;
  }

  function kannListe() {
    overlay(`<h2>Kann-Liste</h2>
      <table>${D.kann.map((k) => `<tr><td><i class="lamp ${ampel(k.id)}" style="display:inline-block"></i></td><td><b>${k.id}</b></td><td>${esc(k.text)}<br><span class="note">Station ${k.station}</span></td></tr>`).join('')}</table>
      <div class="row"><button class="btn" data-close>Schließen</button><button class="btn ghost small" id="intro">Begrüßung noch einmal ansehen</button><button class="btn ghost small" id="wipe">Fortschritt löschen</button><button class="btn ghost small" id="lk" style="font-size:12px;opacity:.7">Lehrkraft-Modus ${istLehrkraft() ? 'aus' : 'an'}</button></div>
      <div id="wipeq"></div>
      ${istLehrkraft() ? `<div class="say" style="margin-top:12px"><b>Für Lehrkräfte: eigene E-Mail für Fragen und Berichtshefte</b>
        <div class="field"><label for="km"><b>E-Mail</b></label><input id="km" value="${esc(KONTAKT.mail)}"></div>
        <div class="field"><label for="kn"><b>Anrede in der App</b> (z. B. „Herr Müller“)</label><input id="kn" value="${esc(KONTAKT.name)}"></div>
        <div class="row"><button class="btn small" id="klink">Link für meine Klasse erzeugen</button></div><div id="kout"></div></div>` : ''}`, (ov) => {
      const kl = ov.querySelector('#klink');
      if (kl) kl.addEventListener('click', () => {
        const m = ov.querySelector('#km').value.trim(), n = ov.querySelector('#kn').value.trim() || 'Ihre Lehrkraft';
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { ov.querySelector('#kout').innerHTML = '<div class="fb no">Bitte eine gültige E-Mail-Adresse eingeben.</div>'; return; }
        const link = location.origin + location.pathname + '?mail=' + encodeURIComponent(m) + '&lehrer=' + encodeURIComponent(n);
        ov.querySelector('#kout').innerHTML = `<div class="fb ok">Diesen Link an die Klasse geben (z. B. über IServ). Wer ihn einmal öffnet, schickt Fragen und Berichtshefte an ${esc(m)}:</div><input readonly style="width:100%;font:inherit;padding:6px;border:2px solid var(--ink);border-radius:8px" value="${esc(link)}" onclick="this.select()">`;
      });
      ov.querySelector('#intro').addEventListener('click', () => { ov.remove(); willkommen(); });
      ov.querySelector('#lk').addEventListener('click', () => {
        if (istLehrkraft()) { try { localStorage.removeItem('typb-lehrkraft'); } catch (e) { /* ohne Speicher */ } ov.remove(); render(); }
        else { ov.remove(); lehrkraftAnmelden(); }
      });
      ov.querySelector('#wipe').addEventListener('click', () => {
        ov.querySelector('#wipeq').innerHTML = '<div class="fb no">Wirklich den gesamten Fortschritt auf diesem Gerät löschen?</div><div class="row"><button class="btn" id="wipeyes">Ja, löschen</button><button class="btn ghost" data-close>Nein</button></div>';
        ov.querySelector('#wipeyes').addEventListener('click', () => { P = leer(); save(); ov.remove(); render(); });
      });
    });
  }

  window.addEventListener('message', (e) => {
    const d = e.data; if (d && d.typb === 'datenblatt') { datenblatt(); return; }
    if (!d || d.typb !== 'mission-done') return;
    P.missionDone = P.missionDone || {}; P.missionDone[d.station] = true; save();
    const b = document.getElementById('mdone'); if (b) { b.disabled = false; const n = document.getElementById('mnote'); if (n) n.textContent = 'Mission abgeschlossen!'; }
  });
  window.addEventListener('hashchange', () => { app.removeEventListener('click', goHandler); render(); });
  render();
})();
