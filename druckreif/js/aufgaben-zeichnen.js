/* DRUCKREIF – Zeichenaufgaben (von Hand gepflegt, ergänzt den erzeugten Aufgabenpool).
   Prüfung: 5 von 6 Kriterien (Startpunkte, Steigung, Schnittpunkt nahe der Gewinnschwelle). */
window.DB = window.DB || {};
DB.aufgaben = DB.aufgaben || [];
DB.aufgaben.push({
  id: 'S3-U-Z1', station: 3, kann: ['K7'], rolle: 'ueben', stufe: 'aufbau', sprecher: 'lina', typ: 'zeichnen', geprueft: true,
  frage: 'Lina will die Bauchtasche für 20 € statt 18 € anbieten. Material 6,50 € je Tasche, Fixkosten 2.400 € im Monat. Skizziere Erlös E(x) und Kosten K(x) und markiere so die neue Gewinnschwelle.',
  zeichnen: { p: 20, kv: 6.5, kf: 2400, xmax: 350, ymax: 7500 },
  hilfen: ['K(x) beginnt bei den Fixkosten (2.400 €), E(x) bei 0 €.', 'Bei 300 Taschen: E = 6.000 €, K = 2.400 € + 300 · 6,50 € = 4.350 €.', 'Gewinnschwelle: 2.400 € : 13,50 € = 177,8 → 178 Taschen.'],
  erklaerung: 'Bei 20 € steigt E(x) steiler als bei 18 €. Der Schnittpunkt rückt nach links: Die Gewinnschwelle sinkt von 209 auf 178 Taschen.',
  nachlesen: 'Skript 3.3 Das E(x)-K(x)-Diagramm'
});
