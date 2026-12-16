/* DRUCKREIF – Grunddaten der App (Stationen, Kreditmappe, Zahlen des Musterunternehmens) */
window.DB = window.DB || {};

DB.kontakt = { name: 'Frau Hofmann', mail: '' };

DB.phasen = [
  { id: 'erkunden', name: 'Erkunden', pflicht: true },
  { id: 'verstehen', name: 'Verstehen', pflicht: true },
  { id: 'ueben', name: 'Üben', pflicht: true },
  { id: 'vertiefen', name: 'Vertiefen', pflicht: false },
  { id: 'check', name: 'Check', pflicht: true }
];

DB.regeln = { checkAnzahl: 5, checkBestanden: 4 };

/* Zentrale Zahlen (Monatswerte) – identisch mit claude/wirtschaft-12bg-q1-db-app-musterunternehmen.md */
DB.firma = {
  name: 'DRUCKREIF Textilmanufaktur UG (haftungsbeschränkt)',
  maschinen: {
    dtf: { name: 'DTF-Drucker mit Transferpresse', kapazitaet: 8000 },
    stick: { name: 'Stickmaschine', kapazitaet: 6000 },
    sieb: { name: 'Siebdruck-Karussell', kapazitaet: 8000 }
  },
  produkte: [
    { id: 'tshirt', bild: 'img/produkte/tshirt.webp', name: 'T-Shirt Print', maschine: 'dtf', min: 4, p: 22.00, kv: 7.00, x: 600 },
    { id: 'hoodiep', bild: 'img/produkte/hoodie-print.webp', name: 'Hoodie Print', maschine: 'dtf', min: 8, p: 45.00, kv: 17.50, x: 300 },
    { id: 'hoodies', bild: 'img/produkte/hoodie.webp', name: 'Hoodie Stick', maschine: 'stick', min: 20, p: 55.00, kv: 16.50, x: 150 },
    { id: 'cap', bild: 'img/produkte/kappe-stick.webp', name: 'Cap Stick', maschine: 'stick', min: 8, p: 25.00, kv: 6.30, x: 250 },
    { id: 'beutel', bild: 'img/produkte/beutel.webp', name: 'Stoffbeutel', maschine: 'sieb', min: 1.5, p: 12.00, kv: 2.80, x: 800 },
    { id: 'verein', bild: 'img/produkte/vereinsshirt.webp', name: 'Vereinsshirt', maschine: 'sieb', min: 2, p: 9.50, kv: 5.30, x: 400, pflicht: 200 }
  ],
  fixkosten: [
    ['Miete Werkstatt und Laden', 2600],
    ['Personal', 18500],
    ['Leasing DTF-Drucker und Presse', 900],
    ['Leasing Stickmaschine', 1100],
    ['Leasing Siebdruck-Karussell', 1300],
    ['Strom, Versicherung, Software', 900],
    ['Onlineshop und Marketing', 1100],
    ['Zinsen Gründungskredit', 500]
  ],
  bauchtasche: { bild: 'img/produkte/bauchtasche.webp', p: 18.00, kv: 6.50, kfZusatz: 2400, min: 2.5, absatz: 300 }
};

DB.planExtra = [{ x: 79, y: 22, raum: 'DTF-Station' }];

/* Easter Eggs im Rundumblick (Positionen in raum.html) – Anhänger an Janas Schlüsselbund.
   da: false = noch nicht versteckt (Haken bleibt leer, zählt aber mit) */
DB.eggs = [
  { id: 'kabelkorb', icon: '🔌', bild: 'img/bund/h-kabelkorb.webp', name: 'Frau Hofmanns Kabelkorb', raum: 0 },
  { id: 'tasse-rosemeyer', icon: '☕', bild: 'img/bund/h-tasse-rosemeyer.webp', name: 'Herr Rosemeyers Tasse', raum: 2 },
  { id: 'thum-cap', icon: '⛵', bild: 'img/bund/h-thum-cap.webp', name: 'Herr Thums Segel-Cap', raum: 3 },
  { id: 'ksdill-hoodie', icon: '🧥', bild: 'img/bund/h-ksdill-hoodie.webp', name: 'KSDill-Hoodie', raum: 4 },
  { id: 'versand', icon: '📦', bild: 'img/bund/h-versand-{wert}.webp', name: 'Bens Saison-Paket', raum: 5 },
  { id: 'mehmet-zettel', icon: '📝', bild: 'img/bund/h-mehmet-zettel.webp', name: 'Mehmets Zettel', raum: 6 },
  { id: 'bank', icon: '🏦', bild: 'img/bund/h-bank.webp', name: 'Bank-Schlüsselanhänger', raum: 8 }
];

DB.personen = {
  jana: { name: 'Jana Weber', rolle: 'Mitgründerin, Zahlen und Planung' },
  lina: { name: 'Lina Kraus', rolle: 'Mitgründerin, Design und Marketing' },
  mehmet: { name: 'Mehmet Arslan', rolle: 'Stickmaschine' },
  sophie: { name: 'Sophie Lenz', rolle: 'DTF-Drucker und Siebdruck' },
  bank: { name: 'Bankberaterin', rolle: 'Firmenkundenberatung' }
};

