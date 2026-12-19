/* DRUCKREIF – Grunddaten der App (Stationen, Kreditmappe, Zahlen des Musterunternehmens) */
window.DB = window.DB || {};

DB.kontakt = { name: 'Ms Hofmann', mail: '' };

DB.phasen = [
  { id: 'erkunden', name: 'Explore', pflicht: true },
  { id: 'verstehen', name: 'Understand', pflicht: true },
  { id: 'ueben', name: 'Practise', pflicht: true },
  { id: 'vertiefen', name: 'Extend', pflicht: false },
  { id: 'check', name: 'Check', pflicht: true }
];

DB.regeln = { checkAnzahl: 5, checkBestanden: 4 };

/* Zentrale Zahlen (Monatswerte) – identisch mit claude/wirtschaft-12bg-q1-db-app-musterunternehmen.md */
DB.firma = {
  name: 'DRUCKREIF Textilmanufaktur UG (haftungsbeschränkt)',
  maschinen: {
    dtf: { name: 'DTF printer with transfer press', kapazitaet: 8000 },
    stick: { name: 'Embroidery machine', kapazitaet: 6000 },
    sieb: { name: 'Screen-printing carousel', kapazitaet: 8000 }
  },
  produkte: [
    { id: 'tshirt', bild: 'img/produkte/tshirt.webp', name: 'Printed T-shirt', maschine: 'dtf', min: 4, p: 22.00, kv: 7.00, x: 600 },
    { id: 'hoodiep', bild: 'img/produkte/hoodie-print.webp', name: 'Printed hoodie', maschine: 'dtf', min: 8, p: 45.00, kv: 17.50, x: 300 },
    { id: 'hoodies', bild: 'img/produkte/hoodie.webp', name: 'Embroidered hoodie', maschine: 'stick', min: 20, p: 55.00, kv: 16.50, x: 150 },
    { id: 'cap', bild: 'img/produkte/kappe-stick.webp', name: 'Embroidered cap', maschine: 'stick', min: 8, p: 25.00, kv: 6.30, x: 250 },
    { id: 'beutel', bild: 'img/produkte/beutel.webp', name: 'Tote bag', maschine: 'sieb', min: 1.5, p: 12.00, kv: 2.80, x: 800 },
    { id: 'verein', bild: 'img/produkte/vereinsshirt.webp', name: 'Club shirt', maschine: 'sieb', min: 2, p: 9.50, kv: 5.30, x: 400, pflicht: 200 }
  ],
  fixkosten: [
    ['Rent workshop and shop', 2600],
    ['Staff', 18500],
    ['Leasing DTF printer and press', 900],
    ['Leasing embroidery machine', 1100],
    ['Leasing screen-printing carousel', 1300],
    ['Electricity, insurance, software', 900],
    ['Online shop and marketing', 1100],
    ['Interest on start-up loan', 500]
  ],
  bauchtasche: { bild: 'img/produkte/bauchtasche.webp', p: 18.00, kv: 6.50, kfZusatz: 2400, min: 2.5, absatz: 300 }
};

DB.planExtra = [{ x: 79, y: 22, raum: 'DTF station' }];

/* Easter Eggs im Rundumblick (Positionen in raum.html) – Anhänger an Janas Schlüsselbund.
   da: false = noch nicht versteckt (Haken bleibt leer, zählt aber mit) */
DB.eggs = [
  { id: 'tasse-rosemeyer', icon: '☕', bild: 'img/bund/h-tasse-rosemeyer.webp', name: 'Mr Rosemeyer’s mug', raum: 2 },
  { id: 'mehmet-zettel', icon: '📝', bild: 'img/bund/h-mehmet-zettel.webp', name: 'Mehmet’s note', raum: 6 }
];

DB.personen = {
  jana: { name: 'Jana Weber', rolle: 'Co-founder, numbers and planning' },
  lina: { name: 'Lina Kraus', rolle: 'Co-founder, design and marketing' },
  mehmet: { name: 'Mehmet Arslan', rolle: 'Embroidery machine' },
  sophie: { name: 'Sophie Lenz', rolle: 'DTF printer and screen printing' },
  bank: { name: 'Bank adviser', rolle: 'Business customers' }
};

