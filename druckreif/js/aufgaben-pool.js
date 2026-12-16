/* DRUCKREIF – Aufgabenpool. Erzeugt aus aufgaben_quelle.py, alle Zahlen per Code geprüft am 2026-12-14.
   Nicht von Hand bearbeiten: Änderungen in aufgaben_quelle.py vornehmen und neu erzeugen. */
window.DB = window.DB || {};
DB.aufgaben = [
 {
  "id": "S0-U-A1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Jana zeigt dir die Kostenliste von Frau Roth. Welche Kosten sind bei DRUCKREIF fixe Kosten?",
  "optionen": [
   "Textilrohlinge für die T-Shirts",
   "Garn für die Stickmaschine",
   "Miete für Werkstatt und Laden",
   "Kartons für den Versand"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Frag dich: Ändert sich der Betrag, wenn diesen Monat 100 Teile mehr gedruckt werden?",
   "Fixe Kosten fallen auch an, wenn die Maschinen einen Monat stillstehen."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Für jedes T-Shirt brauchst du einen Rohling. Mehr Shirts, mehr Rohlinge – das sind variable Kosten."
   },
   {
    "option": 1,
    "rueckmeldung": "Garn wird mit jedem Logo verbraucht. Es hängt von der Menge ab, also variabel."
   },
   {
    "option": 3,
    "rueckmeldung": "Jedes verschickte Teil braucht Verpackung – die Kosten steigen mit der Menge, also variabel."
   }
  ],
  "erklaerung": "Die Miete von 2.600 € ist jeden Monat gleich, egal wie viel DRUCKREIF druckt. Deshalb ist sie fix.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-U-A2",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "auswahl",
  "frage": "Mehmet steht an der Garnwand: „Ich sag dir, was hier wirklich vom Sticken abhängt.“ Welche Kosten sind variabel?",
  "optionen": [
   "Leasingrate für die Stickmaschine",
   "Stickvlies, das bei jedem Logo verbraucht wird",
   "Zinsen für den Gründungskredit",
   "Versicherung der Werkstatt"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Frag dich: Ändert sich der Betrag, wenn diesen Monat 100 Teile mehr gedruckt werden?",
   "Variable Kosten wachsen mit jedem zusätzlichen Stück."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Leasingrate von 1.100 € ist jeden Monat gleich – auch wenn Mehmet krank ist. Sie ist fix."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Zinsen hängen am Kredit, nicht an der Stückzahl. Sie sind fix."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Versicherung kostet jeden Monat gleich viel. Sie ist fix."
   }
  ],
  "erklaerung": "Vlies wird bei jedem gestickten Logo verbraucht. Doppelt so viele Logos, doppelt so viel Vlies: variable Kosten.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-U-Z1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie listet auf, was für ein T-Shirt Print verbraucht wird: Rohling 4,50 €, Folie, Tinte und Pulver 2,10 €, Verpackung 0,40 €. Wie hoch sind die variablen Kosten je T-Shirt (kv)?",
  "antwort": {
   "wert": 7.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Zähl alles zusammen, was bei jedem einzelnen Shirt verbraucht wird."
  ],
  "fehler": [
   {
    "wert": 4.5,
    "rueckmeldung": "Das ist nur der Rohling. Folie, Tinte, Pulver und Verpackung gehören auch zu den variablen Kosten."
   },
   {
    "wert": 6.6,
    "rueckmeldung": "Fast. Die Verpackung fehlt noch – sie fällt auch bei jedem Shirt an."
   },
   {
    "wert": 22.0,
    "rueckmeldung": "22 € ist der Verkaufspreis, nicht die Kosten."
   }
  ],
  "erklaerung": "4,50 € + 2,10 € + 0,40 € = 7,00 € je T-Shirt.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-U-Z2",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im Normalmonat verkauft DRUCKREIF 600 T-Shirts Print, kv = 7,00 €. Wie hoch sind die variablen Kosten aller T-Shirts zusammen?",
  "antwort": {
   "wert": 4200.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Variable Gesamtkosten = kv · Menge."
  ],
  "fehler": [
   {
    "wert": 13200.0,
    "rueckmeldung": "Das ist der Umsatz (22 € · 600). Gefragt sind die Kosten."
   },
   {
    "wert": 9000.0,
    "rueckmeldung": "Das ist der Deckungsbeitrag. Gefragt sind nur die variablen Kosten."
   },
   {
    "wert": 7.0,
    "rueckmeldung": "Das sind die Kosten für ein Shirt. Gefragt ist der Betrag für alle 600."
   }
  ],
  "erklaerung": "7,00 € · 600 = 4.200 €.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-U-A3",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Der Stromvertrag von DRUCKREIF hat einen monatlichen Grundpreis und dazu einen Preis je verbrauchter Kilowattstunde. Die Maschinen brauchen umso mehr Strom, je mehr sie laufen. Wie ordnest du die Stromkosten ein?",
  "optionen": [
   "fixe Kosten",
   "variable Kosten",
   "Mischkosten",
   "keine Kosten der Produktion"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Schau dir die beiden Bestandteile des Vertrags getrennt an.",
   "Ein Teil bleibt gleich, ein Teil wächst mit der Menge."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Nur der Grundpreis ist fix. Der Verbrauch steigt mit der Laufzeit der Maschinen."
   },
   {
    "option": 1,
    "rueckmeldung": "Nur der Verbrauchspreis ist variabel. Den Grundpreis zahlt DRUCKREIF auch ohne Produktion."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Maschinen brauchen den Strom für die Produktion. Es sind Kosten der Produktion."
   }
  ],
  "erklaerung": "Grundpreis (fix) + Verbrauch (variabel) = Mischkosten. Für die Rechnung teilt man sie in einen fixen und einen variablen Teil auf.",
  "nachlesen": "Skript 0.2 Mischkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-U-A4",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina fragt: „Wenn wir nächsten Monat doppelt so viel drucken, verdoppeln sich dann auch unsere Fixkosten?“ Welche Antwort stimmt?",
  "optionen": [
   "Ja, alle Kosten steigen mit der Menge.",
   "Nein. Die Fixkosten insgesamt bleiben gleich, je Stück werden sie kleiner.",
   "Nein. Die Fixkosten insgesamt sinken, weil die Maschinen besser ausgelastet sind.",
   "Ja, aber nur die Fixkosten je Stück."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Denk an die Miete: Ändert sie sich, wenn mehr gedruckt wird?",
   "Und was passiert, wenn du die Miete auf mehr Shirts verteilst?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Das gilt nur für variable Kosten. Miete, Leasing und Gehälter bleiben gleich."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Fixkosten insgesamt bleiben gleich – sie sinken nicht. Nur je Stück werden sie kleiner."
   },
   {
    "option": 3,
    "rueckmeldung": "Umgekehrt: Je Stück werden die Fixkosten kleiner, weil sie sich auf mehr Teile verteilen."
   }
  ],
  "erklaerung": "Fixkosten bleiben insgesamt gleich (26.900 €). Je Stück sinken sie, weil sie sich auf mehr Teile verteilen.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-A1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Welche dieser Kosten ist bei DRUCKREIF fix?",
  "optionen": [
   "Transferfolie für den DTF-Druck",
   "Leasingrate für den DTF-Drucker",
   "Rohlinge für die Caps",
   "Siebdruckfarbe"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Frag dich: Ändert sich der Betrag, wenn diesen Monat 100 Teile mehr gedruckt werden?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Folie wird mit jedem Druck verbraucht – variabel."
   },
   {
    "option": 2,
    "rueckmeldung": "Jede Cap braucht einen Rohling – variabel."
   },
   {
    "option": 3,
    "rueckmeldung": "Farbe wird bei jedem Beutel verbraucht – variabel."
   }
  ],
  "erklaerung": "Die Leasingrate von 900 € ist jeden Monat gleich hoch, egal wie viel gedruckt wird.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-A2",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet: „Für einen Hoodie Stick brauche ich einen Rohling für 14,00 €, Garn und Vlies für 2,00 € und Verpackung für 0,50 €.“ Wie hoch ist kv je Hoodie Stick?",
  "antwort": {
   "wert": 16.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Addiere alles, was bei jedem einzelnen Hoodie verbraucht wird."
  ],
  "fehler": [
   {
    "wert": 14.0,
    "rueckmeldung": "Das ist nur der Rohling. Garn, Vlies und Verpackung fehlen."
   },
   {
    "wert": 16.0,
    "rueckmeldung": "Die Verpackung fehlt noch."
   },
   {
    "wert": 55.0,
    "rueckmeldung": "Das ist der Verkaufspreis."
   }
  ],
  "erklaerung": "14,00 € + 2,00 € + 0,50 € = 16,50 €.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-A3",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im Normalmonat verkauft DRUCKREIF 250 Caps, kv = 6,30 €. Wie hoch sind die variablen Kosten aller Caps?",
  "antwort": {
   "wert": 1575.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Variable Gesamtkosten = kv · Menge."
  ],
  "fehler": [
   {
    "wert": 6250.0,
    "rueckmeldung": "Das ist der Umsatz (25 € · 250)."
   },
   {
    "wert": 4675.0,
    "rueckmeldung": "Das ist der Deckungsbeitrag der Caps."
   },
   {
    "wert": 6.3,
    "rueckmeldung": "Das ist kv für eine Cap. Gefragt ist der Betrag für alle 250."
   }
  ],
  "erklaerung": "6,30 € · 250 = 1.575 €.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-A4",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Für die Stickmaschine gibt es einen Wartungsvertrag: eine feste Monatspauschale und zusätzlich ein Betrag je eine Million Stiche. Wie ordnest du diese Kosten ein?",
  "optionen": [
   "fix",
   "variabel",
   "Mischkosten"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Wie viele Bestandteile hat der Vertrag?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Nur die Pauschale ist fix. Der Betrag je Stich wächst mit der Menge."
   },
   {
    "option": 1,
    "rueckmeldung": "Nur der Betrag je Stich ist variabel. Die Pauschale fällt immer an."
   }
  ],
  "erklaerung": "Pauschale (fix) plus Betrag je Stich (variabel) ergibt Mischkosten.",
  "nachlesen": "Skript 0.2 Mischkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-A5",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Im August haben wir nur halb so viel gedruckt. Welche Kosten waren dann auch nur halb so hoch?“",
  "optionen": [
   "die Gehälter der Teilzeitkräfte",
   "die Miete",
   "die Kosten für Rohlinge",
   "die Zinsen für den Kredit"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Nur variable Kosten sinken mit der Menge."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Gehälter sind bei DRUCKREIF fest vereinbart – fix."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Miete bleibt gleich – fix."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Zinsen bleiben gleich – fix."
   }
  ],
  "erklaerung": "Rohlinge sind variable Kosten: Halbe Menge, halbe Kosten.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-B1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Welche dieser Kosten ist bei DRUCKREIF fix?",
  "optionen": [
   "Garn für die Logos",
   "Versicherung der Werkstatt",
   "Rohlinge für die Stoffbeutel",
   "Transferfolie"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Frag dich: Ändert sich der Betrag, wenn diesen Monat 100 Teile mehr gedruckt werden?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Garn wird mit jedem Logo verbraucht – variabel."
   },
   {
    "option": 2,
    "rueckmeldung": "Jeder Beutel braucht einen Rohling – variabel."
   },
   {
    "option": 3,
    "rueckmeldung": "Folie wird mit jedem Druck verbraucht – variabel."
   }
  ],
  "erklaerung": "Die Versicherung kostet jeden Monat gleich viel, egal wie viel produziert wird.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-B2",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie: „Ein Stoffbeutel braucht einen Rohling für 2,20 €, Farbe für 0,40 € und Verpackung für 0,20 €.“ Wie hoch ist kv je Stoffbeutel?",
  "antwort": {
   "wert": 2.8,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Addiere alles, was bei jedem einzelnen Beutel verbraucht wird."
  ],
  "fehler": [
   {
    "wert": 2.2,
    "rueckmeldung": "Das ist nur der Rohling. Farbe und Verpackung fehlen."
   },
   {
    "wert": 2.6,
    "rueckmeldung": "Die Verpackung fehlt noch."
   },
   {
    "wert": 12.0,
    "rueckmeldung": "Das ist der Verkaufspreis."
   }
  ],
  "erklaerung": "2,20 € + 0,40 € + 0,20 € = 2,80 €.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-B3",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im Normalmonat verkauft DRUCKREIF 800 Stoffbeutel, kv = 2,80 €. Wie hoch sind die variablen Kosten aller Beutel?",
  "antwort": {
   "wert": 2240.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Variable Gesamtkosten = kv · Menge."
  ],
  "fehler": [
   {
    "wert": 9600.0,
    "rueckmeldung": "Das ist der Umsatz (12 € · 800)."
   },
   {
    "wert": 7360.0,
    "rueckmeldung": "Das ist der Deckungsbeitrag der Beutel."
   },
   {
    "wert": 2.8,
    "rueckmeldung": "Das ist kv für einen Beutel. Gefragt ist der Betrag für alle 800."
   }
  ],
  "erklaerung": "2,80 € · 800 = 2.240 €.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-B4",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Der Internetvertrag für den Onlineshop kostet eine feste Grundgebühr. Dazu zahlt DRUCKREIF dem Zahlungsdienst einen festen Betrag je Bestellung. Wie ordnest du diese Kosten zusammen ein?",
  "optionen": [
   "Mischkosten",
   "fix",
   "variabel"
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Wie viele Bestandteile gibt es?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Nur die Grundgebühr ist fix. Der Betrag je Bestellung wächst mit der Menge."
   },
   {
    "option": 2,
    "rueckmeldung": "Nur der Betrag je Bestellung ist variabel. Die Grundgebühr fällt immer an."
   }
  ],
  "erklaerung": "Grundgebühr (fix) plus Betrag je Bestellung (variabel) ergibt Mischkosten.",
  "nachlesen": "Skript 0.2 Mischkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-C-B5",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Im Dezember drucken wir doppelt so viel wie sonst. Welche Kosten verdoppeln sich dann ungefähr?“",
  "optionen": [
   "die Leasingraten",
   "die Kosten für Siebdruckfarbe",
   "die Kosten für Onlineshop und Marketing (Pauschale)",
   "die Miete"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Nur variable Kosten wachsen mit der Menge."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Leasingraten bleiben gleich – fix."
   },
   {
    "option": 2,
    "rueckmeldung": "Eine Pauschale bleibt gleich – fix."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Miete bleibt gleich – fix."
   }
  ],
  "erklaerung": "Farbe wird mit jedem Druck verbraucht: doppelte Menge, ungefähr doppelte Kosten.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-W-K1-1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Der Rohling für einen Hoodie Print kostet 14 €. Wie ordnest du diese Kosten ein?",
  "optionen": [
   "fix",
   "variabel",
   "Mischkosten"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Frag dich: Ändert sich der Betrag, wenn diesen Monat 100 Teile mehr gedruckt werden?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Jeder Hoodie braucht einen eigenen Rohling. Die Kosten wachsen mit der Menge."
   },
   {
    "option": 2,
    "rueckmeldung": "Hier gibt es keinen festen Teil – nur Kosten je Stück."
   }
  ],
  "erklaerung": "Rohlinge sind variable Kosten: Jedes Stück braucht einen.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-W-K1-2",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Stromrechnung für November: Grundpreis 120 € plus 0,30 € je kWh. Verbraucht wurden 2.000 kWh. Wie hoch ist der variable Teil der Stromkosten?",
  "antwort": {
   "wert": 600.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Variabler Teil = Preis je kWh · Verbrauch.",
   "Den Grundpreis lässt du weg."
  ],
  "fehler": [
   {
    "wert": 720.0,
    "rueckmeldung": "Das sind die gesamten Stromkosten. Der Grundpreis ist fix und gehört nicht dazu."
   },
   {
    "wert": 120.0,
    "rueckmeldung": "Das ist der fixe Teil."
   }
  ],
  "erklaerung": "0,30 € · 2.000 = 600 €. Der Grundpreis von 120 € ist der fixe Teil.",
  "nachlesen": "Skript 0.2 Mischkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-W-K1-3",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Fall für die Bank: In einer Metallbau GmbH erhalten die Arbeiter in der Fertigung Akkordlohn (Lohn je Stück), die Angestellten in der Verwaltung ein festes Monatsgehalt. Welche Einordnung ist richtig?",
  "optionen": [
   "Beide sind fix, weil Personalkosten immer fix sind.",
   "Akkordlöhne sind variabel, die Gehälter sind fix.",
   "Akkordlöhne sind fix, die Gehälter sind variabel.",
   "Beide sind Mischkosten."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Wovon hängt die Höhe des Akkordlohns ab?",
   "Bei DRUCKREIF sind die Löhne fix, weil sie fest vereinbart sind. Hier ist das anders."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Personalkosten sind nicht automatisch fix. Akkordlohn wird je Stück gezahlt – er steigt mit der Menge."
   },
   {
    "option": 2,
    "rueckmeldung": "Genau umgekehrt: Der Akkordlohn hängt an der Stückzahl, das Gehalt nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Jede Lohnart für sich ist eindeutig: Akkordlohn variabel, Gehalt fix."
   }
  ],
  "erklaerung": "Akkordlohn wird je Stück gezahlt und ist deshalb variabel. Das feste Gehalt ist fix. Entscheidend ist, wie die Kosten vereinbart sind.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-V-1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Für die Bank üben wir mit anderen Firmen. Ein Möbelwerk schreibt seine CNC-Fräse nach den tatsächlich gelaufenen Maschinenstunden ab (leistungsabhängige Abschreibung). Wie verhalten sich diese Abschreibungen?",
  "optionen": [
   "fix, weil Abschreibungen immer fix sind",
   "Mischkosten, weil die Fräse ein Anlagegut ist",
   "variabel, weil sie mit der Nutzung steigen",
   "Sie gehören nicht zu den Kosten."
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Wovon hängt hier die Höhe der Abschreibung ab?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Zeitabhängige Abschreibungen (gleicher Betrag je Jahr) sind fix. Hier wird aber nach Maschinenstunden abgeschrieben."
   },
   {
    "option": 1,
    "rueckmeldung": "Dass die Fräse ein Anlagegut ist, sagt nichts über das Kostenverhalten. Entscheidend ist die Abschreibungsmethode."
   },
   {
    "option": 3,
    "rueckmeldung": "Abschreibungen sind Kosten: Sie erfassen den Werteverzehr der Maschine."
   }
  ],
  "erklaerung": "Je mehr die Fräse läuft, desto höher die Abschreibung. Leistungsabhängige Abschreibungen sind deshalb variabel.",
  "nachlesen": "Skript 0.1 Fixe und variable Kosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-V-2-T1",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Kunststoffwerk hat Instandhaltungskosten (Mischkosten). Im März liefen die Maschinen 2.000 Stunden, die Kosten lagen bei 9.400 €. Im April waren es 3.000 Stunden und 12.400 €. Wie hoch ist der variable Teil je Maschinenstunde?",
  "antwort": {
   "wert": 3.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Vergleiche die beiden Monate: Um wie viel sind die Stunden gestiegen, um wie viel die Kosten?",
   "Kostenänderung ÷ Stundenänderung"
  ],
  "fehler": [
   {
    "wert": 4.7,
    "rueckmeldung": "Du hast die Gesamtkosten durch die Stunden geteilt. Darin steckt aber auch der fixe Teil. Nimm die Differenz der beiden Monate."
   },
   {
    "wert": 4.133333333333334,
    "rueckmeldung": "Du hast die Gesamtkosten durch die Stunden geteilt. Darin steckt aber auch der fixe Teil. Nimm die Differenz der beiden Monate."
   },
   {
    "wert": 3000.0,
    "rueckmeldung": "Das ist die Kostenänderung für 1.000 Stunden. Teile noch durch 1.000."
   }
  ],
  "erklaerung": "(12.400 € − 9.400 €) ÷ (3.000 h − 2.000 h) = 3 € je Stunde.",
  "nachlesen": "Skript 0.2 Mischkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S0-V-2-T2",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Weiter mit dem Kunststoffwerk: Der variable Teil beträgt 3 € je Maschinenstunde. Im März liefen 2.000 Stunden bei 9.400 € Kosten. Wie hoch ist der fixe Teil der Instandhaltungskosten im Monat?",
  "antwort": {
   "wert": 3400.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Ziehe vom Gesamtbetrag im März den variablen Teil ab."
  ],
  "fehler": [
   {
    "wert": 9400.0,
    "rueckmeldung": "Das sind die gesamten Kosten im März. Der variable Teil muss noch weg."
   },
   {
    "wert": 6000.0,
    "rueckmeldung": "Das ist der variable Teil. Gefragt ist der Rest."
   },
   {
    "wert": 6400.0,
    "rueckmeldung": "Du hast die Kosten aus dem April mit den Stunden aus dem März kombiniert. Nimm beide Werte aus demselben Monat."
   }
  ],
  "erklaerung": "9.400 € − 3 € · 2.000 = 3.400 €. Probe April: 3.400 € + 3 € · 3.000 = 12.400 €.",
  "nachlesen": "Skript 0.2 Mischkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-U-Z1",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Stell die Kostenfunktion auf und berechne die Gesamtkosten für 300 Bauchtaschen.",
  "antwort": {
   "wert": 4350.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "K(x) = Kf + kv · x",
   "Setze x = 300 ein."
  ],
  "fehler": [
   {
    "wert": 1950.0,
    "rueckmeldung": "Das sind nur die variablen Kosten. Die Fixkosten von 2.400 € kommen dazu."
   },
   {
    "wert": 2700.0,
    "rueckmeldung": "Du hast 300 statt kv · 300 addiert. Rechne 6,50 € · 300."
   },
   {
    "wert": 5400.0,
    "rueckmeldung": "Das ist der Umsatz (18 € · 300), nicht die Kosten."
   }
  ],
  "erklaerung": "K(x) = 2.400 + 6,50 · x. K(300) = 2.400 € + 1.950 € = 4.350 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-U-Z2",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind die Stückkosten k bei 300 Taschen?",
  "antwort": {
   "wert": 14.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "k = K(x) ÷ x",
   "Oder: k = kf + kv"
  ],
  "fehler": [
   {
    "wert": 6.5,
    "rueckmeldung": "Das ist nur kv. Der Fixkostenanteil je Tasche (kf) fehlt."
   },
   {
    "wert": 8.0,
    "rueckmeldung": "Das ist nur kf. kv kommt noch dazu."
   },
   {
    "wert": 18.0,
    "rueckmeldung": "Das ist der Verkaufspreis."
   }
  ],
  "erklaerung": "k = 4.350 € ÷ 300 = 14,50 € (kf 8,00 € + kv 6,50 €).",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-U-Z3",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina hofft auf 600 verkaufte Bauchtaschen. Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind dann die fixen Kosten je Tasche (kf)?",
  "antwort": {
   "wert": 4.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kf = Kf ÷ x"
  ],
  "fehler": [
   {
    "wert": 10.5,
    "rueckmeldung": "Das sind die gesamten Stückkosten k. Gefragt ist nur der fixe Anteil."
   },
   {
    "wert": 2400.0,
    "rueckmeldung": "Das sind die Fixkosten insgesamt. Teile sie auf die 600 Taschen auf."
   },
   {
    "wert": 8.0,
    "rueckmeldung": "Das ist kf bei 300 Taschen. Lina rechnet mit 600."
   }
  ],
  "erklaerung": "kf = 2.400 € ÷ 600 = 4,00 €.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-U-A1",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Bei 100 Taschen kostet eine Tasche 30,50 €, bei 600 Taschen nur 10,50 €. Warum?",
  "optionen": [
   "Die Rohlinge werden bei großen Mengen billiger.",
   "Die Fixkosten verteilen sich auf mehr Taschen, kf sinkt.",
   "Die Fixkosten insgesamt sinken.",
   "kv sinkt, weil die Maschine schneller wird."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Welcher Teil von k ändert sich, wenn x steigt?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "In unserem Modell bleibt kv gleich (6,50 €). Mengenrabatte sind hier nicht eingerechnet."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Fixkosten insgesamt bleiben bei 2.400 €. Nur je Tasche werden sie kleiner."
   },
   {
    "option": 3,
    "rueckmeldung": "kv bleibt bei 6,50 € je Tasche."
   }
  ],
  "erklaerung": "Fixkostendegression: 2.400 € verteilt auf 100 Taschen sind 24 € je Tasche, auf 600 Taschen nur 4 €.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-U-Z4",
  "station": 1,
  "kann": [
   "K4"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. 300 Taschen sind geplant. Um wie viel € steigen die Gesamtkosten, wenn eine 301. Tasche dazukommt?",
  "antwort": {
   "wert": 6.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Grenzkosten = K(301) − K(300)",
   "Was ändert sich durch eine Tasche mehr – die Fixkosten oder nur kv?"
  ],
  "fehler": [
   {
    "wert": 14.5,
    "rueckmeldung": "Das sind die Stückkosten k. Für eine zusätzliche Tasche fallen aber keine zusätzlichen Fixkosten an."
   },
   {
    "wert": 8.0,
    "rueckmeldung": "Das ist kf. Die Fixkosten steigen durch eine Tasche mehr nicht."
   }
  ],
  "erklaerung": "Eine Tasche mehr kostet nur kv = 6,50 €. Bei linearen Kosten sind die Grenzkosten gleich kv.",
  "nachlesen": "Skript 1.3 Grenzkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-U-Z5",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie hat die Kosten der Siebdrucklinie notiert: Bei 800 Beuteln waren es 3.540 €, bei 1.200 Beuteln 4.660 €. Wie hoch ist kv je Beutel?",
  "antwort": {
   "wert": 2.8,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kv = Kostenänderung ÷ Mengenänderung"
  ],
  "fehler": [
   {
    "wert": 4.425,
    "rueckmeldung": "Du hast die Gesamtkosten durch die Menge geteilt. Darin stecken aber auch die Fixkosten. Nimm die Differenz."
   },
   {
    "wert": 3.8833333333333333,
    "rueckmeldung": "Du hast die Gesamtkosten durch die Menge geteilt. Darin stecken aber auch die Fixkosten. Nimm die Differenz."
   },
   {
    "wert": 1120.0,
    "rueckmeldung": "Das ist die Kostenänderung für 400 Beutel. Teile noch durch 400."
   }
  ],
  "erklaerung": "(4.660 € − 3.540 €) ÷ (1.200 − 800) = 2,80 € je Beutel. Kf = 3.540 € − 2,80 € · 800 = 1.300 € (Leasing).",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-A1",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet rechnet für die Caps nur mit den Kosten der Stickmaschine: Leasing 1.100 € im Monat (fix), kv = 6,30 €. Wie hoch sind die Kosten K für 250 Caps?",
  "antwort": {
   "wert": 2675.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "K(x) = Kf + kv · x"
  ],
  "fehler": [
   {
    "wert": 1575.0,
    "rueckmeldung": "Das sind nur die variablen Kosten. Das Leasing kommt dazu."
   },
   {
    "wert": 6250.0,
    "rueckmeldung": "Das ist der Umsatz."
   },
   {
    "wert": 1350.0,
    "rueckmeldung": "Rechne kv · x, nicht nur x."
   }
  ],
  "erklaerung": "K(250) = 1.100 € + 6,30 € · 250 = 2.675 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-A2",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Testmonate für die Bauchtasche: Im Oktober 400 Stück und 5.000 € Kosten, im November 700 Stück und 6.950 € Kosten. Wie hoch sind die Fixkosten Kf im Monat?",
  "antwort": {
   "wert": 2400.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst kv: Kostenänderung ÷ Mengenänderung.",
   "Dann Kf = K − kv · x für einen der Monate."
  ],
  "fehler": [
   {
    "wert": 6.5,
    "rueckmeldung": "Das ist kv. Jetzt fehlt noch der zweite Schritt: Kf = K − kv · x."
   },
   {
    "wert": 5000.0,
    "rueckmeldung": "Das sind die Gesamtkosten im Oktober. Ziehe die variablen Kosten ab."
   },
   {
    "wert": 12.5,
    "rueckmeldung": "Das sind die Stückkosten im Oktober. Gefragt sind die Fixkosten."
   }
  ],
  "erklaerung": "kv = 1.950 € ÷ 300 = 6,50 €. Kf = 5.000 € − 6,50 € · 400 = 2.400 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-A3",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind die Stückkosten k bei 200 Taschen?",
  "antwort": {
   "wert": 18.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "k = kf + kv"
  ],
  "fehler": [
   {
    "wert": 12.0,
    "rueckmeldung": "Das ist nur kf. kv fehlt."
   },
   {
    "wert": 6.5,
    "rueckmeldung": "Das ist nur kv. kf fehlt."
   },
   {
    "wert": 3700.0,
    "rueckmeldung": "Das sind die Gesamtkosten. Teile durch 200."
   }
  ],
  "erklaerung": "k = 2.400 € ÷ 200 + 6,50 € = 12,00 € + 6,50 € = 18,50 €.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-A4",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Wenn wir doppelt so viele Bauchtaschen verkaufen, halbieren sich die Stückkosten.“ Stimmt das?",
  "optionen": [
   "Ja, weil sich alle Kosten auf doppelt so viele Taschen verteilen.",
   "Nein. Nur kf halbiert sich, kv bleibt gleich. k sinkt also um weniger als die Hälfte.",
   "Nein, die Stückkosten bleiben gleich.",
   "Ja, weil die Fixkosten insgesamt halb so hoch werden."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Teile k in kf und kv auf."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Nur die Fixkosten verteilen sich um. kv fällt bei jeder Tasche neu an und bleibt bei 6,50 €."
   },
   {
    "option": 2,
    "rueckmeldung": "k sinkt schon – aber nur, weil kf kleiner wird."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Fixkosten insgesamt bleiben bei 2.400 €."
   }
  ],
  "erklaerung": "Beispiel: 300 Taschen 14,50 €, 600 Taschen 10,50 €. kf halbiert sich (8 € → 4 €), kv bleibt.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-A5",
  "station": 1,
  "kann": [
   "K4"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Um wie viel € steigen die Gesamtkosten, wenn DRUCKREIF statt 300 nun 400 Taschen herstellt?",
  "antwort": {
   "wert": 650.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Für jede zusätzliche Tasche fallen nur die Grenzkosten an."
  ],
  "fehler": [
   {
    "wert": 1450.0,
    "rueckmeldung": "Du hast mit den Stückkosten k gerechnet. Die Fixkosten steigen aber nicht mit."
   },
   {
    "wert": 5000.0,
    "rueckmeldung": "Das sind die Gesamtkosten bei 400 Taschen. Gefragt ist der Anstieg."
   },
   {
    "wert": 1250.0,
    "rueckmeldung": "Du hast mit den Stückkosten k gerechnet. Die Fixkosten steigen aber nicht mit."
   }
  ],
  "erklaerung": "100 Taschen · 6,50 € Grenzkosten = 650 €.",
  "nachlesen": "Skript 1.3 Grenzkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-B1",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie rechnet für die Stoffbeutel nur mit der Siebdrucklinie: Leasing 1.300 € im Monat (fix), kv = 2,80 €. Wie hoch sind die Kosten für 1.000 Beutel?",
  "antwort": {
   "wert": 4100.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "K(x) = Kf + kv · x"
  ],
  "fehler": [
   {
    "wert": 2800.0,
    "rueckmeldung": "Das sind nur die variablen Kosten. Das Leasing kommt dazu."
   },
   {
    "wert": 12000.0,
    "rueckmeldung": "Das ist der Umsatz."
   },
   {
    "wert": 2300.0,
    "rueckmeldung": "Rechne kv · x, nicht nur x."
   }
  ],
  "erklaerung": "K(1.000) = 1.300 € + 2,80 € · 1.000 = 4.100 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-B2",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Jana vergleicht zwei Monate: 250 Bauchtaschen kosteten 4.025 €, 500 Bauchtaschen 5.650 €. Wie hoch ist kv je Tasche?",
  "antwort": {
   "wert": 6.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kv = Kostenänderung ÷ Mengenänderung"
  ],
  "fehler": [
   {
    "wert": 16.1,
    "rueckmeldung": "Das sind die Stückkosten im ersten Monat. Darin stecken auch Fixkosten. Nimm die Differenz."
   },
   {
    "wert": 11.3,
    "rueckmeldung": "Das sind die Stückkosten im zweiten Monat. Darin stecken auch Fixkosten. Nimm die Differenz."
   },
   {
    "wert": 1625.0,
    "rueckmeldung": "Das ist die Kostenänderung für 250 Taschen. Teile noch durch 250."
   }
  ],
  "erklaerung": "(5.650 € − 4.025 €) ÷ 250 = 6,50 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-B3",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind die fixen Kosten je Tasche (kf) bei 400 Taschen?",
  "antwort": {
   "wert": 6.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kf = Kf ÷ x"
  ],
  "fehler": [
   {
    "wert": 12.5,
    "rueckmeldung": "Das sind die gesamten Stückkosten k. Gefragt ist nur kf."
   },
   {
    "wert": 2400.0,
    "rueckmeldung": "Das sind die Fixkosten insgesamt."
   }
  ],
  "erklaerung": "kf = 2.400 € ÷ 400 = 6,00 €.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-B4",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Was passiert mit kv und kf, wenn DRUCKREIF mehr Bauchtaschen herstellt?",
  "optionen": [
   "kv bleibt gleich, kf sinkt.",
   "kv sinkt, kf bleibt gleich.",
   "Beide sinken.",
   "Beide bleiben gleich."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "kv fällt bei jeder Tasche gleich an. Kf wird verteilt."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Umgekehrt: kv bleibt gleich, kf sinkt."
   },
   {
    "option": 2,
    "rueckmeldung": "kv bleibt bei 6,50 € – nur kf sinkt."
   },
   {
    "option": 3,
    "rueckmeldung": "kf sinkt, weil sich die 2.400 € auf mehr Taschen verteilen."
   }
  ],
  "erklaerung": "kv bleibt 6,50 €. kf sinkt, weil sich die Fixkosten auf mehr Taschen verteilen (Fixkostendegression).",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-C-B5",
  "station": 1,
  "kann": [
   "K4"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet: „Wir sticken 400 Caps im Monat. Was kostet uns die 401. Cap zusätzlich?“ (Leasing Stickmaschine 1.100 €, kv = 6,30 €)",
  "antwort": {
   "wert": 6.3,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Was ändert sich durch eine Cap mehr?"
  ],
  "fehler": [
   {
    "wert": 9.05,
    "rueckmeldung": "Das sind die Stückkosten k. Die Fixkosten steigen durch eine Cap mehr nicht."
   },
   {
    "wert": 25.0,
    "rueckmeldung": "Das ist der Verkaufspreis."
   },
   {
    "wert": 2.75,
    "rueckmeldung": "Das ist kf. Die Fixkosten steigen nicht."
   }
  ],
  "erklaerung": "Die Grenzkosten sind gleich kv = 6,30 €.",
  "nachlesen": "Skript 1.3 Grenzkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K2-1",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind die Gesamtkosten für 150 Taschen?",
  "antwort": {
   "wert": 3375.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "K(x) = Kf + kv · x"
  ],
  "fehler": [
   {
    "wert": 975.0,
    "rueckmeldung": "Das sind nur die variablen Kosten. Kf fehlt."
   },
   {
    "wert": 2700.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "K(150) = 2.400 € + 6,50 € · 150 = 3.375 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K2-2",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bei 300 Bauchtaschen kostet die Produktion 4.350 €, bei 450 Taschen 5.325 €. Wie hoch sind die Fixkosten Kf?",
  "antwort": {
   "wert": 2400.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst kv aus der Differenz, dann Kf = K − kv · x."
  ],
  "fehler": [
   {
    "wert": 6.5,
    "rueckmeldung": "Das ist kv. Jetzt noch Kf = K − kv · x."
   },
   {
    "wert": 4350.0,
    "rueckmeldung": "Das sind die Gesamtkosten bei 300 Taschen."
   },
   {
    "wert": 14.5,
    "rueckmeldung": "Das sind die Stückkosten."
   }
  ],
  "erklaerung": "kv = 975 € ÷ 150 = 6,50 €; Kf = 4.350 € − 6,50 € · 300 = 2.400 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K2-3",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Eine Gießerei stellt Pumpengehäuse her. Bei 2.000 Stück betragen die Gesamtkosten 34.000 €, bei 3.500 Stück 46.000 €. Bestimme die Fixkosten Kf der Kostenfunktion.",
  "antwort": {
   "wert": 18000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kv = (46.000 − 34.000) ÷ (3.500 − 2.000)",
   "Kf = K(2.000) − kv · 2.000"
  ],
  "fehler": [
   {
    "wert": 8.0,
    "rueckmeldung": "Das ist kv. Jetzt noch Kf berechnen."
   },
   {
    "wert": 34000.0,
    "rueckmeldung": "Das sind die Gesamtkosten bei 2.000 Stück."
   },
   {
    "wert": 17.0,
    "rueckmeldung": "Das sind die Stückkosten bei 2.000 Stück."
   }
  ],
  "erklaerung": "kv = 12.000 € ÷ 1.500 = 8 €; Kf = 34.000 € − 8 € · 2.000 = 18.000 €. K(x) = 18.000 + 8x.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K3-1",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch ist kf bei 100 Taschen?",
  "antwort": {
   "wert": 24.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kf = Kf ÷ x"
  ],
  "fehler": [
   {
    "wert": 30.5,
    "rueckmeldung": "Das ist k. Gefragt ist nur kf."
   },
   {
    "wert": 2400.0,
    "rueckmeldung": "Das sind die Fixkosten insgesamt."
   }
  ],
  "erklaerung": "kf = 2.400 € ÷ 100 = 24 €.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K3-2",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind die Stückkosten k bei 400 Taschen?",
  "antwort": {
   "wert": 12.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "k = kf + kv"
  ],
  "fehler": [
   {
    "wert": 6.0,
    "rueckmeldung": "Das ist nur kf."
   },
   {
    "wert": 6.5,
    "rueckmeldung": "Das ist nur kv."
   },
   {
    "wert": 5000.0,
    "rueckmeldung": "Das sind die Gesamtkosten."
   }
  ],
  "erklaerung": "k = 6,00 € + 6,50 € = 12,50 €.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K3-3",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Fall für die Bank: Ein Ziegelwerk hat sehr hohe Fixkosten und niedrige kv. Was passiert mit den Stückkosten k, wenn die Menge immer weiter steigt?",
  "optionen": [
   "k sinkt immer weiter und nähert sich kv an.",
   "k sinkt bis auf 0 €.",
   "k bleibt gleich.",
   "k sinkt bis zu einer Grenze und steigt dann wieder, weil die Fixkosten wachsen."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "k = Kf ÷ x + kv. Was passiert mit Kf ÷ x, wenn x sehr groß wird?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "kv fällt bei jedem Stück an. k kann also nie unter kv sinken."
   },
   {
    "option": 2,
    "rueckmeldung": "kf sinkt mit steigender Menge, also sinkt auch k."
   },
   {
    "option": 3,
    "rueckmeldung": "Bei linearen Kosten bleiben die Fixkosten bis zur Kapazitätsgrenze gleich. k sinkt deshalb bis dahin immer weiter."
   }
  ],
  "erklaerung": "kf wird immer kleiner, kv bleibt. k nähert sich also kv an (Fixkostendegression). Gerade bei hohen Fixkosten lohnt sich eine hohe Auslastung.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K4-1",
  "station": 1,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bauchtasche: Kf = 2.400 € im Monat, kv = 6,50 €. Wie hoch sind die Grenzkosten bei 250 Taschen?",
  "antwort": {
   "wert": 6.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Was kostet eine Tasche mehr?"
  ],
  "fehler": [
   {
    "wert": 16.1,
    "rueckmeldung": "Das sind die Stückkosten k. Für eine Tasche mehr fallen keine zusätzlichen Fixkosten an."
   },
   {
    "wert": 9.6,
    "rueckmeldung": "Das ist kf."
   }
  ],
  "erklaerung": "Bei linearen Kosten sind die Grenzkosten immer gleich kv = 6,50 €.",
  "nachlesen": "Skript 1.3 Grenzkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K4-2",
  "station": 1,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Die Grenzkosten sagen uns doch, was eine Tasche im Durchschnitt kostet, oder?“ Was stimmt?",
  "optionen": [
   "Ja, Grenzkosten und Stückkosten sind dasselbe.",
   "Nein. Die Grenzkosten sind die Fixkosten je Stück.",
   "Nein. Die Grenzkosten sind der niedrigste mögliche Verkaufspreis auf Dauer.",
   "Nein. Die Grenzkosten zeigen, um wie viel die Gesamtkosten durch ein zusätzliches Stück steigen."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Grenze heißt: ein Stück mehr."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Stückkosten (Durchschnitt) enthalten auch kf. Die Grenzkosten nicht."
   },
   {
    "option": 1,
    "rueckmeldung": "kf ist ein Teil der Stückkosten, nicht die Grenzkosten."
   },
   {
    "option": 2,
    "rueckmeldung": "Auf Dauer muss der Preis die Selbstkosten decken. Die Grenzkosten sind nur die kurzfristige Untergrenze."
   }
  ],
  "erklaerung": "Grenzkosten = Kostenzuwachs durch ein zusätzliches Stück. Bei linearen Kosten ist das kv.",
  "nachlesen": "Skript 1.3 Grenzkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-W-K4-3",
  "station": 1,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Eine Druckerei produziert bis 5.000 Stück mit kv = 4,00 €. Darüber hinaus wird in Überstunden gearbeitet, dann liegen die variablen Kosten bei 5,20 € je Stück. Wie hoch sind die Grenzkosten des 5.001. Stücks?",
  "antwort": {
   "wert": 5.2,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Ab welcher Menge gelten die höheren kv?"
  ],
  "fehler": [
   {
    "wert": 4.0,
    "rueckmeldung": "Bis 5.000 Stück stimmt das. Das 5.001. Stück wird aber in Überstunden hergestellt."
   },
   {
    "wert": 1.2,
    "rueckmeldung": "Das ist nur der Zuschlag. Die Grenzkosten umfassen die gesamten kv."
   }
  ],
  "erklaerung": "Ab dem 5.001. Stück gilt der höhere Satz: 5,20 €. Die Grenzkosten machen hier einen Sprung (Grenzkostentreppe).",
  "nachlesen": "Skript 1.3 Grenzkosten",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-V-1-T1",
  "station": 1,
  "kann": [
   "K2"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Fahrradwerk: Fixkosten 84.000 € im Monat, kv = 120 € je Rahmen. Wie hoch sind die Gesamtkosten bei 1.200 Rahmen?",
  "antwort": {
   "wert": 228000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "K(x) = Kf + kv · x"
  ],
  "fehler": [
   {
    "wert": 144000.0,
    "rueckmeldung": "Das sind nur die variablen Kosten. Kf kommt dazu."
   },
   {
    "wert": 85200.0,
    "rueckmeldung": "Rechne kv · x."
   }
  ],
  "erklaerung": "K(1.200) = 84.000 € + 120 € · 1.200 = 228.000 €.",
  "nachlesen": "Skript 1.1 Die Kostenfunktion K(x)",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-V-1-T2",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Fahrradwerk weiter: K(1.200) = 228.000 €. Wie hoch sind die Stückkosten k?",
  "antwort": {
   "wert": 190.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "k = K ÷ x"
  ],
  "fehler": [
   {
    "wert": 120.0,
    "rueckmeldung": "Das ist nur kv."
   },
   {
    "wert": 70.0,
    "rueckmeldung": "Das ist nur kf."
   }
  ],
  "erklaerung": "k = 228.000 € ÷ 1.200 = 190 € (kf 70 € + kv 120 €).",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S1-V-1-T3",
  "station": 1,
  "kann": [
   "K3"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Fahrradwerk weiter: Bei 1.200 Rahmen liegen die Stückkosten bei 190 €. Um wie viel € sinken die Stückkosten, wenn 1.400 Rahmen hergestellt werden?",
  "antwort": {
   "wert": 10.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Berechne k bei 1.400 und vergleiche.",
   "Nur kf ändert sich."
  ],
  "fehler": [
   {
    "wert": 180.0,
    "rueckmeldung": "Das sind die neuen Stückkosten. Gefragt ist, um wie viel sie sinken."
   },
   {
    "wert": 120.0,
    "rueckmeldung": "kv ändert sich nicht."
   }
  ],
  "erklaerung": "k(1.400) = 60 € + 120 € = 180 €. Die Stückkosten sinken um 10 €, nur weil kf von 70 € auf 60 € fällt.",
  "nachlesen": "Skript 1.2 Stückkosten und Fixkostendegression",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-U-Z1",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Fangen wir beim T-Shirt an: T-Shirt Print (p = 22,00 €, kv = 7,00 €). Wie hoch ist der Stückdeckungsbeitrag db?",
  "antwort": {
   "wert": 15.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv"
  ],
  "fehler": [
   {
    "wert": 22.0,
    "rueckmeldung": "Das ist der Preis. Davon gehen noch die variablen Kosten ab."
   },
   {
    "wert": 7.0,
    "rueckmeldung": "Das sind die variablen Kosten. Gefragt ist p − kv."
   },
   {
    "wert": 29.0,
    "rueckmeldung": "Abziehen, nicht addieren: db = p − kv."
   }
  ],
  "erklaerung": "db = 22,00 € − 7,00 € = 15,00 €. Jedes T-Shirt trägt 15 € zur Deckung der Fixkosten bei.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-U-Z2",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im Normalmonat verkauft DRUCKREIF 600 T-Shirts mit db = 15,00 €. Wie hoch ist der Deckungsbeitrag DB der T-Shirts?",
  "antwort": {
   "wert": 9000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = db · x"
  ],
  "fehler": [
   {
    "wert": 13200.0,
    "rueckmeldung": "Das ist der Umsatz. Jana fragt aber: Was bleibt übrig?"
   },
   {
    "wert": 15.0,
    "rueckmeldung": "Das ist db für ein Shirt. Multipliziere mit der Menge."
   }
  ],
  "erklaerung": "DB = 15 € · 600 = 9.000 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-U-Z3",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet möchte wissen, was eine Cap bringt: Cap Stick (p = 25,00 €, kv = 6,30 €). Wie hoch ist db?",
  "antwort": {
   "wert": 18.7,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv"
  ],
  "fehler": [
   {
    "wert": 25.0,
    "rueckmeldung": "Das ist der Preis. kv muss noch abgezogen werden."
   },
   {
    "wert": 6.3,
    "rueckmeldung": "Das ist kv. Gefragt ist p − kv."
   }
  ],
  "erklaerung": "db = 25,00 € − 6,30 € = 18,70 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-U-A1",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Lina hat „Monatsergebnis 54.600 €“ an das Monatsboard geschrieben. Was ist diese Zahl wirklich?",
  "optionen": [
   "das Betriebsergebnis",
   "der Deckungsbeitrag",
   "der Umsatz",
   "die Fixkosten"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Wie entstehen 54.600 €? Rechne p · x für alle Produkte."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Vom Betriebsergebnis sind 54.600 € weit entfernt: Davon gehen noch alle Kosten ab."
   },
   {
    "option": 1,
    "rueckmeldung": "Für den DB müssten erst die variablen Kosten abgezogen werden."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Fixkosten liegen bei 26.900 €."
   }
  ],
  "erklaerung": "54.600 € ist der Umsatz: Summe aus Preis mal Menge aller Produkte. Erst nach Abzug aller Kosten zeigt sich das Ergebnis.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-U-Z4",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Rechne mit dem DB-Schema: Umsatz 54.600 €, variable Kosten 17.860 €, Fixkosten 26.900 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 9840.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Umsatz − variable Kosten = DB",
   "DB − Fixkosten = Betriebsergebnis"
  ],
  "fehler": [
   {
    "wert": 54600.0,
    "rueckmeldung": "Das ist der Umsatz. Umsatz ist nicht Ergebnis."
   },
   {
    "wert": 36740.0,
    "rueckmeldung": "Das ist der DB. Die Fixkosten müssen noch abgezogen werden."
   },
   {
    "wert": 27700.0,
    "rueckmeldung": "Die variablen Kosten fehlen noch."
   }
  ],
  "erklaerung": "54.600 € − 17.860 € = 36.740 € DB; 36.740 € − 26.900 € = 9.840 € Betriebsergebnis.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-U-Z5",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina will die T-Shirts für 20,00 € statt 22,00 € anbieten, der Absatz bleibt bei 600. Bisher liegt das Betriebsergebnis bei 9.840 €. Wie hoch ist es danach?",
  "antwort": {
   "wert": 8640.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie verändert sich db je Shirt? Und der DB aller Shirts?",
   "Die Fixkosten bleiben gleich."
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "Das ist das bisherige Ergebnis. Der Preis sinkt aber um 2 € je Shirt."
   },
   {
    "wert": 1200.0,
    "rueckmeldung": "Das ist nur der Rückgang. Gefragt ist das neue Ergebnis."
   },
   {
    "wert": 7800.0,
    "rueckmeldung": "Das ist der neue DB der T-Shirts. Gefragt ist das Betriebsergebnis von DRUCKREIF."
   }
  ],
  "erklaerung": "Neuer db = 13 €, DB T-Shirts 7.800 € statt 9.000 €. Ergebnis: 9.840 € − 1.200 € = 8.640 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-A1",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Hoodie Stick (p = 55,00 €, kv = 16,50 €). Wie hoch ist db?",
  "antwort": {
   "wert": 38.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv"
  ],
  "fehler": [
   {
    "wert": 55.0,
    "rueckmeldung": "Das ist der Preis."
   },
   {
    "wert": 16.5,
    "rueckmeldung": "Das ist kv."
   }
  ],
  "erklaerung": "db = 55,00 € − 16,50 € = 38,50 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-A2",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie hat 800 Stoffbeutel bedruckt, Stoffbeutel (p = 12,00 €, kv = 2,80 €). Wie hoch ist der DB der Stoffbeutel?",
  "antwort": {
   "wert": 7360.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = (p − kv) · x"
  ],
  "fehler": [
   {
    "wert": 9600.0,
    "rueckmeldung": "Das ist der Umsatz. Jana fragt aber: Was bleibt übrig?"
   },
   {
    "wert": 2240.0,
    "rueckmeldung": "Das sind die variablen Kosten."
   },
   {
    "wert": 9.2,
    "rueckmeldung": "Das ist db. Multipliziere mit der Menge."
   }
  ],
  "erklaerung": "DB = 9,20 € · 800 = 7.360 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-A3",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Das Monatsboard zeigt: Umsatz 54.600 €, DB 36.740 €, Fixkosten 26.900 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 9840.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Betriebsergebnis = DB − Fixkosten"
  ],
  "fehler": [
   {
    "wert": 27700.0,
    "rueckmeldung": "Vom Umsatz kannst du die Fixkosten nicht direkt abziehen – erst die variablen Kosten. Nimm den DB."
   },
   {
    "wert": 36740.0,
    "rueckmeldung": "Das ist der DB. Die Fixkosten fehlen."
   }
  ],
  "erklaerung": "36.740 € − 26.900 € = 9.840 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-A4",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "In welcher Reihenfolge rechnet das DB-Schema?",
  "optionen": [
   "Umsatz − Fixkosten = DB; DB − variable Kosten = Betriebsergebnis",
   "Umsatz − variable Kosten = DB; DB − Fixkosten = Betriebsergebnis",
   "Umsatz − alle Kosten = DB; DB = Betriebsergebnis",
   "DB − Umsatz = Fixkosten"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Was steckt im Wort Deckungsbeitrag? Was soll gedeckt werden?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Fix und variabel sind vertauscht. Der DB deckt die Fixkosten."
   },
   {
    "option": 2,
    "rueckmeldung": "DB und Betriebsergebnis sind nicht dasselbe – dazwischen liegen die Fixkosten."
   },
   {
    "option": 3,
    "rueckmeldung": "Das ergibt keinen Sinn: Der DB entsteht aus dem Umsatz."
   }
  ],
  "erklaerung": "Erst variable Kosten abziehen (DB), dann die Fixkosten (Betriebsergebnis).",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-A5",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Januar ist schwach: Nur 400 statt 600 T-Shirts (db 15,00 €) und 200 statt 300 Hoodies Print (db 27,50 €). Alles andere wie im Normalmonat (DB 36.740 €, Kf 26.900 €). Wie hoch ist das Betriebsergebnis im Januar?",
  "antwort": {
   "wert": 4090.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie viel DB fehlt bei T-Shirts und Hoodies?",
   "Die Fixkosten bleiben gleich."
  ],
  "fehler": [
   {
    "wert": 30990.0,
    "rueckmeldung": "Das ist der DB im Januar. Die Fixkosten fehlen noch."
   },
   {
    "wert": 9840.0,
    "rueckmeldung": "Das ist der Normalmonat. Im Januar fehlen T-Shirts und Hoodies."
   },
   {
    "wert": 940.0,
    "rueckmeldung": "Du hast mit den Preisen gerechnet. Es fehlt aber nur der db, denn die variablen Kosten fallen ja auch weg."
   }
  ],
  "erklaerung": "Es fehlen 200 · 15 € + 100 · 27,50 € = 5.750 € DB. 9.840 € − 5.750 € = 4.090 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-B1",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Vereinsshirt (p = 9,50 €, kv = 5,30 €). Wie hoch ist db?",
  "antwort": {
   "wert": 4.2,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv"
  ],
  "fehler": [
   {
    "wert": 9.5,
    "rueckmeldung": "Das ist der Preis."
   },
   {
    "wert": 5.3,
    "rueckmeldung": "Das ist kv."
   }
  ],
  "erklaerung": "db = 9,50 € − 5,30 € = 4,20 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-B2",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie hat 300 Hoodies Print gedruckt, Hoodie Print (p = 45,00 €, kv = 17,50 €). Wie hoch ist der DB der Hoodies Print?",
  "antwort": {
   "wert": 8250.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = (p − kv) · x"
  ],
  "fehler": [
   {
    "wert": 13500.0,
    "rueckmeldung": "Das ist der Umsatz. Jana fragt aber: Was bleibt übrig?"
   },
   {
    "wert": 5250.0,
    "rueckmeldung": "Das sind die variablen Kosten."
   }
  ],
  "erklaerung": "DB = 27,50 € · 300 = 8.250 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-B3",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Dezember: Umsatz 61.000 €, variable Kosten 19.900 €, Fixkosten 26.900 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 14200.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst DB, dann Betriebsergebnis."
  ],
  "fehler": [
   {
    "wert": 41100.0,
    "rueckmeldung": "Das ist der DB. Die Fixkosten fehlen."
   },
   {
    "wert": 34100.0,
    "rueckmeldung": "Die variablen Kosten fehlen."
   },
   {
    "wert": 61000.0,
    "rueckmeldung": "Das ist der Umsatz, nicht das Ergebnis."
   }
  ],
  "erklaerung": "61.000 € − 19.900 € = 41.100 € DB; − 26.900 € = 14.200 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-B4",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Der Hoodie Stick hat einen positiven DB von 5.775 €. Also machen wir mit dem Hoodie Stick Gewinn.“ Stimmt das?",
  "optionen": [
   "Ja, ein positiver DB ist Gewinn.",
   "Nein, der DB ist der Umsatz des Produkts.",
   "Ja, aber nur, wenn alle Produkte einen positiven DB haben.",
   "Nein, der DB muss erst noch die Fixkosten decken. Ob Gewinn bleibt, zeigt erst das Betriebsergebnis."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Wofür ist der Deckungsbeitrag da?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der DB ist ein Beitrag zur Deckung der Fixkosten – noch kein Gewinn."
   },
   {
    "option": 1,
    "rueckmeldung": "Der Umsatz wäre 55 € · 150 = 8.250 €. Der DB ist kleiner."
   },
   {
    "option": 2,
    "rueckmeldung": "Auch wenn alle DB positiv sind, kann die Summe unter den Fixkosten liegen."
   }
  ],
  "erklaerung": "Der DB trägt zur Deckung der Fixkosten bei. Gewinn entsteht erst, wenn die Summe aller DB größer als die Fixkosten ist.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-C-B5",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina erhöht den Cap-Preis auf 27,00 €. Dafür sinkt der Absatz von 250 auf 220 Caps (kv 6,30 €). Bisher: Betriebsergebnis 9.840 €. Wie hoch ist es jetzt?",
  "antwort": {
   "wert": 9719.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Berechne den neuen DB der Caps und vergleiche mit dem alten (4.675 €)."
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "Das ist das alte Ergebnis."
   },
   {
    "wert": 4554.0,
    "rueckmeldung": "Das ist der neue DB der Caps. Gefragt ist das Betriebsergebnis."
   },
   {
    "wert": 10280.0,
    "rueckmeldung": "Du hast nur den höheren Preis gerechnet. Es werden aber auch 30 Caps weniger verkauft."
   }
  ],
  "erklaerung": "Neuer DB Caps: 20,70 € · 220 = 4.554 € (statt 4.675 €). Ergebnis: 9.840 € − 121 € = 9.719 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-W-K5-1",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Stoffbeutel (p = 12,00 €, kv = 2,80 €). Wie hoch ist db?",
  "antwort": {
   "wert": 9.2,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv"
  ],
  "fehler": [
   {
    "wert": 12.0,
    "rueckmeldung": "Das ist der Preis."
   },
   {
    "wert": 2.8,
    "rueckmeldung": "Das ist kv."
   }
  ],
  "erklaerung": "db = 12,00 € − 2,80 € = 9,20 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-W-K5-2",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet hat 150 Hoodies Stick gestickt, Hoodie Stick (p = 55,00 €, kv = 16,50 €). Wie hoch ist der DB?",
  "antwort": {
   "wert": 5775.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = db · x"
  ],
  "fehler": [
   {
    "wert": 8250.0,
    "rueckmeldung": "Das ist der Umsatz. Jana fragt aber: Was bleibt übrig?"
   },
   {
    "wert": 38.5,
    "rueckmeldung": "Das ist db. Mal Menge."
   }
  ],
  "erklaerung": "DB = 38,50 € · 150 = 5.775 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-W-K5-3",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Ein Hersteller von Gartenstühlen erzielt mit 2.500 Stühlen einen DB von 45.000 €. kv = 32 €. Zu welchem Preis verkauft er die Stühle?",
  "antwort": {
   "wert": 50.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst db = DB ÷ x.",
   "Dann p = db + kv."
  ],
  "fehler": [
   {
    "wert": 18.0,
    "rueckmeldung": "Das ist db. Der Preis ist db + kv."
   },
   {
    "wert": -14.0,
    "rueckmeldung": "Du hast kv abgezogen. p = db + kv."
   }
  ],
  "erklaerung": "db = 45.000 € ÷ 2.500 = 18 €; p = 18 € + 32 € = 50 €.",
  "nachlesen": "Skript 2.1 Stückdeckungsbeitrag und Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-W-K6-1",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Februar: Umsatz 50.000 €, variable Kosten 16.000 €, Fixkosten 26.900 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 7100.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Umsatz − variable Kosten − Fixkosten"
  ],
  "fehler": [
   {
    "wert": 34000.0,
    "rueckmeldung": "Das ist der DB."
   },
   {
    "wert": 23100.0,
    "rueckmeldung": "Die variablen Kosten fehlen."
   },
   {
    "wert": 50000.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "50.000 € − 16.000 € − 26.900 € = 7.100 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-W-K6-2",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Warum zieht das DB-Schema die Fixkosten erst am Ende in einer Summe ab und verteilt sie nicht auf die Produkte?",
  "optionen": [
   "Weil die Fixkosten unabhängig davon anfallen, welches Produkt wie oft verkauft wird.",
   "Weil die Fixkosten unwichtig sind.",
   "Weil die Fixkosten schon im db enthalten sind.",
   "Weil das Finanzamt es so vorschreibt."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Verschwindet die Miete, wenn ein Produkt nicht mehr verkauft wird?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die Fixkosten sind 26.900 € – sehr wichtig! Sie werden nur nicht verteilt."
   },
   {
    "option": 2,
    "rueckmeldung": "db = p − kv enthält keine Fixkosten."
   },
   {
    "option": 3,
    "rueckmeldung": "Das DB-Schema ist ein Werkzeug der internen Planung, keine Vorschrift des Finanzamts."
   }
  ],
  "erklaerung": "Fixkosten lassen sich keinem Produkt verursachungsgerecht zuordnen. Jede Verteilung wäre willkürlich.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-W-K6-3",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Ein Kunststoffwerk stellt drei Produkte her. Eimer: p 6,00 €, kv 2,40 €, 20.000 Stück; Kanister: p 9,50 €, kv 4,70 €, 12.000 Stück; Wanne: p 14,00 €, kv 8,80 €, 5.000 Stück. Fixkosten 120.000 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 35600.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Berechne für jedes Produkt den DB.",
   "Addiere die DB und ziehe die Fixkosten ab."
  ],
  "fehler": [
   {
    "wert": 155600.0,
    "rueckmeldung": "Das ist die Summe der DB. Die Fixkosten fehlen."
   },
   {
    "wert": 184000.0,
    "rueckmeldung": "Vom Umsatz fehlen noch die variablen Kosten."
   },
   {
    "wert": 304000.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "DB: 72.000 € + 57.600 € + 26.000 € = 155.600 €; − 120.000 € = 35.600 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-V-1-T1",
  "station": 2,
  "kann": [
   "K5"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Elektrowerk. Monatszahlen – Steckdosenleiste: p 18,00 €, kv 11,00 €, 8.000 Stück; Verlängerungskabel: p 12,00 €, kv 7,50 €, 10.000 Stück; Kabeltrommel: p 45,00 €, kv 31,00 €, 2.000 Stück. Wie hoch ist der gesamte Deckungsbeitrag?",
  "antwort": {
   "wert": 129000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB je Produkt = (p − kv) · x"
  ],
  "fehler": [
   {
    "wert": 354000.0,
    "rueckmeldung": "Das ist der Umsatz."
   },
   {
    "wert": 25.5,
    "rueckmeldung": "Du hast nur die db addiert. Multipliziere jeden db mit seiner Menge."
   }
  ],
  "erklaerung": "56.000 € + 45.000 € + 28.000 € = 129.000 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-V-1-T2",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Elektrowerk weiter: Gesamt-DB 129.000 €, Fixkosten 95.000 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 34000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Betriebsergebnis = DB − Kf"
  ],
  "fehler": [
   {
    "wert": 129000.0,
    "rueckmeldung": "Das ist der DB."
   },
   {
    "wert": 259000.0,
    "rueckmeldung": "Vom Umsatz fehlen die variablen Kosten."
   }
  ],
  "erklaerung": "129.000 € − 95.000 € = 34.000 €.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S2-V-1-T3",
  "station": 2,
  "kann": [
   "K6"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Elektrowerk weiter: Der Vertrieb will die Kabeltrommel für 40,00 € statt 45,00 € verkaufen und erwartet 2.600 statt 2.000 Stück. Wie hoch wäre das Betriebsergebnis? (bisher 34.000 €)",
  "antwort": {
   "wert": 29400.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Neuer DB Kabeltrommel = (40 − 31) · 2.600",
   "Vergleiche mit dem alten DB von 28.000 €."
  ],
  "fehler": [
   {
    "wert": 34000.0,
    "rueckmeldung": "Das ist das alte Ergebnis."
   },
   {
    "wert": 42400.0,
    "rueckmeldung": "Du hast die Mehrmenge mit dem alten db gerechnet. Der db sinkt aber für alle Trommeln auf 9 €."
   },
   {
    "wert": 23400.0,
    "rueckmeldung": "Das ist nur der neue DB der Kabeltrommel."
   },
   {
    "wert": 48000.0,
    "rueckmeldung": "Du hast mit dem Umsatz gerechnet. Die variablen Kosten der Mehrmenge fehlen."
   }
  ],
  "erklaerung": "Neuer DB Kabeltrommel: 9 € · 2.600 = 23.400 € statt 28.000 €. Ergebnis: 34.000 € − 4.600 € = 29.400 €. Die Preissenkung lohnt sich nicht.",
  "nachlesen": "Skript 2.2 Das DB-Schema im Mehrproduktbetrieb",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-U-Z1",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Ab wie vielen Bauchtaschen im Monat macht DRUCKREIF damit keinen Verlust mehr (Gewinnschwelle)?",
  "antwort": {
   "wert": 209.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Gewinnschwelle = Kf ÷ db",
   "db = p − kv. Und dann: aufrunden!"
  ],
  "fehler": [
   {
    "wert": 208.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 208.7,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 134.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 370.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   }
  ],
  "erklaerung": "db = 11,50 €; 2.400 € ÷ 11,50 € = 208,7 → aufgerundet 209 Taschen. Probe: G(209) = +3,50 €, G(208) = −8 €.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-U-Z2",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Lina rechnet mit 300 Taschen im Monat. Wie hoch ist dann der Gewinn G(300)?",
  "antwort": {
   "wert": 1050.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "G(x) = db · x − Kf"
  ],
  "fehler": [
   {
    "wert": 5400.0,
    "rueckmeldung": "Das ist der Umsatz. Umsatz ist nicht Gewinn."
   },
   {
    "wert": 3450.0,
    "rueckmeldung": "Das ist der DB. Die Fixkosten von 2.400 € fehlen."
   },
   {
    "wert": 3000.0,
    "rueckmeldung": "Die variablen Kosten fehlen."
   }
  ],
  "erklaerung": "G(300) = 11,50 € · 300 − 2.400 € = 1.050 €.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-U-A1",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Welche Gewinnfunktion ist richtig?",
  "optionen": [
   "G(x) = 18x − 2.400",
   "G(x) = 11,5x − 2.400",
   "G(x) = 11,5x + 2.400",
   "G(x) = 18x − 6,5x"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "G(x) = E(x) − K(x) = p · x − (Kf + kv · x)"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Hier fehlen die variablen Kosten: 18 − 6,50 = 11,50 je Tasche."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Fixkosten werden abgezogen, nicht addiert."
   },
   {
    "option": 3,
    "rueckmeldung": "Hier fehlen die Fixkosten."
   }
  ],
  "erklaerung": "G(x) = 18x − (2.400 + 6,5x) = 11,5x − 2.400.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-U-A2",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina hat das Diagramm mit der Erlösgeraden E(x) und der Kostengeraden K(x) gezeichnet. Was zeigt der Schnittpunkt der beiden Geraden?",
  "optionen": [
   "das Gewinnmaximum",
   "die Kapazitätsgrenze",
   "die Gewinnschwelle",
   "die Fixkosten"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Was gilt, wenn E(x) = K(x)?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Bei linearen Geraden wächst der Gewinn rechts vom Schnittpunkt immer weiter. Das Maximum liegt an der Kapazitätsgrenze."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Kapazitätsgrenze ist eine senkrechte Linie, sie hängt nicht vom Schnittpunkt ab."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Fixkosten sieht man dort, wo K(x) die senkrechte Achse schneidet."
   }
  ],
  "erklaerung": "Im Schnittpunkt sind Erlöse und Kosten gleich: G = 0. Links davon Verlust, rechts davon Gewinn.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-U-A3",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina will die Bauchtasche für 20 € statt 18 € verkaufen. Was passiert im Diagramm?",
  "optionen": [
   "E(x) wird steiler, die Gewinnschwelle wandert nach links.",
   "K(x) wird steiler, die Gewinnschwelle wandert nach rechts.",
   "E(x) wird flacher, die Gewinnschwelle wandert nach rechts.",
   "K(x) verschiebt sich nach oben, die Gewinnschwelle bleibt gleich."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Der Preis ist die Steigung der Erlösgeraden."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die Kosten ändern sich nicht. Nur die Erlösgerade wird steiler."
   },
   {
    "option": 2,
    "rueckmeldung": "Ein höherer Preis macht E(x) steiler, nicht flacher."
   },
   {
    "option": 3,
    "rueckmeldung": "An den Kosten ändert sich nichts."
   }
  ],
  "erklaerung": "Höherer Preis → steilere Erlösgerade → Schnittpunkt früher → Gewinnschwelle bei 178 statt 209 Taschen.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-U-Z3",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina rechnet mit dem höheren Preis von 20,00 €. kv = 6,50 €, Kf = 2.400 €. Wo liegt jetzt die Gewinnschwelle?",
  "antwort": {
   "wert": 178.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Neuer db = 20 € − 6,50 €",
   "Aufrunden!"
  ],
  "fehler": [
   {
    "wert": 177.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 177.78,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 120.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 370.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   },
   {
    "wert": 209.0,
    "rueckmeldung": "Das ist die alte Gewinnschwelle. Mit dem neuen Preis steigt db."
   }
  ],
  "erklaerung": "db = 13,50 €; 2.400 € ÷ 13,50 € = 177,8 → 178 Taschen.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-A1",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie meldet: Der Rohling wird teurer, kv steigt auf 7,00 €. p = 18,00 €, Kf = 2.400 €. Wo liegt jetzt die Gewinnschwelle?",
  "antwort": {
   "wert": 219.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Neuer db = p − kv",
   "Aufrunden!"
  ],
  "fehler": [
   {
    "wert": 218.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 218.18,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 134.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 343.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   },
   {
    "wert": 209.0,
    "rueckmeldung": "Das ist die alte Gewinnschwelle."
   }
  ],
  "erklaerung": "db = 11 €; 2.400 € ÷ 11 € = 218,2 → 219 Taschen.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-A2",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Wie hoch ist der Gewinn bei 250 Taschen?",
  "antwort": {
   "wert": 475.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "G(x) = db · x − Kf"
  ],
  "fehler": [
   {
    "wert": 4500.0,
    "rueckmeldung": "Das ist der Umsatz."
   },
   {
    "wert": 2875.0,
    "rueckmeldung": "Das ist der DB. Kf fehlt."
   }
  ],
  "erklaerung": "11,50 € · 250 − 2.400 € = 475 €.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-A3",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Im Diagramm liegt bei 150 Taschen die Kostengerade K(x) über der Erlösgeraden E(x). Was bedeutet das?",
  "optionen": [
   "DRUCKREIF macht bei 150 Taschen Gewinn.",
   "DRUCKREIF macht bei 150 Taschen Verlust.",
   "150 Taschen sind die Gewinnschwelle.",
   "Bei 150 Taschen ist die Kapazität erreicht."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Was ist größer – Erlöse oder Kosten?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Wenn die Kosten höher sind als die Erlöse, entsteht Verlust."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Gewinnschwelle liegt dort, wo sich die Geraden schneiden (209)."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Kapazität (2.400 Taschen) liegt viel weiter rechts."
   }
  ],
  "erklaerung": "K(x) > E(x) heißt Verlustzone. Bei 150 Taschen: G = 11,50 · 150 − 2.400 = −675 €.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-A4",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Die Miete für den Siebdruckraum steigt, die zusätzlichen Fixkosten der Bauchtasche werden höher. Was passiert im Diagramm?",
  "optionen": [
   "K(x) wird steiler, die Gewinnschwelle wandert nach links.",
   "E(x) verschiebt sich nach unten.",
   "K(x) verschiebt sich parallel nach oben, die Gewinnschwelle wandert nach rechts.",
   "K(x) verschiebt sich nach unten, die Gewinnschwelle wandert nach links."
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Die Fixkosten sind der Startpunkt von K(x) auf der senkrechten Achse."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Steigung von K(x) ist kv – die ändert sich nicht."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Erlöse ändern sich nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Höhere Fixkosten schieben K(x) nach oben."
   }
  ],
  "erklaerung": "Höhere Kf → K(x) beginnt weiter oben, gleiche Steigung → Schnittpunkt weiter rechts.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-A5",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina möchte mit der Bauchtasche 1.000 € Gewinn im Monat machen. Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Wie viele Taschen muss DRUCKREIF mindestens verkaufen?",
  "antwort": {
   "wert": 296.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Der db muss jetzt Fixkosten und Gewinnziel decken.",
   "(Kf + Gewinnziel) ÷ db, aufrunden"
  ],
  "fehler": [
   {
    "wert": 295.0,
    "rueckmeldung": "Abgerundet – dann wird das Ziel knapp verfehlt. Aufrunden!"
   },
   {
    "wert": 87.0,
    "rueckmeldung": "Die Fixkosten müssen auch noch gedeckt werden."
   },
   {
    "wert": 295.65,
    "rueckmeldung": "Runde auf eine ganze Tasche auf."
   },
   {
    "wert": 209.0,
    "rueckmeldung": "Das ist die Gewinnschwelle. Für 1.000 € Gewinn brauchst du mehr."
   }
  ],
  "erklaerung": "(2.400 € + 1.000 €) ÷ 11,50 € = 295,7 → 296 Taschen.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-B1",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Wegen einer neuen Siebdruck-Software steigen die Fixkosten der Bauchtasche auf 2.700 €. p = 18,00 €, kv = 6,50 €. Wo liegt jetzt die Gewinnschwelle?",
  "antwort": {
   "wert": 235.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Kf ÷ db, aufrunden"
  ],
  "fehler": [
   {
    "wert": 234.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 234.78,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 150.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 416.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   },
   {
    "wert": 209.0,
    "rueckmeldung": "Das ist die alte Gewinnschwelle."
   }
  ],
  "erklaerung": "2.700 € ÷ 11,50 € = 234,8 → 235 Taschen.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-B2",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Wie hoch ist der Gewinn bei 400 Taschen?",
  "antwort": {
   "wert": 2200.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "G(x) = db · x − Kf"
  ],
  "fehler": [
   {
    "wert": 7200.0,
    "rueckmeldung": "Das ist der Umsatz."
   },
   {
    "wert": 4600.0,
    "rueckmeldung": "Das ist der DB. Kf fehlt."
   }
  ],
  "erklaerung": "11,50 € · 400 − 2.400 € = 2.200 €.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-B3",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Erlöse und Kosten der Bauchtasche verlaufen linear. Der Siebdruck schafft höchstens 2.400 zusätzliche Taschen im Monat. Wo liegt das Gewinnmaximum?",
  "optionen": [
   "bei der Gewinnschwelle (209 Taschen)",
   "bei der Kapazitätsgrenze (2.400 Taschen)",
   "in der Mitte zwischen Gewinnschwelle und Kapazitätsgrenze",
   "Es gibt kein Gewinnmaximum."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Wird der Abstand zwischen E(x) und K(x) rechts von der Gewinnschwelle größer oder kleiner?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "An der Gewinnschwelle ist der Gewinn genau 0 – das Minimum der Gewinnzone."
   },
   {
    "option": 2,
    "rueckmeldung": "Jede weitere Tasche bringt +11,50 €. Der Gewinn steigt bis zur Grenze."
   },
   {
    "option": 3,
    "rueckmeldung": "Ohne Grenze würde der Gewinn endlos wachsen. Die Kapazität begrenzt ihn aber."
   }
  ],
  "erklaerung": "Jede weitere Tasche bringt 11,50 € mehr. Der Gewinn ist also dort am größten, wo die Kapazität endet: G(2.400) = 25.200 €.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-B4",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "auswahl",
  "frage": "Sophie findet einen günstigeren Lieferanten für die Rohlinge, kv sinkt. Was passiert im Diagramm?",
  "optionen": [
   "E(x) wird steiler.",
   "K(x) verschiebt sich nach unten, die Steigung bleibt.",
   "K(x) wird flacher, die Gewinnschwelle wandert nach links.",
   "K(x) wird flacher, die Gewinnschwelle wandert nach rechts."
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "kv ist die Steigung von K(x)."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Preis bleibt gleich, E(x) ändert sich nicht."
   },
   {
    "option": 1,
    "rueckmeldung": "Nach unten würde sich K(x) nur bei niedrigeren Fixkosten verschieben."
   },
   {
    "option": 3,
    "rueckmeldung": "Flachere Kosten schneiden E(x) früher, also weiter links."
   }
  ],
  "erklaerung": "Niedrigere kv → flachere Kostengerade → Schnittpunkt weiter links → Gewinnschwelle sinkt.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-C-B5",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina überlegt, die Bauchtasche für 16,00 € anzubieten. kv = 6,50 €, Kf = 2.400 €. Wo liegt dann die Gewinnschwelle?",
  "antwort": {
   "wert": 253.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Neuer db, dann Kf ÷ db, aufrunden"
  ],
  "fehler": [
   {
    "wert": 252.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 252.63,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 150.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 370.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   },
   {
    "wert": 209.0,
    "rueckmeldung": "Das ist die alte Gewinnschwelle."
   }
  ],
  "erklaerung": "db = 9,50 €; 2.400 € ÷ 9,50 € = 252,6 → 253 Taschen.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-W-K7-1",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina plant Turnbeutel: p = 16,00 €, kv = 4,80 €, zusätzliche Fixkosten 1.500 € im Monat. Wo liegt die Gewinnschwelle?",
  "antwort": {
   "wert": 134.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Kf ÷ db, aufrunden"
  ],
  "fehler": [
   {
    "wert": 133.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 133.93,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 94.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 313.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   }
  ],
  "erklaerung": "db = 11,20 €; 1.500 € ÷ 11,20 € = 133,9 → 134 Stück.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-W-K7-2",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Wie hoch ist G(209)?",
  "antwort": {
   "wert": 3.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "G(x) = 11,5x − 2.400"
  ],
  "fehler": [
   {
    "wert": 0.0,
    "rueckmeldung": "Fast – an der Gewinnschwelle ist G knapp über 0, weil wir aufgerundet haben."
   },
   {
    "wert": 2403.5,
    "rueckmeldung": "Das ist der DB. Kf fehlt."
   }
  ],
  "erklaerung": "G(209) = 2.403,50 € − 2.400 € = 3,50 €. Bei 208 Taschen wäre es noch −8 €.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-W-K7-3",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Ein Hersteller von Werkzeugkoffern hat Fixkosten von 180.000 € im Jahr. p = 95 €, kv = 59 €. Die Geschäftsleitung will 30.000 € Gewinn im Jahr. Wie viele Koffer müssen mindestens verkauft werden?",
  "antwort": {
   "wert": 5834.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "(Kf + Gewinnziel) ÷ db",
   "Aufrunden!"
  ],
  "fehler": [
   {
    "wert": 5000.0,
    "rueckmeldung": "Das ist die Gewinnschwelle (G = 0). Das Gewinnziel fehlt."
   },
   {
    "wert": 5833.0,
    "rueckmeldung": "Abgerundet – dann wird das Ziel knapp verfehlt."
   },
   {
    "wert": 5833.33,
    "rueckmeldung": "Auf ganze Koffer aufrunden."
   },
   {
    "wert": 2211.0,
    "rueckmeldung": "Du hast durch den Preis geteilt. Richtig ist: durch db."
   }
  ],
  "erklaerung": "db = 36 €; (180.000 € + 30.000 €) ÷ 36 € = 5.833,3 → 5.834 Koffer.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-W-K8-1",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Was zeigt im Diagramm der senkrechte Abstand zwischen E(x) und K(x) rechts von der Gewinnschwelle?",
  "optionen": [
   "den Umsatz",
   "die Fixkosten",
   "den Stückdeckungsbeitrag",
   "den Gewinn"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "E(x) − K(x) = ?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Umsatz ist die Höhe von E(x) selbst."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Fixkosten sieht man als Startwert von K(x) auf der senkrechten Achse."
   },
   {
    "option": 2,
    "rueckmeldung": "db ist ein Wert je Stück, keine Strecke im Diagramm."
   }
  ],
  "erklaerung": "E(x) − K(x) = G(x). Rechts der Gewinnschwelle ist der Abstand der Gewinn, links davon der Verlust.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-W-K8-2",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Wenn wir den Preis senken, verkaufen wir mehr – dann sinkt doch die Gewinnschwelle!“ Was zeigt das Diagramm?",
  "optionen": [
   "Lina hat recht: Mehr Absatz senkt die Gewinnschwelle.",
   "Ein niedrigerer Preis macht E(x) flacher, die Gewinnschwelle steigt. Ob sich das lohnt, hängt davon ab, wie stark der Absatz steigt.",
   "Der Preis hat keinen Einfluss auf die Gewinnschwelle.",
   "Ein niedrigerer Preis verschiebt K(x) nach unten."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Die Gewinnschwelle hängt von Kf und db ab, nicht vom Absatz."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Gewinnschwelle hängt nicht vom Absatz ab. Ein niedrigerer Preis senkt db – die Gewinnschwelle steigt."
   },
   {
    "option": 2,
    "rueckmeldung": "Der Preis bestimmt db und damit die Gewinnschwelle."
   },
   {
    "option": 3,
    "rueckmeldung": "Der Preis gehört zur Erlösgeraden, nicht zu den Kosten."
   }
  ],
  "erklaerung": "Niedrigerer Preis → kleinerer db → höhere Gewinnschwelle. Mehr Absatz hilft nur, wenn er die höhere Schwelle deutlich übersteigt.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-W-K8-3",
  "station": 3,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im Siebdruck sind im Monat 6.000 Minuten frei, eine Bauchtasche braucht 2,50 Minuten. Bauchtasche: p = 18,00 €, kv = 6,50 €, zusätzliche Fixkosten 2.400 € im Monat. Wie hoch ist der größtmögliche Gewinn mit der Bauchtasche, wenn sich alles verkaufen lässt?",
  "antwort": {
   "wert": 25200.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie viele Taschen passen in die freie Zeit?",
   "Bei linearen Funktionen liegt das Gewinnmaximum an der Kapazitätsgrenze."
  ],
  "fehler": [
   {
    "wert": 27600.0,
    "rueckmeldung": "Das ist der DB. Die Fixkosten fehlen."
   },
   {
    "wert": 43200.0,
    "rueckmeldung": "Das ist der Umsatz."
   },
   {
    "wert": 1050.0,
    "rueckmeldung": "Das ist der Gewinn bei 300 Taschen. Gefragt ist das Maximum."
   }
  ],
  "erklaerung": "6.000 min ÷ 2,5 min = 2.400 Taschen; G = 11,50 € · 2.400 − 2.400 € = 25.200 €.",
  "nachlesen": "Skript 3.2 Das Gewinnschwellen-Diagramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-V-1-T1",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Akku-Hersteller: Fixkosten 365.000 € im Jahr, p = 450 €, kv = 270 € je Akku. Wo liegt die Gewinnschwelle?",
  "antwort": {
   "wert": 2028.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Kf ÷ db, aufrunden"
  ],
  "fehler": [
   {
    "wert": 2027.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 2027.78,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 812.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 1352.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   }
  ],
  "erklaerung": "db = 180 €; 365.000 € ÷ 180 € = 2.027,8 → 2.028 Akkus.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-V-1-T2",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Akku-Hersteller weiter: Kf = 365.000 €, db = 180 €. Wie hoch ist der Gewinn bei 2.500 Akkus?",
  "antwort": {
   "wert": 85000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "G(x) = db · x − Kf"
  ],
  "fehler": [
   {
    "wert": 450000.0,
    "rueckmeldung": "Das ist der DB. Kf fehlt."
   },
   {
    "wert": 760000.0,
    "rueckmeldung": "Die variablen Kosten fehlen."
   }
  ],
  "erklaerung": "180 € · 2.500 − 365.000 € = 85.000 €.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S3-V-1-T3",
  "station": 3,
  "kann": [
   "K7",
   "K8"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Akku-Hersteller weiter: Wegen neuer Konkurrenz sinkt der Preis um 10 % auf 405 €. kv = 270 €, Kf = 365.000 €. Wo liegt die neue Gewinnschwelle?",
  "antwort": {
   "wert": 2704.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Der neue db ist 405 € − 270 €.",
   "Aufrunden!"
  ],
  "fehler": [
   {
    "wert": 2703.0,
    "rueckmeldung": "Abgerundet! Bei dieser Menge ist der Verlust noch nicht ganz weg. Bei der Gewinnschwelle wird immer aufgerundet."
   },
   {
    "wert": 2703.7,
    "rueckmeldung": "Halbe Taschen gibt es nicht. Runde auf die nächste ganze Zahl auf."
   },
   {
    "wert": 902.0,
    "rueckmeldung": "Du hast die Fixkosten durch den Preis geteilt. Jede Tasche deckt aber nur den db, nicht den ganzen Preis."
   },
   {
    "wert": 1352.0,
    "rueckmeldung": "Du hast durch kv geteilt. Richtig ist: Kf ÷ db."
   },
   {
    "wert": 2028.0,
    "rueckmeldung": "Das ist die alte Gewinnschwelle."
   }
  ],
  "erklaerung": "db = 135 €; 365.000 € ÷ 135 € = 2.703,7 → 2.704 Akkus. 10 % weniger Preis kosten hier 25 % db – die Schwelle steigt um rund 676 Akkus.",
  "nachlesen": "Skript 3.1 Die Gewinnschwelle berechnen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-U-Z1",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Abi-Sprecherin will 120 Hoodies Print für 24,00 € je Stück. kv = 17,50 €. Wie hoch ist der db je Abi-Pulli?",
  "antwort": {
   "wert": 6.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = Sonderpreis − kv"
  ],
  "fehler": [
   {
    "wert": -15.67,
    "rueckmeldung": "Du hast mit den Selbstkosten gerechnet (Vollkosten). Die Fixkosten bezahlt DRUCKREIF aber auch ohne diesen Auftrag."
   },
   {
    "wert": 27.5,
    "rueckmeldung": "Das ist der db zum normalen Preis von 45 €. Die Schule zahlt nur 24 €."
   }
  ],
  "erklaerung": "db = 24,00 € − 17,50 € = 6,50 €. Jeder Abi-Pulli bringt 6,50 € zusätzlich.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-U-Z2",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Abi-Pullis: 120 Stück, db = 6,50 €. Um wie viel € verbessert der Auftrag das Betriebsergebnis?",
  "antwort": {
   "wert": 780.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Zusatz-DB = db · Menge"
  ],
  "fehler": [
   {
    "wert": -1880.4,
    "rueckmeldung": "Das ist die Rechnung mit Vollkosten (Selbstkosten 39,67 €). Die Fixkosten fallen aber ohnehin an – für den Zusatzauftrag zählt nur p − kv."
   },
   {
    "wert": 2880.0,
    "rueckmeldung": "Das ist der Umsatz des Auftrags, nicht die Verbesserung."
   }
  ],
  "erklaerung": "6,50 € · 120 = 780 €. Das Betriebsergebnis steigt von 9.840 € auf 10.620 €.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-U-Z3",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie prüft den DTF-Drucker: Kapazität 8.000 min im Monat. Im Normalmonat laufen 600 T-Shirts (4 min) und 300 Hoodies Print (8 min). Wie viele Minuten sind noch frei?",
  "antwort": {
   "wert": 3200.0,
   "einheit": "min",
   "toleranz": 0
  },
  "hilfen": [
   "Erst die belegte Zeit berechnen: Menge · Minuten je Stück."
  ],
  "fehler": [
   {
    "wert": 4800.0,
    "rueckmeldung": "Das ist die belegte Zeit. Gefragt ist die freie Zeit."
   },
   {
    "wert": 7100.0,
    "rueckmeldung": "Du musst die Mengen mit den Minuten je Stück multiplizieren."
   }
  ],
  "erklaerung": "Belegt: 600 · 4 + 300 · 8 = 4.800 min. Frei: 8.000 − 4.800 = 3.200 min.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-U-Z4",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Ein Hoodie Print braucht 8 Minuten am DTF-Drucker. Wie viele Minuten braucht der Abi-Auftrag über 120 Pullis?",
  "antwort": {
   "wert": 960.0,
   "einheit": "min",
   "toleranz": 0
  },
  "hilfen": [
   "Menge · Minuten je Stück"
  ],
  "fehler": [
   {
    "wert": 480.0,
    "rueckmeldung": "Das sind die Minuten für T-Shirts. Ein Hoodie braucht 8 Minuten."
   }
  ],
  "erklaerung": "120 · 8 min = 960 min. Frei sind 3.200 min – das passt.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-U-A1",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Jana hat mit Vollkosten gerechnet: Selbstkosten 39,67 € je Hoodie, Angebot nur 24 €. Jana will absagen. Lina will zusagen. Wer hat recht?",
  "optionen": [
   "Jana: Der Preis liegt unter den Selbstkosten, also Verlust.",
   "Lina: Der Preis liegt über kv, und es ist Kapazität frei. Der Auftrag bringt 780 € zusätzlich.",
   "Keiner: Aufträge unter dem Normalpreis lehnt man immer ab.",
   "Jana: Der Auftrag braucht zu viel Maschinenzeit."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Welche Kosten entstehen durch den Auftrag wirklich zusätzlich?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "In den Selbstkosten stecken Fixkosten, die auch ohne den Auftrag anfallen. Zusätzlich entstehen nur 17,50 € je Pulli."
   },
   {
    "option": 2,
    "rueckmeldung": "Bei freier Kapazität lohnt sich jeder Auftrag mit p > kv – zumindest kurzfristig."
   },
   {
    "option": 3,
    "rueckmeldung": "960 min werden gebraucht, 3.200 min sind frei."
   }
  ],
  "erklaerung": "Kurzfristig gilt: Zusatzauftrag annehmen, wenn Kapazität frei ist und p > kv. Die Fixkosten bleiben ohnehin gleich.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-U-Z5",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Wie niedrig dürfte der Preis für einen Abi-Pulli (Hoodie Print, kv 17,50 €) kurzfristig höchstens sinken, ohne dass DRUCKREIF dabei draufzahlt?",
  "antwort": {
   "wert": 17.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Kurzfristige Preisuntergrenze: Welche Kosten müssen mindestens gedeckt sein?"
  ],
  "fehler": [
   {
    "wert": 39.67,
    "rueckmeldung": "Das ist die langfristige Preisuntergrenze (Selbstkosten). Kurzfristig reicht es, kv zu decken."
   },
   {
    "wert": 24.0,
    "rueckmeldung": "Das ist das Angebot der Schule."
   }
  ],
  "erklaerung": "Kurzfristige Preisuntergrenze = kv = 17,50 €. Darunter verliert DRUCKREIF mit jedem Pulli Geld.",
  "nachlesen": "Skript 4.2 Preisuntergrenze kurz- und langfristig",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-A1",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Eine Firma möchte 80 Caps mit Logo für 14,00 € je Stück. kv = 6,30 €, an der Stickmaschine ist genug Zeit frei. Um wie viel € verbessert der Auftrag das Betriebsergebnis? (Vollkosten: Fixkostenzuschlag 49,3 % auf den Umsatz)",
  "antwort": {
   "wert": 616.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Zusatz-DB = (Preis − kv) · Menge"
  ],
  "fehler": [
   {
    "wert": -369.6,
    "rueckmeldung": "Das ist die Rechnung mit Vollkosten (Selbstkosten 18,62 €). Die Fixkosten fallen aber ohnehin an – für den Zusatzauftrag zählt nur p − kv."
   },
   {
    "wert": 1120.0,
    "rueckmeldung": "Das ist der Umsatz des Auftrags."
   }
  ],
  "erklaerung": "(14,00 € − 6,30 €) · 80 = 616 €.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-A2",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "An der Stickmaschine sind 1.000 Minuten frei. Zum Cap-Auftrag (80 Caps zu je 8 min) kommt eine zweite Anfrage: 30 gestickte Hoodies zu je 20 min. Reicht die freie Zeit für beide Aufträge? Wie viele Minuten fehlen? (Reicht sie, gib 0 ein.)",
  "antwort": {
   "wert": 240.0,
   "einheit": "min",
   "toleranz": 0
  },
  "hilfen": [
   "Erst den Bedarf beider Aufträge berechnen und mit der freien Zeit vergleichen."
  ],
  "fehler": [
   {
    "wert": 1240.0,
    "rueckmeldung": "Das ist der gesamte Bedarf. Gefragt ist, wie viel davon fehlt."
   },
   {
    "wert": 360.0,
    "rueckmeldung": "Das ist die Restzeit nach dem Cap-Auftrag. Die Hoodies brauchen aber auch Zeit."
   },
   {
    "wert": 0.0,
    "rueckmeldung": "Rechne nach: 640 min + 600 min sind mehr als 1.000 min."
   }
  ],
  "erklaerung": "80 · 8 min + 30 · 20 min = 640 min + 600 min = 1.240 min. Frei sind 1.000 min, es fehlen 240 min – DRUCKREIF müsste einen Auftrag kürzen oder Überstunden machen.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-A3",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Hoodie Print: kv = 17,50 €, Normalpreis 45,00 € (Vollkosten: Fixkostenzuschlag 49,3 % auf den Umsatz). Wie hoch ist die langfristige Preisuntergrenze (Selbstkosten je Stück)?",
  "antwort": {
   "wert": 39.67,
   "einheit": "€",
   "toleranz": 0.03
  },
  "hilfen": [
   "Langfristig müssen auch die Fixkosten gedeckt sein.",
   "Selbstkosten = kv + Fixkostenzuschlag (49,3 % von 45 €)."
  ],
  "fehler": [
   {
    "wert": 17.5,
    "rueckmeldung": "Das ist die kurzfristige Preisuntergrenze. Langfristig müssen auch die Fixkosten gedeckt werden."
   },
   {
    "wert": 22.17032967032967,
    "rueckmeldung": "Das ist nur der Fixkostenanteil. kv kommt dazu."
   }
  ],
  "erklaerung": "17,50 € + 45 € · 49,27 % = 17,50 € + 22,17 € = 39,67 €.",
  "nachlesen": "Skript 4.2 Preisuntergrenze kurz- und langfristig",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-A4",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Herr Klein vom TSV fragt zusätzlich zum Rahmenvertrag 300 Vereinsshirts für 5,00 € an (kv 5,30 €). Im Siebdruck ist viel Zeit frei. Lina will zusagen. Was rätst du – rein rechnerisch?",
  "optionen": [
   "Annehmen, weil genug Kapazität frei ist.",
   "Annehmen, weil der Umsatz um 1.500 € steigt.",
   "Ablehnen, weil der Preis unter dem Normalpreis von 9,50 € liegt.",
   "Ablehnen: Der Preis liegt unter kv. Jedes Shirt bringt 0,30 € Verlust."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Vergleiche den Preis mit der kurzfristigen Preisuntergrenze."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Freie Kapazität allein reicht nicht. Der Preis muss mindestens kv decken."
   },
   {
    "option": 1,
    "rueckmeldung": "Umsatz ist nicht Ergebnis: Den 1.500 € stehen 1.590 € variable Kosten gegenüber."
   },
   {
    "option": 2,
    "rueckmeldung": "Ein Preis unter dem Normalpreis kann sich lohnen. Entscheidend ist, ob er kv deckt – hier nicht."
   }
  ],
  "erklaerung": "db = 5,00 € − 5,30 € = −0,30 €, also −90 € für 300 Shirts. Rechnerisch ablehnen – es sei denn, qualitative Gründe überwiegen.",
  "nachlesen": "Skript 4.2 Preisuntergrenze kurz- und langfristig",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-A5",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Welches Argument spricht GEGEN einen Zusatzauftrag zum Sonderpreis, obwohl der db positiv ist?",
  "optionen": [
   "Stammkunden könnten vom Sonderpreis erfahren und auch einen Rabatt verlangen.",
   "Die Maschine ist sonst nicht ausgelastet.",
   "Der Auftrag bringt neue Kunden in den Laden.",
   "Die Fixkosten werden besser gedeckt."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Denk an die Wirkung auf andere Kunden."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Das spricht eher für den Auftrag."
   },
   {
    "option": 2,
    "rueckmeldung": "Das spricht für den Auftrag."
   },
   {
    "option": 3,
    "rueckmeldung": "Das spricht für den Auftrag."
   }
  ],
  "erklaerung": "Sonderpreise können das Preisgefüge verderben: Stammkunden wollen dann auch weniger zahlen.",
  "nachlesen": "Skript 4.3 Qualitative Aspekte",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-B1",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Ein Supermarkt möchte 300 Stoffbeutel für 4,50 € je Stück. kv = 2,80 €, im Siebdruck ist genug Zeit frei. Um wie viel € verbessert der Auftrag das Betriebsergebnis? (Vollkosten: Fixkostenzuschlag 49,3 % auf den Umsatz)",
  "antwort": {
   "wert": 510.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Zusatz-DB = (Preis − kv) · Menge"
  ],
  "fehler": [
   {
    "wert": -1263.0,
    "rueckmeldung": "Das ist die Rechnung mit Vollkosten (Selbstkosten 8,71 €). Die Fixkosten fallen aber ohnehin an – für den Zusatzauftrag zählt nur p − kv."
   },
   {
    "wert": 1350.0,
    "rueckmeldung": "Das ist der Umsatz des Auftrags."
   }
  ],
  "erklaerung": "(4,50 € − 2,80 €) · 300 = 510 €.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-B2",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Der Supermarkt meldet sich noch einmal: Statt 300 Beuteln zu 4,50 € will er jetzt 600 Beutel, zahlt aber nur 3,20 € je Stück (kv = 2,80 €, Zeit ist genug frei). Um wie viel € verbessert dieses neue Angebot das Betriebsergebnis?",
  "antwort": {
   "wert": 240.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Zusatz-DB = (Preis − kv) · Menge – mit den neuen Zahlen."
  ],
  "fehler": [
   {
    "wert": 510.0,
    "rueckmeldung": "Das ist der Zusatz-DB des ersten Angebots."
   },
   {
    "wert": 1920.0,
    "rueckmeldung": "Das ist der Umsatz des Auftrags."
   },
   {
    "wert": -705.934065934066,
    "rueckmeldung": "Fixkosten bleiben gleich – rechne ohne Fixkostenzuschlag."
   }
  ],
  "erklaerung": "(3,20 € − 2,80 €) · 600 = 240 €. Mehr Menge, aber deutlich weniger Zusatz-DB als beim ersten Angebot (510 €).",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-B3",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Cap Stick: kv = 6,30 €, Normalpreis 25,00 € (Vollkosten: Fixkostenzuschlag 49,3 % auf den Umsatz). Wie hoch ist die kurzfristige Preisuntergrenze?",
  "antwort": {
   "wert": 6.3,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Kurzfristig müssen nur die zusätzlich entstehenden Kosten gedeckt sein."
  ],
  "fehler": [
   {
    "wert": 18.62,
    "rueckmeldung": "Das ist die langfristige Preisuntergrenze (Selbstkosten)."
   },
   {
    "wert": 25.0,
    "rueckmeldung": "Das ist der Normalpreis."
   }
  ],
  "erklaerung": "Kurzfristige Preisuntergrenze = kv = 6,30 €.",
  "nachlesen": "Skript 4.2 Preisuntergrenze kurz- und langfristig",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-B4",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "mehmet",
  "typ": "auswahl",
  "frage": "Die Abi-Sprecherin möchte die 120 Pullis doch lieber gestickt (Hoodie Stick, je 20 Minuten). An der Stickmaschine sind nur 1.000 Minuten frei. Was gilt?",
  "optionen": [
   "Einfach annehmen, der db ist positiv.",
   "Ablehnen, weil gestickte Hoodies Vollkosten von über 40 € haben.",
   "Nicht ohne Weiteres: Der Auftrag braucht 2.400 min. Es müssten andere Aufträge verdrängt oder Überstunden mit Zuschlag gemacht werden.",
   "Annehmen, weil die Stickmaschine dann besser ausgelastet ist."
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Reicht die freie Zeit? 120 · 20 min = ?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Ohne freie Kapazität reicht ein positiver db nicht. Verdrängte Aufträge kosten auch DB."
   },
   {
    "option": 1,
    "rueckmeldung": "Vollkosten sind hier nicht der Maßstab. Das Problem ist die fehlende Kapazität."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Stickmaschine ist schon zu 83 % ausgelastet – der Auftrag passt nicht hinein."
   }
  ],
  "erklaerung": "2.400 min Bedarf, 1.000 min frei. Dann zählt auch der DB, der durch Verdrängung verloren geht, oder die höheren kv durch Überstundenzuschläge.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-C-B5",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina sammelt qualitative Argumente FÜR den Abi-Auftrag. Welches passt?",
  "optionen": [
   "Der Preis deckt die Selbstkosten.",
   "Der Auftrag senkt die Fixkosten.",
   "Der Auftrag erhöht den Normalpreis der Hoodies.",
   "Ein ganzer Abiturjahrgang trägt das DRUCKREIF-Logo. Das wirkt wie Werbung, und nächstes Jahr fragt der nächste Jahrgang."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Qualitativ heißt: nicht in Euro gerechnet."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Das stimmt nicht (24 € < 39,67 €) und wäre auch kein qualitatives Argument."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Fixkosten bleiben gleich."
   },
   {
    "option": 2,
    "rueckmeldung": "Der Normalpreis ändert sich nicht durch den Auftrag."
   }
  ],
  "erklaerung": "Werbewirkung und Folgeaufträge sind typische qualitative Gründe für einen Zusatzauftrag.",
  "nachlesen": "Skript 4.3 Qualitative Aspekte",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-W-K9-1",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Kindergarten will 50 T-Shirts Print für 12,00 € je Stück. kv = 7,00 €, Kapazität ist frei. Wie hoch ist der Zusatz-DB?",
  "antwort": {
   "wert": 250.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "(Preis − kv) · Menge"
  ],
  "fehler": [
   {
    "wert": -292.0,
    "rueckmeldung": "Das ist die Rechnung mit Vollkosten (Selbstkosten 17,84 €). Die Fixkosten fallen aber ohnehin an – für den Zusatzauftrag zählt nur p − kv."
   },
   {
    "wert": 600.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "(12 € − 7 €) · 50 = 250 €.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-W-K9-2",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Warum ist die Vollkostenrechnung für die Entscheidung über einen Zusatzauftrag ungeeignet?",
  "optionen": [
   "Weil sie Fixkosten auf den Auftrag verteilt, die gar nicht zusätzlich entstehen.",
   "Weil sie die variablen Kosten vergisst.",
   "Weil sie zu einfach ist.",
   "Weil sie nur für Dienstleister gilt."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Welche Kosten ändern sich, wenn DRUCKREIF den Auftrag annimmt?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die Vollkostenrechnung enthält kv – und zusätzlich einen Fixkostenanteil."
   },
   {
    "option": 2,
    "rueckmeldung": "Einfachheit ist nicht das Problem."
   },
   {
    "option": 3,
    "rueckmeldung": "Das Problem tritt in jedem Betrieb auf."
   }
  ],
  "erklaerung": "Die Fixkosten bleiben mit und ohne Auftrag gleich. Wer sie dem Auftrag zurechnet, lehnt lohnende Aufträge ab.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-W-K9-3",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Ein Möbelwerk ist voll ausgelastet. Ein Kunde will 200 Stühle für 60 € (kv 38 €, 2 Maschinenstunden je Stuhl). Dafür müssten Tische verdrängt werden, die einen relativen db von 25 € je Maschinenstunde bringen. Um wie viel € ändert sich das Betriebsergebnis, wenn das Möbelwerk annimmt? (Verschlechterung mit Minus)",
  "antwort": {
   "wert": -5600.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Zusatz-DB der Stühle berechnen.",
   "Davon den verlorenen DB der Tische abziehen: Stunden · relativer db."
  ],
  "fehler": [
   {
    "wert": 4400.0,
    "rueckmeldung": "Das ist nur der Zusatz-DB. Die verdrängten Tische bringen aber 10.000 € weniger."
   },
   {
    "wert": -10000.0,
    "rueckmeldung": "Das ist nur der Verlust bei den Tischen. Der Stuhl-Auftrag bringt 4.400 €."
   },
   {
    "wert": 5600.0,
    "rueckmeldung": "Das Vorzeichen stimmt nicht: Das Ergebnis wird schlechter."
   }
  ],
  "erklaerung": "Zusatz-DB 22 € · 200 = 4.400 €; verdrängt 400 h · 25 € = 10.000 €. Saldo −5.600 € – ablehnen.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-V-1-T1",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Fahrradwerk: Kapazität 10.000 Rahmen im Jahr, verkauft werden 8.500. Ein Händler will zusätzlich 2.000 Rahmen für 230 €. Wie viele Rahmen kann das Werk in der normalen Arbeitszeit noch fertigen?",
  "antwort": {
   "wert": 1500.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Kapazität − bisherige Menge"
  ],
  "fehler": [
   {
    "wert": 2000.0,
    "rueckmeldung": "Das ist die Wunschmenge des Händlers. Passt sie ganz hinein?"
   },
   {
    "wert": 8500.0,
    "rueckmeldung": "Das ist die bisherige Menge."
   }
  ],
  "erklaerung": "10.000 − 8.500 = 1.500 Rahmen. 500 Rahmen fehlen.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-V-1-T2",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Fahrradwerk weiter: kv = 180 € je Rahmen. 1.500 Rahmen passen in die normale Zeit, die restlichen 500 nur in Überstunden mit einem Zuschlag von 30 € je Rahmen. Wie hoch ist der Zusatz-DB des ganzen Auftrags (2.000 Rahmen zu 230 €)?",
  "antwort": {
   "wert": 85000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "1.500 Rahmen mit db = 230 − 180.",
   "500 Rahmen mit db = 230 − 180 − 30."
  ],
  "fehler": [
   {
    "wert": 100000.0,
    "rueckmeldung": "Du hast den Überstundenzuschlag für 500 Rahmen vergessen."
   },
   {
    "wert": 40000.0,
    "rueckmeldung": "Der Zuschlag gilt nur für die 500 Rahmen in Überstunden."
   },
   {
    "wert": 75000.0,
    "rueckmeldung": "Das sind nur die 1.500 Rahmen in normaler Zeit."
   }
  ],
  "erklaerung": "1.500 · 50 € + 500 · 20 € = 75.000 € + 10.000 € = 85.000 €.",
  "nachlesen": "Skript 4.1 Zusatzauftrag bei freier Kapazität",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S4-V-1-T3",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Fahrradwerk weiter: Fixkosten 1.020.000 € im Jahr, kv = 180 €. Wie hoch ist die langfristige Preisuntergrenze je Rahmen bei der bisherigen Menge von 8.500 Rahmen?",
  "antwort": {
   "wert": 300.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Langfristig: Selbstkosten = kv + Kf ÷ x"
  ],
  "fehler": [
   {
    "wert": 180.0,
    "rueckmeldung": "Das ist die kurzfristige Preisuntergrenze."
   },
   {
    "wert": 120.0,
    "rueckmeldung": "Das ist nur kf. kv kommt dazu."
   },
   {
    "wert": 282.0,
    "rueckmeldung": "Du hast mit der Kapazität gerechnet. Verkauft werden aber nur 8.500 Rahmen."
   }
  ],
  "erklaerung": "180 € + 1.020.000 € ÷ 8.500 = 180 € + 120 € = 300 €. Der Auftrag (230 €) deckt also nur kurzfristig – auf Dauer reicht er nicht als Normalpreis.",
  "nachlesen": "Skript 4.2 Preisuntergrenze kurz- und langfristig",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-U-Z1",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Jana hat die Fixkosten nach Umsatz verteilt. Auf das Vereinsshirt entfallen 1.872,16 €. Der DB des Vereinsshirts beträgt 1.680 €. Welches Ergebnis zeigt die Vollkostenrechnung für das Vereinsshirt? (Verlust mit Minus)",
  "antwort": {
   "wert": -192.16,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Ergebnis nach Vollkosten = DB − Fixkostenanteil"
  ],
  "fehler": [
   {
    "wert": 192.16,
    "rueckmeldung": "Das Vorzeichen stimmt nicht: Der Fixkostenanteil ist größer als der DB."
   },
   {
    "wert": 1680.0,
    "rueckmeldung": "Das ist der DB. Jana hat aber auch die Fixkosten verteilt."
   }
  ],
  "erklaerung": "1.680 € − 1.872,16 € = −192,16 €. Nach Vollkosten sieht das Vereinsshirt wie ein Verlustbringer aus.",
  "nachlesen": "Skript 5.1 Vollkosten oder Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-U-Z2",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Vereinsshirt: p = 9,50 €, kv = 5,30 €, 400 Stück im Monat. Wie hoch ist sein Deckungsbeitrag?",
  "antwort": {
   "wert": 1680.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = (p − kv) · x"
  ],
  "fehler": [
   {
    "wert": -192.16,
    "rueckmeldung": "Das ist das Vollkosten-Ergebnis. Gefragt ist der DB."
   },
   {
    "wert": 3800.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "4,20 € · 400 = 1.680 €. Der DB ist positiv.",
  "nachlesen": "Skript 5.1 Vollkosten oder Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-U-Z3",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Jana streicht das Vereinsshirt (DB 1.680 €). Bisher liegt das Betriebsergebnis bei 9.840 €. Wie hoch ist es danach?",
  "antwort": {
   "wert": 8160.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Welche Kosten fallen weg, welche bleiben?",
   "Mit dem Shirt fällt nur sein DB weg."
  ],
  "fehler": [
   {
    "wert": 10032.16,
    "rueckmeldung": "Das wäre die Vollkosten-Logik. Wenn ein Produkt wegfällt, fallen seine Fixkosten-Anteile nicht weg – sie müssen von den anderen Produkten getragen werden."
   },
   {
    "wert": 9840.0,
    "rueckmeldung": "Das Ergebnis ändert sich: Der DB des Shirts fehlt."
   }
  ],
  "erklaerung": "9.840 € − 1.680 € = 8.160 €. Streichen macht das Ergebnis schlechter.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-U-A1",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Warum sinkt das Ergebnis, wenn wir ein Produkt streichen, das laut Vollkostenrechnung Verlust macht?“",
  "optionen": [
   "Weil die variablen Kosten steigen.",
   "Weil die Vollkostenrechnung falsch gerechnet ist.",
   "Weil die Fixkosten bleiben und nun von weniger Produkten gedeckt werden.",
   "Weil der Umsatz der anderen Produkte sinkt."
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Was passiert mit den 1.872,16 € Fixkosten, die dem Vereinsshirt zugerechnet wurden?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die variablen Kosten des Shirts fallen weg – sie steigen nicht."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Rechnung stimmt. Die Fixkostenverteilung führt aber zur falschen Entscheidung."
   },
   {
    "option": 3,
    "rueckmeldung": "Die anderen Produkte verkaufen sich weiter wie bisher."
   }
  ],
  "erklaerung": "Die Fixkosten bleiben in voller Höhe. Das Shirt hat mit 1.680 € zu ihrer Deckung beigetragen – dieser Beitrag fehlt nun.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-U-Z4",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im Rahmenvertrag mit dem TSV steht: mindestens 200 Vereinsshirts im Monat. db = 4,20 €. Wie hoch ist der DB, wenn DRUCKREIF nur noch diese Pflichtmenge liefert?",
  "antwort": {
   "wert": 840.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Pflichtmenge · db"
  ],
  "fehler": [
   {
    "wert": 1680.0,
    "rueckmeldung": "Das ist der DB bei 400 Shirts."
   },
   {
    "wert": 1900.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "200 · 4,20 € = 840 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-U-A2",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina hat noch ein Argument gegen das Streichen. Welches ist ein qualitatives Argument?",
  "optionen": [
   "Der DB des Vereinsshirts ist positiv.",
   "Die Vollkosten des Vereinsshirts sind zu hoch.",
   "Die Siebdruckmaschine hat 75 % freie Kapazität.",
   "Herr Klein bringt über den TSV viele neue Kunden, und der Rahmenvertrag verpflichtet DRUCKREIF zur Lieferung."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Qualitativ heißt: nicht in Euro gerechnet."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Das ist ein rechnerisches (quantitatives) Argument."
   },
   {
    "option": 1,
    "rueckmeldung": "Das ist ein Argument aus der Vollkostenrechnung, also gerechnet."
   },
   {
    "option": 2,
    "rueckmeldung": "Das ist eine Zahl aus der Kapazitätsrechnung."
   }
  ],
  "erklaerung": "Kundenbindung, Folgeaufträge und Vertragspflichten sind qualitative Gründe gegen das Streichen.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-A1",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Jana denkt sogar daran, den Hoodie Stick zu streichen (DB 5.775 €). Betriebsergebnis bisher 9.840 €. Wie hoch wäre es danach?",
  "antwort": {
   "wert": 4065.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Mit dem Produkt fällt sein DB weg, die Fixkosten bleiben."
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "Das Ergebnis ändert sich: Der DB fehlt."
   },
   {
    "wert": 5775.0,
    "rueckmeldung": "Das ist der DB des Hoodie Stick."
   },
   {
    "wert": 1590.0,
    "rueckmeldung": "Du hast den Umsatz abgezogen. Es fällt nur der DB weg."
   }
  ],
  "erklaerung": "9.840 € − 5.775 € = 4.065 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-A2",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie meldet: Die Rohlinge für das Vereinsshirt werden teurer, kv steigt auf 9,90 €. Der Preis bleibt bei 9,50 €, Menge 400. Wie hoch ist jetzt der DB des Vereinsshirts? (negativ mit Minus)",
  "antwort": {
   "wert": -160.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv – kann auch negativ sein."
  ],
  "fehler": [
   {
    "wert": 160.0,
    "rueckmeldung": "Das Vorzeichen stimmt nicht: kv ist höher als p."
   },
   {
    "wert": -0.4,
    "rueckmeldung": "Das ist db je Shirt. Mal Menge."
   }
  ],
  "erklaerung": "db = 9,50 € − 9,90 € = −0,40 €; DB = −160 €.",
  "nachlesen": "Skript 5.1 Vollkosten oder Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-A3",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Produkt hat einen negativen db. Was gilt rein rechnerisch?",
  "optionen": [
   "Behalten, weil es Umsatz bringt.",
   "Behalten, solange die Vollkosten gedeckt sind.",
   "Der db spielt keine Rolle, nur die Fixkosten.",
   "Streichen oder Menge senken: Jedes Stück verschlechtert das Ergebnis."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Was passiert mit dem Ergebnis bei jedem zusätzlichen Stück?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Umsatz ist nicht Ergebnis: Jedes Stück kostet mehr, als es einbringt."
   },
   {
    "option": 1,
    "rueckmeldung": "Bei negativem db sind nicht einmal die variablen Kosten gedeckt."
   },
   {
    "option": 2,
    "rueckmeldung": "Gerade der db entscheidet hier."
   }
  ],
  "erklaerung": "Negativer db: Jedes Stück kostet mehr, als es bringt. Rechnerisch streichen – Pflichtmengen und qualitative Gründe prüfen.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-A4",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bei kv = 9,90 € hat das Vereinsshirt einen db von −0,40 €. Laut Rahmenvertrag muss DRUCKREIF aber mindestens 200 Stück liefern. Bisher (mit altem kv) lag das Ergebnis bei 9.840 €, der DB des Vereinsshirts bei 1.680 €. Wie hoch ist das Ergebnis, wenn DRUCKREIF nur noch die Pflichtmenge liefert?",
  "antwort": {
   "wert": 8080.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst den alten DB des Shirts herausnehmen.",
   "Dann den DB der 200 Pflicht-Shirts mit neuem db einrechnen."
  ],
  "fehler": [
   {
    "wert": 8160.0,
    "rueckmeldung": "Du hast das Shirt ganz gestrichen. Die Pflichtmenge von 200 Stück muss aber geliefert werden."
   },
   {
    "wert": 8000.0,
    "rueckmeldung": "Das ist das Ergebnis mit allen 400 Shirts. Liefere nur die Pflichtmenge."
   },
   {
    "wert": 9000.0,
    "rueckmeldung": "Du hast mit dem alten db gerechnet. kv ist auf 9,90 € gestiegen."
   }
  ],
  "erklaerung": "Wir streichen das Vereinsshirt so weit wie möglich: Sein bisheriger DB fällt weg (−1.680 €). Produziert wird nur noch die Pflichtmenge: 200 · (−0,40 €) = −80 €. Ergebnis: 9.840 € − 1.680 € − 80 € = 8.080 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-A5",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Warum führt die Vollkostenrechnung bei der Frage „Produkt streichen?“ leicht zu falschen Entscheidungen?",
  "optionen": [
   "Weil die Verteilung der Fixkosten willkürlich ist und die Fixkosten beim Streichen nicht wegfallen.",
   "Weil sie variable Kosten zu hoch ansetzt.",
   "Weil sie nur Gewinne zeigt.",
   "Weil sie die Preise falsch erfasst."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Fallen die verteilten Fixkosten beim Streichen weg?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die variablen Kosten sind richtig erfasst."
   },
   {
    "option": 2,
    "rueckmeldung": "Sie zeigt auch Verluste – wie beim Vereinsshirt."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Preise sind korrekt."
   }
  ],
  "erklaerung": "Der Fixkostenanteil hängt vom gewählten Schlüssel ab. Beim Streichen bleibt er aber in voller Höhe bestehen.",
  "nachlesen": "Skript 5.1 Vollkosten oder Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-B1",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina fragt provokant: „Und wenn wir die Stoffbeutel streichen?“ DB Stoffbeutel 7.360 €, Betriebsergebnis bisher 9.840 €. Wie hoch wäre es danach?",
  "antwort": {
   "wert": 2480.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Mit dem Produkt fällt sein DB weg."
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "Das Ergebnis ändert sich."
   },
   {
    "wert": 7360.0,
    "rueckmeldung": "Das ist der DB der Beutel."
   },
   {
    "wert": 240.0,
    "rueckmeldung": "Du hast den Umsatz abgezogen."
   }
  ],
  "erklaerung": "9.840 € − 7.360 € = 2.480 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-B2",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Der TSV handelt einen neuen Preis aus: 5,00 € je Vereinsshirt. kv = 5,30 €, Menge 400. Wie hoch ist jetzt der DB des Vereinsshirts? (negativ mit Minus)",
  "antwort": {
   "wert": -120.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "db = p − kv"
  ],
  "fehler": [
   {
    "wert": 120.0,
    "rueckmeldung": "Das Vorzeichen stimmt nicht: kv ist höher als p."
   },
   {
    "wert": -0.3,
    "rueckmeldung": "Das ist db je Shirt."
   }
  ],
  "erklaerung": "db = 5,00 € − 5,30 € = −0,30 €; DB = −120 €.",
  "nachlesen": "Skript 5.1 Vollkosten oder Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-B3",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Kurzfristig, rein rechnerisch: Welche Produkte sollte ein Betrieb aus dem Sortiment nehmen?",
  "optionen": [
   "Produkte mit negativem Vollkosten-Ergebnis",
   "Produkte mit dem kleinsten Umsatz",
   "Produkte mit negativem db",
   "Produkte mit den höchsten Fixkosten"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Welche Größe zeigt, ob ein Produkt zur Deckung der Fixkosten beiträgt?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Ein negatives Vollkosten-Ergebnis kann trotz positivem DB entstehen – Streichen würde schaden."
   },
   {
    "option": 1,
    "rueckmeldung": "Kleiner Umsatz heißt nicht schlecht: Entscheidend ist der db."
   },
   {
    "option": 3,
    "rueckmeldung": "Fixkosten lassen sich nicht sinnvoll auf Produkte verteilen."
   }
  ],
  "erklaerung": "Nur Produkte mit negativem db verschlechtern das Ergebnis. Alle anderen tragen zur Fixkostendeckung bei.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-B4",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Beim Preis von 5,00 € hat das Vereinsshirt einen db von −0,30 €. Der Rahmenvertrag verlangt mindestens 200 Stück. Bisher (alter Preis) lag das Ergebnis bei 9.840 €, der DB des Vereinsshirts bei 1.680 €. Wie hoch ist das Ergebnis, wenn nur die Pflichtmenge geliefert wird?",
  "antwort": {
   "wert": 8100.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Alten DB herausnehmen, DB der Pflichtmenge mit neuem db einrechnen."
  ],
  "fehler": [
   {
    "wert": 8160.0,
    "rueckmeldung": "Die Pflichtmenge von 200 Stück muss geliefert werden."
   },
   {
    "wert": 8040.0,
    "rueckmeldung": "Das ist das Ergebnis mit allen 400 Shirts. Liefere nur die Pflichtmenge."
   }
  ],
  "erklaerung": "Wir streichen das Vereinsshirt so weit wie möglich: Sein bisheriger DB fällt weg (−1.680 €). Produziert wird nur noch die Pflichtmenge: 200 · (−0,30 €) = −60 €. Ergebnis: 9.840 € − 1.680 € − 60 € = 8.100 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-C-B5",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Das Vollkosten-Ergebnis des Vereinsshirts ist negativ, sein DB aber positiv. Was folgt daraus?",
  "optionen": [
   "Streichen, weil das Produkt Verlust macht.",
   "Behalten: Es trägt zur Deckung der Fixkosten bei. Streichen würde das Ergebnis verschlechtern.",
   "Preis sofort auf die Selbstkosten anheben.",
   "Es ist egal, das Ergebnis bleibt gleich."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Was fällt beim Streichen weg – und was bleibt?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Verlust entsteht nur durch die verteilten Fixkosten. Die bleiben auch ohne das Shirt."
   },
   {
    "option": 2,
    "rueckmeldung": "Ob der Markt einen höheren Preis akzeptiert, ist fraglich – der TSV hat einen Vertrag."
   },
   {
    "option": 3,
    "rueckmeldung": "Das Ergebnis sinkt um den DB von 1.680 €."
   }
  ],
  "erklaerung": "Positiver DB heißt: Das Produkt hilft, die Fixkosten zu decken. Streichen kostet 1.680 € Ergebnis.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-W-K10-1",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Was fällt weg, wenn DRUCKREIF ein Produkt streicht?",
  "optionen": [
   "die Fixkosten, die dem Produkt zugerechnet wurden",
   "alle Kosten des Produkts einschließlich Miete",
   "Umsatz, variable Kosten und damit der DB des Produkts",
   "nur der Umsatz"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Welche Kosten hängen direkt an der Menge?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Wenn ein Produkt wegfällt, fallen seine Fixkosten-Anteile nicht weg – sie müssen von den anderen Produkten getragen werden."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Miete bleibt – sie hängt nicht an einem Produkt."
   },
   {
    "option": 3,
    "rueckmeldung": "Mit dem Umsatz fallen auch die variablen Kosten weg."
   }
  ],
  "erklaerung": "Es fallen Umsatz und variable Kosten weg, also genau der DB. Die Fixkosten bleiben.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-W-K10-2",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Was passiert mit dem Betriebsergebnis (9.840 €), wenn DRUCKREIF den Hoodie Print streicht? (DB Hoodie Print 8.250 €)",
  "antwort": {
   "wert": 1590.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Ergebnis − DB des Produkts"
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "Der DB fehlt."
   },
   {
    "wert": -3660.0,
    "rueckmeldung": "Du hast den Umsatz abgezogen."
   }
  ],
  "erklaerung": "9.840 € − 8.250 € = 1.590 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-W-K10-3",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Eine Werkzeugfabrik hat drei Produkte mit DB von 40.000 €, 25.000 € und 6.000 €. Fixkosten 60.000 €. Nach Vollkosten macht Produkt C −4.000 €. Die Geschäftsleitung streicht C. Wie hoch ist danach das Betriebsergebnis?",
  "antwort": {
   "wert": 5000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst das bisherige Ergebnis: Summe DB − Kf.",
   "Mit C fällt nur dessen DB weg."
  ],
  "fehler": [
   {
    "wert": 15000.0,
    "rueckmeldung": "Das wäre die Vollkosten-Logik. Wenn ein Produkt wegfällt, fallen seine Fixkosten-Anteile nicht weg – sie müssen von den anderen Produkten getragen werden."
   },
   {
    "wert": 11000.0,
    "rueckmeldung": "Das ist das Ergebnis mit C."
   }
  ],
  "erklaerung": "Bisher 71.000 € − 60.000 € = 11.000 €. Ohne C: 65.000 € − 60.000 € = 5.000 €. Streichen kostet 6.000 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-V-1-T1",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Getränkehersteller. Saft: Umsatz 150.000 €, variable Kosten 90.000 €; Schorle: Umsatz 100.000 €, variable Kosten 55.000 €; Eistee: Umsatz 50.000 €, variable Kosten 42.000 €. Fixkosten 90.000 €, verteilt nach Umsatz. Welches Ergebnis zeigt die Vollkostenrechnung für den Eistee? (Verlust mit Minus)",
  "antwort": {
   "wert": -7000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Fixkostenanteil Eistee = 50.000 ÷ 300.000 · 90.000",
   "Ergebnis = DB Eistee − Fixkostenanteil"
  ],
  "fehler": [
   {
    "wert": 8000.0,
    "rueckmeldung": "Das ist der DB des Eistees. Gefragt ist das Vollkosten-Ergebnis."
   },
   {
    "wert": 7000.0,
    "rueckmeldung": "Das Vorzeichen stimmt nicht."
   },
   {
    "wert": -15000.0,
    "rueckmeldung": "Das ist nur der Fixkostenanteil."
   }
  ],
  "erklaerung": "Anteil 15.000 €; 8.000 € − 15.000 € = −7.000 €.",
  "nachlesen": "Skript 5.1 Vollkosten oder Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-V-1-T2",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Getränkehersteller weiter: Bisher liegt das Betriebsergebnis bei 23.000 €. Der Eistee (DB 8.000 €) wird gestrichen. Wie hoch ist das Ergebnis danach?",
  "antwort": {
   "wert": 15000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Die Fixkosten bleiben."
  ],
  "fehler": [
   {
    "wert": 30000.0,
    "rueckmeldung": "Das wäre die Vollkosten-Logik. Wenn ein Produkt wegfällt, fallen seine Fixkosten-Anteile nicht weg – sie müssen von den anderen Produkten getragen werden."
   },
   {
    "wert": 23000.0,
    "rueckmeldung": "Das ist das Ergebnis mit Eistee."
   }
  ],
  "erklaerung": "23.000 € − 8.000 € = 15.000 €.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S5-V-1-T3",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Getränkehersteller weiter: Welche Empfehlung zum Eistee ist am besten begründet?",
  "optionen": [
   "Streichen, weil er nach Vollkosten 7.000 € Verlust macht.",
   "Behalten, weil jedes Produkt Umsatz bringt.",
   "Streichen, weil er den kleinsten Umsatz hat.",
   "Behalten, solange sein DB positiv ist und die frei werdende Kapazität nicht für ein Produkt mit höherem DB gebraucht wird."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Woran misst man den Beitrag eines Produkts zum Ergebnis?",
   "Und: Was könnte man mit der frei werdenden Maschinenzeit machen?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Verlust entsteht nur durch verteilte Fixkosten – Streichen senkt das Ergebnis um 8.000 €."
   },
   {
    "option": 1,
    "rueckmeldung": "Umsatz allein reicht nicht. Der db muss positiv sein."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Höhe des Umsatzes entscheidet nicht – der DB."
   }
  ],
  "erklaerung": "Positiver DB → behalten. Anders nur, wenn die frei werdende Kapazität einen höheren DB bringen würde (Engpass) – dann wird es eine Frage des relativen db.",
  "nachlesen": "Skript 5.2 Ein Produkt streichen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-U-Z1",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet rechnet: Für 150 Hoodies Stick braucht die Maschine je 20 min, für 250 Caps je 8 min. Im Dezember stehen nur 4.150 min zur Verfügung. Wie viele Minuten fehlen?",
  "antwort": {
   "wert": 850.0,
   "einheit": "min",
   "toleranz": 0
  },
  "hilfen": [
   "Erst den Bedarf berechnen: Menge · Minuten je Stück, für beide Produkte.",
   "Bedarf − verfügbare Zeit"
  ],
  "fehler": [
   {
    "wert": 5000.0,
    "rueckmeldung": "Das ist der Bedarf. Gefragt ist, wie viel fehlt."
   },
   {
    "wert": 1850.0,
    "rueckmeldung": "Das ist der Ausfall gegenüber dem Normalmonat (6.000 min). Gefragt ist der Bedarf der Aufträge."
   },
   {
    "wert": 400.0,
    "rueckmeldung": "Du hast Stück gezählt. Rechne in Minuten."
   }
  ],
  "erklaerung": "Bedarf 3.000 + 2.000 = 5.000 min. Es fehlen 850 min – die Stickmaschine ist ein Engpass.",
  "nachlesen": "Skript 6.1 Einen Engpass erkennen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-U-Z2",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Cap Stick: db = 18,70 €, 8 min an der Stickmaschine. Wie hoch ist der relative db je Minute?",
  "antwort": {
   "wert": 2.3375,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "relativer db = db ÷ Engpasszeit"
  ],
  "fehler": [
   {
    "wert": 18.7,
    "rueckmeldung": "Das ist der absolute db. Teile durch die Minuten an der Engpassmaschine."
   },
   {
    "wert": 3.125,
    "rueckmeldung": "Du hast den Preis geteilt. Nimm den db."
   },
   {
    "wert": 1.7875,
    "rueckmeldung": "Du hast Fixkosten (Leasing) abgezogen. Die Fixkosten fallen ohnehin an – im Engpass zählt nur der db."
   }
  ],
  "erklaerung": "18,70 € ÷ 8 min = 2,34 € je Minute.",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-U-Z3",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Hoodie Stick: db = 38,50 €, 20 min an der Stickmaschine. Wie hoch ist der relative db je Minute?",
  "antwort": {
   "wert": 1.925,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "relativer db = db ÷ Engpasszeit"
  ],
  "fehler": [
   {
    "wert": 38.5,
    "rueckmeldung": "Das ist der absolute db. Teile durch die Minuten."
   },
   {
    "wert": 2.75,
    "rueckmeldung": "Du hast den Preis geteilt. Nimm den db."
   }
  ],
  "erklaerung": "38,50 € ÷ 20 min = 1,93 € je Minute (genau 1,925 €).",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-U-A1",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Hoodie Stick: db 38,50 €, relativer db 1,93 €/min. Cap: db 18,70 €, relativer db 2,34 €/min. Was soll Mehmet im Dezember zuerst sticken?",
  "optionen": [
   "Hoodies, weil sie den höheren db haben",
   "Beides zur Hälfte",
   "Caps, weil sie je Engpass-Minute mehr bringen",
   "Hoodies, weil sie teurer verkauft werden"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Knapp ist die Zeit, nicht die Stückzahl."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der absolute db zählt nur, wenn genug Kapazität da ist. Im Engpass zählt der db je Minute."
   },
   {
    "option": 1,
    "rueckmeldung": "Halbe-halbe verschenkt DB – die Rangfolge zählt."
   },
   {
    "option": 3,
    "rueckmeldung": "Der Preis entscheidet nicht, sondern der db je Engpass-Minute."
   }
  ],
  "erklaerung": "Im Engpass entscheidet der relative db: Cap 2,34 €/min > Hoodie 1,93 €/min. Also zuerst alle 250 Caps.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-U-Z4",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "mehmet",
  "typ": "zahl",
  "frage": "Mehmet stickt zuerst alle 250 Caps (8 min je Cap). Von den 4.150 min bleibt der Rest für Hoodies Stick (20 min je Hoodie). Wie viele Hoodies schafft die Maschine noch?",
  "antwort": {
   "wert": 107.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Restzeit = 4.150 − 250 · 8",
   "Restzeit ÷ 20 – und dann?"
  ],
  "fehler": [
   {
    "wert": 108.0,
    "rueckmeldung": "Aufgerundet! Für den 108. Hoodie reicht die Zeit nicht mehr. Hier wird abgerundet."
   },
   {
    "wert": 107.5,
    "rueckmeldung": "Halbe Hoodies gibt es nicht – abrunden."
   },
   {
    "wert": 150.0,
    "rueckmeldung": "So viele wären bestellt, aber die Zeit reicht nicht."
   },
   {
    "wert": 207.0,
    "rueckmeldung": "Du hast die Zeit für die Caps nicht abgezogen."
   }
  ],
  "erklaerung": "4.150 − 2.000 = 2.150 min; 2.150 ÷ 20 = 107,5 → 107 Hoodies (Rest 10 min).",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-U-Z5",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Dezemberplan: 250 Caps (db 18,70 €) und 107 Hoodies Stick (db 38,50 €). Wie hoch ist der DB der Stickmaschine?",
  "antwort": {
   "wert": 8794.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = Summe aus Menge · db"
  ],
  "fehler": [
   {
    "wert": 8449.1,
    "rueckmeldung": "Das ist der DB nach dem absoluten db (Hoodies zuerst). Mit Caps zuerst ist er höher."
   },
   {
    "wert": 10450.0,
    "rueckmeldung": "Das wäre der DB eines Normalmonats. Im Dezember reicht die Zeit nicht für alles."
   },
   {
    "wert": 12135.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "250 · 18,70 € + 107 · 38,50 € = 4.675 € + 4.119,50 € = 8.794,50 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-A1",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "sophie",
  "typ": "auswahl",
  "frage": "Sophie: „Im Januar ist der Siebdruck 1.900 Minuten verfügbar. Geplant sind 800 Stoffbeutel (1,5 min) und 400 Vereinsshirts (2 min).“ Liegt ein Engpass vor?",
  "optionen": [
   "Ja, der Bedarf von 2.000 min ist größer als 1.900 min.",
   "Nein, 1.900 min reichen.",
   "Ja, weil der Siebdruck nur zu 25 % ausgelastet ist.",
   "Das lässt sich ohne Preise nicht sagen."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Bedarf = Summe aus Menge · Minuten."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "800 · 1,5 + 400 · 2 = 2.000 min – das sind 100 min zu viel."
   },
   {
    "option": 2,
    "rueckmeldung": "Die 25 % gelten bei 8.000 min. Im Januar sind es nur 1.900 min."
   },
   {
    "option": 3,
    "rueckmeldung": "Für den Engpass zählen nur Zeiten, keine Preise."
   }
  ],
  "erklaerung": "Bedarf 1.200 + 800 = 2.000 min > 1.900 min. Ein Engpass liegt vor.",
  "nachlesen": "Skript 6.1 Einen Engpass erkennen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-A2",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Der DTF-Drucker spinnt. Wir müssen untersuchen, welcher Auftrag gestrichen werden kann. T-Shirt Print: db = 15,00 €, 4 min am DTF-Drucker. Wie hoch ist der relative db?",
  "antwort": {
   "wert": 3.75,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "relativer db = db ÷ Engpasszeit"
  ],
  "fehler": [
   {
    "wert": 15.0,
    "rueckmeldung": "Das ist der absolute db."
   },
   {
    "wert": 5.5,
    "rueckmeldung": "Du hast den Preis geteilt."
   }
  ],
  "erklaerung": "15 € ÷ 4 min = 3,75 € je Minute.",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-A3",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Der DTF-Drucker schafft nur 3.500 min. Rangfolge nach relativem db: zuerst alle 600 T-Shirts (4 min), dann Hoodies Print (8 min, bis zu 300 Stück). Wie viele Hoodies Print können gedruckt werden?",
  "antwort": {
   "wert": 137.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Restzeit = 3.500 − 600 · 4",
   "Restzeit ÷ 8, abrunden"
  ],
  "fehler": [
   {
    "wert": 138.0,
    "rueckmeldung": "Aufgerundet – für den 138. Hoodie reicht die Zeit nicht."
   },
   {
    "wert": 137.5,
    "rueckmeldung": "Halbe Hoodies gibt es nicht – abrunden."
   },
   {
    "wert": 300.0,
    "rueckmeldung": "So viele wären bestellt. Reicht die Zeit?"
   }
  ],
  "erklaerung": "3.500 − 2.400 = 1.100 min; 1.100 ÷ 8 = 137,5 → 137 Hoodies.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-A4",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "DTF-Plan: 600 T-Shirts (db 15,00 €) und 137 Hoodies Print (db 27,50 €). Wie hoch ist der DB am DTF-Drucker?",
  "antwort": {
   "wert": 12767.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Summe aus Menge · db"
  ],
  "fehler": [
   {
    "wert": 12375.0,
    "rueckmeldung": "Das ist der DB, wenn die Hoodies zuerst kommen (absoluter db). Er ist niedriger."
   },
   {
    "wert": 17250.0,
    "rueckmeldung": "Das ist der Normalmonat."
   }
  ],
  "erklaerung": "600 · 15 € + 137 · 27,50 € = 9.000 € + 3.767,50 € = 12.767,50 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-A5",
  "station": 6,
  "kann": [
   "K13"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Rechnerisch optimal sind im Dezember nur 107 statt 150 Hoodies Stick. Lina ist unglücklich. Welches Argument spricht dafür, vom optimalen Programm abzuweichen?",
  "optionen": [
   "Der Hoodie Stick hat den höheren absoluten db.",
   "Hoodies sind teurer als Caps.",
   "Die Hoodies brauchen mehr Garn.",
   "Ein Firmenkunde bestellt Hoodies und Caps nur zusammen. Fehlen die Hoodies, springt er ganz ab."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Gesucht ist ein Grund, den die Rechnung nicht erfasst."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der absolute db ist im Engpass gerade nicht entscheidend."
   },
   {
    "option": 1,
    "rueckmeldung": "Der Preis ändert nichts an der Rangfolge."
   },
   {
    "option": 2,
    "rueckmeldung": "Mehr Garn ist eher ein Argument für die Caps."
   }
  ],
  "erklaerung": "Verbundbeziehungen zwischen Produkten (Kunde kauft nur das Paket) und Kundenbindung sind Gründe, vom rechnerischen Optimum abzuweichen.",
  "nachlesen": "Skript 6.4 Grenzen des optimalen Programms",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-B1",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bank will den relativen db je Maschinenstunde sehen. Hoodie Print: db = 27,50 €, 8 min am DTF-Drucker. Wie hoch ist der relative db je Stunde?",
  "antwort": {
   "wert": 206.25,
   "einheit": "€/h",
   "toleranz": 0.01
  },
  "hilfen": [
   "Erst je Minute rechnen, dann auf 60 Minuten hochrechnen.",
   "Oder: Wie viele Hoodies schafft der Drucker in einer Stunde?"
  ],
  "fehler": [
   {
    "wert": 3.4375,
    "rueckmeldung": "Das ist der Wert je Minute. Gefragt ist je Stunde – Einheit umrechnen!"
   },
   {
    "wert": 220.0,
    "rueckmeldung": "Multiplizieren ist falsch – teilen und dann mal 60."
   },
   {
    "wert": 343.75,
    "rueckmeldung": "Eine Stunde hat 60 Minuten, nicht 100."
   }
  ],
  "erklaerung": "27,50 € ÷ 8 min = 3,4375 € je min · 60 = 206,25 € je Stunde (7,5 Hoodies je Stunde).",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-B2",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Sophie: „Der DTF-Drucker läuft diese Woche nur 60 Stunden.“ Rangfolge: zuerst alle 600 T-Shirts (4 min), dann Hoodies Print (8 min, bis zu 300 Stück). Wie viele Hoodies Print sind möglich?",
  "antwort": {
   "wert": 150.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "60 Stunden in Minuten umrechnen!",
   "Restzeit nach den T-Shirts ÷ 8, abrunden"
  ],
  "fehler": [
   {
    "wert": 137.0,
    "rueckmeldung": "Das ist das Ergebnis bei 3.500 min. Diese Woche sind es 60 h = 3.600 min."
   },
   {
    "wert": 300.0,
    "rueckmeldung": "So viele wären bestellt. Reicht die Zeit?"
   },
   {
    "wert": 450.0,
    "rueckmeldung": "Du hast die Zeit der T-Shirts nicht abgezogen."
   }
  ],
  "erklaerung": "60 h = 3.600 min; 3.600 − 2.400 = 1.200 min; 1.200 ÷ 8 = 150 Hoodies.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-B3",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Plan bei 3.600 min: 600 T-Shirts (db 15,00 €) und 150 Hoodies Print (db 27,50 €). Wie hoch ist der DB am DTF-Drucker?",
  "antwort": {
   "wert": 13125.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Summe aus Menge · db"
  ],
  "fehler": [
   {
    "wert": 12750.0,
    "rueckmeldung": "Das ist der DB mit Hoodies zuerst (absoluter db) – er ist niedriger."
   },
   {
    "wert": 17250.0,
    "rueckmeldung": "Das ist der Normalmonat."
   }
  ],
  "erklaerung": "9.000 € + 150 · 27,50 € = 13.125 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-B4",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Störung im Siebdruck: nur 1.500 min. Laut Rahmenvertrag müssen mindestens 200 Vereinsshirts (2 min) gedruckt werden. Danach kommen die Stoffbeutel (1,5 min, relativer db am höchsten, bis zu 800 Stück). Wie viele Stoffbeutel sind möglich?",
  "antwort": {
   "wert": 733.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Zuerst die Pflichtmenge einplanen: 200 · 2 min.",
   "Restzeit ÷ 1,5, abrunden"
  ],
  "fehler": [
   {
    "wert": 800.0,
    "rueckmeldung": "Die Pflichtmenge fehlt: Die 200 Vereinsshirts kommen zuerst, auch wenn ihr relativer db niedriger ist."
   },
   {
    "wert": 734.0,
    "rueckmeldung": "Aufgerundet – für den 734. Beutel reicht die Zeit nicht."
   },
   {
    "wert": 733.33,
    "rueckmeldung": "Halbe Beutel gibt es nicht – abrunden."
   }
  ],
  "erklaerung": "1.500 − 400 = 1.100 min; 1.100 ÷ 1,5 = 733,3 → 733 Beutel.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-C-B5",
  "station": 6,
  "kann": [
   "K13"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Die Vereinsshirts haben den kleinsten relativen db. Im Engpass lassen wir sie einfach ganz weg!“ Wie beurteilst du das?",
  "optionen": [
   "Rechnerisch nachvollziehbar, aber der Rahmenvertrag verlangt 200 Stück. Außerdem steht die Beziehung zum TSV auf dem Spiel.",
   "Richtig, der kleinste relative db fliegt immer raus.",
   "Falsch, weil die Vereinsshirts den kleinsten Preis haben.",
   "Falsch, weil man im Engpass immer alle Produkte gleich kürzt."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Gibt es Verpflichtungen, die vor der Rangfolge stehen?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Pflichtmengen gehen vor – sie werden vor der Rangfolge eingeplant."
   },
   {
    "option": 2,
    "rueckmeldung": "Der Preis bestimmt die Rangfolge nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Gleich kürzen verschenkt DB. Es gilt die Rangfolge – nach den Pflichtmengen."
   }
  ],
  "erklaerung": "Vertragliche Pflichtmengen und Kundenbindung sprechen gegen das reine Rechenergebnis.",
  "nachlesen": "Skript 6.4 Grenzen des optimalen Programms",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K11-1",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Stoffbeutel: db = 9,20 €, 1,50 min im Siebdruck. Wie hoch ist der relative db?",
  "antwort": {
   "wert": 6.133333333333334,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "db ÷ Engpasszeit"
  ],
  "fehler": [
   {
    "wert": 9.2,
    "rueckmeldung": "Das ist der absolute db."
   },
   {
    "wert": 13.8,
    "rueckmeldung": "Teilen, nicht multiplizieren."
   }
  ],
  "erklaerung": "9,20 € ÷ 1,5 min = 6,13 € je Minute.",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K11-2",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Lina will beim relativen db die Leasingrate der Stickmaschine anteilig vom db abziehen. Was sagst du?",
  "optionen": [
   "Gute Idee, dann wird es genauer.",
   "Ja, aber nur beim Produkt mit dem höchsten db.",
   "Ja, weil die Stickmaschine der Engpass ist.",
   "Nein. Die Leasingrate ist fix und fällt in jedem Fall an. Sie ändert nichts an der Rangfolge und gehört nicht in den relativen db."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Ändert sich die Leasingrate, wenn Mehmet eine Cap mehr stickt?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Fixkosten bleiben gleich, egal was gestickt wird. Sie verfälschen nur die Rangfolge."
   },
   {
    "option": 1,
    "rueckmeldung": "Fixkosten gehören bei keinem Produkt in den relativen db."
   },
   {
    "option": 2,
    "rueckmeldung": "Auch an der Engpassmaschine bleiben ihre Fixkosten gleich."
   }
  ],
  "erklaerung": "Relativer db = (p − kv) ÷ Engpasszeit. Fixkosten bleiben außen vor.",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K11-3",
  "station": 6,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Ein Fall für die Bank: Bei einem Maschinenbauer ist eine Fräse der Engpass. Die Kapazität der Fräse wird in Stunden geplant. Produkt X hat einen db von 42 € und braucht 12 Minuten auf der Fräse. Wie hoch ist der relative db je Maschinenstunde?",
  "antwort": {
   "wert": 210.0,
   "einheit": "€/h",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie viele Stück X schafft die Fräse in einer Stunde?"
  ],
  "fehler": [
   {
    "wert": 3.5,
    "rueckmeldung": "Das ist der Wert je Minute. Die Kapazität ist in Stunden angegeben – umrechnen!"
   },
   {
    "wert": 504.0,
    "rueckmeldung": "Multiplizieren ist falsch."
   },
   {
    "wert": 350.0,
    "rueckmeldung": "12 Minuten sind 0,2 Stunden, nicht 0,12."
   }
  ],
  "erklaerung": "60 min ÷ 12 min = 5 Stück je Stunde; 5 · 42 € = 210 € je Stunde.",
  "nachlesen": "Skript 6.2 Relativer Deckungsbeitrag",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K12-1",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "auswahl",
  "frage": "Siebdruck im Engpass, ohne Pflichtmenge: Stoffbeutel 6,13 €/min, Vereinsshirt 2,10 €/min. Welches Produkt kommt zuerst?",
  "optionen": [
   "Vereinsshirt, weil es mehr Minuten braucht",
   "Vereinsshirt, wegen des Vertrags mit dem TSV",
   "Stoffbeutel, wegen des höheren relativen db",
   "Beide gleichzeitig"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Ohne Pflichtmenge entscheidet nur die Rangfolge."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Mehr Minuten sind im Engpass eher schlecht."
   },
   {
    "option": 1,
    "rueckmeldung": "Hier ist keine Pflichtmenge vorgegeben."
   },
   {
    "option": 3,
    "rueckmeldung": "Es gilt die Rangfolge."
   }
  ],
  "erklaerung": "Ohne Pflichtmenge: höchster relativer db zuerst – die Stoffbeutel.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K12-2",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "sophie",
  "typ": "zahl",
  "frage": "Siebdruck 1.500 min, Pflicht 200 Vereinsshirts (db 4,20 €), dann 733 Stoffbeutel (db 9,20 €). Wie hoch ist der DB im Siebdruck?",
  "antwort": {
   "wert": 7583.6,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Summe aus Menge · db"
  ],
  "fehler": [
   {
    "wert": 7990.0,
    "rueckmeldung": "Das ist der DB ohne Pflichtmenge (800 Beutel, 150 Shirts). Der Vertrag verlangt aber 200 Shirts."
   },
   {
    "wert": 9040.0,
    "rueckmeldung": "Das ist der Normalmonat."
   }
  ],
  "erklaerung": "200 · 4,20 € + 733 · 9,20 € = 840 € + 6.743,60 € = 7.583,60 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K12-3",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Bank will das Betriebsergebnis für Dezember: Die Stickmaschine bringt 8.794,50 € DB, alle anderen Produkte zusammen 26.290 €. Fixkosten 26.900 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 8184.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Alle DB addieren, dann die Fixkosten abziehen."
  ],
  "fehler": [
   {
    "wert": 35084.5,
    "rueckmeldung": "Das ist der gesamte DB. Die Fixkosten fehlen."
   },
   {
    "wert": 7839.1,
    "rueckmeldung": "Das wäre das Ergebnis mit dem absoluten db (Hoodies zuerst)."
   },
   {
    "wert": -18105.5,
    "rueckmeldung": "Die anderen Produkte fehlen."
   }
  ],
  "erklaerung": "26.290 € + 8.794,50 € − 26.900 € = 8.184,50 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K13-1",
  "station": 6,
  "kann": [
   "K13"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Welcher Grund spricht gegen das rechnerisch optimale Programm?",
  "optionen": [
   "Ein Produkt hat einen niedrigen relativen db.",
   "Stammkunden erwarten ein vollständiges Sortiment und wandern sonst ab.",
   "Die Fixkosten sind hoch.",
   "Der Engpass ist sehr knapp."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Gesucht ist ein Grund außerhalb der Rechnung."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Genau deshalb steht das Produkt hinten – das ist Teil der Rechnung."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Fixkosten ändern nichts an der Rangfolge."
   },
   {
    "option": 3,
    "rueckmeldung": "Gerade dann ist die Rangfolge wichtig."
   }
  ],
  "erklaerung": "Sortimentsverbund und Kundenbindung sind typische Gründe, vom Optimum abzuweichen.",
  "nachlesen": "Skript 6.4 Grenzen des optimalen Programms",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K13-2",
  "station": 6,
  "kann": [
   "K13"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Wenn Mehmet wieder gesund ist, ist das Problem doch weg.“ Welche Lösung setzt am Engpass selbst an?",
  "optionen": [
   "die Rangfolge noch einmal berechnen",
   "den Preis der Caps senken",
   "die Fixkosten senken",
   "Überstunden oder eine zweite Stickmaschine, um die Kapazität zu erhöhen"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Engpass heißt: zu wenig Kapazität."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Rangfolge hilft mit dem Engpass zu leben – beseitigt ihn aber nicht."
   },
   {
    "option": 1,
    "rueckmeldung": "Ein niedrigerer Preis erhöht die Nachfrage – der Engpass wird schlimmer."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Fixkosten ändern nichts an der Kapazität."
   }
  ],
  "erklaerung": "Den Engpass beseitigen heißt Kapazität erhöhen – genau dafür will Jana den Kredit für eine zweite Stickmaschine.",
  "nachlesen": "Skript 6.4 Grenzen des optimalen Programms",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-W-K13-3",
  "station": 6,
  "kann": [
   "K13"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Fall für die Bank: Ein Werk verzichtet laut optimalem Programm auf Produkt C. C ist aber das Einstiegsprodukt, über das viele Kunden später teurere Produkte kaufen. Wie beurteilst du das optimale Programm?",
  "optionen": [
   "Es ist zu prüfen: Ein Verzicht auf C kann künftige Deckungsbeiträge anderer Produkte gefährden, die die Rechnung nicht zeigt.",
   "Es gilt trotzdem uneingeschränkt.",
   "Es ist falsch gerechnet.",
   "C sollte zuerst produziert werden, egal wie hoch sein relativer db ist."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Die Rechnung betrachtet nur eine Periode."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die Rechnung kennt keine Folgekäufe – das muss man ergänzend beurteilen."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Rechnung kann stimmen. Sie bildet nur nicht alles ab."
   },
   {
    "option": 3,
    "rueckmeldung": "Das wäre zu pauschal. Man muss abwägen, wie viel C wirklich nötig ist."
   }
  ],
  "erklaerung": "Das optimale Programm ist eine kurzfristige Rechnung. Verbundeffekte und künftige Käufe müssen ergänzend beurteilt werden.",
  "nachlesen": "Skript 6.4 Grenzen des optimalen Programms",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-V-1-T1",
  "station": 6,
  "kann": [
   "K11",
   "K12"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Metallwerk. Engpass ist eine Laserschneidanlage mit 200 Stunden im Monat. Halterung: db 18 €, 6 min, Absatz bis 1.000 Stück; Gehäuse: db 36 €, 18 min, Absatz bis 400 Stück; Blende: db 9 €, 2 min, Absatz bis 1.500 Stück. Ein Großkunde verlangt mindestens 200 Gehäuse. Wie viele Halterungen werden im optimalen Programm hergestellt?",
  "antwort": {
   "wert": 900.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Stunden in Minuten umrechnen.",
   "Pflichtmenge zuerst, dann nach relativem db: Blende 4,50 €, Halterung 3 €, Gehäuse 2 € je Minute."
  ],
  "fehler": [
   {
    "wert": 1000.0,
    "rueckmeldung": "Die Pflichtmenge fehlt: 200 Gehäuse kommen zuerst und brauchen 3.600 min."
   },
   {
    "wert": 800.0,
    "rueckmeldung": "Du hast nach dem absoluten db sortiert. Im Engpass zählt der db je Minute."
   },
   {
    "wert": 33.0,
    "rueckmeldung": "Rechne 200 Stunden in Minuten um."
   }
  ],
  "erklaerung": "12.000 min − 3.600 (Gehäuse) − 3.000 (1.500 Blenden) = 5.400 min; 5.400 ÷ 6 = 900 Halterungen.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-V-1-T2",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Metallwerk weiter: Das optimale Programm lautet 200 Gehäuse, 1.500 Blenden, 900 Halterungen. Wie hoch ist der Deckungsbeitrag?",
  "antwort": {
   "wert": 36900.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Summe aus Menge · db"
  ],
  "fehler": [
   {
    "wert": 37476.0,
    "rueckmeldung": "Das ist der DB ohne Pflichtmenge – höher, aber vertraglich nicht erlaubt."
   },
   {
    "wert": 28800.0,
    "rueckmeldung": "Das ist der DB nach absolutem db."
   },
   {
    "wert": 45900.0,
    "rueckmeldung": "Das wäre der DB, wenn alles produziert werden könnte."
   }
  ],
  "erklaerung": "200 · 36 € + 1.500 · 9 € + 900 · 18 € = 7.200 € + 13.500 € + 16.200 € = 36.900 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S6-V-1-T3",
  "station": 6,
  "kann": [
   "K12"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Metallwerk weiter: DB = 36.900 €, Fixkosten 30.000 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 6900.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB − Kf"
  ],
  "fehler": [
   {
    "wert": 36900.0,
    "rueckmeldung": "Das ist der DB."
   },
   {
    "wert": 7476.0,
    "rueckmeldung": "Das ist das Ergebnis ohne Pflichtmenge."
   }
  ],
  "erklaerung": "36.900 € − 30.000 € = 6.900 €.",
  "nachlesen": "Skript 6.3 Das optimale Produktionsprogramm",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-U-A1",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina: „Die Caps gehen ab! Der Umsatz steigt jeden Monat deutlich, und Konkurrenten fangen auch damit an.“ In welcher Phase des Produktlebenszyklus stehen die Caps?",
  "optionen": [
   "Einführung",
   "Wachstum",
   "Reife",
   "Sättigung",
   "Rückgang"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Achte auf Umsatz und Wachstum: steigend, flach oder fallend?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "In der Einführung ist das Produkt neu und kaum bekannt. Die Caps verkaufen sich schon stark."
   },
   {
    "option": 2,
    "rueckmeldung": "In der Reife wächst der Umsatz nur noch langsam."
   },
   {
    "option": 3,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Sättigung“ sieht der Verlauf anders aus."
   },
   {
    "option": 4,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Rückgang“ sieht der Verlauf anders aus."
   }
  ],
  "erklaerung": "Stark steigender Umsatz und neue Konkurrenten kennzeichnen die Wachstumsphase.",
  "nachlesen": "Skript 7.1 Der Produktlebenszyklus",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-U-A2",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Vereinsshirts: Der Markt für Vereinskleidung in der Region wächst kaum. DRUCKREIF ist dort Marktführer, deutlich vor dem nächsten Anbieter. Wo steht das Vereinsshirt im Portfolio?",
  "optionen": [
   "Fragezeichen",
   "Star",
   "Cash-Cow",
   "Armer Hund"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Zwei Fragen: Wächst der Markt stark? Ist DRUCKREIF größer als der stärkste Konkurrent?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Fragezeichen haben einen kleinen Marktanteil."
   },
   {
    "option": 1,
    "rueckmeldung": "Für einen Star müsste der Markt stark wachsen."
   },
   {
    "option": 3,
    "rueckmeldung": "Prüfe beide Achsen: Marktwachstum hoch oder niedrig? Relativer Marktanteil hoch oder niedrig?"
   }
  ],
  "erklaerung": "Hoher relativer Marktanteil bei niedrigem Wachstum: Cash-Cow. Das Produkt bringt stetig Geld, braucht aber wenig Investitionen.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-U-A3",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Lina hat eine Upcycling-Jacke entworfen. Der Markt für Upcycling-Mode wächst stark, DRUCKREIF hat dort noch kaum Kunden. Wo steht die Jacke im Portfolio?",
  "optionen": [
   "Fragezeichen",
   "Star",
   "Cash-Cow",
   "Armer Hund"
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Zwei Fragen: Wächst der Markt stark? Ist DRUCKREIF größer als der stärkste Konkurrent?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Für einen Star bräuchte DRUCKREIF schon einen hohen Marktanteil."
   },
   {
    "option": 2,
    "rueckmeldung": "Prüfe beide Achsen: Marktwachstum hoch oder niedrig? Relativer Marktanteil hoch oder niedrig?"
   },
   {
    "option": 3,
    "rueckmeldung": "Der Markt wächst stark – ein Armer Hund steht in einem stagnierenden Markt."
   }
  ],
  "erklaerung": "Hohes Wachstum, kleiner Marktanteil: Fragezeichen. Entweder investieren oder aufgeben.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-U-Z1",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Im regionalen Markt für bestickte Caps hat DRUCKREIF einen Marktanteil von 30 %. Der stärkste Konkurrent hat 20 %. Wie hoch ist der relative Marktanteil von DRUCKREIF?",
  "antwort": {
   "wert": 1.5,
   "einheit": "",
   "toleranz": 0.01
  },
  "hilfen": [
   "Relativer Marktanteil = eigener Anteil ÷ Anteil des stärksten Konkurrenten"
  ],
  "fehler": [
   {
    "wert": 0.6666666666666666,
    "rueckmeldung": "Umgekehrt: eigener Anteil oben, Konkurrent unten."
   },
   {
    "wert": 10.0,
    "rueckmeldung": "Das ist die Differenz. Gesucht ist das Verhältnis."
   }
  ],
  "erklaerung": "30 % ÷ 20 % = 1,5. Ein Wert über 1 heißt: DRUCKREIF ist Marktführer.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-U-A4",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Welche Normstrategie passt zu einem Fragezeichen wie der Upcycling-Jacke?",
  "optionen": [
   "abschöpfen, nichts mehr investieren",
   "sofort vom Markt nehmen",
   "Preis senken, bis es ein Armer Hund ist",
   "investieren, um Marktanteil zu gewinnen – oder rechtzeitig aufgeben"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Fragezeichen stehen in Märkten mit Zukunft."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Abschöpfen passt zur Cash-Cow."
   },
   {
    "option": 1,
    "rueckmeldung": "Sofort aufgeben verschenkt die Chance in einem wachsenden Markt."
   },
   {
    "option": 2,
    "rueckmeldung": "Das wäre ein Rückschritt."
   }
  ],
  "erklaerung": "Fragezeichen: gezielt investieren, damit ein Star daraus wird. Wenn das nicht gelingt, aufgeben.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-U-A5",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "ueben",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "DB-Analyse für die Bank: T-Shirt 9.000 €, Hoodie Print 8.250 €, Stoffbeutel 7.360 €, Hoodie Stick 5.775 €, Cap 4.675 €, Vereinsshirt 1.680 €. Was zeigt die Analyse?",
  "optionen": [
   "Alle Produkte tragen zur Fixkostendeckung bei. T-Shirt, Hoodie Print und Stoffbeutel bringen zusammen fast zwei Drittel des DB.",
   "Das Vereinsshirt sollte gestrichen werden, weil es den kleinsten DB hat.",
   "Die Caps sind das schwächste Produkt.",
   "Der Umsatz ist die wichtigste Größe."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Sind alle DB positiv? Wer trägt am meisten?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Ein kleiner positiver DB ist immer noch ein Beitrag – Streichen würde schaden."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Caps haben nicht den kleinsten DB, und sie wachsen stark."
   },
   {
    "option": 3,
    "rueckmeldung": "Die DB-Analyse schaut auf den DB, nicht auf den Umsatz."
   }
  ],
  "erklaerung": "Alle DB sind positiv. Die drei größten bringen 24.610 € von 36.740 € (67 %).",
  "nachlesen": "Skript 7.3 Das Sortiment beurteilen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-A1",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Der Hoodie Print verkauft sich seit über einem Jahr gleichbleibend gut. Der Umsatz ist hoch, wächst aber kaum noch. Phase?",
  "optionen": [
   "Einführung",
   "Wachstum",
   "Reife",
   "Sättigung",
   "Rückgang"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Achte auf Umsatz und Wachstum: steigend, flach oder fallend?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Einführung“ sieht der Verlauf anders aus."
   },
   {
    "option": 1,
    "rueckmeldung": "Im Wachstum steigt der Umsatz noch kräftig."
   },
   {
    "option": 3,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Sättigung“ sieht der Verlauf anders aus."
   },
   {
    "option": 4,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Rückgang“ sieht der Verlauf anders aus."
   }
  ],
  "erklaerung": "Hoher Umsatz, kaum Wachstum: Reife.",
  "nachlesen": "Skript 7.1 Der Produktlebenszyklus",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-A2",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "mehmet",
  "typ": "auswahl",
  "frage": "Mehmet: „Bei den Caps sind wir regional die Größten, und der Markt wächst stark.“ Wo stehen die Caps im Portfolio?",
  "optionen": [
   "Fragezeichen",
   "Star",
   "Cash-Cow",
   "Armer Hund"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "Zwei Fragen: Wächst der Markt stark? Ist DRUCKREIF größer als der stärkste Konkurrent?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Fragezeichen haben einen kleinen Marktanteil."
   },
   {
    "option": 2,
    "rueckmeldung": "Eine Cash-Cow steht in einem langsam wachsenden Markt."
   },
   {
    "option": 3,
    "rueckmeldung": "Prüfe beide Achsen: Marktwachstum hoch oder niedrig? Relativer Marktanteil hoch oder niedrig?"
   }
  ],
  "erklaerung": "Hohes Wachstum und hoher Marktanteil: Star.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-A3",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "lina",
  "typ": "zahl",
  "frage": "Lina hat recherchiert: Der regionale Markt für bedruckte Hoodies hatte 2025 ein Volumen von 80.000 €, 2026 sind es 92.000 €. Wie hoch ist das Marktwachstum in Prozent?",
  "antwort": {
   "wert": 15.0,
   "einheit": "%",
   "toleranz": 0.1
  },
  "hilfen": [
   "Wachstum = Zuwachs ÷ Vorjahr · 100"
  ],
  "fehler": [
   {
    "wert": 12000.0,
    "rueckmeldung": "Das ist der Zuwachs in Euro. Gesucht ist die Prozentzahl."
   },
   {
    "wert": 13.043478260869565,
    "rueckmeldung": "Teile durch das Vorjahr (80.000 €), nicht durch das neue Jahr."
   }
  ],
  "erklaerung": "12.000 € ÷ 80.000 € · 100 = 15 %.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-A4",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Welche Normstrategie passt zur Cash-Cow Vereinsshirt?",
  "optionen": [
   "stark investieren",
   "sofort aufgeben",
   "abschöpfen: Gewinne mitnehmen, wenig investieren",
   "neue Märkte erobern"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Cash-Cows stehen in gesättigten Märkten."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Investitionen lohnen sich eher bei Stars und Fragezeichen."
   },
   {
    "option": 1,
    "rueckmeldung": "Eine Cash-Cow bringt stetig Geld – Aufgeben wäre verschenkt."
   },
   {
    "option": 3,
    "rueckmeldung": "Dafür fehlt das Marktwachstum."
   }
  ],
  "erklaerung": "Cash-Cows werden abgeschöpft. Mit dem Geld aus den Cash-Cows finanziert man Stars und Fragezeichen.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-A5",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "A",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Gesamturteil für die Bank zum Vereinsshirt (DB +1.680 €, Cash-Cow, Rahmenvertrag mit dem TSV):",
  "optionen": [
   "streichen, weil es den kleinsten DB hat",
   "stark ausbauen, weil es Marktführer ist",
   "auslaufen lassen, weil es in der Rückgangsphase ist",
   "behalten und abschöpfen: Es trägt zur Fixkostendeckung bei und bindet Kunden, aber keine Investitionen"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Nimm DB-Analyse und Portfolio zusammen."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Ein positiver DB ist ein Beitrag – Streichen senkt das Ergebnis."
   },
   {
    "option": 1,
    "rueckmeldung": "Der Markt wächst kaum – Ausbau lohnt sich wenig."
   },
   {
    "option": 2,
    "rueckmeldung": "Es stagniert, ist aber nicht im Rückgang."
   }
  ],
  "erklaerung": "Positiver DB, sichere Cash-Cow, Kundenbindung: behalten, aber nicht investieren.",
  "nachlesen": "Skript 7.3 Das Sortiment beurteilen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-B1",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "lina",
  "typ": "auswahl",
  "frage": "Linas Upcycling-Jacke kommt nächsten Monat in den Shop. Kaum jemand kennt sie, die Werbekosten sind hoch. Phase?",
  "optionen": [
   "Einführung",
   "Wachstum",
   "Reife",
   "Sättigung",
   "Rückgang"
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Achte auf Umsatz und Wachstum: steigend, flach oder fallend?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Wachstum“ sieht der Verlauf anders aus."
   },
   {
    "option": 2,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Reife“ sieht der Verlauf anders aus."
   },
   {
    "option": 3,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Sättigung“ sieht der Verlauf anders aus."
   },
   {
    "option": 4,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Rückgang“ sieht der Verlauf anders aus."
   }
  ],
  "erklaerung": "Neues Produkt, wenig Umsatz, hohe Kosten: Einführung.",
  "nachlesen": "Skript 7.1 Der Produktlebenszyklus",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-B2",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Eine Druckerei bietet bedruckte Tassen an. Der Markt stagniert, die Druckerei hat nur einen kleinen Anteil. Wo stehen die Tassen?",
  "optionen": [
   "Fragezeichen",
   "Star",
   "Cash-Cow",
   "Armer Hund"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Zwei Fragen: Wächst der Markt stark? Ist DRUCKREIF größer als der stärkste Konkurrent?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Prüfe beide Achsen: Marktwachstum hoch oder niedrig? Relativer Marktanteil hoch oder niedrig?"
   },
   {
    "option": 1,
    "rueckmeldung": "Prüfe beide Achsen: Marktwachstum hoch oder niedrig? Relativer Marktanteil hoch oder niedrig?"
   },
   {
    "option": 2,
    "rueckmeldung": "Für eine Cash-Cow bräuchte die Druckerei einen hohen Marktanteil."
   }
  ],
  "erklaerung": "Niedriges Wachstum, kleiner Marktanteil: Armer Hund.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-B3",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Bei Stoffbeuteln hat DRUCKREIF regional 12 % Marktanteil, der Marktführer 24 %. Wie hoch ist der relative Marktanteil von DRUCKREIF?",
  "antwort": {
   "wert": 0.5,
   "einheit": "",
   "toleranz": 0.01
  },
  "hilfen": [
   "Eigener Anteil ÷ Anteil des stärksten Konkurrenten"
  ],
  "fehler": [
   {
    "wert": 2.0,
    "rueckmeldung": "Umgekehrt: eigener Anteil oben."
   },
   {
    "wert": 12.0,
    "rueckmeldung": "Das ist die Differenz."
   }
  ],
  "erklaerung": "12 % ÷ 24 % = 0,5. DRUCKREIF ist nur halb so groß wie der Marktführer.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-B4",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "mehmet",
  "typ": "auswahl",
  "frage": "Welche Normstrategie passt zum Star Caps?",
  "optionen": [
   "investieren und Marktanteil halten oder ausbauen",
   "abschöpfen",
   "aufgeben",
   "Preis erhöhen und Absatz sinken lassen"
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Stars sind die Hoffnungsträger."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Abschöpfen passt zur Cash-Cow."
   },
   {
    "option": 2,
    "rueckmeldung": "Aufgeben passt höchstens zum Armen Hund."
   },
   {
    "option": 3,
    "rueckmeldung": "Das gefährdet den Marktanteil im Wachstumsmarkt."
   }
  ],
  "erklaerung": "Stars brauchen Investitionen, z. B. eine zweite Stickmaschine – genau Janas Kreditwunsch.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-C-B5",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "check",
  "stufe": "basis",
  "satz": "B",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Produkt ist im Rückgang, sein db ist aber noch positiv. Was empfiehlst du?",
  "optionen": [
   "sofort streichen",
   "stark bewerben, um den Rückgang aufzuhalten",
   "Preis unter kv senken, um Absatz zu halten",
   "vorerst behalten, solange der db positiv ist, nicht mehr investieren und ein Nachfolgeprodukt vorbereiten"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Verbinde Lebenszyklus und DB-Analyse."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Solange der db positiv ist, trägt es zur Fixkostendeckung bei."
   },
   {
    "option": 1,
    "rueckmeldung": "Im Rückgang lohnt sich Werbung meist nicht mehr."
   },
   {
    "option": 2,
    "rueckmeldung": "Unter kv verliert jedes Stück Geld."
   }
  ],
  "erklaerung": "Positiver db → kurzfristig behalten; Rückgang → keine Investitionen, Nachfolger planen.",
  "nachlesen": "Skript 7.3 Das Sortiment beurteilen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-W-K14-1",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Produkt ist ganz neu, die Kosten für Werbung sind hoch und es macht noch Verlust. Phase?",
  "optionen": [
   "Einführung",
   "Wachstum",
   "Reife",
   "Sättigung",
   "Rückgang"
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Achte auf Umsatz und Wachstum: steigend, flach oder fallend?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Wachstum“ sieht der Verlauf anders aus."
   },
   {
    "option": 2,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Reife“ sieht der Verlauf anders aus."
   },
   {
    "option": 3,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Sättigung“ sieht der Verlauf anders aus."
   },
   {
    "option": 4,
    "rueckmeldung": "Das passt nicht zu den Merkmalen. In der Phase „Rückgang“ sieht der Verlauf anders aus."
   }
  ],
  "erklaerung": "Einführung: geringer Umsatz, hohe Kosten, meist Verlust.",
  "nachlesen": "Skript 7.1 Der Produktlebenszyklus",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-W-K14-2",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Die Caps bringen einen DB von 4.675 €, alle Produkte zusammen 36.740 €. Wie viel Prozent des gesamten DB stammen von den Caps?",
  "antwort": {
   "wert": 12.724550898203592,
   "einheit": "%",
   "toleranz": 0.1
  },
  "hilfen": [
   "DB-Anteil = DB Produkt ÷ Gesamt-DB · 100"
  ],
  "fehler": [
   {
    "wert": 11.446886446886447,
    "rueckmeldung": "Das ist der Umsatzanteil. Gefragt ist der DB-Anteil."
   },
   {
    "wert": 7.858823529411764,
    "rueckmeldung": "Umgekehrt geteilt."
   }
  ],
  "erklaerung": "4.675 € ÷ 36.740 € · 100 = 12,7 %.",
  "nachlesen": "Skript 7.3 Das Sortiment beurteilen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-W-K14-3",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Ein Fall für die Bank: Ein Haushaltsgerätehersteller hat drei Cash-Cows, einen Armen Hund und keine Stars oder Fragezeichen. Wie beurteilst du das Portfolio?",
  "optionen": [
   "unausgewogen: Heute fließt Geld, aber es fehlen Produkte für die Zukunft",
   "sehr gut, weil Cash-Cows viel Geld bringen",
   "schlecht, weil Cash-Cows Verlust machen",
   "ausgewogen, weil alle vier Felder besetzt sind"
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Was passiert in fünf Jahren, wenn die Cash-Cows in den Rückgang kommen?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Kurzfristig ja – aber ohne Nachwuchs fehlt die Zukunft."
   },
   {
    "option": 2,
    "rueckmeldung": "Cash-Cows bringen in der Regel stetige Überschüsse."
   },
   {
    "option": 3,
    "rueckmeldung": "Star und Fragezeichen fehlen ganz."
   }
  ],
  "erklaerung": "Ein ausgewogenes Portfolio braucht Nachwuchs (Fragezeichen, Stars), den die Cash-Cows finanzieren.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-V-1-T1",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "zahl",
  "frage": "Für die Bank üben wir an einem Haushaltsgerätehersteller. Toaster: Marktwachstum 18 %, eigener Marktanteil 2 %, stärkster Konkurrent 30 %; Wasserkocher: Marktwachstum 2 %, eigener Marktanteil 25 %, stärkster Konkurrent 20 %; Kaffeevollautomat: Marktwachstum 15 %, eigener Marktanteil 8 %, stärkster Konkurrent 16 %; Waffeleisen: Marktwachstum 1 %, eigener Marktanteil 5 %, stärkster Konkurrent 15 %. Wie hoch ist der relative Marktanteil des Kaffeevollautomaten?",
  "antwort": {
   "wert": 0.5,
   "einheit": "",
   "toleranz": 0.01
  },
  "hilfen": [
   "Eigener Anteil ÷ Anteil des stärksten Konkurrenten"
  ],
  "fehler": [
   {
    "wert": 2.0,
    "rueckmeldung": "Umgekehrt geteilt."
   },
   {
    "wert": 8.0,
    "rueckmeldung": "Das ist der absolute Marktanteil."
   }
  ],
  "erklaerung": "8 % ÷ 16 % = 0,5.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-V-1-T2",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Haushaltsgeräte weiter: Toaster: Marktwachstum 18 %, eigener Marktanteil 2 %, stärkster Konkurrent 30 %; Wasserkocher: Marktwachstum 2 %, eigener Marktanteil 25 %, stärkster Konkurrent 20 %; Kaffeevollautomat: Marktwachstum 15 %, eigener Marktanteil 8 %, stärkster Konkurrent 16 %; Waffeleisen: Marktwachstum 1 %, eigener Marktanteil 5 %, stärkster Konkurrent 15 %. Grenze für hohes Wachstum: 10 %, für hohen relativen Marktanteil: 1. Wo steht der Wasserkocher?",
  "optionen": [
   "Fragezeichen",
   "Star",
   "Cash-Cow",
   "Armer Hund"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Zwei Fragen: Wächst der Markt stark? Ist DRUCKREIF größer als der stärkste Konkurrent?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Prüfe beide Achsen: Marktwachstum hoch oder niedrig? Relativer Marktanteil hoch oder niedrig?"
   },
   {
    "option": 1,
    "rueckmeldung": "Der Markt wächst nur um 2 % – das ist kein Wachstumsmarkt."
   },
   {
    "option": 3,
    "rueckmeldung": "Der relative Marktanteil ist 25 ÷ 20 = 1,25 – also hoch."
   }
  ],
  "erklaerung": "Wachstum 2 % (niedrig), relativer Marktanteil 1,25 (hoch): Cash-Cow.",
  "nachlesen": "Skript 7.2 Die Portfolio-Analyse",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S7-V-1-T3",
  "station": 7,
  "kann": [
   "K14"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "jana",
  "typ": "auswahl",
  "frage": "Haushaltsgeräte weiter: Toaster = Fragezeichen (rel. MA 0,07), Wasserkocher = Cash-Cow, Kaffeevollautomat = Fragezeichen (rel. MA 0,5), Waffeleisen = Armer Hund. Welche Empfehlung passt?",
  "optionen": [
   "Alle Fragezeichen aufgeben und nur den Wasserkocher behalten.",
   "Das Waffeleisen ausbauen, weil es am günstigsten ist.",
   "In alle Produkte gleich viel investieren.",
   "Mit den Mitteln des Wasserkochers gezielt den Kaffeevollautomaten fördern, den Toaster kritisch prüfen und das Waffeleisen bei positivem db auslaufen lassen."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Welches Fragezeichen hat die bessere Ausgangslage?",
   "Die Cash-Cow liefert das Geld."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Ohne Nachwuchs fehlt die Zukunft, wenn der Wasserkocher schwächer wird."
   },
   {
    "option": 1,
    "rueckmeldung": "Ein Armer Hund in einem stagnierenden Markt lohnt keine Investition."
   },
   {
    "option": 2,
    "rueckmeldung": "Gleich verteilen verschwendet Geld bei schwachen Produkten."
   }
  ],
  "erklaerung": "Cash-Cow finanziert das aussichtsreichere Fragezeichen. Beim Armen Hund entscheidet der db, wie lange er noch bleibt.",
  "nachlesen": "Skript 7.3 Das Sortiment beurteilen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-A1",
  "station": 8,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "A",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Ein Gartenmöbelwerk fertigt Sonnenliegen: Fixkosten 48.000 € im Monat, p = 140 €, kv = 86 €. Ab welcher Menge erzielt das Werk Gewinn?",
  "antwort": {
   "wert": 889.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Gewinnschwelle = Kf ÷ db, aufrunden."
  ],
  "fehler": [
   {
    "wert": 888.0,
    "rueckmeldung": "Abgerundet – bei dieser Menge entsteht noch ein kleiner Verlust. Bei der Gewinnschwelle wird aufgerundet."
   },
   {
    "wert": 888.89,
    "rueckmeldung": "Es gibt nur ganze Stück. Bitte aufrunden."
   },
   {
    "wert": 343.0,
    "rueckmeldung": "Sie haben die Fixkosten durch den Preis geteilt. Jedes Stück deckt aber nur den db."
   }
  ],
  "erklaerung": "db = 54 €; 48.000 € ÷ 54 € = 888,9 → 889 Liegen.",
  "nachlesen": "Skript 8.1 Abitur-Training: Kosten und Gewinnschwelle",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-A2",
  "station": 8,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "A",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Gartenmöbelwerk weiter: Kapazität 1.200 Liegen, verkauft werden 950. Eine Hotelkette bietet 200 Liegen zu 100 € je Stück an. kv = 86 €, Fixkosten 48.000 €. Um wie viel € verändert der Auftrag das Betriebsergebnis?",
  "antwort": {
   "wert": 2800.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Prüfen Sie zuerst die freie Kapazität.",
   "Zusatz-DB = (Preis − kv) · Menge"
  ],
  "fehler": [
   {
    "wert": -7306.0,
    "rueckmeldung": "Sie haben mit Vollkosten gerechnet (Selbstkosten 136,53 €). Die Fixkosten fallen aber ohnehin an."
   },
   {
    "wert": 20000.0,
    "rueckmeldung": "Das ist der Umsatz des Auftrags."
   },
   {
    "wert": 3500.0,
    "rueckmeldung": "Es sind 250 Liegen frei – der Auftrag über 200 passt vollständig."
   }
  ],
  "erklaerung": "Frei: 250 Liegen, Auftrag passt. (100 € − 86 €) · 200 = 2.800 €.",
  "nachlesen": "Skript 8.2 Abitur-Training: Entscheidungen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-A3",
  "station": 8,
  "kann": [
   "K11"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "A",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Gartenmöbelwerk weiter: Engpass ist die Lackieranlage, geplant in Stunden. Eine Gartenbank bringt einen db von 66 € und braucht 18 Minuten in der Lackieranlage. Wie hoch ist der relative db je Lackierstunde?",
  "antwort": {
   "wert": 220.0,
   "einheit": "€/h",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie viele Bänke schafft die Anlage in einer Stunde?"
  ],
  "fehler": [
   {
    "wert": 3.6666666666666665,
    "rueckmeldung": "Das ist der Wert je Minute. Die Anlage wird in Stunden geplant – bitte umrechnen."
   },
   {
    "wert": 1188.0,
    "rueckmeldung": "Bitte teilen, nicht multiplizieren."
   },
   {
    "wert": 366.6666666666667,
    "rueckmeldung": "18 Minuten sind 0,3 Stunden, nicht 0,18."
   }
  ],
  "erklaerung": "66 € ÷ 18 min = 3,67 € je min · 60 = 220 € je Stunde.",
  "nachlesen": "Skript 8.3 Abitur-Training: Engpass",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-A4",
  "station": 8,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "A",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Gartenmöbelwerk weiter: Die Lackieranlage steht im Monat 160 Stunden zur Verfügung. Liege: 12 min, Absatz bis 400 Stück, relativer db 270 € je Stunde; Bank: 18 min, Absatz bis 300 Stück, relativer db 220 € je Stunde; Tisch: 40 min, Absatz bis 150 Stück, relativer db 135 € je Stunde. Wie viele Gartenbänke enthält das optimale Programm?",
  "antwort": {
   "wert": 266.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Rechnen Sie 160 h in Minuten um.",
   "Reihenfolge nach relativem db, Rest abrunden."
  ],
  "fehler": [
   {
    "wert": 267.0,
    "rueckmeldung": "Aufgerundet – für die 267. Bank reicht die Zeit nicht."
   },
   {
    "wert": 300.0,
    "rueckmeldung": "Das ist der Absatz. Die Zeit reicht nicht für alle Bänke."
   },
   {
    "wert": 200.0,
    "rueckmeldung": "Sie haben nach dem absoluten db sortiert (Tisch zuerst). Im Engpass zählt der relative db."
   }
  ],
  "erklaerung": "9.600 min − 400 · 12 min = 4.800 min; 4.800 ÷ 18 = 266,7 → 266 Bänke. Für Tische bleibt keine Zeit.",
  "nachlesen": "Skript 8.3 Abitur-Training: Engpass",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-A5",
  "station": 8,
  "kann": [
   "K13"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "A",
  "sprecher": "bank",
  "typ": "auswahl",
  "frage": "Gartenmöbelwerk weiter: Im optimalen Programm fehlen die Gartentische ganz. Welcher Einwand ist am stichhaltigsten?",
  "optionen": [
   "Die Tische haben den höchsten db und müssen deshalb zuerst produziert werden.",
   "Die Tische haben den höchsten Preis.",
   "Viele Kunden kaufen Tisch und Bänke als Set. Ohne Tische könnte auch der Absatz der Bänke einbrechen.",
   "Die Fixkosten der Tische fallen sonst weg."
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Gesucht ist ein Grund, den die Engpassrechnung nicht erfasst."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Im Engpass zählt der relative db – der ist bei den Tischen am niedrigsten."
   },
   {
    "option": 1,
    "rueckmeldung": "Der Preis ist für die Rangfolge nicht entscheidend."
   },
   {
    "option": 3,
    "rueckmeldung": "Fixkosten fallen unabhängig vom Programm an."
   }
  ],
  "erklaerung": "Verbundbeziehungen (Set-Kauf) sind ein klassischer Grund, vom rechnerischen Optimum abzuweichen.",
  "nachlesen": "Skript 8.3 Abitur-Training: Engpass",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-B1",
  "station": 8,
  "kann": [
   "K7"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "B",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Ein Kunststoffwerk stellt Transportboxen her: Fixkosten 63.000 € im Monat, p = 24,00 €, kv = 15,50 €. Ab welcher Menge erzielt das Werk Gewinn?",
  "antwort": {
   "wert": 7412.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "Gewinnschwelle = Kf ÷ db, aufrunden."
  ],
  "fehler": [
   {
    "wert": 7411.0,
    "rueckmeldung": "Abgerundet – bei dieser Menge entsteht noch ein kleiner Verlust. Bei der Gewinnschwelle wird aufgerundet."
   },
   {
    "wert": 7411.76,
    "rueckmeldung": "Es gibt nur ganze Stück. Bitte aufrunden."
   },
   {
    "wert": 2625.0,
    "rueckmeldung": "Sie haben die Fixkosten durch den Preis geteilt. Jedes Stück deckt aber nur den db."
   }
  ],
  "erklaerung": "db = 8,50 €; 63.000 € ÷ 8,50 € = 7.411,8 → 7.412 Boxen.",
  "nachlesen": "Skript 8.1 Abitur-Training: Kosten und Gewinnschwelle",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-B2",
  "station": 8,
  "kann": [
   "K9"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "B",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Kunststoffwerk weiter: Derzeit werden 9.000 Boxen im Monat verkauft. Fixkosten 63.000 €, kv = 15,50 €. Wie hoch ist die langfristige Preisuntergrenze je Box?",
  "antwort": {
   "wert": 22.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Langfristig müssen auch die Fixkosten gedeckt sein: kv + Kf ÷ x."
  ],
  "fehler": [
   {
    "wert": 15.5,
    "rueckmeldung": "Das ist die kurzfristige Preisuntergrenze."
   },
   {
    "wert": 7.0,
    "rueckmeldung": "Das ist nur der Fixkostenanteil je Box."
   },
   {
    "wert": 24.0,
    "rueckmeldung": "Das ist der aktuelle Preis."
   }
  ],
  "erklaerung": "15,50 € + 63.000 € ÷ 9.000 = 15,50 € + 7,00 € = 22,50 €.",
  "nachlesen": "Skript 8.2 Abitur-Training: Entscheidungen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-B3",
  "station": 8,
  "kann": [
   "K11"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "B",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Kunststoffwerk weiter: Engpass ist die Spritzgussmaschine, geplant in Stunden. Ein Deckel bringt 0,90 € db und braucht 0,50 Minuten. Wie hoch ist der relative db je Maschinenstunde?",
  "antwort": {
   "wert": 108.0,
   "einheit": "€/h",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie viele Deckel schafft die Maschine in einer Stunde?"
  ],
  "fehler": [
   {
    "wert": 1.8,
    "rueckmeldung": "Das ist der Wert je Minute. Bitte auf Stunden umrechnen."
   },
   {
    "wert": 0.45,
    "rueckmeldung": "Bitte teilen, nicht multiplizieren."
   },
   {
    "wert": 54.0,
    "rueckmeldung": "Sie haben den db mit 60 multipliziert, aber nicht berücksichtigt, dass ein Deckel nur eine halbe Minute braucht."
   }
  ],
  "erklaerung": "0,90 € ÷ 0,5 min = 1,80 € je min · 60 = 108 € je Stunde.",
  "nachlesen": "Skript 8.3 Abitur-Training: Engpass",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-B4",
  "station": 8,
  "kann": [
   "K12"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "B",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Kunststoffwerk weiter: Die Spritzgussmaschine steht 190 Stunden im Monat zur Verfügung. Box: db 2,40 €, 1,50 min, Absatz bis 4.000 Stück, relativer db 96 € je Stunde; Deckel: db 0,90 €, 0,50 min, Absatz bis 6.000 Stück, relativer db 108 € je Stunde; Kiste: db 6,30 €, 6 min, Absatz bis 1.500 Stück, relativer db 63 € je Stunde. Ein Großkunde hat 500 Kisten fest bestellt. Wie hoch ist der Deckungsbeitrag des optimalen Programms?",
  "antwort": {
   "wert": 17190.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Pflichtmenge zuerst, dann nach relativem db.",
   "Rechnen Sie in Minuten: 190 h = 11.400 min."
  ],
  "fehler": [
   {
    "wert": 17520.0,
    "rueckmeldung": "Die Pflichtmenge von 500 Kisten fehlt."
   },
   {
    "wert": 13290.0,
    "rueckmeldung": "Sie haben nach dem absoluten db sortiert. Im Engpass zählt der relative db."
   },
   {
    "wert": 24450.0,
    "rueckmeldung": "Das wäre der DB ohne Engpass. Die Zeit reicht nicht für alles."
   }
  ],
  "erklaerung": "Kisten 500 (3.000 min), Deckel 6.000 (3.000 min), Boxen 5.400 ÷ 1,5 = 3.600. DB = 3.150 € + 5.400 € + 8.640 € = 17.190 €.",
  "nachlesen": "Skript 8.3 Abitur-Training: Engpass",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-C-B5",
  "station": 8,
  "kann": [
   "K10"
  ],
  "rolle": "check",
  "stufe": "abinah",
  "satz": "B",
  "sprecher": "bank",
  "typ": "auswahl",
  "frage": "Kunststoffwerk weiter: Die Geschäftsleitung will die Kisten streichen, weil sie nach Vollkosten einen Verlust zeigen. Ihr db ist positiv, die Maschine ist jedoch voll ausgelastet. Was ist die beste Begründung?",
  "optionen": [
   "Streichen, weil ein Vollkostenverlust immer Verlust bedeutet.",
   "Behalten, weil jedes Produkt mit positivem db unbegrenzt produziert werden sollte.",
   "Streichen, weil die Kisten die längste Bearbeitungszeit haben.",
   "Nicht nach Vollkosten entscheiden: Maßgeblich ist der relative db. Die Kisten nur auf die Pflichtmenge reduzieren und die freie Zeit für Produkte mit höherem relativem db nutzen."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Im Engpass zählt nicht nur das Vorzeichen des db."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Vollkostenverlust entsteht durch verteilte Fixkosten, die auch ohne Kisten bleiben."
   },
   {
    "option": 1,
    "rueckmeldung": "Bei voller Auslastung verdrängen die Kisten Produkte mit höherem relativem db."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Bearbeitungszeit allein entscheidet nicht – der db je Minute zählt. Und 500 Kisten sind fest bestellt."
   }
  ],
  "erklaerung": "Vollkosten sind kein Entscheidungsmaßstab. Im Engpass gilt der relative db, Pflichtmengen gehen vor.",
  "nachlesen": "Skript 8.2 Abitur-Training: Entscheidungen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-V-1-T1",
  "station": 8,
  "kann": [
   "K6"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Ein Bürostuhlhersteller legt Monatszahlen vor. Drehstuhl: p 180 €, kv 110 €, 600 Stück; Hocker: p 60 €, kv 42 €, 900 Stück; Besucherstuhl: p 75 €, kv 66 €, 500 Stück. Fixkosten 55.000 €. Wie hoch ist das Betriebsergebnis?",
  "antwort": {
   "wert": 7700.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Berechnen Sie zuerst den DB je Produkt.",
   "Summe DB − Fixkosten"
  ],
  "fehler": [
   {
    "wert": 62700.0,
    "rueckmeldung": "Das ist der Deckungsbeitrag. Die Fixkosten fehlen."
   },
   {
    "wert": 144500.0,
    "rueckmeldung": "Vom Umsatz fehlen die variablen Kosten."
   },
   {
    "wert": 199500.0,
    "rueckmeldung": "Das ist der Umsatz."
   }
  ],
  "erklaerung": "DB: 42.000 € + 16.200 € + 4.500 € = 62.700 €; − 55.000 € = 7.700 €.",
  "nachlesen": "Skript 8.2 Abitur-Training: Entscheidungen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-V-1-T2",
  "station": 8,
  "kann": [
   "K10"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Bürostuhlhersteller weiter: Nach Vollkosten (Fixkosten nach Umsatz verteilt) macht der Besucherstuhl −5.838,35 €. Die Geschäftsleitung streicht ihn. Gehen Sie von einem bisherigen Betriebsergebnis von 7.700 € aus. Wie hoch ist das Ergebnis nach dem Streichen?",
  "antwort": {
   "wert": 3200.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Was fällt mit dem Besucherstuhl weg – und was bleibt?"
  ],
  "fehler": [
   {
    "wert": 13538.35,
    "rueckmeldung": "Das ist die Vollkosten-Logik. Die Fixkosten bleiben aber vollständig bestehen."
   },
   {
    "wert": 7700.0,
    "rueckmeldung": "Der DB des Besucherstuhls fehlt künftig."
   }
  ],
  "erklaerung": "Mit dem Besucherstuhl fällt sein DB von 4.500 € weg: 7.700 € − 4.500 € = 3.200 €. Streichen schadet.",
  "nachlesen": "Skript 8.2 Abitur-Training: Entscheidungen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-V-1-T3",
  "station": 8,
  "kann": [
   "K9"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Bürostuhlhersteller weiter: Eine Behörde möchte 150 Drehstühle zu 125 € je Stück, allerdings mit Sonderausstattung, die 8 € zusätzliche variable Kosten je Stuhl verursacht (normal kv 110 €). Kapazität ist frei. Um wie viel € verbessert sich das Ergebnis?",
  "antwort": {
   "wert": 1050.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Rechnen Sie mit den variablen Kosten dieses Auftrags."
  ],
  "fehler": [
   {
    "wert": 2250.0,
    "rueckmeldung": "Die Sonderausstattung fehlt: Sie erhöht kv auf 118 €."
   },
   {
    "wert": 18750.0,
    "rueckmeldung": "Das ist der Umsatz des Auftrags."
   }
  ],
  "erklaerung": "db = 125 € − 118 € = 7 €; 7 € · 150 = 1.050 €. Annehmen – wenn der Sonderpreis andere Kunden nicht verärgert.",
  "nachlesen": "Skript 8.2 Abitur-Training: Entscheidungen",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-V-2-T1",
  "station": 8,
  "kann": [
   "K2"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Ein Elektromotorenwerk meldet: Bei 4.000 Motoren lagen die Gesamtkosten bei 212.000 €, bei 5.500 Motoren bei 263.000 €. Bestimmen Sie die Fixkosten der linearen Kostenfunktion.",
  "antwort": {
   "wert": 76000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "kv = Kostenänderung ÷ Mengenänderung",
   "Kf = K − kv · x"
  ],
  "fehler": [
   {
    "wert": 34.0,
    "rueckmeldung": "Das ist kv. Es fehlt noch der zweite Schritt."
   },
   {
    "wert": 212000.0,
    "rueckmeldung": "Das sind die Gesamtkosten bei 4.000 Stück."
   },
   {
    "wert": 53.0,
    "rueckmeldung": "Das sind die Stückkosten."
   }
  ],
  "erklaerung": "kv = 51.000 € ÷ 1.500 = 34 €; Kf = 212.000 € − 136.000 € = 76.000 €.",
  "nachlesen": "Skript 8.1 Abitur-Training: Kosten und Gewinnschwelle",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-V-2-T2",
  "station": 8,
  "kann": [
   "K7"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Elektromotorenwerk weiter (Es gilt: Kf = 76.000 €, kv = 34 €): Der Motor wird für 52,50 € verkauft. Wo liegt die Gewinnschwelle?",
  "antwort": {
   "wert": 4109.0,
   "einheit": "Stück",
   "toleranz": 0
  },
  "hilfen": [
   "db = p − kv; dann Kf ÷ db, aufrunden."
  ],
  "fehler": [
   {
    "wert": 4108.0,
    "rueckmeldung": "Abgerundet – bei dieser Menge entsteht noch ein kleiner Verlust. Bei der Gewinnschwelle wird aufgerundet."
   },
   {
    "wert": 4108.11,
    "rueckmeldung": "Es gibt nur ganze Stück. Bitte aufrunden."
   },
   {
    "wert": 1448.0,
    "rueckmeldung": "Sie haben die Fixkosten durch den Preis geteilt. Jedes Stück deckt aber nur den db."
   }
  ],
  "erklaerung": "db = 18,50 €; 76.000 € ÷ 18,50 € = 4.108,1 → 4.109 Motoren.",
  "nachlesen": "Skript 8.1 Abitur-Training: Kosten und Gewinnschwelle",
  "geprueft": "2026-12-14"
 },
 {
  "id": "S8-V-2-T3",
  "station": 8,
  "kann": [
   "K8"
  ],
  "rolle": "vertiefen",
  "stufe": "abinah",
  "sprecher": "bank",
  "typ": "zahl",
  "frage": "Elektromotorenwerk weiter (Es gilt: Kf = 76.000 €, kv = 34 €, p = 52,50 €): Die Kapazität liegt bei 6.000 Motoren, die Nachfrage ist größer. Wie hoch ist der maximale Gewinn?",
  "antwort": {
   "wert": 35000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Bei linearen Funktionen liegt das Gewinnmaximum an der Kapazitätsgrenze."
  ],
  "fehler": [
   {
    "wert": 111000.0,
    "rueckmeldung": "Das ist der Deckungsbeitrag. Die Fixkosten fehlen."
   },
   {
    "wert": 239000.0,
    "rueckmeldung": "Die variablen Kosten fehlen."
   },
   {
    "wert": 25750.0,
    "rueckmeldung": "Sie haben mit 5.500 Stück gerechnet. Das Maximum liegt bei der Kapazitätsgrenze von 6.000."
   }
  ],
  "erklaerung": "G(6.000) = 18,50 € · 6.000 − 76.000 € = 35.000 €.",
  "nachlesen": "Skript 8.1 Abitur-Training: Kosten und Gewinnschwelle",
  "geprueft": "2026-12-14"
 }
];
