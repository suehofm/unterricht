// Inhalte der App: Kann-Liste, Stationen, Aufgaben.
// Aufgabenformat siehe Projekt-Dokument „Rückgrat der Typ-B-App“.
// Aufgaben ohne "geprueft" werden in der App nicht angezeigt.
window.TYPB = {
  kann: [
    { id: 'K1', station: 0, kurz: 'Faktoren einordnen', text: 'Ich kann Produktionsfaktoren als Potential- oder Repetierfaktoren einordnen und erklären, was limitational und „Typ B“ bedeuten.' },
    { id: 'K2', station: 1, kurz: 'Intensität berechnen', text: 'Ich kann erklären, was Intensität ist, sie mit λ = x/T berechnen (mit Einheit) und λmin/λmax an der Maschine deuten.' },
    { id: 'K3', station: 2, kurz: 'Verlaufstypen erkennen', text: 'Ich kann die vier Verlaufstypen von Verbrauchsfunktionen erkennen, Faktoren zuordnen und den Verlauf betrieblich begründen.' },
    { id: 'K4', station: 2, kurz: 'Verbrauch je Stück', text: 'Ich kann den Verbrauch je Stück bestimmen (Einheiten umrechnen) und den Faktoreinsatz r = v(λ)·x berechnen.' },
    { id: 'K5', station: 3, kurz: 'Stückkosten aufstellen', text: 'Ich kann monetäre Verbrauchsfunktionen aufstellen (k = v·q) und zu k_v(λ) addieren.' },
    { id: 'K6', station: 3, kurz: 'Optimalintensität', text: 'Ich kann die Optimalintensität bestimmen, k_v,min und die variablen Kosten pro Tag berechnen – und Teilminimum von Gesamtminimum unterscheiden.' },
    { id: 'K7', station: 3, kurz: 'Kurven deuten', text: 'Ich kann Einzel- und Summenkurven deuten und erklären, wie sich λopt verschiebt, wenn ein Faktorpreis steigt.' },
    { id: 'K8', station: 4, kurz: 'Kapazität x = T·λ·n', text: 'Ich kann mit x = T·λ·n Kapazitäten und die nötige Zeit, Intensität oder Maschinenzahl berechnen.' },
    { id: 'K9', station: 4, kurz: 'Anpassungsformen', text: 'Ich kann zeitliche, intensitätsmäßige und quantitative Anpassung unterscheiden und Situationen zuordnen.' },
    { id: 'K10', station: 5, kurz: 'Kostenfunktionen', text: 'Ich kann Kostenfunktionen der Anpassungsformen aufstellen und berechnen – mit Gültigkeitsbereich.' },
    { id: 'K11', station: 5, kurz: 'Verläufe skizzieren', text: 'Ich kann Kostenverläufe skizzieren und beschreiben: Gerade, Knick, Kurve, Treppe und kombiniert.' },
    { id: 'K12', station: 5, kurz: 'Entscheidung beurteilen', text: 'Ich kann eine Anpassungsentscheidung beurteilen: Kosten, weitere Aspekte und Modellgrenzen.' }
  ],

  stationen: [
    { nr: 0, hero: 'img/lager.jpg', element: 'Materiallager', thema: 'Produktionsfaktoren', icon: 'lager', bild: 'img/lager-kachel.jpg', kann: ['K1'],
      weiter: 'Bevor die Maschinen laufen: Was fließt eigentlich alles in ein Gestell hinein? Machen Sie mir im Materiallager eine Liste der Produktionsfaktoren (Station 0).',
      auftrag: 'Bevor die Maschinen laufen: Was fließt eigentlich alles in ein Gestell hinein? Herr Krämer führt Sie durchs Lager – machen Sie mir eine Liste der Produktionsfaktoren!',
      auftragHinweis: 'Sie gehen mit Herrn Krämer (Leiter Materialwirtschaft) durchs Lager, ordnen Potential- und Repetierfaktoren, testen das Gestell-Rezept (limitational) und erfahren, was „Typ B“ bedeutet.',
      mission: 'stationen/mission0.html', missionPflicht: true,
      nachlesen: 'Skript 0 Produktionsfaktoren' },
    { nr: 1, hero: 'img/biege.jpg', heroPos: 'center top', heroHoch: true, element: 'Biegeanlage', thema: 'Intensität', icon: 'biege', kann: ['K2'], bild: 'img/biege-kachel.jpg',
      weiter: 'Jetzt zur Biegeanlage: Ich würde sie am liebsten auf Maximum drehen. Prüfen Sie, ob das klug ist (Station 1).',
      auftrag: 'Wir brauchen für die Messe schnell Fußgestelle. Drehen Sie die Biegeanlage einfach auf Maximum!',
      auftragHinweis: 'Finden Sie heraus, was passiert, wenn das Tempo der Maschine verändert wird – und ob Sie der Chefin zustimmen würden.',
      mission: 'stationen/mission1.html', missionPflicht: true,
      nachlesen: 'Skript 1.1 Was ist Intensität?' },
    { nr: 2, hero: 'img/sensoren.jpg', element: 'Messsensoren', thema: 'Verbrauchsfunktionen', icon: 'sensor', kann: ['K3', 'K4'], bild: 'img/sensoren-kachel.jpg',
      weiter: 'Die Stromrechnung ist gestiegen. An der Biegeanlage hängen jetzt Sensoren – finden Sie heraus, wie Verbrauch und Tempo zusammenhängen (Station 2).',
      auftrag: 'Die Stromrechnung ist gestiegen. Wir haben an der Biegeanlage Sensoren eingebaut. Finden Sie heraus: Wie hängen der Verbrauch und die Intensität zusammen?',
      auftragHinweis: 'Sie lernen die vier Sensoren kennen, vergleichen „pro Stunde“, „je Gestell“ und „für den ganzen Auftrag“ und ordnen am Ende die Kurven zu.',
      mission: 'stationen/mission2.html', missionPflicht: true,
      ueben: { bild: 'img/sensoren.jpg', text: 'Das Display an Maschine 3 zeigt Momentanwerte (z. B. 14,2 kW) und Summen (Σ) seit der letzten Wartung. Für den Verbrauch je Stück brauchen Sie die Summen.' },
      nachlesen: 'Skript 2 Verbrauchsfunktionen' },
    { nr: 3, hero: 'img/steuerung.jpg', element: 'Kaufmännische Steuerung', thema: 'Bewertung & Optimum', icon: 'rechner', kann: ['K5', 'K6', 'K7'], bild: 'img/steuerung-kachel.jpg',
      weiter: 'Sie kennen jetzt die Verbräuche. Aber was kostet das in Euro – und bei welchem Tempo ist ein Gestell am günstigsten? Ab in die kaufmännische Steuerung (Station 3).',
      auftrag: 'Bei welchem Tempo produzieren wir am günstigsten? Die kaufmännische Steuerung soll das ausrechnen.',
      auftragHinweis: 'Sie rechnen Verbräuche in Euro um, zählen die Kosten zusammen, finden das Optimum – und rechnen es wie im Abitur.',
      mission: 'stationen/mission3.html', missionPflicht: true,
      nachlesen: 'Skript 3 Bewertung und Optimalintensität' },
    { nr: 4, hero: 'img/anpassung.jpg', element: 'Produktionsplanung', thema: 'Kapazität & Anpassung', icon: 'uhr', bild: 'img/anpassung-kachel.jpg', kann: ['K8', 'K9'],
      auftrag: 'Ein Kunde will nächste Woche 600 statt 400 Gestelle. Schaffen wir das – und wenn ja, wie?',
      auftragHinweis: 'Sie berechnen, was die Anlage schafft, probieren in Frau Beckers Gedanken drei Stellschrauben aus, ordnen Situationen zu und rechnen wie im Abitur.',
      mission: 'stationen/mission4.html', missionPflicht: true,
      nachlesen: 'Skript 4 Kapazität und Anpassungsformen',
      weiter: 'Wir kennen jetzt unser günstigstes Tempo. Da kommt ein Kunde mit einem Großauftrag – schaffen wir das? Ab in die Produktionsplanung (Station 4).' },
    { nr: 5, hero: 'img/controlling.jpg', element: 'Controlling', thema: 'Kostenverläufe & Entscheidung', icon: 'pult', bild: 'img/controlling-kachel.jpg', kann: ['K10', 'K11', 'K12'],
      weiter: 'Der Großauftrag ist machbar. Jetzt will die Geschäftsführung wissen: Was kostet welche Anpassung – und was empfehlen Sie (Station 5)?',
      auftrag: 'Die Geschäftsführung will eine Empfehlung – mit Zahlen: Was kostet uns der Großauftrag mit welcher Anpassung, und was empfehlen Sie?',
      auftragHinweis: 'Sie schalten Kostenkurven ein und aus (Gerade, Knick, Kurve, Treppe), rechnen drei Angebote durch und begründen eine Empfehlung. Freiwillig: Wann lohnt sich die zweite Anlage auf Dauer?',
      mission: 'stationen/mission5.html', missionPflicht: true,
      nachlesen: 'Skript 5 Kostenverläufe und Entscheidung' }
  ],

  aufgaben: [
    // ---------- Station 2 · Üben mit dem Sensor-Display (Maschine 3) ----------
    { id: 'S2-F-01', station: 2, kann: ['K4'], rolle: 'wiederholung', stufe: 'basis', typ: 'zahl', bild: 'img/sensoren.jpg',
      chefin: 'Schauen Sie auf das Display von Maschine 3: Seit der letzten Wartung wurden 6.843 Stück gefertigt und insgesamt 2.876 kWh Strom verbraucht.',
      frage: 'Wie viel Strom braucht Maschine 3 je Stück? (auf 2 Nachkommastellen)',
      antwort: { wert: 0.42, einheit: 'kWh/Stück', toleranz: 0.005 },
      hilfen: ['Verbrauch je Stück = Gesamtverbrauch / Stückzahl.', 'v = 2.876 kWh / 6.843 Stück', 'v ≈ 0,42 kWh/Stück'],
      fehler: [
        { wert: 2.38, toleranz: 0.01, rueckmeldung: 'Umgekehrt geteilt: Das sind Stück pro kWh.' },
        { wert: 9.21, toleranz: 0.01, rueckmeldung: 'Sie haben durch die Betriebszeit geteilt – das sind kWh pro Stunde, nicht pro Stück.' },
        { wert: 0.0021, toleranz: 0.0002, rueckmeldung: 'Die 14,2 kW sind ein Momentanwert. Für den Verbrauch je Stück brauchen Sie die Summe Σ 2.876 kWh.' }
      ],
      nachlesen: 'Skript 2 Verbrauchsfunktionen', geprueft: '2026-12-13' },
    { id: 'S2-F-02', station: 2, kann: ['K4'], rolle: 'wiederholung', stufe: 'basis', typ: 'zahl', bild: 'img/sensoren.jpg',
      chefin: 'Auf dem Display steht beim Material: Σ 4.572,6 kg. Stückzahl: 6.843.',
      frage: 'Wie viel Material braucht ein Stück? (in kg, auf 2 Nachkommastellen)',
      antwort: { wert: 0.67, einheit: 'kg/Stück', toleranz: 0.005 },
      hilfen: ['Gesamtverbrauch durch Stückzahl teilen.', 'v = 4.572,6 kg / 6.843 Stück', 'v ≈ 0,67 kg/Stück'],
      fehler: [
        { wert: 1.5, toleranz: 0.01, rueckmeldung: 'Umgekehrt geteilt: Das sind Stück pro kg.' },
        { wert: 12.8, toleranz: 0.01, rueckmeldung: '12,8 kg ist der Momentanwert auf der Anzeige. Nehmen Sie die Summe Σ.' }
      ],
      nachlesen: 'Skript 2 Verbrauchsfunktionen', geprueft: '2026-12-13' },
    { id: 'S2-F-03', station: 2, kann: ['K4'], rolle: 'wiederholung', stufe: 'abinah', typ: 'auswahl', bild: 'img/sensoren.jpg',
      chefin: 'Ein Kollege rechnet: „14,2 kW geteilt durch 6.843 Stück – so viel Strom braucht ein Stück.“',
      frage: 'Was ist an dieser Rechnung falsch?',
      optionen: [
        '14,2 kW ist die momentane Leistung, kein Verbrauch über die ganze Zeit. Für den Verbrauch je Stück braucht man die Summe in kWh.',
        'Man müsste mit 6.843 multiplizieren statt zu teilen.',
        'Kilowatt und Kilowattstunde sind dasselbe – die Rechnung ist richtig.',
        'Man darf nur ganze Stückzahlen verwenden.'
      ],
      antwort: { richtig: 0 },
      fehler: [
        { option: 1, rueckmeldung: 'Verbrauch je Stück heißt: Gesamtverbrauch geteilt durch Stückzahl.' },
        { option: 2, rueckmeldung: 'kW ist eine Leistung (pro Augenblick), kWh eine Energiemenge (über eine Zeit).' },
        { option: 3, rueckmeldung: 'Die Stückzahl ist hier nicht das Problem.' }
      ],
      hilfen: ['Achten Sie auf die Einheiten: kW und kWh.', 'Auf dem Display steht unter dem Momentanwert die Summe Σ.'],
      nachlesen: 'Skript 2 Verbrauchsfunktionen', geprueft: '2026-12-13' },
    { id: 'S2-F-04', station: 2, kann: ['K2', 'K4'], rolle: 'wiederholung', stufe: 'abinah', typ: 'zahl', bild: 'img/sensoren.jpg',
      chefin: 'Laut Display lief Maschine 3 seit der letzten Wartung 312,4 Stunden und hat 6.843 Stück gefertigt.',
      frage: 'Mit welcher durchschnittlichen Intensität lief Maschine 3? (Stück pro Stunde, auf 1 Nachkommastelle)',
      antwort: { wert: 21.9, einheit: 'Stück/h', toleranz: 0.05 },
      hilfen: ['λ = x / T', 'λ = 6.843 / 312,4', 'λ ≈ 21,9 Stück/h'],
      fehler: [
        { wert: 0.0457, toleranz: 0.001, rueckmeldung: 'Umgekehrt geteilt: Das sind Stunden pro Stück.' },
        { wert: 0.42, toleranz: 0.005, rueckmeldung: 'Das ist der Strom je Stück. Gefragt ist die Intensität.' }
      ],
      nachlesen: 'Skript 1.1 Was ist Intensität?', geprueft: '2026-12-13' },

    // ---------- Station 1 · Diagnose (K2) ----------
    { id: 'S1-D-01', station: 1, kann: ['K2'], rolle: 'diagnose', stufe: 'basis', typ: 'zahl',
      chefin: 'Die Biegeanlage hat in der Frühschicht (7,5 Stunden) 60 Fußgestelle gebogen.',
      frage: 'Berechnen Sie die Intensität λ der Biegeanlage.',
      antwort: { wert: 8, einheit: 'Gestelle/h', toleranz: 0 },
      hilfen: ['Intensität = Menge pro Zeiteinheit.', 'λ = x / T – setzen Sie x = 60 und T = 7,5 ein.', 'λ = 60 Gestelle / 7,5 h = 8 Gestelle/h'],
      fehler: [
        { wert: 450, rueckmeldung: 'Sie haben multipliziert. Intensität ist Menge geteilt durch Zeit.' },
        { wert: 0.125, toleranz: 0.001, rueckmeldung: 'Umgekehrt gerechnet: Das ist die Zeit pro Gestell (in Stunden), nicht die Intensität.' },
        { wert: 0.133, toleranz: 0.001, rueckmeldung: 'Sie haben mit Minuten gerechnet. Gefragt ist Gestelle pro Stunde.' }
      ],
      nachlesen: 'Skript 1.1 Was ist Intensität?', geprueft: '2026-12-13' },

    { id: 'S1-D-02', station: 1, kann: ['K2'], rolle: 'diagnose', stufe: 'basis', typ: 'zahl',
      chefin: 'Morgen läuft die Anlage 8 Stunden mit einer Intensität von 10 Gestellen pro Stunde.',
      frage: 'Wie viele Fußgestelle werden morgen gefertigt?',
      antwort: { wert: 80, einheit: 'Gestelle', toleranz: 0 },
      hilfen: ['Stellen Sie λ = x / T nach x um.', 'x = T · λ', 'x = 8 h · 10 Gestelle/h = 80 Gestelle'],
      fehler: [
        { wert: 0.8, toleranz: 0.001, rueckmeldung: 'Sie haben geteilt. Wenn λ = x/T, dann gilt x = T · λ.' },
        { wert: 1.25, toleranz: 0.001, rueckmeldung: 'Sie haben geteilt. Wenn λ = x/T, dann gilt x = T · λ.' },
        { wert: 18, rueckmeldung: 'Sie haben addiert. Menge = Zeit · Intensität.' }
      ],
      nachlesen: 'Skript 1.1 Was ist Intensität?', geprueft: '2026-12-13' },

    { id: 'S1-D-03', station: 1, kann: ['K2'], rolle: 'diagnose', stufe: 'abinah', typ: 'zahl',
      chefin: 'Der Schichtleiter meldet: Für ein Fußgestell braucht die Biegeanlage im Moment genau 6 Minuten.',
      frage: 'Mit welcher Intensität (Gestelle pro Stunde) läuft die Anlage?',
      antwort: { wert: 10, einheit: 'Gestelle/h', toleranz: 0 },
      hilfen: ['Wie viele 6-Minuten-Abschnitte passen in eine Stunde?', 'λ = 60 min / 6 min je Gestell', 'λ = 10 Gestelle/h'],
      fehler: [
        { wert: 6, rueckmeldung: '6 ist die Zeit pro Gestell, nicht die Menge pro Stunde.' },
        { wert: 0.167, toleranz: 0.001, rueckmeldung: 'Das sind Gestelle pro Minute. Gefragt ist Gestelle pro Stunde.' },
        { wert: 360, rueckmeldung: 'Sie haben multipliziert. Teilen Sie 60 Minuten durch die Minuten pro Gestell.' }
      ],
      nachlesen: 'Skript 1.1 Was ist Intensität?', geprueft: '2026-12-13' },

    { id: 'S1-D-04', station: 1, kann: ['K2'], rolle: 'diagnose', stufe: 'abinah', typ: 'auswahl',
      chefin: 'Ich will die Biegeanlage auf ihre Höchstintensität von 15 Gestellen pro Stunde stellen. Dann sind wir doch am wirtschaftlichsten, oder?',
      frage: 'Welche Antwort an Frau Becker ist fachlich richtig?',
      optionen: [
        'Ja – je höher die Intensität, desto geringer der Verbrauch je Gestell.',
        'Nein – nahe λmax steigen Verschleiß, Ausschuss und Energieverbrauch je Gestell überproportional an.',
        'Nein – bei λmax produziert die Anlage weniger Gestelle pro Stunde als im mittleren Bereich.',
        'Egal – die Intensität hat keinen Einfluss auf den Verbrauch je Gestell.'
      ],
      antwort: { richtig: 1 },
      fehler: [
        { option: 0, rueckmeldung: 'Erinnern Sie sich an die Mission: Bei hohem Tempo hat die Anlage geraucht und mehr Ausschuss produziert.' },
        { option: 2, rueckmeldung: 'Im Zeitraffer kamen bei λ 15 die meisten Gestelle pro Stunde heraus – das Problem waren Ausschuss und Strom je Gestell.' },
        { option: 3, rueckmeldung: 'Doch: Bei Typ B hängt der Verbrauch je Stück von der Intensität ab.' }
      ],
      hilfen: ['Denken Sie an die Mission: Was passierte im orangen Bereich?', 'Es geht nicht um die Menge pro Stunde, sondern um den Verbrauch je Gestell.'],
      nachlesen: 'Skript 1.1 Was ist Intensität?', geprueft: '2026-12-13' },

    { id: 'S1-D-05', station: 1, kann: ['K2'], rolle: 'diagnose', stufe: 'abinah', typ: 'auswahl',
      chefin: 'In der Abituraufgabe vom letzten Jahr stand: „Die Anlage arbeitet mit d = 120 Stück pro Stunde.“',
      frage: 'Was bezeichnet d in dieser Aufgabe?',
      optionen: ['Die Intensität (Leistungsgrad) der Anlage', 'Die Dauer der Schicht', 'Die gefertigte Menge pro Tag', 'Die variablen Stückkosten'],
      antwort: { richtig: 0 },
      fehler: [
        { option: 1, rueckmeldung: 'Die Dauer heißt T. Achten Sie auf die Einheit „Stück pro Stunde“.' },
        { option: 2, rueckmeldung: 'Die Menge heißt x. „Stück pro Stunde“ ist Menge je Zeiteinheit.' },
        { option: 3, rueckmeldung: 'Stückkosten heißen k und haben die Einheit €/Stück.' }
      ],
      hilfen: ['Schauen Sie auf die Einheit: Stück pro Stunde.', 'In der Notations-Karte steht: λ = d.'],
      nachlesen: 'Skript 1.1 Was ist Intensität? (Schreibweise d)', geprueft: '2026-12-13' },

    // ---------- Station 1 · Wiederholung (K2) ----------
    { id: 'S1-W-01', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'basis', typ: 'zahl',
      chefin: 'In 2 Stunden hat die Anlage 14 Gestelle gebogen.',
      frage: 'Wie viele Gestelle schafft sie pro Stunde (λ)?',
      antwort: { wert: 7, einheit: 'Gestelle/h', toleranz: 0 },
      hilfen: ['Menge geteilt durch Zeit.', 'λ = 14 / 2'],
      fehler: [{ wert: 28, rueckmeldung: 'Teilen, nicht multiplizieren: Menge geteilt durch Zeit.' }],
      geprueft: '2026-12-13' },

    { id: 'S1-W-02', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'basis', typ: 'zahl',
      chefin: 'Die Anlage läuft mit λ = 9 Gestellen pro Stunde.',
      frage: 'Wie viele Gestelle sind nach 4 Stunden fertig?',
      antwort: { wert: 36, einheit: 'Gestelle', toleranz: 0 },
      hilfen: ['x = T · λ', 'x = 4 · 9'],
      fehler: [{ wert: 2.25, toleranz: 0.001, rueckmeldung: 'Hier wird multipliziert: x = T · λ.' }],
      geprueft: '2026-12-13' },

    { id: 'S1-W-03', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'abinah', typ: 'zahl',
      chefin: 'Für einen Messeauftrag brauchen wir 66 Gestelle in einer Schicht von 7,5 Stunden.',
      frage: 'Welche Intensität ist dafür mindestens nötig?',
      antwort: { wert: 8.8, einheit: 'Gestelle/h', toleranz: 0.01 },
      hilfen: ['Gesucht ist λ. Gegeben sind x und T.', 'λ = 66 / 7,5'],
      fehler: [{ wert: 495, rueckmeldung: 'Teilen, nicht multiplizieren.' }],
      geprueft: '2026-12-13' },

    { id: 'S1-W-04', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'abinah', typ: 'zahl',
      chefin: 'Ein Gestell dauert bei der aktuellen Einstellung 7,5 Minuten.',
      frage: 'Wie hoch ist die Intensität in Gestellen pro Stunde?',
      antwort: { wert: 8, einheit: 'Gestelle/h', toleranz: 0 },
      hilfen: ['Wie oft passen 7,5 Minuten in 60 Minuten?', 'λ = 60 / 7,5'],
      fehler: [{ wert: 450, rueckmeldung: 'Sie haben multipliziert. Teilen Sie 60 Minuten durch die Minuten pro Gestell.' }],
      geprueft: '2026-12-13' },
    { id: 'S1-W-05', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'basis', typ: 'auswahl',
      chefin: 'Erinnern Sie sich an die Mission: Sie haben den Regler ganz nach links in den roten Bereich gedreht.',
      frage: 'Was ist dort passiert?',
      optionen: [
        'Die Anlage lief rund, nur langsamer.',
        'Die Anlage hakte: mehr Ausschuss und mehr Strom je Gestell.',
        'Die Anlage blieb stehen.',
        'Es gab weniger Ausschuss als im grünen Bereich.'
      ],
      antwort: { richtig: 1 },
      fehler: [
        { option: 0, rueckmeldung: 'Langsamer ja – aber im roten Bereich fielen auch viele schiefe Profile in die Ausschusskiste.' },
        { option: 2, rueckmeldung: 'Die Anlage lief weiter, nur unterhalb von λmin nicht mehr sauber.' },
        { option: 3, rueckmeldung: 'Umgekehrt: Unter λmin steigt die Ausschussquote.' }
      ],
      hilfen: ['Achten Sie auf die rote Kiste und den Wert „Strom je Gestell“.'],
      nachlesen: 'Skript 1.3 Minimal- und Maximalintensität', geprueft: '2026-12-13' },

    { id: 'S1-W-06', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'basis', typ: 'auswahl',
      chefin: 'Am Regler der Biegeanlage lassen sich 2 bis 15 Gestelle pro Stunde einstellen.',
      frage: 'Wie hoch ist die Maximalintensität λmax?',
      optionen: ['2 Gestelle/h', '15 Gestelle/h', '13 Gestelle/h', '8,5 Gestelle/h'],
      antwort: { richtig: 1 },
      fehler: [
        { option: 0, rueckmeldung: '2 ist die Untergrenze, also λmin.' },
        { option: 2, rueckmeldung: '13 ist die Spannweite (15 – 2), nicht die Obergrenze.' },
        { option: 3, rueckmeldung: '8,5 ist die Mitte des Spielraums. Gefragt ist die Obergrenze.' }
      ],
      hilfen: ['λmax ist die höchste mögliche Einstellung.'],
      nachlesen: 'Skript 1.3 Minimal- und Maximalintensität', geprueft: '2026-12-13' },

    { id: 'S1-W-07', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'abinah', typ: 'zahl',
      chefin: 'Bei λmax = 15 Gestellen pro Stunde läuft die Anlage am schnellsten.',
      frage: 'Wie viele Minuten braucht sie dann für ein Gestell?',
      antwort: { wert: 4, einheit: 'min', toleranz: 0 },
      hilfen: ['Eine Stunde hat 60 Minuten.', 'Zeit je Gestell = 60 min / 15'],
      fehler: [
        { wert: 0.067, toleranz: 0.001, rueckmeldung: 'Das ist die Zeit in Stunden. Gefragt sind Minuten.' },
        { wert: 900, rueckmeldung: 'Sie haben multipliziert. Teilen Sie 60 Minuten durch 15 Gestelle.' },
        { wert: 0.25, toleranz: 0.001, rueckmeldung: 'Umgekehrt: 15 / 60 sind Gestelle pro Minute.' }
      ],
      nachlesen: 'Skript 1.2 Mit der Intensität rechnen', geprueft: '2026-12-13' },

    { id: 'S1-W-08', station: 1, kann: ['K2'], rolle: 'wiederholung', stufe: 'abinah', typ: 'zahl',
      chefin: 'Ein Kunde bestellt 120 Fußgestelle. Die Anlage läuft mit 10 Gestellen pro Stunde.',
      frage: 'Wie viele Stunden braucht die Anlage für den Auftrag?',
      antwort: { wert: 12, einheit: 'h', toleranz: 0 },
      hilfen: ['Stellen Sie λ = x / T nach T um.', 'T = x / λ = 120 / 10'],
      fehler: [
        { wert: 1200, rueckmeldung: 'Sie haben multipliziert. T = x / λ.' },
        { wert: 0.083, toleranz: 0.001, rueckmeldung: 'Umgekehrt geteilt. T = x / λ, also Menge durch Intensität.' }
      ],
      nachlesen: 'Skript 1.2 Mit der Intensität rechnen', geprueft: '2026-12-13' }

  ]
};