/* Stationen: story = Auftrag von Jana; dokument = Beitrag zur Kreditmappe */
DB.stationen = [
  { nr: 0, pause: true, plan: { x: 23, y: 18, raum: 'Stockroom' }, titel: 'Welcome to DRUCKREIF', thema: 'Types of costs', ort: 'Tour, stockroom',
    bild: 'img/s0-schluessel.jpg', kann: ['K1'], ohne: ['verstehen'], dokument: 'Cost overview',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k0', raum: { bild: 'img/360-lager.jpg', name: 'the stockroom', haov: 360, vaov: 180 } },
  { nr: 1, pause: true, plan: { x: 12.5, y: 36, raum: 'Jana’s office' }, titel: 'Costs and quantity', thema: 'K(x), unit costs, marginal costs', ort: 'Jana’s desk',
    bild: 'img/s1-jana-schreibtisch.jpg', kann: ['K2', 'K3', 'K4'], dokument: 'Cost function',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k1', raum: { bild: 'img/360-buero.jpg', name: 'Jana’s office', haov: 240, vaov: 120 } },
  { nr: 2, plan: { x: 52, y: 47, raum: 'Production' }, titel: 'What’s left over?', thema: 'cm per unit, total cm, operating result', ort: 'Monthly board',
    bild: 'img/s2-jubel.jpg', kann: ['K5', 'K6'], dokument: 'Contribution margin statement',
    story: 'End of the month. Lina has written “Monthly result €54,600” on the board and is cheering. Jana stops her: “That’s our revenue. And what is left for us?”',
    skript: 'k2', raum: { bild: 'img/360-produktion.jpg', name: 'the production area', haov: 360, vaov: 180 } },
  { nr: 3, pause: true, plan: { x: 85, y: 45, raum: 'Screen printing' }, titel: 'When do we start earning?', thema: 'Break-even point', ort: 'Screen-printing room',
    bild: 'img/s3-bauchtasche.jpg', kann: ['K7', 'K8'], dokument: 'Break-even analysis',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k3', raum: { bild: 'img/360-siebdruck.jpg', name: 'the screen-printing room', haov: 360, vaov: 180 } },
  { nr: 4, pause: true, plan: { x: 21, y: 63, raum: 'Shop' }, titel: 'The leavers’ hoodies', thema: 'Special order, price floor', ort: 'Shop counter',
    bild: 'img/s4-abipullis.jpg', kann: ['K9'], dokument: 'Special order decision',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k4', raum: { bild: 'img/360-laden.jpg', name: 'the shop', haov: 360, vaov: 180 } },
  { nr: 5, pause: true, plan: { x: 57, y: 74, raum: 'Dispatch' }, titel: 'Drop the club shirt?', thema: 'Full costs or DB', ort: 'Office',
    bild: 'img/s5-vereinsshirt.jpg', kann: ['K10'], dokument: 'Product range decision',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k5', raum: { bild: 'img/360-versand.jpg', name: 'the dispatch area', haov: 360, vaov: 180 } },
  { nr: 6, plan: { x: 50, y: 18, raum: 'Embroidery corner' }, titel: 'Bottleneck: embroidery machine', thema: 'cm per minute, optimal production programme', ort: 'Embroidery corner, machine plan',
    bild: 'img/s6-chaos.jpg', kann: ['K11', 'K12', 'K13'], dokument: 'Production plan',
    story: 'December: Mehmet is ill, and there are the holidays as well. The embroidery machine only has 4,150 minutes. The orders are piling up. What do we embroider first?',
    skript: 'k6', raum: { bild: 'img/360-stickecke.jpg', name: 'the embroidery corner', haov: 360, vaov: 180 } },
  { nr: 7, pause: true, plan: { x: 28, y: 47, raum: 'Lina’s design desk' }, titel: 'Where next for the range?', thema: 'Life cycle, portfolio', ort: 'Lina’s design desk',
    bild: 'img/s7-sortiment.jpg', kann: ['K14'], dokument: 'Future strategy',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k7', raum: { bild: 'img/360-design.jpg', name: 'Lina’s design desk', haov: 360, vaov: 180 } },
  { nr: 8, pause: true, plan: { x: 20, y: 85, raum: 'Entrance' }, titel: 'The bank meeting', thema: 'Exam training', ort: 'Bank',
    bild: 'img/s8-bank.jpg', kann: [], dokument: 'Loan approval',
    story: 'Coming soon in the bilingual edition.',
    skript: 'k8', raum: { bild: 'img/360-eingang.jpg', name: 'the entrance hall', haov: 360, vaov: 180 } }
];

/* Platzhalter, bis kann.js und aufgaben-pool.js vom Aufgaben-Agenten vorliegen */
DB.kann = DB.kann || [];
DB.aufgaben = DB.aufgaben || [];

/* Berichte für die Kreditmappe – erscheinen nach dem bestandenen Check unten auf dem Blatt (Entwurf 16.12., von Susanne zu prüfen) */
DB.berichte = {
  2: 'With monthly revenue of €54,600, DRUCKREIF earns a total contribution margin of €36,740. After deducting fixed costs of €26,900, the operating result is €9,840. All six products have a positive contribution margin per unit.',
  6: 'In December the embroidery machine only has 4,150 minutes available. We plan by the contribution margin per minute: first the caps (€2.34 per minute), then the embroidered hoodies (€1.93 per minute). This gives us a total contribution margin of €8,794.50 instead of €8,449.10.'
};