/* Stationen: story = Auftrag von Jana; dokument = Beitrag zur Kreditmappe */
DB.stationen = [
  { nr: 0, plan: { x: 23, y: 18, raum: 'Rohlingslager' }, titel: 'Willkommen bei DRUCKREIF', thema: 'Kostenarten', ort: 'Rundgang, Rohlingslager',
    bild: 'img/s0-schluessel.jpg', kann: ['K1'], ohne: ['verstehen'], dokument: 'Kostenaufstellung',
    story: 'Montag, 8 Uhr. Jana führt dich herum: „In vier Wochen will ich bei der Bank einen Kredit für eine zweite Stickmaschine. Dafür muss ich wissen, womit wir eigentlich Geld verdienen. Fangen wir bei den Kosten an.“',
    skript: 'k0', raum: { bild: 'img/360-lager.jpg', name: 'das Rohlingslager', haov: 360, vaov: 180 } },
  { nr: 1, plan: { x: 12.5, y: 36, raum: 'Büro Jana' }, titel: 'Kosten und Menge', thema: 'K(x), Stückkosten, Grenzkosten', ort: 'Janas Schreibtisch',
    bild: 'img/s1-jana-schreibtisch.jpg', kann: ['K2', 'K3', 'K4'], dokument: 'Kostenfunktion',
    story: 'Frau Roth, die Steuerberaterin, hat die Kostenliste geschickt. Lina möchte die Hoodies billiger anbieten. Jana fragt: „Was kosten uns 100 Hoodies mehr wirklich?“',
    skript: 'k1', raum: { bild: 'img/360-buero.jpg', name: 'Janas Büro', haov: 240, vaov: 120 } },
  { nr: 2, plan: { x: 52, y: 47, raum: 'Produktion' }, titel: 'Was bleibt übrig?', thema: 'db, DB, Betriebsergebnis', ort: 'Monatsboard',
    bild: 'img/s2-jubel.jpg', kann: ['K5', 'K6'], dokument: 'Deckungsbeitragsrechnung',
    story: 'Monatsende. Lina hat „Monatsergebnis 54.600 €“ an die Tafel geschrieben und jubelt. Jana bremst: „Das ist der Umsatz. Und was bleibt uns davon übrig?“',
    skript: 'k2', raum: { bild: 'img/360-produktion.jpg', name: 'die Produktion', haov: 360, vaov: 180 } },
  { nr: 3, plan: { x: 85, y: 45, raum: 'Siebdruck' }, titel: 'Ab wann verdienen wir?', thema: 'Gewinnschwelle', ort: 'Siebdruckraum',
    bild: 'img/s3-bauchtasche.jpg', kann: ['K7', 'K8'], dokument: 'Gewinnschwellen-Analyse',
    story: 'Lina will eine Bauchtasche aus dem Siebdruck anbieten. Die Siebdruckmaschine ist nur zu einem Viertel ausgelastet und steht oft still. Jana hält den Taschenrechner hoch: „Ab wie vielen Stück lohnt sich das?“',
    skript: 'k3', raum: { bild: 'img/360-siebdruck.jpg', name: 'der Siebdruckraum', haov: 360, vaov: 180 } },
  { nr: 4, plan: { x: 21, y: 63, raum: 'Laden' }, titel: 'Die Abi-Pullis', thema: 'Zusatzauftrag, Preisuntergrenze', ort: 'Ladentheke',
    bild: 'img/s4-abipullis.jpg', kann: ['K9'], dokument: 'Entscheidung Zusatzauftrag',
    story: 'Mia, die Abi-Sprecherin einer Schule, steht an der Theke. Ihr Jahrgang möchte 120 Hoodies mit Abi-Motiv – aber nur für 24 € pro Stück. Normal kostet ein Hoodie Print bei DRUCKREIF 45 €. Sollen wir den Auftrag annehmen?',
    skript: 'k4', raum: { bild: 'img/360-laden.jpg', name: 'der Laden', haov: 360, vaov: 180 } },
  { nr: 5, plan: { x: 57, y: 74, raum: 'Versand' }, titel: 'Vereinsshirt streichen?', thema: 'Vollkosten oder DB', ort: 'Büro',
    bild: 'img/s5-vereinsshirt.jpg', kann: ['K10'], dokument: 'Sortiments-Entscheidung',
    story: 'Frau Roth hat die Vollkostenrechnung für November geschickt. Drei Produkte stehen rot da: das Vereinsshirt und Linas zwei Testprodukte. Jana will aufräumen. Was fliegt aus dem Sortiment?',
    skript: 'k5', raum: { bild: 'img/360-versand.jpg', name: 'der Versand', haov: 360, vaov: 180 } },
  { nr: 6, plan: { x: 50, y: 18, raum: 'Stickecke' }, titel: 'Engpass Stickmaschine', thema: 'relativer DB, optimales Programm', ort: 'Stickecke, Maschinenplan',
    bild: 'img/s6-chaos.jpg', kann: ['K11', 'K12', 'K13'], dokument: 'Produktionsplan',
    story: 'Dezember: Mehmet ist krank, dazu kommen die Feiertage. Die Stickmaschine schafft nur 4.150 Minuten. Die Aufträge stapeln sich. Was sticken wir zuerst?',
    skript: 'k6', raum: { bild: 'img/360-stickecke.jpg', name: 'die Stickecke', haov: 360, vaov: 180 } },
  { nr: 7, pause: true, plan: { x: 28, y: 47, raum: 'Design Lina' }, titel: 'Wohin mit dem Sortiment?', thema: 'Lebenszyklus, Portfolio', ort: 'Linas Designplatz',
    bild: 'img/s7-sortiment.jpg', kann: ['K14'], dokument: 'Zukunftsstrategie',
    story: 'Lina hat eine Upcycling-Jacke entworfen. Die Caps boomen, die Vereinsshirts stagnieren. Welche Produkte haben Zukunft?',
    skript: 'k7', raum: { bild: 'img/360-design.jpg', name: 'Linas Designplatz', haov: 360, vaov: 180 } },
  { nr: 8, plan: { x: 20, y: 85, raum: 'Eingang' }, titel: 'Das Bankgespräch', thema: 'Abitur-Training', ort: 'Bank',
    bild: 'img/s8-bank.jpg', kann: [], dokument: 'Kreditzusage',
    story: 'Heute ist das Bankgespräch. Frau Becker hat viel Erfahrung mit Kreditanträgen – sie hat schon unzählige Vorhaben anderer Firmen geprüft. Jetzt will sie wissen: Versteht DRUCKREIF seine Zahlen wirklich? Jana verlässt sich auf dich.',
    skript: 'k8', raum: { bild: 'img/360-eingang.jpg', name: 'die Eingangshalle', haov: 360, vaov: 180 } }
];