// Datenblatt der Biegeanlage – zentrale Quelle für alle Zahlen der Missionen
// Kontakt der Lehrkraft für Fragen und Berichtshefte (Kolleginnen und Kollegen: hier ändern oder Link mit ?mail=…&lehrer=… verteilen)
window.TYPB.kontakt = { mail: 's.hofmann@ks-ldk.de', name: 'Frau Hofmann' };

window.TYPB.datenblatt = {
  titel: 'CNC-Biegeanlage BA 15 · Datenblatt',
  produkt: 'Fußgestell (Kufe) aus Aluprofil für Bürotische',
  technik: [
    ['Intensität λ (Gestelle pro Stunde)', 'technisch möglich: 2 bis 15 (λmin = 2, λmax = 15)'],
    ['Empfohlener Betriebsbereich', '4 bis 11 Gestelle/h'],
    ['Unter 4 Gestelle/h', 'ungleichmäßiger Lauf, erhöhter Ausschuss'],
    ['Über 11 Gestelle/h', 'starke Erwärmung, erhöhter Verschleiß']
  ],
  strom: { text: 'Gemessene Stromaufnahme der Anlage pro Stunde:', lam: [2, 4, 5, 6, 8, 10, 12, 15], kwhProStunde: [4.48, 7.04, 8.5, 10.56, 17.92, 32, 55.68, 115.5] },
  material: '3,2 m Aluprofil je Gestell (unabhängig von der Intensität)',
  personal: '2 Bediener im Zeitlohn, je 12 € pro Stunde',
  preise: [['Strom', '0,30 € je kWh'], ['Aluprofil', '1,50 € je m'], ['Zeitlohn', '12 € je Stunde und Bediener'], ['Wartung (Techniker)', '60 € je Stunde = 1,00 € je Minute']],
  wartung: { text: 'Vorgeschriebene Wartungszeit je Gestell (Werkzeug und Lager):', zeilen: [['bis 8 Gestelle/h', '1,0 min'], ['9 bis 10 Gestelle/h', '1,2 min'], ['11 bis 12 Gestelle/h', '1,6 min'], ['13 bis 15 Gestelle/h', '2,4 min']] },
  zeit: [['Normalarbeitszeit', '8 h pro Tag, 5 Tage pro Woche'], ['Höchstarbeitszeit', '10 h pro Tag (2 Überstunden)'], ['Anzahl Anlagen', '1 Biegeanlage (eine zweite wäre baugleich)']],
  hinweis: 'Fixkosten und Zuschläge folgen mit Station 5.'
};
