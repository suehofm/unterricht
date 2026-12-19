/* DRUCKREIF – Generator für Station 6 Üben (Produktionsplan bei einem Engpass)
   Engpass ist entweder Maschinenzeit (min) oder Material (z. B. Garn in m).
   Fallarten: 'wechsel' (Engpass mit Rangwechsel), 'pflicht' (Engpass mit Pflichtmenge), 'kein' (kein Engpass). */
(function (root) {
  'use strict';
  const MASCHINEN = {
    stick: { name: 'embroidery machine', bild: '../img/s6-mehmet-garn.jpg',
      produkte: [['Embroidered hoodie', 'hoodie'], ['Embroidered cap', 'kappe-stick'], ['Embroidered polo', 'tshirt'], ['Embroidered jacket', 'hoodie-print']],
      zeit: { person: 'Mehmet', name: 'time on the embroidery machine', einheit: 'min', je: 'min', menge: [6, 24, 1], rel: [1, 3], kapRund: 10,
        gruende: ['I’m on a training course for two days.', 'The machine has to go in for maintenance.', 'An embroidery head is broken and the spare part won’t arrive until next week.'] },
      material: { person: 'Mehmet', name: 'special thread', einheit: 'm thread', je: 'm', menge: [10, 40, 5], rel: [0.6, 2.5], kapRund: 50,
        gruende: ['Our thread supplier has delivery problems – we only get a limited amount of the special thread this month.', 'The shiny special thread is sold out, so what’s left in stock will have to do.'] } },
    dtf: { name: 'transfer printer', bild: '../img/s6-druckkopf.jpg',
      produkte: [['Printed T-shirt', 'tshirt'], ['Printed hoodie', 'hoodie-print'], ['Printed bum bag', 'bauchtasche'], ['Printed cap', 'kappe']],
      zeit: { person: 'Sophie', name: 'time on the transfer printer', einheit: 'min', je: 'min', menge: [3, 10, 1], rel: [2, 5], kapRund: 10,
        gruende: ['The print head is playing up again.', 'The transfer press needs to be readjusted.', 'I’ve got exams and I’m working fewer hours.'] },
      material: { person: 'Sophie', name: 'transfer film', einheit: 'm film', je: 'm', menge: [0.5, 2.5, 0.5], rel: [8, 30], kapRund: 10,
        gruende: ['Transfer film is short – the next roll won’t come until next month.', 'The film supplier only sent part of the delivery.'] } },
    sieb: { name: 'screen printing', bild: '../img/s3-siebdruckraum.jpg',
      produkte: [['Tote bag', 'beutel'], ['Club shirt', 'vereinsshirt'], ['Screen-printed T-shirt', 'tshirt'], ['Screen-printed bum bag', 'bauchtasche']],
      zeit: { person: 'Sophie', name: 'time in screen printing', einheit: 'min', je: 'min', menge: [1, 3, 0.5], rel: [2, 7], kapRund: 10,
        gruende: ['The exposure unit is broken.', 'We have to coat new screens.', 'The carousel keeps jamming and the technician can’t come until the end of the month.'] },
      material: { person: 'Sophie', name: 'printing ink', einheit: 'ml ink', je: 'ml', menge: [10, 60, 5], rel: [0.1, 0.5], kapRund: 100,
        gruende: ['Our special ink is running low – the manufacturer won’t deliver until next month.', 'A bucket of ink got knocked over, so what’s left will have to do.'] } }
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
