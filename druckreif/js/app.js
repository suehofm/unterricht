/* DRUCKREIF – App-Gerüst: Navigation, Fortschritt (Kreditmappe, Laufzettel, Kann-Ampel), Aufgaben-Runde */
(function () {
  'use strict';
  const D = window.DB;
  const KEY = 'druckreif-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euro = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  /* ---------- Fortschritt ---------- */
  const leer = () => ({ name: '', stempel: {}, check: {}, kann: {}, gesehen: {} });
  let P;
  try { P = Object.assign(leer(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { P = leer(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* privat-Modus */ } };

  const phasenVon = (nr) => D.phasen.filter((p) => !((D.stationen[nr] || {}).ohne || []).includes(p.id));
  const stempel = (nr, ph) => !!(P.stempel[nr] || {})[ph];
  const setStempel = (nr, ph, leise) => { P.stempel[nr] = P.stempel[nr] || {}; const neu = !P.stempel[nr][ph]; P.stempel[nr][ph] = true; if (neu) P.neuStempel = { nr, ph }; save(); if (neu && !leise && window.Klang) Klang.klack(); };
  const checkOk = (nr) => !!P.check[nr];
  /* Klassen-Einstellungen der Lehrkraft (per Link ?stationen=0,1,2&mail=…&lehrer=…), auf dem Gerät gemerkt */
  const KLASSE_KEY = 'druckreif-klasse', MAIL_STANDARD = 's.hofmann@ks-ldk.de', LEHRER_STANDARD = 'Frau Hofmann';
  let KL = {};
  try { KL = JSON.parse(localStorage.getItem(KLASSE_KEY) || '{}') || {}; } catch (e) { KL = {}; }
  (function ausLink() {
    const q = new URLSearchParams(location.search); let neu = false;
    if (q.has('stationen')) { KL.pflicht = q.get('stationen').split(',').map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n <= 8); neu = true; }
    if (q.has('mail')) { KL.mail = q.get('mail').trim(); neu = true; }
    if (q.has('lehrer')) { KL.lehrer = q.get('lehrer').trim(); neu = true; }
    if (neu) { try { localStorage.setItem(KLASSE_KEY, JSON.stringify(KL)); } catch (e) { /* privat */ } }
  })();
  const pause = (nr) => !!(D.stationen[nr] || {}).pause;   /* Station vorerst ausgesetzt (z. B. Station 7) */
  const pflicht = (nr) => !pause(nr) && (!Array.isArray(KL.pflicht) || !KL.pflicht.length || KL.pflicht.includes(nr));
  /* offen: die letzte Pflichtstation davor ist bestanden (freiwillige Stationen werden übersprungen) */
  const offen = (nr) => {
    if (P.lehrkraft || nr === 0) return true;
    if (pause(nr)) return false;
    if (P.abi) return true;   /* Abitur-Code: alle Stationen ansteuerbar, Phasen und Räume wie gewohnt */
    for (let v = nr - 1; v >= 0; v--) if (pflicht(v)) return checkOk(v);
    return true;
  };
  const phaseOffen = (nr, ph) => {
    if (!offen(nr)) return false;
    if (P.lehrkraft || checkOk(nr) || ph === 'check' || ph === 'erkunden') return true;
    const liste = phasenVon(nr), i = liste.findIndex((p) => p.id === ph);
    if (i < 0) return false;
    const vorher = liste.slice(0, i).filter((p) => p.pflicht);
    return vorher.every((p) => stempel(nr, p.id));
  };
  const mappe = () => D.stationen.filter((s) => s.nr < 8 && pflicht(s.nr) && checkOk(s.nr));
  const eggsGefunden = () => { try { const f = JSON.parse(localStorage.getItem('druckreif-eggs') || '{}'); return (D.eggs || []).filter((e) => f[e.id]).map((e) => ({ ...e, bild: e.bild && e.bild.replace('{wert}', typeof f[e.id] === 'string' ? f[e.id] : 'weihnachten') })); } catch (e) { return []; } };
  const mappeZiel = () => D.stationen.filter((s) => s.nr < 8 && pflicht(s.nr)).length;

  /* Kann-Ampel: grau offen, rot üben, gelb fast, gruen sicher */
  function ampel(kid) {
    const k = P.kann[kid];
    if (!k || !k.n) return 'grau';
    if (k.serie >= 2) return 'gruen';
    if (k.richtig / k.n >= 0.5) return 'gelb';
    return 'rot';
  }
  function zaehle(aufgabe, ok) {
    (aufgabe.kann || []).forEach((kid) => {
      const k = P.kann[kid] = P.kann[kid] || { n: 0, richtig: 0, serie: 0 };
      k.n++; if (ok) { k.richtig++; k.serie++; } else k.serie = 0;
    });
    save();
  }
  function naechsterSchritt() {
    for (const s of D.stationen) {
      if (!offen(s.nr)) break;
      if (!checkOk(s.nr) && pflicht(s.nr)) {
        const ph = phasenVon(s.nr).find((p) => p.pflicht && !stempel(s.nr, p.id));
        return { s, ph: ph || D.phasen[4] };
      }
    }
    return null;
  }

  let vorMappe = '#/';
  /* ---------- Rahmen ---------- */
  const app = () => $('#app');
  function kopf(titel, zurueck) {
    const n = mappe().length;
    return `<header class="kopf">
      ${zurueck ? `<a class="zurueck" href="${zurueck}" aria-label="Zurück">‹</a>` : '<span class="logo">DRUCKREIF</span>'}
      <span class="kopf-titel">${esc(titel)}</span>
      <button class="skript-mini" type="button" data-theorie="${esc(skriptVonHier())}" data-zu="Skript schließen" aria-label="Skript öffnen">Skript</button>
      <button class="frage-mini" type="button" data-frage aria-label="Frage an die Lehrkraft schicken"><span class="brief">✉</span><span class="breit-nur">&nbsp;Frage</span></button>
      <button class="ton" type="button" data-ton aria-label="Ton ${window.Klang && Klang.an() ? 'ausschalten' : 'einschalten'}">${tonIcon()}</button>
      ${eggsGefunden().length && location.hash !== '#/mappe/schluessel' ? `<a class="schluessel-mini" href="#/mappe/schluessel" title="Janas Sammlung" aria-label="Janas Anhänger-Sammlung: ${eggsGefunden().length} von ${D.eggs.length} Anhängern">🔑<span class="breit-nur">&nbsp;${eggsGefunden().length}/${D.eggs.length}</span></a>` : ''}
      ${['', '#/', '#'].includes(location.hash) ? '' : `<a class="mappe-mini" href="#/mappe" aria-label="Zur Kreditmappe: ${n} von ${mappeZiel()} Dokumenten">📁 ${n}/${mappeZiel()}</a>`}
    </header>`;
  }

  /* Skript-Knopf in der Kopfleiste: öffnet das Kapitel der aktuellen Station, sonst das Inhaltsverzeichnis */
  function skriptVonHier() {
    const m = location.hash.match(/^#\/station\/(\d+)/);
    const st = m && DB.stationen.find((x) => x.nr === Number(m[1]));
    return st && st.skript ? st.skript : 'inhalt';
  }
  const tonIcon = () => (window.Klang && Klang.an())
    ? '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
    : '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-ton]');
    if (t) { const jetzt = Klang.umschalten(); t.innerHTML = tonIcon(); t.setAttribute('aria-label', 'Ton ' + (jetzt ? 'ausschalten' : 'einschalten')); if (jetzt) Klang.plopp(); return; }
    const v = e.target.closest('[data-vorlesen]');
    if (v) { const q = document.querySelector(v.dataset.vorlesen); if (q) Vorlesen.sprich(q.textContent); }
  });
  /* Vorlesen abgeschaltet (Gerätestimme zu schlecht); zum Wiedereinschalten vorleseKnopfAlt verwenden */
  const vorleseKnopf = () => '';
  const vorleseKnopfAlt = (sel) => (window.Vorlesen && Vorlesen.geht) ? `<button class="vorlesen" type="button" data-vorlesen="${sel}" aria-label="Vorlesen"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg> Vorlesen</button>` : '';

  /* Monatsboard: zeigt den wirtschaftlichen Zustand; Zahlen erst nach Station 2 bekannt */
  function monatsboard() {
    const f = D.firma, kf = f.fixkosten.reduce((s, k) => s + k[1], 0);
    const u = f.produkte.reduce((s, p) => s + p.p * p.x, 0), db = f.produkte.reduce((s, p) => s + (p.p - p.kv) * p.x, 0);
    const bekannt = checkOk(2);
    const z = (n) => bekannt ? n.toLocaleString('de-DE') + ' €' : '?';
    return `<div class="monatsboard" aria-label="Monatsboard"><span>Monatsboard</span>
      <span>Umsatz <b>${z(u)}</b></span><span>DB <b>${z(db)}</b></span><span>Kf <b>${z(kf)}</b></span>
      <span class="erg">Ergebnis <b>${z(db - kf)}</b></span></div>`;
  }

  /* Wegweiser auf der Stationsseite: zurück zur Werkstatt-Übersicht (statt Monatsboard) */
  const wegweiser = () => `<nav class="wegweiser" aria-label="Wegweiser"><a href="#/"><span class="schild">‹ Zur Werkstatt-Übersicht</span></a></nav>`;

  /* ---------- Begrüßung ---------- */
  function begruessung(nochmal) {
    app().innerHTML = (nochmal ? kopf('Unsere Geschichte', '#/') : '') + `<main class="seite begruessung">
      <section class="karte held">
        <img src="img/duo.jpg" alt="Jana Weber und Lina Kraus, das Gründungsteam von DRUCKREIF">
        <div class="held-text">
          <p class="band">Willkommen bei DRUCKREIF!</p>
          <p id="willkommen">Schön, dass ihr da seid! Wir sind Jana und Lina und haben DRUCKREIF vor zwei Jahren gegründet. Und dann ist da noch Mehmet – die gute Seele der Werkstatt. Er war von Anfang an dabei und weiß, wie jede Maschine tickt. In vier Wochen haben wir ein Gespräch bei der Bank: Wir brauchen einen Kredit für eine zweite Stickmaschine. Dafür müssen wir genau wissen, womit wir Geld verdienen. Helft uns, die Zahlen in den Griff zu bekommen!</p>
          ${vorleseKnopf('#willkommen')}
        </div>
      </section>
      <section class="karte"><h2>Eure Begleitung</h2>
        <div class="begleitung">
          <figure><img src="img/figuren/jana_zufrieden.webp" alt=""><figcaption><b>Jana Weber</b>, 28<br>Zahlen, Planung, Einkauf. Fragt immer: „Und was bleibt uns davon übrig?“</figcaption></figure>
          <figure><img src="img/figuren/lina_begeistert.webp" alt=""><figcaption><b>Lina Kraus</b>, 26<br>Design, Kunden, Ideen. Sagt am liebsten: „Das wird so schön!“</figcaption></figure>
        </div>
        <div class="begleitung-klein"><img src="img/figuren/mehmet.webp" alt=""><p><b>Mehmet Arslan</b> · unsere gute Seele an der Stickmaschine. Sein Motto: „Die Maschine mag keine Eile.“</p></div>
        <button class="knopf haupt" id="los">${nochmal ? '‹ Zurück zur Werkstatt' : 'Los geht’s'}</button>
      </section></main>`;
    $('#los').onclick = () => { if (nochmal) return go('#/'); P.begruesst = true; save(); if (window.Klang) Klang.tusch(); go('#/station/0'); };
  }

  /* ---------- Startseite ---------- */
  function start() {
    if (!P.begruesst) return begruessung();
    document.body.classList.add('hg-start');
    const ns = naechsterSchritt();
    const erstes = !Object.keys(P.stempel).length;
    const weiterKnopf = ns ? `<a class="knopf haupt" href="#/station/${ns.s.nr}">${ns.s.nr === 0 && !stempel(0, 'erkunden') ? 'Los geht’s' : 'Weiter: ' + esc(ns.s.titel)}</a>` : '<a class="knopf haupt" href="#/station/8">Zum Bankgespräch</a>';
    const rest = mappeZiel() - mappe().length;
    /* Werkstattplan: grau, offene Räume farbig (Maske mit weichen Lichtkegeln um die offenen Stationen) */
    const offene = D.stationen.filter((s) => offen(s.nr));
    /* Abitur-Modus: alles ansteuerbar, farbig wird ein Raum erst mit bestandenem Check */
    const abiModus = P.abi && !P.lehrkraft;
    const farbig = abiModus ? D.stationen.filter((s) => checkOk(s.nr)) : offene;
    const alleOffen = farbig.length === D.stationen.length;
    const maske = (farbig.length ? farbig : [{ plan: { x: -50, y: -50 } }]).map((s) => `radial-gradient(ellipse 17% 22% at ${s.plan.x}% ${s.plan.y}%, #000 60%, transparent 100%)`).join(', ');
    const plan = `<section class="karte plan" aria-label="Werkstattplan">
          <h2>Werkstattplan</h2>
          <div class="plan-bild"><img class="${alleOffen ? 'bunt' : 'sw'}" src="img/grundriss.jpg" alt="3D-Grundriss der Werkstatt von DRUCKREIF – offene Räume sind farbig">
          ${alleOffen ? '' : `<img class="farbe" src="img/grundriss.jpg" alt="" aria-hidden="true" style="-webkit-mask-image:${maske};mask-image:${maske}">`}
          ${D.stationen.map((s) => { const auf = offen(s.nr), fertig = checkOk(s.nr);
            return `<a class="pin ${fertig ? 'fertig' : auf ? (abiModus ? 'offen abi' : 'offen') : 'zu'}${pflicht(s.nr) ? '' : ' frei'}${ns && ns.s.nr === s.nr ? ' jetzt' : ''}" style="left:${s.plan.x}%;top:${s.plan.y}%" ${auf ? `href="#/station/${s.nr}"` : 'aria-disabled="true" tabindex="-1"'} title="Station ${s.nr}: ${esc(s.titel)}${pflicht(s.nr) ? '' : ' (freiwillig)'}" aria-label="Station ${s.nr}: ${esc(s.titel)}${fertig ? ', erledigt' : auf ? '' : ', noch gesperrt'}"><b>${fertig ? '✓ ' : auf ? '' : pause(s.nr) ? '🚧 ' : '🔒 '}S${s.nr}</b><span class="raum">${esc(s.plan.raum)}</span></a>`; }).join('')}
          ${(D.planExtra || []).map((r) => `<span class="pin leer" style="left:${r.x}%;top:${r.y}%"><span class="raum">${esc(r.raum)}</span></span>`).join('')}
          </div>
          <p class="plan-tipp">Tipp auf einen farbigen Raum, um ihn zu betreten.</p></section>`;
    const phName = ns && ns.ph ? ns.ph.name : '';
    const naechster = erstes ? '' : `<section class="karte naechster">
          <div><p class="ueber">${ns ? `Nächster Schritt · Blatt ${ns.s.nr}${phName ? ' · ' + esc(phName) : ''}` : 'Alle Blätter abgeheftet'}</p>
          <h2>${ns ? esc(ns.s.titel) : 'Auf zur Bank!'}</h2>
          <p class="ueber">Noch ${rest} ${rest === 1 ? 'Dokument' : 'Dokumente'} bis zum Bankgespräch</p></div>
          ${ns ? `<a class="knopf haupt" href="#/station/${ns.s.nr}${ns.ph && phaseOffen(ns.s.nr, ns.ph.id) ? '/' + ns.ph.id : ''}">Weiter</a>` : weiterKnopf}</section>`;
    app().innerHTML = kopf('Zahlen und Planung') + `
      <main class="seite">
        ${erstes ? `<section class="karte held">
          <img src="img/aussen.jpg" alt="Die Werkstatt von DRUCKREIF von außen">
          <div class="held-text">
            <p class="ueber">Noch ${rest} Dokumente bis zum Bankgespräch</p>
            ${weiterKnopf}
          </div>
        </section>` : `<section class="titelbild" aria-label="DRUCKREIF"><img src="img/aussen.jpg" alt="Die Werkstatt von DRUCKREIF von außen"></section>`}
        ${plan}
        ${naechster}
        ${mappeRaster()}
      </main>`;
    app().querySelectorAll('.pin[href]').forEach((pin) => pin.addEventListener('click', hineinfahren));
    stapelBinden();
    setTimeout(() => eggsGefunden().forEach((e) => { if (e.bild) { const i = new Image(); i.src = e.bild; } }), 800);
    /* Kamerafahrt auch für „Weiter“ und die Wegkarten: über den passenden Pin im Plan */
  }

  /* Übergang: von oben in den Raum hineinzoomen, dann (wenn es ein Raumbild gibt) einmal rundum schauen,
     dann auf das Stationsfoto überblenden. Volle Fahrt beim ersten Besuch, danach kurz. Antippen überspringt. */
  function hineinfahren(e) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault(); fahre(e.currentTarget);
  }
  /* geschwungene Linie durch die Wegkarten (abwechselnd links/rechts) */
  function wegZeichnen() {
    const r = app().querySelector('.weg-rahmen'); if (!r) return;
    const svg = r.querySelector('.weg-linie'), b = r.getBoundingClientRect();
    const k = [...r.querySelectorAll('.kachel')].map((c) => { const q = c.getBoundingClientRect(); return { x: q.left - b.left + q.width / 2, oben: q.top - b.top, unten: q.bottom - b.top, zu: c.classList.contains('zu') }; });
    if (k.length < 2) return;
    svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    let teile = '';
    for (let i = 1; i < k.length; i++) {
      const a = k[i - 1], z = k[i], m = (a.unten + z.oben) / 2;
      teile += `<path d="M${a.x},${a.unten} C${a.x},${m + 8} ${z.x},${m - 8} ${z.x},${z.oben}" class="${z.zu ? 'zu' : ''}"/><circle cx="${z.x}" cy="${z.oben}" r="4" class="${z.zu ? 'zu' : ''}"/>`;
    }
    svg.innerHTML = teile;
  }
  window.addEventListener('resize', () => { if (app().querySelector('.weg-rahmen')) wegZeichnen(); });
  document.addEventListener('toggle', (e) => { if (e.target.matches && e.target.matches('details.weg')) wegZeichnen(); }, true);
  function fahre(pin) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { location.hash = pin.getAttribute('href'); return; }
    const rahmen = pin.closest('.plan-bild'), ziel = pin.getAttribute('href');
    const nr = Number(ziel.split('/').pop()), s = D.stationen[nr];
    const voll = true;   /* Schwenk jedes Mal (Antippen überspringt) */
    rahmen.querySelectorAll(':scope > img').forEach((b) => { b.style.transformOrigin = pin.style.left + ' ' + pin.style.top; });
    rahmen.classList.add('zoom'); if (window.Klang) Klang.whoosh();
    const uhr = [];
    const fertig = () => { uhr.forEach(clearTimeout); location.hash = ziel; };
    rahmen.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); fertig(); }, { once: true, capture: true });
    const foto = document.createElement('img');
    foto.className = 'raumfoto langsam'; foto.src = s.bild; foto.alt = '';
    const pano = voll && s.raum && s.raum.bild;
    if (pano) {
      const r = document.createElement('div');
      r.className = 'raumfahrt';
      rahmen.appendChild(r);
      const name = `<span class="raumfahrt-name">${esc(gross(s.raum.name.replace(/^(der|die|das) /, '')))}</span>`;
      if (window.pannellum) {
        /* echter Schwenk mit Perspektive (wie im Rundumblick), nicht das flache 360°-Bild */
        const haov = s.raum.haov || 360, vaov = s.raum.vaov || 180, hfov = innerWidth < 620 ? 80 : 95;
        const halb = haov >= 360 ? 100 : Math.max(10, haov / 2 - hfov / 2 - 2);
        let pv = null;
        try {
          pv = pannellum.viewer(r, { type: 'equirectangular', panorama: s.raum.bild, autoLoad: true, showControls: false, showZoomCtrl: false, showFullscreenCtrl: false,
            mouseZoom: false, keyboardZoom: false, draggable: false, compass: false, hfov, pitch: -3, yaw: -halb, haov, vaov,
            minYaw: -haov / 2, maxYaw: haov / 2, minPitch: -vaov / 2, maxPitch: vaov / 2 });
        } catch (x) { pv = null; }
        r.insertAdjacentHTML('beforeend', name);
        uhr.push(setTimeout(() => r.classList.add('an'), 1050));
        uhr.push(setTimeout(() => {
          if (!pv) return;
          const t0 = performance.now(), dauer = 2700;
          const schritt = (t) => {
            if (!r.isConnected) return;
            const k = Math.min(1, (t - t0) / dauer), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            try { pv.setYaw(-halb + 2 * halb * e, false); } catch (x) { return; }
            if (k < 1) requestAnimationFrame(schritt);
          };
          requestAnimationFrame(schritt);
        }, 1300));
      } else {
        r.style.backgroundImage = `url("${s.raum.bild}")`; r.innerHTML = name;
        uhr.push(setTimeout(() => r.classList.add('an'), 1050));
        uhr.push(setTimeout(() => r.classList.add('fahrt'), 1350));
      }
      rahmen.appendChild(foto);
      uhr.push(setTimeout(() => foto.classList.add('an'), 4000));
      uhr.push(setTimeout(fertig, 5100));
    } else {
      rahmen.appendChild(foto);
      uhr.push(setTimeout(() => foto.classList.add('an'), voll ? 1150 : 700));
      uhr.push(setTimeout(fertig, voll ? 2600 : 1600));
    }
  }
  const REITER = [
    { href: '#/geschichte', text: '📖 Unsere Geschichte', farbe: 'koralle' },
    { href: '#/mappe', text: '📁 Kreditmappe', farbe: 'petrol' },
    { href: '#/mappe/schluessel', text: '🔑 Janas Sammlung', farbe: 'senf' },
    { href: '#/mappe/sonstiges', text: '… Sonstiges', farbe: 'grau' }];
  let stapelNr = null, sonstNr = 'kann';   /* welches Blatt vorn liegt (nur Anzeige, keine Navigation) */
  function mappeRaster() {
    const n = mappe().length, ns = naechsterSchritt();
    const nrn = blattNrn().concat(D.stationen.filter((st) => pause(st.nr)).map((st) => st.nr)).sort((x, y) => x - y);
    if (stapelNr === null || !nrn.includes(stapelNr)) stapelNr = ns ? ns.s.nr : (D.stationen.filter((st) => checkOk(st.nr)).pop() || D.stationen[0]).nr;
    const reiter = REITER.map((r) => `<a class="reiter r-${r.farbe}${r.href === '#/mappe' ? ' aktiv' : ''}" href="${r.href}">${r.text}${r.href.endsWith('schluessel') && eggsGefunden().length ? ` <small>${eggsGefunden().length}/${D.eggs.length}</small>` : ''}</a>`).join('');
    const faehnchen = nrn.map((nr, k) => {
      const st = D.stationen[nr], aktiv = ns && ns.s.nr === nr;
      const art = checkOk(nr) ? 'fertig' : aktiv ? 'aktiv' : offen(nr) ? 'offen' : 'zu';
      return `<button type="button" class="faehnchen f-${art}${stapelNr === nr ? ' vorn' : ''}" data-blatt="${nr}" style="--k:${k}" aria-label="Blatt ${nr}: ${esc(st.dokument)}" aria-pressed="${stapelNr === nr}"><span>${nr === 8 ? '8' : nr}</span>${checkOk(nr) ? '<i>✓</i>' : pause(nr) ? '<i>🚧</i>' : !offen(nr) ? '<i>🔒</i>' : ''}</button>`;
    }).join('');
    return `<section class="mappe-start" id="mappe" aria-label="Kreditmappe">
      <nav class="reiter-leiste" aria-label="Register">${reiter}</nav>
      <div class="mappe-deckel">
        <div class="mappe-titel"><h2>Kreditmappe DRUCKREIF</h2><span class="mappe-zahl">${n} / ${mappeZiel()}</span></div>
        <div class="balken" role="progressbar" aria-valuemin="0" aria-valuemax="${mappeZiel()}" aria-valuenow="${n}"><span style="width:${n / mappeZiel() * 100}%"></span></div>
        <div class="stapel"><div class="stapel-blaetter"><span class="hinten h2" aria-hidden="true"></span><span class="hinten h1" aria-hidden="true"></span>${vorderblatt(stapelNr, ns)}</div>
          <div class="faehnchen-leiste" role="group" aria-label="Blätter">${faehnchen}</div></div>
      </div></section>`;
  }
  function stapelBinden() {
    app().querySelectorAll('[data-blatt]').forEach((b) => b.addEventListener('click', () => {
      stapelNr = Number(b.dataset.blatt);
      const m = app().querySelector('.mappe-start'); if (!m) return;
      m.outerHTML = mappeRaster(); stapelBinden();
      const v = app().querySelector('.vorderblatt'); if (v) v.classList.add('umblaettern');
      if (window.Klang && Klang.papier) Klang.papier();
    }));
  }
  function vorderblatt(nr, ns) {
    const s = D.stationen[nr], auf = offen(nr), fertig = checkOk(nr);
    const naechste = auf && !fertig ? phasenVon(nr).find((p) => p.pflicht && !stempel(nr, p.id) && phaseOffen(nr, p.id)) : null;
    const bericht = (D.berichte || {})[nr];
    return `<article class="vorderblatt${fertig ? ' fertig' : ''}${auf ? '' : ' gesperrt'}">
      <p class="blatt-kopf"><span>${nr === 8 ? 'Abschluss' : 'Blatt ' + nr}</span><span>${esc(s.dokument)}</span></p>
      <h3>${esc(s.titel)}</h3>
      ${pause(nr) ? '<p class="ueber">Dieses Blatt kommt später dazu.</p>' : !auf ? '<p class="ueber">🔒 Noch gesperrt – erst die Blätter davor abheften.</p>' : `
      <ul class="mini-lauf">${phasenVon(nr).map((p) => `<li class="${stempel(nr, p.id) ? 'ok' : ''}${p.pflicht ? '' : ' frei'}">${stempel(nr, p.id) ? '✓' : '○'} ${esc(p.name)}</li>`).join('')}</ul>
      <div class="reihe">${naechste ? `<a class="knopf haupt" href="#/station/${nr}/${naechste.id}">Weiter: ${esc(naechste.name)}</a>` : ''}<a class="knopf" href="#/station/${nr}">Blatt öffnen ›</a></div>`}
      ${bericht && auf ? `<div class="bericht mini${fertig ? '' : ' leer'}"><h4>Bericht für die Bank</h4>${fertig ? `<p>${esc(bericht)}</p><span class="pruefstempel klein">Geprüft ✓</span>` : '<p>Füllt sich nach dem bestandenen Check.</p>'}</div>` : ''}
    </article>`;
  }
  function blattKachel(s, ns) {
    const auf = offen(s.nr), fertig = checkOk(s.nr), aktiv = ns && ns.s.nr === s.nr;
    const zahl = phasenVon(s.nr).filter((p) => stempel(s.nr, p.id)).length, ges = phasenVon(s.nr).length;
    const status = fertig ? 'Abgeheftet ✓' : pause(s.nr) ? 'kommt später' : !auf ? 'noch gesperrt' : zahl ? 'In Arbeit' : 'Blatt noch leer';
    const ecke = fertig ? '✓' : pause(s.nr) ? '🚧' : !auf ? '🔒' : zahl + '/' + ges;
    return `<li><a class="blatt-kachel ${fertig ? 'fertig' : aktiv ? 'aktiv' : auf ? 'offen' : 'zu'}${pause(s.nr) ? ' pause' : ''}${s.nr === 8 ? ' abschluss' : ''}" ${auf ? `href="#/station/${s.nr}"` : 'aria-disabled="true"'}>
      <span class="bk-oben"><span class="bk-nr">${s.nr === 8 ? 'Abschluss' : 'Blatt ' + s.nr}</span><span class="bk-ecke">${ecke}</span></span>
      <b>${esc(s.dokument)}</b><small>${esc(s.titel)}</small>
      <span class="bk-status">${status}</span></a></li>`;
  }

  /* ---------- Blatt der Kreditmappe (ersetzt die Stationsseite) ---------- */
  const blattNrn = () => D.stationen.filter((st) => !pause(st.nr)).map((st) => st.nr);
  function station(nr) {
    const s = D.stationen[nr];
    if (!s || !offen(nr)) return go('#/');
    const frisch = P.neuStempel && P.neuStempel.nr === nr ? P.neuStempel : null;
    if (frisch) { delete P.neuStempel; save(); setTimeout(() => window.Klang && Klang.klack(), 650); }
    const abheften = P.abheften === nr; if (abheften) { delete P.abheften; save(); }
    const nrn = blattNrn(), i = nrn.indexOf(nr), vor = nrn[i - 1], nach = nrn[i + 1];
    const naechste = phasenVon(nr).find((p) => p.pflicht && !stempel(nr, p.id) && phaseOffen(nr, p.id));
    const bericht = (D.berichte || {})[nr];
    const blaettern = `<nav class="blatt-nav" aria-label="Blättern">
        ${vor !== undefined && offen(vor) ? `<a class="knopf leise" href="#/station/${vor}">‹ Blatt ${vor}</a>` : '<span></span>'}
        <a class="knopf leise" href="#/">Zur Werkstatt</a>
        ${nach !== undefined && offen(nach) ? `<a class="knopf leise" href="#/station/${nach}">Blatt ${nach} ›</a>` : '<span></span>'}</nav>`;
    app().innerHTML = kopf('Blatt ' + nr, '#/') + `
      <main class="seite">
        ${blaettern}
        <article class="blatt${checkOk(nr) ? ' fertig' : ''}">
          <img class="blatt-klammer" src="${esc(s.bild)}" alt="">
          <p class="blatt-kopf"><span>Blatt ${nr}</span><span>${esc(s.dokument)}</span></p>
          <h1>${esc(s.titel)}</h1>
          <div class="sprecher"><img class="figur" src="img/figuren/jana_nachdenklich.webp" alt="Jana">
            <p class="blase" id="story">${esc(s.story)}</p></div>
          <section class="laufzettel" aria-label="Laufzettel">
            <h2>Laufzettel</h2>
            <ol>${phasenVon(nr).map((p, k) => {
              const ok = stempel(nr, p.id), auf = phaseOffen(nr, p.id);
              return `<li><a class="phase ${ok ? 'gestempelt' : ''} ${auf ? '' : 'zu'}" ${auf ? `href="#/station/${nr}/${p.id}"` : 'aria-disabled="true"'}>
                <span class="feld">${ok ? `<span class="stempel${frisch && frisch.ph === p.id ? ' frisch' : ''}">✓</span>` : k + 1}</span>
                <span>${esc(p.name)}${p.pflicht ? '' : ' <small>freiwillig</small>'}</span></a></li>`;
            }).join('')}</ol>
            ${naechste && !checkOk(nr) ? `<a class="knopf haupt" href="#/station/${nr}/${naechste.id}">Weiter: ${esc(naechste.name)}</a>` : ''}
            ${(s.ohne || []).includes('verstehen') ? '<p class="hinweis">In dieser Station gibt es keinen Verstehen-Teil – nach dem Erkunden geht es gleich ans Üben.</p>' : ''}
            ${checkOk(nr) ? '' : '<p class="hinweis">Du kannst das schon? Dann direkt zum Check.</p>'}
          </section>
          ${raumBlock(s)}
          ${kannBlock(s.kann)}
          ${bericht ? `<section class="bericht${checkOk(nr) ? '' : ' leer'}${abheften ? ' abheften' : ''}">
            <h2>Bericht für die Bank</h2>
            ${checkOk(nr) ? `<p>${esc(bericht)}</p><span class="pruefstempel" aria-label="geprüft">Geprüft ✓<small>abgeheftet</small></span>`
              : '<p>Dieser Teil füllt sich, sobald du den Check bestanden hast.</p><span class="linien" aria-hidden="true"></span>'}
          </section>` : ''}
          ${nr === 8 && checkOk(8) ? `<div class="kreditzusage-mappe"><img src="img/bund/kreditzusage.png" alt="Kreditzusage"><div><b>Kreditzusage erteilt</b><br><a href="#/finale">🎉 Finale noch einmal ansehen</a></div></div>` : ''}
        </article>
        ${blaettern}
      </main>`;
    if (abheften) { setTimeout(() => window.Klang && Klang.papier(), 400); setTimeout(() => window.Klang && Klang.klack(), 1300); setTimeout(() => $('.bericht') && $('.bericht').scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); }
  }
  /* Belohnung: Rundumblick durch den Raum. Von Anfang an zu sehen, aber verschwommen und grau;
     jeder Stempel macht ihn schärfer, der bestandene Check schaltet alles frei („Licht an“). */
  const RAUM_SCHRITTE = ['erkunden', 'verstehen', 'ueben'];
  const raumTitel = (n) => n.replace(/^(der|die|das) /, '');
  const gross = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const raumSchritte = (nr) => RAUM_SCHRITTE.filter((ph) => phasenVon(nr).some((p) => p.id === ph));
  const raumGeschafft = (nr) => (checkOk(nr) || P.lehrkraft) ? raumSchritte(nr).length + 1 : raumSchritte(nr).filter((ph) => stempel(nr, ph)).length;
  const raumGesamt = (nr) => raumSchritte(nr).length + 1;
  /* Stufe 0–3 = Schärfe vor dem Check (auf die vorhandenen Schritte verteilt), 4 = frei */
  const raumStufe = (nr) => (checkOk(nr) || P.lehrkraft) ? 4 : Math.min(3, Math.round(raumGeschafft(nr) * 3 / raumSchritte(nr).length));
  function raumBlock(s) {
    if (!s.raum) return '';
    const st = raumStufe(s.nr);
    const text = st >= 4 ? `Alles geschafft – ${esc(s.raum.name)} ist hell erleuchtet. Schau dich in Ruhe um.`
      : `${raumGeschafft(s.nr)} von ${raumGesamt(s.nr)} Schritten geschafft – ${esc(s.raum.name)} wird mit jedem Stempel schärfer. Mit dem bestandenen Check geht das Licht an.`;
    return `<section class="karte raum-karte stufe${st}">
      <div class="raum-vorschau" style="background-image:url('${esc(s.raum.bild)}')" aria-hidden="true"></div>
      <div class="raum-text"><p>${text}</p><a class="knopf ${st >= 4 ? 'haupt' : ''}" href="#/raum/${s.nr}">Umsehen</a></div></section>`;
  }
  function raumSeite(nr) {
    const s = D.stationen[nr];
    if (!s || !s.raum || !offen(nr)) return go('#/station/' + nr);
    const st = raumStufe(nr);
    P.licht = P.licht || {};
    const licht = st >= 4 && !P.licht[nr]; if (licht) { P.licht[nr] = true; save(); }
    const q = new URLSearchParams({ bild: s.raum.bild, name: raumTitel(s.raum.name), stufe: st, haov: s.raum.haov || 240, vaov: s.raum.vaov || 120 });
    if (licht) q.set('licht', '1');
    app().innerHTML = kopf(gross(raumTitel(s.raum.name)), '#/station/' + nr) + `<main class="seite breit">
      ${st < 4 ? `<p class="raum-hinweis">${raumGeschafft(nr)} von ${raumGesamt(nr)} Schritten geschafft – der Raum wird schärfer. Mit dem bestandenen Check geht das Licht an.</p>` : ''}
      <iframe class="mission raum" src="raum.html?${q.toString()}" title="Rundumblick: ${esc(s.raum.name)}" allow="fullscreen; gyroscope; accelerometer"></iframe>
      <div class="reihe"><a class="knopf leise" href="#/station/${nr}">‹ Zurück zum Blatt</a></div></main>`;
    if (window.Klang) Klang.whoosh();
  }
  function kannBlock(ids) {
    if (!ids.length || !D.kann.length) return '';
    const liste = D.kann.filter((k) => ids.includes(k.id));
    return `<section class="karte"><h2>Kann-Liste</h2>${ampelHilfe()}<ul class="kann">${liste.map((k) =>
      `<li><i class="lampe ${ampel(k.id)}" aria-label="${ampelWort[ampel(k.id)]}"></i><span>${esc(k.text)}</span></li>`).join('')}</ul></section>`;
  }
  const ampelWort = { grau: 'offen', rot: 'üben', gelb: 'fast sicher', gruen: 'sicher' };
  const ampelHilfe = () => P.ampelErklaert ? '' : `<div class="ampel-hilfe" role="note"><b>So liest du die Ampel:</b>
    <span><i class="lampe grau"></i> noch nicht geübt</span><span><i class="lampe rot"></i> noch üben</span><span><i class="lampe gelb"></i> fast sicher</span><span><i class="lampe gruen"></i> sicher (zweimal hintereinander richtig)</span>
    <button class="knopf leise" type="button" data-ampel-ok>Verstanden</button></div>`;
  document.addEventListener('click', (e) => { if (e.target.closest('[data-ampel-ok]')) { P.ampelErklaert = true; save(); document.querySelectorAll('.ampel-hilfe').forEach((h) => h.remove()); } });

  /* ---------- Phasen ---------- */
  function phase(nr, ph) {
    const s = D.stationen[nr];
    if (!s || !phaseOffen(nr, ph)) return go('#/station/' + nr);
    if (ph === 'erkunden') return erkunden(s);
    if (ph === 'verstehen') return verstehen(s);
    const eigene = ph === 'ueben' ? UEBEN_SEITEN[nr] : ph === 'vertiefen' ? VERTIEFEN_SEITEN[nr] : null;
    if (eigene) {
      const name = ph === 'ueben' ? 'Üben' : 'Vertiefen';
      app().innerHTML = kopf(s.titel + ' · ' + name, '#/station/' + nr) + `<main class="seite breit"><iframe class="mission" src="stationen/${eigene}" title="${name}: ${esc(s.titel)}"></iframe>
        <div class="reihe"><a class="knopf leise" href="#/station/${nr}">‹ Zurück zum Blatt</a></div></main>`;
      return;
    }
    const rolle = { ueben: 'ueben', vertiefen: 'vertiefen', check: 'check' }[ph];
    let pool = D.aufgaben.filter((a) => a.station === nr && a.rolle === rolle && a.geprueft);
    if (ph === 'check') {
      const saetze = [...new Set(pool.map((a) => a.satz || 'A'))];
      const satz = saetze[(P.check['versuch' + nr] || 0) % (saetze.length || 1)];
      pool = pool.filter((a) => (a.satz || 'A') === satz).slice(0, D.regeln.checkAnzahl);
    }
    if (!pool.length) {
      app().innerHTML = kopf(s.titel, '#/station/' + nr) + `<main class="seite"><section class="karte"><h2>${esc(D.phasen.find((p) => p.id === ph).name)}</h2>
        <p>Die Aufgaben für diesen Teil sind noch in Arbeit.</p>${ph !== 'check' ? `<button class="knopf" id="ok">Als erledigt markieren</button>` : ''}</section></main>`;
      const b = $('#ok'); if (b) b.onclick = () => { setStempel(nr, ph); go('#/station/' + nr); };
      return;
    }
    runde(s, ph, pool);
  }

  function erkunden(s) {
    const datei = `stationen/station${s.nr}.html`;
    app().innerHTML = kopf(s.titel, '#/station/' + s.nr) + `<main class="seite breit"><iframe class="mission" src="${datei}" title="Erkunden: ${esc(s.titel)}"></iframe>
      <div class="reihe"><a class="knopf leise" href="#/station/${s.nr}">‹ Zurück zum Blatt</a><button class="knopf" id="ok">Erkunden abschließen</button></div></main>`;
    $('#ok').onclick = () => { setStempel(s.nr, 'erkunden'); go('#/station/' + s.nr); };
  }
  window.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.druckreif === 'erkunden-fertig' && typeof d.station === 'number') { setStempel(d.station, 'erkunden'); go('#/station/' + d.station); }
  });

  const UEBEN_SEITEN = { 4: 'lose4.html', 5: 'sortiment5.html', 6: 'plan6.html', 8: 'akten8.html' }; /* Stationen mit eigenem Üben-Teil */
  const VERTIEFEN_SEITEN = { 8: 'abi8.html' }; /* Stationen mit eigenem Vertiefen-Teil */
  const VERSTEHEN_SEITEN = [1, 2, 3, 4, 5, 6, 8]; /* Stationen mit eigenem Verstehen-Teil */
  function verstehen(s) {
    if (VERSTEHEN_SEITEN.includes(s.nr)) {
      app().innerHTML = kopf(s.titel, '#/station/' + s.nr) + `<main class="seite breit"><iframe class="mission" src="stationen/verstehen${s.nr}.html" title="Verstehen: ${esc(s.titel)}"></iframe>
        <div class="reihe"><a class="knopf leise" href="#/station/${s.nr}">‹ Zurück zum Blatt</a></div></main>`;
      return;
    }
    app().innerHTML = kopf(s.titel, '#/station/' + s.nr) + `<main class="seite"><section class="karte">
      <h2>Verstehen</h2><p>Lies im Skript den Abschnitt zu dieser Station. Danach geht es ans Üben.</p>
      <a class="knopf" href="skript.html#${esc(s.skript)}">Skript öffnen</a>
      <button class="knopf haupt" id="ok">Gelesen – weiter zum Üben</button></section></main>`;
    $('#ok').onclick = () => { setStempel(s.nr, 'verstehen'); go('#/station/' + s.nr); };
  }

  /* ---------- Aufgaben-Runde ---------- */
  function runde(s, ph, pool) {
    /* Navigation wie auf den Folien: ‹ zurück · Fortschritt · vor ›
       Üben: vor geht immer (ungelöst = übersprungen, kein Stempel). Check: vor erst nach der Antwort. Lehrkraft: frei.
       Zurück zeigt eine beantwortete Aufgabe mit der eigenen Antwort (nur ansehen). Gezählt wird der erste Versuch. */
    let i = 0; const fehlerKann = new Set(), ergebnis = [], antworten = [];
    const check = ph === 'check';
    const balken = () => pool.map((_, j) => `<span class="${j === i ? 'jetzt' : ergebnis[j] === 'r' ? 'r' : ergebnis[j] === 'f' ? 'f' : ergebnis[j] === 's' ? 's' : ''}"></span>`).join('');
    const gehZu = (n) => { if (window.Klang) Klang.papier(); i = n; zeige(); window.scrollTo({ top: 0 }); };
    const vorErlaubt = () => !!P.lehrkraft || !check || antworten[i] !== undefined;
    const zeige = () => {
      if (i >= pool.length) return ende();
      const a = pool[i], alt = antworten[i];
      let hilfe = 0;
      app().innerHTML = kopf(s.titel + ' · ' + D.phasen.find((p) => p.id === ph).name, '#/station/' + s.nr) + `
        <main class="seite"><section class="karte aufgabe">
          <div class="aufgaben-nav">
            <button class="knopf leise" type="button" id="a-zurueck" aria-label="Vorige Aufgabe" ${i === 0 ? 'disabled' : ''}>‹<span class="breit-nur">&nbsp;zurück</span></button>
            <div class="aufgaben-balken" role="progressbar" aria-valuemin="0" aria-valuemax="${pool.length}" aria-valuenow="${i}" aria-label="Fortschritt">${balken()}</div>
            <button class="knopf leise" type="button" id="a-vor" aria-label="Nächste Aufgabe" ${vorErlaubt() ? '' : 'disabled'}><span class="breit-nur">vor&nbsp;</span>›</button>
          </div>
          <p class="ueber">Aufgabe ${i + 1} von ${pool.length}${a.sprecher && D.personen[a.sprecher] ? ' · ' + esc(D.personen[a.sprecher].name) : ''}</p>
          <p class="frage" id="frage">${esc(a.frage)}</p>
          <div id="eingabe">${eingabe(a)}</div>
          <div id="hilfen"></div>
          <div class="reihe">${alt ? '' : '<button class="knopf haupt" id="pruefen">Prüfen</button>'}
          ${!alt && !check && (a.hilfen || []).length ? '<button class="knopf leise" id="tipp">Tipp</button>' : ''}
          ${!check && a.nachlesen ? `<button class="knopf leise" type="button" data-theorie="${esc(skriptId(a.nachlesen))}">Theorie</button>` : ''}</div>
          <div id="rueck" aria-live="polite"></div>
        </section></main>`;
      ORT = { teil: D.phasen.find((p) => p.id === ph).name, text: `Aufgabe ${i + 1} von ${pool.length} (${a.id})`, frage: a.frage };
      $('#a-zurueck').onclick = () => { if (i > 0) gehZu(i - 1); };
      $('#a-vor').onclick = () => {
        if (!vorErlaubt()) return;
        if (antworten[i] === undefined && ergebnis[i] === undefined) { ergebnis[i] = 's'; (a.kann || []).forEach((k) => fehlerKann.add(k)); }
        gehZu(i + 1);
      };
      if (alt) {   /* beantwortete Aufgabe nur ansehen */
        if (a.typ === 'zeichnen') zeichenStart(a, alt.w);
        else if (a.typ === 'auswahl') { const r = document.querySelector(`input[name=opt][value="${alt.w}"]`); if (r) r.checked = true; }
        else $('#zahl').value = String(alt.w).replace('.', ',');
        document.querySelectorAll('#eingabe input').forEach((e) => { e.disabled = true; });
        $('#rueck').innerHTML = rueckmeldung(a, alt.w, alt.ok, check);
        verbindeRueck(a);
        return;
      }
      if (a.typ === 'zeichnen') zeichenStart(a);
      const t = $('#tipp');
      if (t) t.onclick = () => { if (hilfe < a.hilfen.length) $('#hilfen').insertAdjacentHTML('beforeend', `<p class="tipp">${esc(a.hilfen[hilfe++])}</p>`); if (hilfe >= a.hilfen.length) t.remove(); };
      $('#pruefen').onclick = () => {
        const w = wert(a);
        if (w === null) { $('#rueck').innerHTML = `<p class="fehltext">${a.typ === 'zeichnen' ? 'Zeichne zuerst beide Linien: Erlös und Kosten.' : 'Gib zuerst eine Antwort ein.'}</p>`; return; }
        const ok = stimmt(a, w);
        if (ergebnis[i] === undefined || ergebnis[i] === 's') { ergebnis[i] = ok ? 'r' : 'f'; zaehle(a, ok); }
        if (!ok) (a.kann || []).forEach((k) => fehlerKann.add(k));
        antworten[i] = { w, ok };
        if (window.Klang) ok ? Klang.richtig() : Klang.falsch();
        $('#rueck').innerHTML = rueckmeldung(a, w, ok, check);
        $('#pruefen').remove(); if ($('#tipp')) $('#tipp').remove();
        document.querySelectorAll('#eingabe input, #eingabe .stift').forEach((e) => { e.disabled = true; });
        if (a.typ === 'zeichnen') { zeichenLoesung(a); $('#zf').style.pointerEvents = 'none'; }
        $('.aufgaben-balken').innerHTML = balken(); $('#a-vor').disabled = !vorErlaubt();
        verbindeRueck(a);
        const sk = $('#skriptlink'); if (sk) sk.focus();
      };
    };
    const verbindeRueck = () => {
      const w = $('#weiter'); if (w) w.onclick = () => gehZu(i + 1);
      const n = $('#nochmal'); if (n) n.onclick = () => { antworten[i] = undefined; zeige(); };
    };
    const richtigZahl = () => ergebnis.filter((e) => e === 'r').length;
    const uebersprungenZahl = () => pool.filter((_, j) => ergebnis[j] === undefined || ergebnis[j] === 's').length;
    const ende = () => {
      const richtig = richtigZahl(), uebersprungen = uebersprungenZahl();
      if (ph !== 'check') {
        const fertig = uebersprungen === 0;
        if (fertig) setStempel(s.nr, ph);
        app().innerHTML = kopf(s.titel, '#/station/' + s.nr) + `<main class="seite"><section class="karte"><h2>${richtig} von ${pool.length} richtig</h2>
          ${fertig ? `<p>Stempel „${esc(D.phasen.find((p) => p.id === ph).name)}“ ist auf deinem Blatt.</p>` : `<p>Du hast ${uebersprungen} ${uebersprungen === 1 ? 'Aufgabe' : 'Aufgaben'} übersprungen. Den Stempel gibt es, wenn du alle bearbeitet hast.</p>`}
          <div class="reihe">${fertig ? '' : `<button class="knopf" type="button" id="nochmal-runde">Nochmal versuchen</button>`}<a class="knopf haupt" href="#/station/${s.nr}">Zum Blatt</a></div></section></main>`;
        if ($('#nochmal-runde')) $('#nochmal-runde').onclick = () => go('#/station/' + s.nr + '/' + ph);
        return;
      }
      P.check['versuch' + s.nr] = (P.check['versuch' + s.nr] || 0) + 1;
      const bestanden = richtig >= D.regeln.checkBestanden;
      if (bestanden) { P.check[s.nr] = true; P.abheften = s.nr; phasenVon(s.nr).forEach((p) => setStempel(s.nr, p.id, true)); if (window.Klang) { Klang.papier(); setTimeout(() => Klang.tusch(), 350); } }
      save();
      const wdh = D.kann.filter((k) => fehlerKann.has(k.id));
      app().innerHTML = kopf(s.titel, '#/station/' + s.nr) + `<main class="seite"><section class="karte ${bestanden ? 'geschafft' : ''}">
        <h2>${richtig} von ${pool.length} richtig</h2>
        ${bestanden ? `<p>Bestanden! Das Dokument <b>„${esc(s.dokument)}“</b> liegt jetzt in der Kreditmappe.</p>` : `<p>Für den Check brauchst du ${D.regeln.checkBestanden} von ${pool.length}. Übe gezielt:</p>
          <ul>${wdh.map((k) => `<li>${esc(k.text)}</li>`).join('')}</ul>`}
        <div class="reihe">${bestanden && s.nr === 8 ? `<a class="knopf haupt ziel" href="#/finale">🎉 Zum Finale</a>` : bestanden ? `<a class="knopf haupt" href="#/station/${s.nr}">📎 Blatt abheften</a>` : `<a class="knopf haupt" href="#/station/${s.nr}/wiederholung">Gezielt wiederholen</a>`}
        ${bestanden && s.nr !== 8 ? '' : `<a class="knopf" href="#/station/${s.nr}">Zum Blatt</a>`}</div></section></main>`;
    };
    zeige();
  }

  /* ---------- Zeichenaufgabe: E(x) und K(x) skizzieren, dann mit der Lösung vergleichen ---------- */
  let skizze = { E: null, K: null };
  const zeichenMass = (z) => ({ X: (v) => 46 + v / z.xmax * 340, Y: (v) => 205 - v / z.ymax * 190, xw: (x) => (x - 46) / 340 * z.xmax, yw: (y) => (205 - y) / 190 * z.ymax });
  function zeichenAchsen(z) {
    const m = zeichenMass(z), xs = [0, 1, 2, 3].map((k) => Math.round(z.xmax / 3.5 * k / 50) * 50), ys = [0, 1, 2, 3].map((k) => Math.round(z.ymax / 3.5 * k / 1000) * 1000);
    let t = `<line x1="46" y1="205" x2="392" y2="205" stroke="#1E2A30"/><line x1="46" y1="10" x2="46" y2="205" stroke="#1E2A30"/>`;
    xs.forEach((v) => t += `<text x="${m.X(v)}" y="220" font-size="11" text-anchor="middle" fill="#5B6670">${v}</text>`);
    ys.forEach((v) => t += `<line x1="42" y1="${m.Y(v)}" x2="392" y2="${m.Y(v)}" stroke="rgba(30,42,48,.08)"/><text x="40" y="${m.Y(v) + 4}" font-size="11" text-anchor="end" fill="#5B6670">${v.toLocaleString('de-DE')}</text>`);
    return t + `<text x="392" y="198" font-size="11" text-anchor="end" fill="#5B6670">Menge x</text><text x="50" y="18" font-size="11" fill="#5B6670">€</text>`;
  }
  function zeichenTests(z, w) {
    const m = zeichenMass(z);
    const info = (l) => { const q = [...l].sort((a, b) => a[0] - b[0]); const a = q[0], e = q[q.length - 1]; return { x0: m.xw(a[0]), v0: m.yw(a[1]), x1: m.xw(e[0]), v1: m.yw(e[1]) }; };
    const e = info(w.E), k = info(w.K), am = (i, x) => i.v0 + (i.v1 - i.v0) * (x - i.x0) / Math.max(1, i.x1 - i.x0);
    const sE = (e.v1 - e.v0) / Math.max(1, e.x1 - e.x0), sK = (k.v1 - k.v0) / Math.max(1, k.x1 - k.x0);
    const gs = z.kf / (z.p - z.kv), sx = (k.v0 - e.v0) / Math.max(0.01, sE - sK);
    return [
      [e.v0 < z.ymax * 0.12, 'E(x) beginnt bei 0 € – ohne Verkauf kein Erlös.'],
      [Math.abs(k.v0 - z.kf) < z.ymax * 0.12, `K(x) beginnt bei den Fixkosten (${z.kf.toLocaleString('de-DE')} €).`],
      [sE > 0 && sK > 0, 'Beide Linien steigen mit der Menge.'],
      [sE > sK, `E(x) steigt steiler als K(x) (${z.p.toLocaleString('de-DE')} € gegenüber ${z.kv.toLocaleString('de-DE', { minimumFractionDigits: 2 })} € je Stück).`],
      [am(e, z.xmax * 0.95) > am(k, z.xmax * 0.95) && am(e, z.xmax * 0.03) < am(k, z.xmax * 0.03), 'Die Linien kreuzen sich – vorher Verlust, danach Gewinn.'],
      [sE > sK && Math.abs(sx - gs) < z.xmax * 0.12, `Der Schnittpunkt liegt ungefähr bei der Gewinnschwelle (${Math.ceil(gs)} Stück).`]
    ];
  }
  function zeichenStart(a, gesperrt) {
    const z = a.zeichnen, svg = $('#zf'), striche = $('#striche'), m = zeichenMass(z);
    const linie = (k, pts) => { let pl = striche.querySelector(`[data-s="${k}"]`); if (!pl) { pl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); pl.dataset.s = k; pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', k === 'E' ? '#1F5F63' : '#C9604F'); pl.setAttribute('stroke-width', '3.5'); pl.setAttribute('stroke-linecap', 'round'); striche.appendChild(pl); } pl.setAttribute('points', pts.map((q) => q.join(',')).join(' ')); };
    if (gesperrt) { ['E', 'K'].forEach((k) => gesperrt[k] && linie(k, gesperrt[k])); zeichenLoesung(a); document.querySelectorAll('.stift').forEach((b) => { b.disabled = true; }); return; }
    skizze = { E: null, K: null }; let stift = 'E', aktiv = false;
    document.querySelectorAll('.stift[data-s]').forEach((b) => b.onclick = () => { document.querySelectorAll('.stift').forEach((x) => x.classList.remove('an')); b.classList.add('an'); stift = b.dataset.s; if (window.Klang) Klang.klack(); });
    $('#loeschen').onclick = () => { skizze = { E: null, K: null }; striche.innerHTML = ''; };
    const punkt = (e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return [Math.max(46, Math.min(392, q.x)), Math.max(10, Math.min(205, q.y))]; };
    svg.addEventListener('pointerdown', (e) => { e.preventDefault(); svg.setPointerCapture(e.pointerId); aktiv = true; skizze[stift] = [punkt(e)]; linie(stift, skizze[stift]); });
    svg.addEventListener('pointermove', (e) => { if (!aktiv) return; skizze[stift].push(punkt(e)); linie(stift, skizze[stift]); });
    const ende = () => { if (!aktiv) return; aktiv = false; if (skizze[stift].length < 3) { skizze[stift] = null; const pl = striche.querySelector(`[data-s="${stift}"]`); if (pl) pl.remove(); } };
    svg.addEventListener('pointerup', ende); svg.addEventListener('pointercancel', ende);
    void m;
  }
  function zeichenLoesung(a) {
    const z = a.zeichnen, m = zeichenMass(z), E = (x) => z.p * x, Kx = (x) => z.kf + z.kv * x, gs = z.kf / (z.p - z.kv);
    $('#loesung').innerHTML = `<line x1="${m.X(0)}" y1="${m.Y(0)}" x2="${m.X(z.xmax)}" y2="${m.Y(E(z.xmax))}" stroke="#1F5F63" stroke-width="2" stroke-dasharray="6 4"/>
      <line x1="${m.X(0)}" y1="${m.Y(z.kf)}" x2="${m.X(z.xmax)}" y2="${m.Y(Kx(z.xmax))}" stroke="#C9604F" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="${m.X(gs)}" cy="${m.Y(E(gs))}" r="5" fill="#E8604C"/><text x="${m.X(gs) - 6}" y="${m.Y(E(gs)) - 10}" font-size="11" font-weight="700" text-anchor="end" fill="#E8604C">${Math.ceil(gs)} Stück</text>`;
  }

  function eingabe(a) {
    if (a.typ === 'zeichnen') return `<div class="stifte" role="group" aria-label="Stift wählen">
        <button class="stift an" type="button" data-s="E" style="--c:#1F5F63">Erlös E(x)</button>
        <button class="stift" type="button" data-s="K" style="--c:#C9604F">Kosten K(x)</button>
        <button class="stift leer" type="button" id="loeschen">Löschen</button></div>
      <div class="diagramm zeichnen"><svg id="zf" viewBox="0 0 400 230" role="img" aria-label="Diagramm zum Zeichnen">${zeichenAchsen(a.zeichnen)}<g id="striche"></g><g id="loesung"></g></svg></div>`;
    if (a.typ === 'auswahl') return `<div class="optionen" role="radiogroup">${a.optionen.map((o, j) =>
      `<label class="option"><input type="radio" name="opt" value="${j}"><span>${esc(o)}</span></label>`).join('')}</div>`;
    return `<label class="zahl"><input id="zahl" inputmode="decimal" autocomplete="off" aria-label="Deine Antwort">${a.antwort && a.antwort.einheit ? `<span>${esc(a.antwort.einheit)}</span>` : ''}</label>`;
  }
  function wert(a) {
    if (a.typ === 'zeichnen') return skizze.E && skizze.K ? { E: skizze.E.slice(), K: skizze.K.slice() } : null;
    if (a.typ === 'auswahl') { const r = $('input[name=opt]:checked'); return r ? Number(r.value) : null; }
    const t = ($('#zahl').value || '').trim().replace(/\s|€|%/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    if (t === '' || isNaN(Number(t))) return null;
    return Number(t);
  }
  function stimmt(a, w) {
    if (a.typ === 'zeichnen') return zeichenTests(a.zeichnen, w).filter((t) => t[0]).length >= 5;
    if (a.typ === 'auswahl') return w === a.antwort.richtig;
    return Math.abs(w - a.antwort.wert) <= (a.antwort.toleranz || 0.005);
  }
  function rueckmeldung(a, w, ok, imCheck) {
    const zahl = (v) => Number(v).toLocaleString('de-DE', { maximumFractionDigits: Math.abs(v) < 10 && v % 1 ? 4 : 2 });
    const zeigeWert = (v) => a.typ === 'auswahl' ? esc(a.optionen[v]) : esc(zahl(v)) + (a.antwort.einheit ? ' ' + esc(a.antwort.einheit) : '');
    let warum = a.erklaerung || '';
    if (!ok) {
      const f = (a.fehler || []).find((f) => a.typ === 'auswahl' ? f.option === w : Math.abs(f.wert - w) <= (a.antwort.toleranz || 0.005));
      if (f) warum = f.rueckmeldung;
    }
    const nl = a.nachlesen ? skriptLink(a.nachlesen) : '';
    const fig = ok ? 'jana_zufrieden' : 'jana_skeptisch';
    return `<div class="rueck ${ok ? 'richtig' : 'falsch'}">
      <img class="mini-figur" src="img/figuren/${fig}.webp" alt="">
      <p class="urteil">${ok ? 'Richtig.' : 'Noch nicht.'}</p>
      ${a.typ === 'zeichnen' ? `<ul class="pruefliste">${zeichenTests(a.zeichnen, w).map(([t, x]) => `<li class="${t ? 'ok' : 'nein'}">${t ? '✓' : '✗'} ${esc(x)}</li>`).join('')}</ul><p>Die gestrichelten Linien sind die genaue Lösung.</p>` : ok ? '' : `<p><span class="lab">Deine Antwort</span> ${zeigeWert(w)}</p><p><span class="lab">Richtig</span> ${zeigeWert(a.typ === 'auswahl' ? a.antwort.richtig : a.antwort.wert)}</p>`}
      ${warum ? `<p>${esc(warum)}</p>` : ''}${nl}
      <div class="reihe">${ok || imCheck ? '' : '<button class="knopf" id="nochmal">Nochmal</button>'}<button class="knopf haupt" id="weiter">Weiter</button></div></div>`;
  }
  function skriptId(t) {
    const m = /Skript\s+(\d+)(?:\.(\d+))?/.exec(t || '');
    return m ? 'k' + m[1] + (m[2] ? '-' + m[2] : '') : '';
  }
  function skriptLink(t) {
    const id = skriptId(t);
    return id ? `<p><button class="link" type="button" id="skriptlink" data-theorie="${id}">Nachlesen: ${esc(t)}</button></p>` : '';
  }
  /* Theorie-Fenster: Skript-Abschnitt über der Aufgabe, ohne die Aufgabe zu verlassen */
  function zeigeTheorie(id, knopfText, fokus) {
    const alt = $('.theorie'); if (alt) alt.remove();
    document.body.insertAdjacentHTML('beforeend', `<div class="theorie" role="dialog" aria-modal="true" aria-label="Theorie im Skript">
      <div class="theorie-kopf"><b>${knopfText === 'Skript schließen' ? 'Skript' : 'Theorie'}</b><button class="knopf" type="button" id="theorie-zu">${esc(knopfText || 'Zurück zur Aufgabe')}</button></div>
      <iframe src="skript.html?eingebettet#${esc(id)}" title="Skript"></iframe></div>`);
    if (window.Klang) Klang.papier();
    const zu = () => { $('.theorie').remove(); if (fokus) fokus.focus(); };
    $('#theorie-zu').onclick = zu; $('#theorie-zu').focus();
    document.addEventListener('keydown', function esc(ev) { if (ev.key === 'Escape' && $('.theorie')) { zu(); document.removeEventListener('keydown', esc); } });
  }
  window.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.druckreif === 'theorie' && typeof d.id === 'string') zeigeTheorie(d.id, 'Zurück zur Aufgabe', $('iframe.mission'));
    if (d.druckreif === 'ort' && e.source && $('iframe.mission') && e.source === $('iframe.mission').contentWindow) ORT = { teil: String(d.teil || ''), text: String(d.text || ''), frage: String(d.frage || '') };
    if (d.druckreif === 'zur-station' && typeof d.station === 'number' && P.lehrkraft) go('#/station/' + d.station);
    if (d.druckreif === 'verstehen-fertig' && typeof d.station === 'number') { setStempel(d.station, 'verstehen'); go('#/station/' + d.station); }
    if (d.druckreif === 'ueben-fertig' && typeof d.station === 'number') { setStempel(d.station, 'ueben'); go('#/station/' + d.station); }
    if (d.druckreif === 'vertiefen-fertig' && typeof d.station === 'number') { setStempel(d.station, 'vertiefen'); go('#/station/' + d.station); }
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-theorie]');
    if (!t) return;
    zeigeTheorie(t.dataset.theorie, t.dataset.zu, t);
  });

  /* Wiederholung: Aufgaben zu den Kann-Punkten mit roter/gelber Ampel */
  function wiederholung(nr) {
    const s = D.stationen[nr];
    const ids = s.kann.filter((k) => ampel(k) !== 'gruen');
    const pool = D.aufgaben.filter((a) => a.station === nr && a.rolle === 'wiederholung' && a.geprueft && (a.kann || []).some((k) => ids.includes(k)));
    if (!pool.length) return go('#/station/' + nr);
    runde(s, 'ueben', pool);
  }

  /* ---------- Janas Sammlung (Easter Eggs): Anhänger an einer Hakenleiste ---------- */
  function schluesselbund(immer) {
    const gef = eggsGefunden(), da = gef.map((e) => e.id);
    if (!gef.length && !immer) return '';
    const n = D.eggs.length, alle = da.length === n;
    const haken = D.eggs.map((e, k) => { const g = gef.find((x) => x.id === e.id);
      return `<li class="hl-platz${g ? ' voll' : ''}"><span class="hk" aria-hidden="true"></span>${g
        ? `<span class="hl-anh" style="animation-delay:${-k * 0.6}s" title="${esc(g.name)}">${g.bild ? `<img src="${esc(g.bild)}" alt="${esc(g.name)}" decoding="async" fetchpriority="high">` : `<span class="ico">${g.icon}</span>`}</span><small>${esc(g.name)}</small>`
        : '<span class="fehlt" aria-label="noch nicht gefunden">?</span>'}</li>`; }).join('');
    return `<section class="karte" id="schluessel"><h2>Janas Sammlung</h2>
      <p class="ueber">Jana sammelt Schlüsselanhänger. In der Werkstatt sind ${n} versteckt – sichtbar, sobald eine Station ganz geschafft ist. Findest du alle?</p>
      <div class="leiste-wand"><ul class="hakenleiste">${haken}</ul></div>
      <p class="ueber">${da.length} von ${n} Anhängern gefunden.${alle ? ' <b>Ehrenstempel: Alle Geheimnisse von DRUCKREIF entdeckt!</b>' : ''}</p>
      ${alle ? '<p class="ehrenstempel">★ Ehrenstempel ★</p>' : ''}</section>`;
  }
  function finale() {
    if (!checkOk(8) && !P.lehrkraft) return go('#/');
    const KL = window.Klang;
    app().innerHTML = kopf('Das Bankgespräch · Finale', '#/') + `<main class="seite"><section class="karte finale" id="finale">
      <img class="finale-foto" src="img/s8-kreditzusage.jpg" alt="Frau Becker gibt Jana die Hand, Lina jubelt">
      <div class="sprecher fin"><img class="rund" src="img/figuren/becker.webp" alt="Frau Becker"><p class="blase bank"><b>Frau Becker:</b> Frau Weber, Frau Kraus – Sie verstehen Ihre Zahlen. Und Ihre Assistenz ganz offensichtlich auch. Die Bank finanziert Ihre zweite Stickmaschine.</p></div>
      <div class="zusage-flug" id="flug"><img src="img/bund/kreditzusage.png" alt="Kreditzusage"></div>
      <div id="fin2"></div></section></main>`;
    if (KL) { KL.papier(); setTimeout(() => KL.tusch(), 600); }
    setTimeout(() => {
      $('#flug').classList.add('los');
      $('#fin2').innerHTML = `<p class="fin-text">Das letzte Dokument liegt in der Kreditmappe: <b>Kreditzusage</b> ✓</p><button class="knopf haupt" type="button" id="spaeter">Ein paar Wochen später …</button>`;
      $('#spaeter').onclick = () => {
        if (KL) { KL.whoosh && KL.whoosh(); setTimeout(() => KL.tusch(), 500); }
        $('#finale').innerHTML = `<div class="konfetti" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 10) * 0.25}s;background:${['var(--koralle)', 'var(--senf)', 'var(--petrol)', '#6FA8A6'][i % 4]}"></i>`).join('')}</div>
          <img class="finale-foto" src="img/abschluss-stickmaschine.jpg" alt="Das DRUCKREIF-Team vor der neuen Stickmaschine">
          <div class="sprecher fin"><img src="img/figuren/jana_zufrieden.webp" alt="Jana"><p class="blase"><b>Jana:</b> Da steht sie – unsere zweite Stickmaschine! Danke dir. Ohne deine Rechnungen säßen wir immer noch vor dem Stau an der Maschine.</p></div>
          <div class="sprecher fin"><img src="img/figuren/lina_begeistert.webp" alt="Lina"><p class="blase lina"><b>Lina:</b> Und Mehmet strahlt wie lange nicht. Wir drucken dir einen Hoodie – den Deckungsbeitrag übernehmen wir!</p></div>
          <p class="fin-text"><b>Glückwunsch!</b> Du hast die Deckungsbeitragsrechnung von der Kostenart bis zum Kreditgespräch durchgearbeitet.</p>
          <div class="reihe"><a class="knopf haupt" href="#/mappe">Zur Kreditmappe</a><a class="knopf" href="#/">Zur Werkstatt</a></div>`;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }, 2600);
  }

  /* ---------- Kreditmappe ---------- */
  /* „Mappe“ öffnet das aktuelle Blatt; Register-Reiter haben eigene Seiten */
  function kreditmappe(teil) {
    if (!teil) { start(); setTimeout(() => { const m = $('#mappe'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); return; }
    if (teil === 'kann' || teil === 'speichern') teil = 'sonstiges';
    const reiter = `<nav class="reiter-leiste klein" aria-label="Register">${REITER.map((r) => `<a class="reiter r-${r.farbe}${location.hash === r.href ? ' aktiv' : ''}" href="${r.href}">${r.text}</a>`).join('')}</nav>`;
    if (teil === 'schluessel') {
      app().innerHTML = kopf('Janas Sammlung', '#/') + `<main class="seite">${reiter}${schluesselbund(true)}</main>`;
      return;
    }
    const n = mappe().length;
    const BL = [{ id: 'kann', titel: 'Kann-Liste', f: 'f-fertig' }, { id: 'bericht', titel: 'Zwischenbericht', f: 'f-senf' }, { id: 'lehrkraft', titel: 'Modus', f: 'f-zu' }];
    if (!BL.some((x) => x.id === sonstNr)) sonstNr = 'kann';
    let vorne = '';
    if (sonstNr === 'kann') {
      vorne = `<p class="blatt-kopf"><span>Blatt A</span><span>Kann-Liste</span></p><h3>Was kann ich schon?</h3>${ampelHilfe()}
        ${D.stationen.filter((st) => !pause(st.nr) && (st.kann || []).length).map((st) => `<h4 class="kann-st">Blatt ${st.nr} · ${esc(st.dokument)}</h4><ul class="kann">${D.kann.filter((k) => st.kann.includes(k.id)).map((k) =>
          `<li><i class="lampe ${ampel(k.id)}" aria-label="${ampelWort[ampel(k.id)]}"></i><span>${esc(k.text)}</span></li>`).join('')}</ul>`).join('')}`;
    } else if (sonstNr === 'bericht') {
      vorne = `<p class="blatt-kopf"><span>Blatt B</span><span>Zwischenbericht</span></p><h3>Zwischenbericht an ${esc(KL.lehrer || LEHRER_STANDARD)}</h3>
        <label class="feld-name">Dein Name <input id="name" value="${esc(P.name)}" autocomplete="name"></label>
        <table class="zb-tab"><thead><tr><th>Blatt</th><th>Stand</th></tr></thead><tbody>${D.stationen.filter((st) => !pause(st.nr)).map((st) => {
          const z = phasenVon(st.nr).filter((p) => stempel(st.nr, p.id)).length;
          return `<tr><td>${st.nr} ${esc(st.dokument)}</td><td>${checkOk(st.nr) ? '✓ abgeheftet' : z ? z + ' von ' + phasenVon(st.nr).length + ' Phasen' : '–'}</td></tr>`; }).join('')}</tbody></table>
        <p class="ueber">Bankreife: ${n} von ${mappeZiel()} Dokumenten</p>
        <div class="reihe"><button class="knopf haupt" type="button" id="export">Als Bild speichern</button><a class="knopf" id="zb-mail" href="#">✉ Per Mail an ${esc(KL.lehrer || LEHRER_STANDARD)}</a></div>
        <p class="ueber">Tipp: Das Bild kannst du in IServ hochladen. Die Mail enthält deinen Stand als Text.</p><div id="bild"></div>`;
    } else {
      vorne = `<p class="blatt-kopf"><span>Blatt C</span><span>Modus</span></p><h3>Modus wählen</h3>
        <ul class="modi"><li><b>Abiturvorbereitung:</b> alle Stationen direkt anwählbar. Den Code bekommst du von deiner Lehrkraft.</li><li><b>Lehrkraft:</b> alles offen, Klassenlink und Pflichtstationen einstellen.</li></ul>
        ${P.abi ? '<p class="ueber"><b>Abitur-Modus aktiv:</b> Alle Stationen sind direkt ansteuerbar. Innerhalb einer Station gilt die normale Reihenfolge – du kannst aber jederzeit direkt zum Kompetenzcheck.</p>' : ''}
        <label class="feld-name">Code <input id="code" autocomplete="off"></label>
        <button class="knopf" type="button" id="alle">${P.lehrkraft || P.abi ? 'Sperre wieder einschalten' : 'Code einlösen'}</button><p id="code-info" class="ueber"></p>
        ${P.lehrkraft && !checkOk(8) ? `<p class="lk-finale"><a class="knopf" href="#/finale">🎉 Vorschau: Abschluss ansehen</a></p>` : ''}
        ${checkOk(8) ? `<div class="kreditzusage-mappe"><img src="img/bund/kreditzusage.png" alt="Kreditzusage"><div><b>Kreditzusage erteilt</b><br><a href="#/finale">🎉 Finale noch einmal ansehen</a></div></div>` : ''}
        ${P.lehrkraft ? `<h4>Link für die Klasse</h4>
          <p class="ueber">Wähle die Stationen, die die Klasse bearbeiten muss. Abgewählte bleiben freiwillig offen und zählen nicht für die Kreditmappe. Fragen der Schüler gehen an deine Adresse.</p>
          <div class="pflichtwahl">${D.stationen.filter((st) => !pause(st.nr)).map((st) => `<label><input type="checkbox" data-pf="${st.nr}" ${pflicht(st.nr) ? 'checked' : ''}> ${st.nr} ${esc(st.titel)}</label>`).join('')}</div>
          <label class="feld-name">E-Mail für Fragen <input id="lk-mail" type="email" value="${esc(KL.mail || MAIL_STANDARD)}"></label>
          <label class="feld-name">Anrede <input id="lk-lehrer" value="${esc(KL.lehrer || LEHRER_STANDARD)}"></label>
          <button class="knopf" type="button" id="lk-link">Link erzeugen</button>
          <div id="lk-aus"></div>` : ''}`;
    }
    const fae = BL.map((x, k) => `<button type="button" class="faehnchen ${x.f}${sonstNr === x.id ? ' vorn' : ''}" data-sonst="${x.id}" aria-pressed="${sonstNr === x.id}"><span>${x.titel}</span></button>`).join('');
    app().innerHTML = kopf('Sonstiges', '#/') + `<main class="seite">${reiter}
      <section class="mappe-deckel sonst"><div class="stapel"><div class="stapel-blaetter"><span class="hinten h2" aria-hidden="true"></span><span class="hinten h1" aria-hidden="true"></span>
        <article class="vorderblatt">${vorne}</article></div><div class="faehnchen-leiste breit" role="group" aria-label="Blätter">${fae}</div></div></section></main>`;
    app().querySelectorAll('[data-sonst]').forEach((b) => b.addEventListener('click', () => { sonstNr = b.dataset.sonst; if (window.Klang && Klang.papier) Klang.papier(); kreditmappe('sonstiges'); $('.vorderblatt').classList.add('umblaettern'); }));
    if ($('#name')) $('#name').onchange = (e) => { P.name = e.target.value.trim(); save(); };
    if ($('#zb-mail')) $('#zb-mail').onclick = (e) => {
      e.preventDefault(); if ($('#name')) { P.name = $('#name').value.trim(); save(); }
      const zeilen = D.stationen.filter((st) => !pause(st.nr)).map((st) => { const z = phasenVon(st.nr).filter((p) => stempel(st.nr, p.id)).length;
        return `Blatt ${st.nr} ${st.dokument}: ${checkOk(st.nr) ? 'abgeheftet' : z ? z + ' von ' + phasenVon(st.nr).length + ' Phasen' : 'noch nicht begonnen'}`; });
      const unsicher = D.kann.filter((k) => ['rot', 'gelb'].includes(ampel(k.id))).map((k) => '- ' + k.text);
      const text = `Zwischenbericht DRUCKREIF\nName: ${P.name || '(kein Name)'}\nDatum: ${new Date().toLocaleDateString('de-DE')}\nBankreife: ${mappe().length} von ${mappeZiel()} Dokumenten\n\n${zeilen.join('\n')}${unsicher.length ? '\n\nDas übe ich noch:\n' + unsicher.join('\n') : ''}`;
      location.href = `mailto:${encodeURIComponent(KL.mail || MAIL_STANDARD)}?subject=${encodeURIComponent('DRUCKREIF – Zwischenbericht ' + (P.name || ''))}&body=${encodeURIComponent(text)}`;
    };
    if (!$('#alle')) { if ($('#export')) $('#export').onclick = exportBild; return; }
    $('#alle').onclick = () => {
      if (P.lehrkraft || P.abi) { P.lehrkraft = false; P.abi = false; save(); return kreditmappe('sonstiges'); }
      const code = ($('#code').value || '').trim().toLowerCase();
      if (code === 'druckreif') { P.lehrkraft = true; save(); if (window.Klang) Klang.tusch(); return go('#/'); }
      if (code === 'abitur') { P.abi = true; save(); if (window.Klang) Klang.tusch(); return go('#/'); }
      $('#code-info').textContent = 'Der Code stimmt nicht.';
    };
    if ($('#lk-link')) $('#lk-link').onclick = () => {
      const nrn = [...document.querySelectorAll('[data-pf]')].filter((c) => c.checked).map((c) => c.dataset.pf);
      const basis = location.href.split('#')[0].split('?')[0];
      const q = new URLSearchParams();
      if (nrn.length < D.stationen.length) q.set('stationen', nrn.join(','));
      q.set('mail', $('#lk-mail').value.trim()); q.set('lehrer', $('#lk-lehrer').value.trim());
      const link = basis + '?' + q.toString();
      $('#lk-aus').innerHTML = `<p class="ueber">Diesen Link an die Klasse geben (z. B. über IServ). Er wird auf dem Schülergerät gemerkt.</p><input class="link-feld" readonly value="${esc(link)}"><button class="knopf" type="button" id="lk-kopie">Link kopieren</button>`;
      $('#lk-kopie').onclick = () => { const f = $('.link-feld'); f.select(); try { navigator.clipboard.writeText(link); } catch (e) { document.execCommand('copy'); } $('#lk-kopie').textContent = 'Kopiert ✓'; };
    };
    if ($('#export')) $('#export').onclick = exportBild;
  }
  function exportBild() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const g = c.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const farbe = (v, f) => (css.getPropertyValue(v) || f).trim() || f;
    g.fillStyle = farbe('--papier', '#F6F1E8'); g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = farbe('--tinte', '#1E2A30'); g.font = 'bold 56px sans-serif'; g.fillText('Kreditmappe DRUCKREIF', 70, 120);
    g.font = '32px sans-serif'; g.fillText((P.name || 'ohne Namen') + ' · ' + new Date().toLocaleDateString('de-DE'), 70, 175);
    let y = 260;
    D.stationen.filter((s) => s.nr < 8).forEach((s) => {
      g.fillStyle = checkOk(s.nr) ? farbe('--petrol', '#1F5F63') : '#BBBBBB';
      g.fillText((checkOk(s.nr) ? '✓ ' : '○ ') + s.dokument, 70, y); y += 52;
    });
    y += 30; g.fillStyle = farbe('--tinte', '#1E2A30'); g.font = 'bold 36px sans-serif'; g.fillText('Kann-Liste', 70, y); y += 50; g.font = '26px sans-serif';
    D.kann.forEach((k) => { g.fillText(`${k.id} ${ampelWort[ampel(k.id)]} – ${k.kurz || ''}`.slice(0, 70), 70, y); y += 38; });
    const url = c.toDataURL('image/png');
    $('#bild').innerHTML = `<img src="${url}" alt="Deine Kreditmappe als Bild"><a class="knopf" download="Kreditmappe_${(P.name || 'DRUCKREIF').replace(/[^A-Za-zÄÖÜäöüß0-9]+/g, '_')}.png" href="${url}">Bild herunterladen</a>`;
  }

  /* ---------- Frage an die Lehrkraft ---------- */
  let ORT = null;   /* wo die Schülerin gerade ist: von Aufgabenrunde oder Folienseite gemeldet */
  function frageDialog() {
    const t = location.hash.replace(/^#\/?/, '').split('/');
    const nr = (t[0] === 'station' || t[0] === 'raum') && t[1] !== undefined ? Number(t[1]) : null;
    const s = nr !== null ? D.stationen[nr] : null;
    const ph = t[2] && D.phasen.find((p) => p.id === t[2]);
    const teile = ['DRUCKREIF'];
    if (s) teile.push('Station ' + nr);
    if (ph) teile.push(ph.name); else if (t[0] === 'raum') teile.push('Rundumblick');
    else if (!s) teile.push(t[0] === 'mappe' ? 'Kreditmappe' : 'Startseite');
    if (s && t[2] && ORT && ORT.text) teile.push(ORT.text);
    const betreff = teile.join(' · ');
    const aufgabe = s && t[2] && ORT && ORT.frage ? ORT.frage : '';
    const alt = $('.frage-dialog'); if (alt) alt.remove();
    document.body.insertAdjacentHTML('beforeend', `<div class="frage-dialog" role="dialog" aria-modal="true" aria-labelledby="fd-t">
      <form class="karte" id="fd">
        <h2 id="fd-t">Frage an ${esc(KL.lehrer || LEHRER_STANDARD)}</h2>
        <p class="ueber">Betreff: <b>${esc(betreff)}</b></p>
        ${aufgabe ? `<p class="fd-aufgabe">${esc(aufgabe)}</p>` : ''}
        <label class="feld-name">Deine Frage <textarea id="fd-frage" rows="4" required placeholder="Was ist unklar?"></textarea></label>
        <label class="feld-name">Dein Name <input id="fd-name" value="${esc(P.name)}" autocomplete="name"></label>
        <p class="ueber">Dein Mailprogramm öffnet sich mit allem schon ausgefüllt – du musst nur noch senden.</p>
        <div class="reihe"><button class="knopf leise" type="button" id="fd-zu">Abbrechen</button><button class="knopf haupt" type="submit">Mail öffnen</button></div>
      </form></div>`);
    const zu = () => $('.frage-dialog') && $('.frage-dialog').remove();
    $('#fd-zu').onclick = zu;
    $('.frage-dialog').addEventListener('click', (e) => { if (e.target.classList.contains('frage-dialog')) zu(); });
    $('#fd-frage').focus();
    $('#fd').onsubmit = (e) => {
      e.preventDefault();
      const frage = $('#fd-frage').value.trim(); if (!frage) return;
      const name = $('#fd-name').value.trim(); if (name && name !== P.name) { P.name = name; save(); }
      const text = `Hallo ${KL.lehrer || LEHRER_STANDARD},\n\n${frage}\n\nViele Grüße\n${name || ''}\n\n---\n${betreff}${aufgabe ? '\nAufgabe: ' + aufgabe : ''}`;
      location.href = `mailto:${encodeURIComponent(KL.mail || MAIL_STANDARD).replace('%40', '@')}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;
      setTimeout(zu, 400);
    };
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-frage]')) frageDialog(); });

  /* ---------- Router ---------- */
  function go(h) { if (location.hash === h) render(); else location.hash = h; }
  document.addEventListener('load', (e) => { if (e.target.matches && e.target.matches('iframe.mission')) e.target.classList.add('da'); }, true);
  function render() {
    ORT = null;
    document.body.classList.remove('hg-start');
    setTimeout(() => document.querySelectorAll('iframe.mission').forEach((f) => f.classList.add('da')), 1500);
    if (location.hash !== '#/mappe') vorMappe = location.hash || '#/';
    const t = location.hash.replace(/^#\/?/, '').split('/');
    window.scrollTo(0, 0);
    if (t[0] === 'station' && t[1] !== undefined) {
      const nr = Number(t[1]);
      if (t[2] === 'wiederholung') return wiederholung(nr);
      return t[2] ? phase(nr, t[2]) : station(nr);
    }
    if (t[0] === 'raum' && t[1] !== undefined) return raumSeite(Number(t[1]));
    if (t[0] === 'mappe') return kreditmappe(t[1]);
    if (t[0] === 'geschichte') return begruessung(true);
    if (t[0] === 'finale') return finale();
    start();
  }
  window.addEventListener('hashchange', render);
  render();
})();
