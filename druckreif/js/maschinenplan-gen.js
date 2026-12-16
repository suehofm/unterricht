/* DRUCKREIF – Generator für Station 6 Üben (Produktionsplan bei einem Engpass)
   Engpass ist entweder Maschinenzeit (min) oder Material (z. B. Garn in m).
   Fallarten: 'wechsel' (Engpass mit Rangwechsel), 'pflicht' (Engpass mit Pflichtmenge), 'kein' (kein Engpass). */
(function (root) {
  'use strict';
  const MASCHINEN = {
    stick: { name: 'Stickmaschine', bild: '../img/s6-mehmet-garn.jpg',
      produkte: [['Hoodie Stick', 'hoodie'], ['Cap Stick', 'kappe-stick'], ['Polo Stick', 'tshirt'], ['Jacke Stick', 'hoodie-print']],
      zeit: { person: 'Mehmet', name: 'Zeit an der Stickmaschine', einheit: 'min', je: 'min', menge: [6, 24, 1], rel: [1, 3], kapRund: 10,
        gruende: ['Ich bin zwei Tage auf Fortbildung.', 'Die Maschine muss zur Wartung.', 'Ein Stickkopf ist kaputt, das Ersatzteil kommt erst nächste Woche.'] },
      material: { person: 'Mehmet', name: 'Spezialgarn', einheit: 'm Garn', je: 'm', menge: [10, 40, 5], rel: [0.6, 2.5], kapRund: 50,
        gruende: ['Unser Garnlieferant hat Lieferprobleme – vom Spezialgarn bekommen wir diesen Monat nur eine begrenzte Menge.', 'Das glänzende Spezialgarn ist ausverkauft, der Rest im Lager muss reichen.'] } },
    dtf: { name: 'Folien-Drucker', bild: '../img/s6-druckkopf.jpg',
      produkte: [['T-Shirt Print', 'tshirt'], ['Hoodie Print', 'hoodie-print'], ['Bauchtasche Print', 'bauchtasche'], ['Kappe Print', 'kappe']],
      zeit: { person: 'Sophie', name: 'Zeit am Folien-Drucker', einheit: 'min', je: 'min', menge: [3, 10, 1], rel: [2, 5], kapRund: 10,
        gruende: ['Der Druckkopf spinnt schon wieder.', 'Die Transferpresse muss neu eingestellt werden.', 'Ich habe Prüfungen und arbeite weniger.'] },
      material: { person: 'Sophie', name: 'Transferfolie', einheit: 'm Folie', je: 'm', menge: [0.5, 2.5, 0.5], rel: [8, 30], kapRund: 10,
        gruende: ['Die Transferfolie ist knapp – die nächste Rolle kommt erst nächsten Monat.', 'Der Folienlieferant hat nur eine Teillieferung geschickt.'] } },
    sieb: { name: 'Siebdruck', bild: '../img/s3-siebdruckraum.jpg',
      produkte: [['Stoffbeutel', 'beutel'], ['Vereinsshirt', 'vereinsshirt'], ['T-Shirt Sieb', 'tshirt'], ['Bauchtasche Sieb', 'bauchtasche']],
      zeit: { person: 'Sophie', name: 'Zeit im Siebdruck', einheit: 'min', je: 'min', menge: [1, 3, 0.5], rel: [2, 7], kapRund: 10,
        gruende: ['Der Belichter ist defekt.', 'Wir müssen neue Siebe beschichten.', 'Das Karussell hakt, der Techniker kommt erst Ende des Monats.'] },
      material: { person: 'Sophie', name: 'Druckfarbe', einheit: 'ml Farbe', je: 'ml', menge: [10, 60, 5], rel: [0.1, 0.5], kapRund: 100,
        gruende: ['Unsere Spezialfarbe ist knapp – der Hersteller liefert erst im nächsten Monat.', 'Ein Farbeimer ist umgekippt, der Rest muss reichen.'] } }
  };
  const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const misch = (l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const r2 = (x) => Math.round(x * 100) / 100;
  const r4 = (x) => Math.round(x * 10000) / 10000;

  /* Lösung: Pflichtmengen zuerst, dann nach relativem db (oder zum Vergleich nach db) bis zur Absatzgrenze, abrunden */
  function loese(f, nachDb) {
    const reihe = f.p.map((p, i) => i).sort((a, b) => nachDb ? f.p[b].db - f.p[a].db : f.p[b].rel - f.p[a].rel);
    const menge = f.p.map((p) => p.pflicht || 0);
    let rest = r4(f.kap - f.p.reduce((s, p) => s + (p.pflicht || 0) * p.v, 0));
    const restNachPflicht = rest, schritte = [];
    for (const i of reihe) {
      const p = f.p[i], frei = p.absatz - menge[i];
      const passt = Math.floor(rest / p.v + 1e-9);
      const extra = Math.max(0, Math.min(frei, passt));
      schritte.push({ i, restVor: rest, extra, roh: rest / p.v, begrenzt: frei <= passt });
      menge[i] += extra; rest = r4(rest - extra * p.v);
    }
    return { reihe, menge, rest, restNachPflicht, schritte, dbCent: f.p.reduce((s, p, i) => s + menge[i] * p.dbCent, 0) };
  }

  function neuerFall(art, engpass) {
    engpass = engpass || 'zeit';
    for (let versuch = 0; versuch < 3000; versuch++) {
      const mk = misch(Object.keys(MASCHINEN))[0], M = MASCHINEN[mk], R = M[engpass];
      const n = Math.random() < 0.55 ? 2 : 3;
      const p = misch(M.produkte).slice(0, n).map(([name, bild]) => {
        const [a, b, s] = R.menge, v = a + zufall(0, Math.round((b - a) / s)) * s;
        const dbCent = zufall(Math.ceil(v * R.rel[0] * 10), Math.floor(v * R.rel[1] * 10)) * 10;
        return { name, bild: `../img/produkte/${bild}.webp`, v, dbCent, db: dbCent / 100, absatz: zufall(5, 40) * 10, rel: dbCent / 100 / v };
      });
      if (p.some((x) => x.db < 2 || x.db > 80)) continue;
      const rels = p.map((x) => r2(x.rel)).sort((a, b) => b - a);
      if (rels.some((v, i) => i && (rels[i - 1] - v < 0.02 || rels[i - 1] - v < v * 0.03))) continue;
      if (new Set(p.map((x) => x.dbCent)).size < n) continue;
      const nachRel = p.map((x, i) => i).sort((a, b) => p[b].rel - p[a].rel);
      const nachDb = p.map((x, i) => i).sort((a, b) => p[b].db - p[a].db);
      if (art === 'wechsel' && nachRel[0] === nachDb[0]) continue;
      if (art === 'pflicht') {
        const letzter = nachRel[n - 1];
        p[letzter].pflicht = Math.max(20, Math.round(p[letzter].absatz * (0.3 + Math.random() * 0.3) / 10) * 10);
        if (p[letzter].pflicht >= p[letzter].absatz) continue;
      }
      const bedarf = r4(p.reduce((s, x) => s + x.absatz * x.v, 0));
      const rund = R.kapRund;
      const kap = art === 'kein' ? Math.ceil((bedarf * (1.05 + Math.random() * 0.2)) / rund) * rund : Math.round(bedarf * (0.6 + Math.random() * 0.25) / rund) * rund;
      if (art === 'kein' ? kap < bedarf : kap >= bedarf) continue;
      const f = { art, engpass, maschine: mk, M, R, p, kap, bedarf, grund: misch(R.gruende)[0] };
      if (art !== 'kein') {
        const l = loese(f);
        if (!l.schritte[0].begrenzt || l.restNachPflicht <= 0) continue;
        const teil = l.schritte.find((s) => !s.begrenzt);
        if (!teil || teil.extra < 1 || Math.abs(teil.roh - Math.round(teil.roh)) < 0.05) continue;
        if (art === 'wechsel' && loese(f, true).dbCent >= l.dbCent) continue;
        f.loesung = l; f.loesungDb = loese(f, true);
      } else f.loesung = { menge: p.map((x) => x.absatz), dbCent: p.reduce((s, x) => s + x.absatz * x.dbCent, 0) };
      return f;
    }
    throw new Error('Kein Fall gefunden: ' + art + '/' + engpass);
  }
  const api = { neuerFall, loese, MASCHINEN };
  if (typeof module !== 'undefined') module.exports = api; else root.MaschinenplanGen = api;
})(this);