/* Platzhalter, bis kann.js und aufgaben-pool.js vom Aufgaben-Agenten vorliegen */
DB.kann = DB.kann || [];
DB.aufgaben = DB.aufgaben || [];

/* Berichte für die Kreditmappe – erscheinen nach dem bestandenen Check unten auf dem Blatt (Entwurf 16.12., von Susanne zu prüfen) */
DB.berichte = {
  0: 'DRUCKREIF hat im Monat Fixkosten von 26.900 € – vor allem Personal (18.500 €) und Miete (2.600 €). Sie fallen an, egal wie viel wir drucken. Dazu kommen variable Kosten für Rohlinge, Garn, Farbe und Verpackung, die mit jedem Stück steigen.',
  1: 'Für die geplante Bauchtasche gilt K(x) = 2.400 € + 6,50 € · x. Je mehr Taschen wir fertigen, desto mehr verteilen sich die Fixkosten: Bei 300 Stück liegen die Stückkosten bei 14,50 €. Jede zusätzliche Tasche kostet uns 6,50 €.',
  2: 'Bei einem Monatsumsatz von 54.600 € erwirtschaftet DRUCKREIF einen Deckungsbeitrag von 36.740 €. Nach Abzug der Fixkosten von 26.900 € bleibt ein Betriebsergebnis von 9.840 €. Alle sechs Produkte haben einen positiven Stückdeckungsbeitrag.',
  3: 'Die Bauchtasche (Preis 18,00 €, db 11,50 €) deckt ihre zusätzlichen Fixkosten von 2.400 € ab 209 Stück im Monat. Bei den erwarteten 300 Stück bringt sie 1.050 € zusätzlichen Gewinn.',
  4: 'Den Auftrag über 120 Abi-Hoodies zu 24,00 € nehmen wir an: Der Preis liegt über den variablen Kosten von 17,50 € (kurzfristige Preisuntergrenze). Jeder Pulli bringt 6,50 € Deckungsbeitrag, zusammen 780 €, und der DTF-Drucker hat genug freie Zeit.',
  5: 'Das Vereinsshirt hat mit 4,20 € den kleinsten Stückdeckungsbeitrag, trägt aber 1.680 € im Monat zur Deckung der Fixkosten bei. Würden wir es streichen, sänke das Betriebsergebnis auf 8.160 €. Es bleibt im Sortiment.',
  6: 'Im Dezember stehen an der Stickmaschine nur 4.150 Minuten zur Verfügung. Wir planen nach dem relativen Deckungsbeitrag: zuerst die Caps (2,34 € je Minute), dann die gestickten Hoodies (1,93 € je Minute). So erreichen wir 8.794,50 € Deckungsbeitrag statt 8.449,10 €.',
  8: 'Frau Becker hat unsere Zahlen geprüft. Mit einem Betriebsergebnis von 9.840 € im Monat und sicheren Antworten zu Gewinnschwelle, Zusatzaufträgen und Engpässen erhält DRUCKREIF den Kredit für die zweite Stickmaschine.'
};
