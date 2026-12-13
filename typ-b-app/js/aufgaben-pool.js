// Aufgabenpool Stationen 0, 2, 3 (Hilfs-Agent, per Code geprüft am 13.12.2026)
window.TYPB.aufgaben.push(...
[
 {
  "id": "S0-D-01",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Für die neuen Fußgestelle brauchen wir Aluprofil, Schweißdraht, Strom – und natürlich die Biegeanlage.",
  "frage": "Welcher dieser Produktionsfaktoren ist ein Potentialfaktor?",
  "optionen": [
   "Aluprofil",
   "Biegeanlage",
   "Schweißdraht",
   "Strom"
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Aluprofil geht in das Gestell ein und ist danach weg – das ist ein Repetierfaktor (Werkstoff)."
   },
   {
    "option": 2,
    "rueckmeldung": "Schweißdraht wird beim Schweißen verbraucht – also ein Repetierfaktor."
   },
   {
    "option": 3,
    "rueckmeldung": "Strom wird bei jedem Gestell verbraucht – ein Repetierfaktor (Betriebsstoff)."
   }
  ],
  "hilfen": [
   "Potentialfaktoren werden nicht verbraucht, sondern über viele Perioden genutzt.",
   "Welcher Faktor steht nach der Schicht noch genauso in der Halle?"
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-D-02",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "In der Abituraufgabe heißt es: „Die Fräsanlage der Bürodesign GmbH weist eine Produktionsfunktion vom Typ B auf.“ Was heißt das genau?",
  "frage": "Welche Aussage kennzeichnet die Produktionsfunktion vom Typ B (Gutenberg) richtig?",
  "optionen": [
   "Die Faktoren sind substitutional: Ein Faktor kann beliebig durch einen anderen ersetzt werden.",
   "Die Faktoren sind limitational; der Verbrauch je Stück hängt aber von der Intensität der Anlage ab.",
   "Die Faktoren sind limitational, und der Verbrauch je Stück ist bei jeder Intensität gleich.",
   "Der Ertrag steigt bei zunehmendem Faktoreinsatz erst überproportional und dann unterproportional."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Substitutionale Faktoren gehören zur Produktionsfunktion vom Typ A (Ertragsgesetz). Bei Typ B sind die Faktoren limitational."
   },
   {
    "option": 2,
    "rueckmeldung": "Limitational stimmt – aber ein konstanter Verbrauch je Stück passt zur Leontief-Funktion. Bei Typ B hängt der Verbrauch je Stück von der Intensität ab."
   },
   {
    "option": 3,
    "rueckmeldung": "Das beschreibt das Ertragsgesetz (Typ A), nicht Typ B."
   }
  ],
  "hilfen": [
   "Typ B verbindet zwei Merkmale: die Beziehung der Faktoren zueinander und die Rolle der Maschine.",
   "Denken Sie an Station 1: Was passierte mit dem Verbrauch je Gestell, als das Tempo verändert wurde?"
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-DB-01",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Ich gehe gerade durch die Werkhalle: Dort stehen die Lackieranlage und der Schweißroboter, im Regal liegt Pulverlack – und die Halle selbst ist ganz neu.",
  "frage": "Welcher dieser Produktionsfaktoren ist ein Repetierfaktor?",
  "optionen": [
   "Schweißroboter",
   "Lackieranlage",
   "Pulverlack",
   "Hallengebäude"
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Schweißroboter wird über Jahre genutzt und gibt nur Nutzungen ab – ein Potentialfaktor."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Lackieranlage bleibt nach der Schicht erhalten – ein Potentialfaktor."
   },
   {
    "option": 3,
    "rueckmeldung": "Das Gebäude wird über viele Jahre genutzt – ein Potentialfaktor."
   }
  ],
  "hilfen": [
   "Repetierfaktoren werden im Produktionsprozess verbraucht und müssen immer wieder neu beschafft werden.",
   "Was ist nach dem Lackieren eines Gestells „weg“?"
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-DB-02",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Für ein Fußgestell braucht man genau 4 Aluprofile und 1 Fußplatte. Wenn die Fußplatten fehlen, helfen uns auch 1.000 zusätzliche Aluprofile nicht weiter.",
  "frage": "Wie nennt man diese Beziehung zwischen den Produktionsfaktoren?",
  "optionen": [
   "Substitutional – ein Faktor kann durch einen anderen ersetzt werden.",
   "Limitational – die Faktoren stehen in einem technisch festen Verhältnis zueinander.",
   "Ertragsgesetzlich – der Ertrag steigt erst überproportional, dann unterproportional.",
   "Repetierend – die Faktoren werden mehrfach genutzt."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Genau das geht hier nicht: Aluprofile können fehlende Fußplatten nicht ersetzen."
   },
   {
    "option": 2,
    "rueckmeldung": "Das Ertragsgesetz setzt austauschbare (substitutionale) Faktoren voraus – hier ist das Verhältnis fest."
   },
   {
    "option": 3,
    "rueckmeldung": "„Repetierfaktor“ heißt: Der Faktor wird verbraucht, nicht mehrfach genutzt. Und es beschreibt die Faktorart, nicht die Beziehung zwischen den Faktoren."
   }
  ],
  "hilfen": [
   "Kann ein Faktor den anderen hier ersetzen?",
   "Wenn das Verhältnis 4 : 1 technisch festgelegt ist, begrenzt der knappste Faktor die Menge."
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-W-01",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Die Biegeanlage hat 180.000 € gekostet und soll zehn Jahre lang laufen.",
  "frage": "Wie ordnen Sie die Biegeanlage ein?",
  "optionen": [
   "Potentialfaktor",
   "Repetierfaktor",
   "Rohstoff",
   "Hilfsstoff"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Repetierfaktoren werden verbraucht. Die Anlage bleibt aber über viele Jahre erhalten."
   },
   {
    "option": 2,
    "rueckmeldung": "Rohstoffe gehen als Hauptbestandteil in das Produkt ein – die Anlage nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Hilfsstoffe gehen als Nebenbestandteil in das Produkt ein (z. B. Schrauben) – die Anlage nicht."
   }
  ],
  "hilfen": [
   "Wird die Anlage beim Biegen verbraucht?",
   "Faktoren, die über viele Perioden genutzt werden, heißen Potentialfaktoren."
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-W-02",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Für die Fräsanlage bestellen wir jeden Monat neues Schmieröl.",
  "frage": "Wie ordnen Sie das Schmieröl ein?",
  "optionen": [
   "Repetierfaktor (Betriebsstoff)",
   "Potentialfaktor (Betriebsmittel)",
   "Rohstoff – Hauptbestandteil des Gestells",
   "Dispositiver Faktor"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Betriebsmittel sind z. B. Maschinen. Das Schmieröl wird aber verbraucht."
   },
   {
    "option": 2,
    "rueckmeldung": "Das Öl geht nicht in das Gestell ein – es hält die Maschine am Laufen."
   },
   {
    "option": 3,
    "rueckmeldung": "Der dispositive Faktor ist die Leitung und Planung – also z. B. Frau Becker."
   }
  ],
  "hilfen": [
   "Muss das Schmieröl immer wieder neu beschafft werden?",
   "Stoffe, die verbraucht werden, aber nicht ins Produkt eingehen, heißen Betriebsstoffe."
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-W-03",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Im Abitur stand: „Der Produktionskoeffizient für Strom beträgt an der Biegeanlage 2,5 kWh pro Stück.“",
  "frage": "Was gibt der Produktionskoeffizient an?",
  "optionen": [
   "Den Faktorverbrauch je Stück (v = r / x)",
   "Den gesamten Stromverbrauch an einem Tag",
   "Die Menge, die die Anlage pro Stunde fertigt",
   "Den Preis je Kilowattstunde"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Der gesamte Verbrauch ist der Faktoreinsatz r. Der Produktionskoeffizient bezieht sich auf ein Stück."
   },
   {
    "option": 2,
    "rueckmeldung": "Menge pro Stunde ist die Intensität λ (bzw. d)."
   },
   {
    "option": 3,
    "rueckmeldung": "Der Preis je Einheit ist der Faktorpreis q."
   }
  ],
  "hilfen": [
   "Achten Sie auf die Einheit: kWh pro Stück.",
   "In der Notations-Karte steht der Produktionskoeffizient als v."
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S0-W-04",
  "station": 0,
  "kann": [
   "K1"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Ein Kollege aus dem Einkauf meint: „Bei unserer Biegeanlage ist der Verbrauch je Gestell doch immer gleich – Hauptsache, sie läuft.“",
  "frage": "Welche Aussage passt zur Produktionsfunktion vom Typ B an der Biegeanlage?",
  "optionen": [
   "Mehr Personal an derselben Anlage erhöht die Ausbringung beliebig.",
   "Der Stromverbrauch je Gestell hängt davon ab, wie schnell die Anlage läuft.",
   "Fehlendes Aluprofil kann durch mehr Strom ersetzt werden.",
   "Der Verbrauch je Gestell ist bei jeder Geschwindigkeit gleich."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Faktoren sind limitational: Ohne mehr Anlagenzeit bringt zusätzliches Personal keine zusätzlichen Gestelle."
   },
   {
    "option": 2,
    "rueckmeldung": "Limitational heißt: Die Faktoren können sich nicht ersetzen."
   },
   {
    "option": 3,
    "rueckmeldung": "Das wäre ein konstanter Produktionskoeffizient (Leontief). Bei Typ B hängt der Verbrauch je Stück von der Intensität ab."
   }
  ],
  "hilfen": [
   "Typ B = limitational + intensitätsabhängiger Verbrauch je Stück.",
   "Welche Aussage nennt die Intensität?"
  ],
  "nachlesen": "Skript 0.1 Potentialfaktoren und Repetierfaktoren",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-D-01",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Die Sensoren an der Biegeanlage zeigen: Für jedes Fußgestell werden genau 3,2 m Aluprofil gebraucht – egal, wie schnell die Anlage läuft.",
  "frage": "Welcher Verlaufstyp der Verbrauchsfunktion (Verbrauch je Stück in Abhängigkeit von λ) liegt beim Aluprofil vor?",
  "optionen": [
   "konstant",
   "u-förmig",
   "fallend",
   "steigend"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "u-förmig wäre es, wenn der Verbrauch je Stück erst fällt und dann wieder steigt. Hier bleibt er gleich."
   },
   {
    "option": 2,
    "rueckmeldung": "Der Verbrauch je Gestell fällt nicht – es sind immer 3,2 m."
   },
   {
    "option": 3,
    "rueckmeldung": "Der Verbrauch je Gestell steigt nicht – es sind immer 3,2 m."
   }
  ],
  "hilfen": [
   "Ändert sich der Verbrauch je Gestell, wenn sich λ ändert?",
   "Gleicher Verbrauch je Stück bei jeder Intensität = waagerechte Linie."
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-D-02",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "An der Lackieranlage arbeitet ein Bediener im Zeitlohn. Er bekommt seinen Stundenlohn, egal wie viele Gestelle pro Stunde durchlaufen.",
  "frage": "Wie verlaufen die Lohnkosten je Gestell, wenn die Intensität steigt – und warum?",
  "optionen": [
   "Konstant, weil der Stundenlohn fest ist.",
   "Fallend, weil sich der Stundenlohn auf mehr Gestelle pro Stunde verteilt.",
   "Steigend, weil der Bediener bei höherem Tempo mehr leisten muss.",
   "u-förmig, weil ab einer bestimmten Intensität Überstunden anfallen."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Der Stundenlohn ist fest – aber gefragt ist der Lohn je Gestell. Teilen Sie den Stundenlohn durch λ."
   },
   {
    "option": 2,
    "rueckmeldung": "Beim Zeitlohn wird nach Zeit bezahlt, nicht nach Leistung. Mehr Gestelle pro Stunde kosten keinen höheren Stundenlohn."
   },
   {
    "option": 3,
    "rueckmeldung": "Die Intensität ändert die Menge pro Stunde, nicht die Arbeitszeit. Überstunden entstehen durch längere Zeit (T), nicht durch höheres λ."
   }
  ],
  "hilfen": [
   "Lohn je Gestell = Stundenlohn / λ.",
   "Was passiert mit einem Bruch, wenn der Nenner größer wird?"
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-D-03",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Der Sensor an der Fräsanlage meldet: Bei einer Intensität von 12 Gestellen pro Stunde verbraucht die Anlage 30 kWh Strom pro Stunde.",
  "frage": "Wie hoch ist der Stromverbrauch je Gestell?",
  "antwort": {
   "wert": 2.5,
   "einheit": "kWh/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "Der Sensor misst kWh pro Stunde. Gesucht sind kWh pro Gestell.",
   "In einer Stunde entstehen 12 Gestelle. Teilen Sie den Stundenverbrauch durch λ.",
   "v = 30 kWh/h : 12 Gestelle/h = 2,5 kWh/Gestell"
  ],
  "fehler": [
   {
    "wert": 360,
    "rueckmeldung": "Sie haben multipliziert. kWh pro Stunde geteilt durch Gestelle pro Stunde ergibt kWh pro Gestell."
   },
   {
    "wert": 0.4,
    "toleranz": 0.001,
    "rueckmeldung": "Umgekehrt geteilt: Das wären Gestelle pro kWh. Rechnen Sie Verbrauch : Gestelle."
   },
   {
    "wert": 30,
    "rueckmeldung": "30 kWh ist der Verbrauch pro Stunde, nicht pro Gestell."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-D-04",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Der Stromverbrauch der Stanzanlage je Gestell folgt der Funktion v(λ) = 0,02λ² − 0,4λ + 4 (in kWh/Gestell). Heute fertigt die Anlage 60 Gestelle mit λ = 8 Gestellen pro Stunde.",
  "frage": "Wie viele kWh Strom verbraucht die Stanzanlage heute insgesamt (Faktoreinsatz r)?",
  "antwort": {
   "wert": 124.8,
   "einheit": "kWh",
   "toleranz": 0.01
  },
  "hilfen": [
   "Berechnen Sie zuerst den Verbrauch je Gestell v(8), dann r = v · x.",
   "v(8) = 0,02 · 64 − 0,4 · 8 + 4 = 2,08 kWh/Gestell.",
   "r = v(λ) · x = 2,08 kWh/Gestell · 60 Gestelle = 124,8 kWh"
  ],
  "fehler": [
   {
    "wert": 2.08,
    "toleranz": 0.001,
    "rueckmeldung": "Das ist erst der Verbrauch je Gestell. Multiplizieren Sie noch mit der Menge x = 60."
   },
   {
    "wert": 16.64,
    "toleranz": 0.001,
    "rueckmeldung": "Das ist der Verbrauch pro Stunde (v · λ). Gefragt ist der Verbrauch für alle 60 Gestelle: r = v · x."
   },
   {
    "wert": 508.8,
    "toleranz": 0.01,
    "rueckmeldung": "Vorzeichenfehler: −0,4 · 8 ergibt −3,2, also v(8) = 1,28 − 3,2 + 4."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-DB-01",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Die Sensoren am Schweißroboter zeigen: Je schneller der Roboter schweißt, desto stärker nutzt sich die Schweißelektrode je Gestell ab – und zwar immer stärker.",
  "frage": "Welcher Verlaufstyp der Verbrauchsfunktion liegt beim Elektrodenverschleiß je Gestell vor?",
  "optionen": [
   "konstant",
   "u-förmig",
   "fallend",
   "progressiv steigend"
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Konstant hieße: gleicher Verschleiß je Gestell bei jedem Tempo. Hier steigt er aber mit dem Tempo."
   },
   {
    "option": 1,
    "rueckmeldung": "u-förmig hätte ein Minimum in der Mitte. Hier steigt der Verschleiß bei höherem Tempo durchgehend an."
   },
   {
    "option": 2,
    "rueckmeldung": "Fallend wäre der Verschleiß, wenn er bei höherem Tempo kleiner würde – es ist umgekehrt."
   }
  ],
  "hilfen": [
   "Lesen Sie genau: Was passiert mit dem Verschleiß je Gestell, wenn λ steigt?",
   "„Immer stärker“ heißt: Die Kurve steigt, und zwar überproportional."
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-DB-02",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Ein Techniker sagt: „Der Strom je Gestell ist an der Fräsanlage bei langsamem Lauf hoch – und bei schnellem Lauf auch.“",
  "frage": "Welche Begründung erklärt diesen u-förmigen Verlauf des Stromverbrauchs je Stück?",
  "optionen": [
   "Bei niedriger Intensität verteilt sich der Grundverbrauch (Leerlauf, Steuerung) auf wenige Gestelle; bei hoher Intensität steigen Reibung und Wärmeverluste überproportional.",
   "Der Strompreis ist morgens und abends höher als mittags.",
   "Bei hoher Intensität werden mehr Gestelle pro Stunde gefertigt, deshalb steigt der Stromverbrauch pro Stunde.",
   "Der Stromverbrauch je Stück ist technisch festgelegt und ändert sich nicht."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Der Preis spielt für die Verbrauchsfunktion keine Rolle – sie misst Mengen (kWh), nicht Euro."
   },
   {
    "option": 2,
    "rueckmeldung": "Das stimmt für den Verbrauch pro Stunde. Die Verbrauchsfunktion zeigt aber den Verbrauch je Stück."
   },
   {
    "option": 3,
    "rueckmeldung": "Dann wäre der Verlauf konstant. Der Techniker beschreibt aber hohe Werte an beiden Enden."
   }
  ],
  "hilfen": [
   "Erklären Sie beide Äste: Warum ist der Verbrauch je Stück links hoch, warum rechts?",
   "Achtung: Verbrauch je Stück ist nicht dasselbe wie Verbrauch pro Stunde."
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-DB-03",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Für 50 Fußgestelle hat die Lackieranlage heute 9 kg Pulverlack verbraucht.",
  "frage": "Wie viel Gramm Pulverlack braucht die Anlage je Gestell?",
  "antwort": {
   "wert": 180,
   "einheit": "g/Gestell",
   "toleranz": 0
  },
  "hilfen": [
   "Teilen Sie den Gesamtverbrauch durch die Menge.",
   "9 kg : 50 Gestelle = 0,18 kg/Gestell. Rechnen Sie in Gramm um (1 kg = 1.000 g).",
   "v = 9.000 g : 50 Gestelle = 180 g/Gestell"
  ],
  "fehler": [
   {
    "wert": 0.18,
    "toleranz": 0.001,
    "rueckmeldung": "Richtig gerechnet – aber in Kilogramm. Gefragt ist Gramm: 1 kg = 1.000 g."
   },
   {
    "wert": 5.56,
    "toleranz": 0.01,
    "rueckmeldung": "Umgekehrt geteilt: Das sind Gestelle pro kg. Rechnen Sie Verbrauch : Menge."
   },
   {
    "wert": 450,
    "rueckmeldung": "Sie haben multipliziert. Verbrauch je Stück = Gesamtverbrauch : Menge."
   },
   {
    "wert": 18,
    "rueckmeldung": "Fehler beim Umrechnen: 1 kg = 1.000 g, nicht 100 g."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-DB-04",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "An der Schweißstraße arbeiten 3 Personen im Zeitlohn. Der Schweißroboter läuft mit d = 12 Gestellen pro Stunde (d entspricht unserem λ).",
  "frage": "Wie viele Arbeitsstunden fallen je Gestell an?",
  "antwort": {
   "wert": 0.25,
   "einheit": "h/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "In einer Stunde arbeiten 3 Personen, also fallen 3 Arbeitsstunden an.",
   "Diese 3 Arbeitsstunden verteilen sich auf 12 Gestelle: Arbeitsstunden je Stück = Personen / d.",
   "v = 3 Arbeitsstunden/h : 12 Gestelle/h = 0,25 h/Gestell (= 15 Minuten)"
  ],
  "fehler": [
   {
    "wert": 4,
    "rueckmeldung": "Umgekehrt geteilt: Das sind Gestelle pro Arbeitsstunde. Rechnen Sie Personen / d."
   },
   {
    "wert": 0.083,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben nur 1 / d gerechnet und die 3 Personen vergessen."
   },
   {
    "wert": 36,
    "rueckmeldung": "Sie haben multipliziert. Die Arbeitsstunden pro Stunde verteilen sich auf die Gestelle: Personen / d."
   },
   {
    "wert": 15,
    "rueckmeldung": "Das sind Minuten. Gefragt ist die Angabe in Stunden."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-01",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Jedes Fußgestell wird mit genau 8 Schrauben montiert.",
  "frage": "Wie verläuft der Schraubenverbrauch je Gestell, wenn die Intensität steigt?",
  "optionen": [
   "konstant",
   "u-förmig",
   "fallend",
   "steigend"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Es sind immer 8 Schrauben – es gibt kein Minimum in der Mitte."
   },
   {
    "option": 2,
    "rueckmeldung": "Ein schnelleres Tempo spart keine Schrauben."
   },
   {
    "option": 3,
    "rueckmeldung": "Ein schnelleres Tempo braucht keine zusätzlichen Schrauben."
   }
  ],
  "hilfen": [
   "Hängt die Zahl der Schrauben je Gestell vom Tempo ab?",
   "Immer gleich viel je Stück = konstant."
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-02",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Ich suche einen Faktor, dessen Verbrauch je Gestell sinkt, wenn die Anlage schneller läuft.",
  "frage": "Welcher Faktor hat typischerweise einen fallenden Verlauf je Stück?",
  "optionen": [
   "Aluprofil",
   "Arbeitszeit des Bedieners bei Zeitlohn",
   "Werkzeugverschleiß",
   "Schrauben"
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Aluprofil je Gestell ist konstant."
   },
   {
    "option": 2,
    "rueckmeldung": "Werkzeugverschleiß je Stück steigt bei höherem Tempo."
   },
   {
    "option": 3,
    "rueckmeldung": "Schrauben je Gestell sind konstant."
   }
  ],
  "hilfen": [
   "Bei welchem Faktor verteilt sich eine feste Menge pro Stunde auf mehr Stück?",
   "Denken Sie an Zeitlohn: Arbeitsstunden je Stück = Personen / λ."
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-03",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Für den Bericht an die Geschäftsführung brauche ich ein Beispiel für einen u-förmigen Verlauf.",
  "frage": "Bei welchem Faktor ist ein u-förmiger Verlauf des Verbrauchs je Stück typisch – und warum?",
  "optionen": [
   "Strom: Bei langsamem Lauf verteilt sich der Grundverbrauch auf wenige Stück, bei schnellem Lauf steigen die Verluste.",
   "Aluprofil: Bei mittlerem Tempo wird am wenigsten Profil gebraucht.",
   "Zeitlohn: Der Lohn je Stück fällt erst und steigt dann wieder.",
   "Pulverlack: Je Gestell wird immer gleich viel Lack aufgetragen, also u-förmig."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Das Profil je Gestell hängt vom Bauplan ab, nicht vom Tempo – der Verlauf ist konstant."
   },
   {
    "option": 2,
    "rueckmeldung": "Der Lohn je Stück fällt beim Zeitlohn durchgehend (Stundenlohn / λ)."
   },
   {
    "option": 3,
    "rueckmeldung": "Immer gleich viel je Gestell heißt konstant, nicht u-förmig."
   }
  ],
  "hilfen": [
   "u-förmig = erst fallend, dann steigend, mit einem Minimum dazwischen.",
   "Welcher Faktor hat an beiden Enden des Tempobereichs Nachteile?"
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-04",
  "station": 2,
  "kann": [
   "K3"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Bei sehr hohem Tempo verbiegt die Biegeanlage immer mehr Profile falsch – die müssen verschrottet werden.",
  "frage": "Welche Aussage zum Aluprofilverbrauch je gutem Gestell trifft zu?",
  "optionen": [
   "Er ist konstant, weil jedes Gestell laut Bauplan gleich viel Profil braucht.",
   "Er steigt bei hoher Intensität, weil der Ausschuss zusätzlich Profil verbraucht.",
   "Er fällt bei hoher Intensität, weil schneller gearbeitet wird.",
   "Er ist u-förmig, weil die Anlage im Leerlauf Profil verbraucht."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Laut Bauplan ja – aber der Ausschuss muss mitgezählt werden. Jedes gute Gestell „trägt“ das verschrottete Profil mit."
   },
   {
    "option": 2,
    "rueckmeldung": "Schneller arbeiten spart kein Profil – im Gegenteil, der Ausschuss steigt."
   },
   {
    "option": 3,
    "rueckmeldung": "Im Leerlauf wird kein Profil verbraucht. Der Effekt tritt nur bei hohem Tempo auf."
   }
  ],
  "hilfen": [
   "Rechnen Sie den Ausschuss mit ein: Verbrauch je gutem Gestell = Gesamtverbrauch / gute Gestelle.",
   "Was passiert mit dem Ausschuss, wenn λ steigt?"
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-05",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die Stanzanlage verbraucht bei λ = 8 Gestellen pro Stunde 24 kWh pro Stunde.",
  "frage": "Wie hoch ist der Stromverbrauch je Gestell?",
  "antwort": {
   "wert": 3,
   "einheit": "kWh/Gestell",
   "toleranz": 0
  },
  "hilfen": [
   "Verbrauch pro Stunde geteilt durch Gestelle pro Stunde.",
   "v = 24 kWh/h : 8 Gestelle/h = 3 kWh/Gestell"
  ],
  "fehler": [
   {
    "wert": 192,
    "rueckmeldung": "Sie haben multipliziert. kWh/h : Gestelle/h = kWh/Gestell."
   },
   {
    "wert": 0.333,
    "toleranz": 0.001,
    "rueckmeldung": "Umgekehrt geteilt. Rechnen Sie 24 : 8."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-06",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Ein Fußgestell braucht 2,4 m Aluprofil. Heute fertigen wir 75 Gestelle.",
  "frage": "Wie viele Meter Aluprofil werden heute insgesamt gebraucht (r = v · x)?",
  "antwort": {
   "wert": 180,
   "einheit": "m",
   "toleranz": 0.001
  },
  "hilfen": [
   "Faktoreinsatz = Verbrauch je Stück · Menge.",
   "r = 2,4 m/Gestell · 75 Gestelle = 180 m"
  ],
  "fehler": [
   {
    "wert": 31.25,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben geteilt. Gesamtverbrauch = Verbrauch je Stück · Menge."
   },
   {
    "wert": 77.4,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben addiert. Rechnen Sie r = v · x."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-07",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Die Fräsanlage verbraucht 18 kWh pro Stunde. Für ein Gestell braucht sie im Moment genau 5 Minuten.",
  "frage": "Wie hoch ist der Stromverbrauch je Gestell?",
  "antwort": {
   "wert": 1.5,
   "einheit": "kWh/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "Bestimmen Sie zuerst λ: Wie viele 5-Minuten-Abschnitte passen in eine Stunde?",
   "λ = 60 min : 5 min = 12 Gestelle/h. Dann v = Verbrauch pro Stunde : λ.",
   "v = 18 kWh/h : 12 Gestelle/h = 1,5 kWh/Gestell"
  ],
  "fehler": [
   {
    "wert": 3.6,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben 18 durch 5 geteilt. Die 5 sind Minuten je Gestell, nicht Gestelle pro Stunde. Rechnen Sie zuerst λ = 60 : 5 = 12."
   },
   {
    "wert": 90,
    "rueckmeldung": "Sie haben 18 · 5 gerechnet. Bestimmen Sie zuerst λ = 12 Gestelle/h und teilen Sie dann."
   },
   {
    "wert": 216,
    "rueckmeldung": "Sie haben mit λ multipliziert. kWh/h : Gestelle/h = kWh/Gestell."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S2-W-08",
  "station": 2,
  "kann": [
   "K4"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Der Schmierölverbrauch der Fräsanlage je Gestell folgt v(λ) = 0,5λ² − 8λ + 50 (in ml/Gestell). Heute fertigt die Anlage 80 Gestelle mit λ = 10 Gestellen pro Stunde.",
  "frage": "Wie viele Liter Schmieröl verbraucht die Anlage heute insgesamt?",
  "antwort": {
   "wert": 1.6,
   "einheit": "Liter",
   "toleranz": 0.001
  },
  "hilfen": [
   "Berechnen Sie v(10), dann r = v · x. Am Ende ml in Liter umrechnen.",
   "v(10) = 0,5 · 100 − 8 · 10 + 50 = 20 ml/Gestell.",
   "r = 20 ml/Gestell · 80 Gestelle = 1.600 ml = 1,6 Liter"
  ],
  "fehler": [
   {
    "wert": 1600,
    "rueckmeldung": "Richtig gerechnet – aber in ml. Gefragt sind Liter: 1.000 ml = 1 l."
   },
   {
    "wert": 20,
    "rueckmeldung": "Das ist der Verbrauch je Gestell (in ml). Multiplizieren Sie noch mit x = 80."
   },
   {
    "wert": 0.2,
    "toleranz": 0.001,
    "rueckmeldung": "Das ist der Verbrauch pro Stunde (v · λ). Gefragt ist der Verbrauch für alle 80 Gestelle."
   },
   {
    "wert": 14.4,
    "toleranz": 0.01,
    "rueckmeldung": "Vorzeichenfehler: −8 · 10 = −80, also v(10) = 50 − 80 + 50 = 20 ml."
   }
  ],
  "nachlesen": "Skript 2 Verbrauchsfunktionen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-D-01",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Der Stromverbrauch der Stanzanlage je Gestell ist v(λ) = 0,02λ² − 0,4λ + 4 (in kWh). Strom kostet uns 0,25 € je kWh.",
  "frage": "Wie hoch sind die Stromkosten je Gestell bei λ = 10?",
  "antwort": {
   "wert": 0.5,
   "einheit": "€/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "Monetäre Verbrauchsfunktion: k = v · q.",
   "v(10) = 0,02 · 100 − 0,4 · 10 + 4 = 2 kWh/Gestell.",
   "k_Strom(10) = 2 kWh/Gestell · 0,25 €/kWh = 0,50 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 2,
    "rueckmeldung": "Das ist der Verbrauch in kWh je Gestell. Multiplizieren Sie noch mit dem Strompreis."
   },
   {
    "wert": 8,
    "rueckmeldung": "Sie haben durch den Preis geteilt. Kosten = Verbrauch · Preis."
   },
   {
    "wert": 2.5,
    "toleranz": 0.001,
    "rueckmeldung": "Vorzeichenfehler: −0,4 · 10 = −4, also v(10) = 2 − 4 + 4 = 2 kWh."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-D-02",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Bericht der Fräsanlage (d = Intensität in Gestellen/h): Materialkosten k₁ = 5,40 € je Gestell, Stromkosten k₂(d) = 0,003d² − 0,18d + 3,6 (€/Gestell). Neu dazu kommt Kühlschmierstoff: v₃(d) = 0,001d² − 0,04d + 0,8 Liter/Gestell zu 5,00 €/Liter.",
  "frage": "Stellen Sie k₃(d) auf und addieren Sie zu k_v(d). Wie hoch sind die variablen Stückkosten bei d = 20?",
  "antwort": {
   "wert": 8.6,
   "einheit": "€/Gestell",
   "toleranz": 0.01
  },
  "hilfen": [
   "k₃ = v₃ · q, dann k_v = k₁ + k₂ + k₃.",
   "k₃(d) = 0,005d² − 0,2d + 4; k_v(d) = 0,008d² − 0,38d + 13.",
   "k_v(20) = 0,008 · 400 − 0,38 · 20 + 13 = 3,2 − 7,6 + 13 = 8,60 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 3.2,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben die Materialkosten k₁ = 5,40 € vergessen. Auch konstante Faktoren gehören zu k_v."
   },
   {
    "wert": 7.0,
    "toleranz": 0.01,
    "rueckmeldung": "Beim Kühlschmierstoff fehlt der Preis: k₃ = v₃ · 5,00 €/Liter. Sie haben Liter statt Euro addiert."
   },
   {
    "wert": 1.6,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben die Materialkosten k₁ = 5,40 € vergessen und beim Kühlschmierstoff den Preis nicht berücksichtigt."
   },
   {
    "wert": 7.4,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben k₂ vergessen. k_v ist die Summe aller drei Kostenfunktionen."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-D-03",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Für die Stanzanlage gilt k_v(λ) = 0,02λ² − 0,48λ + 6,5 (in €/Gestell).",
  "frage": "Bei welcher Intensität λopt sind die variablen Stückkosten minimal?",
  "antwort": {
   "wert": 12,
   "einheit": "Gestelle/h",
   "toleranz": 0.001
  },
  "hilfen": [
   "Leiten Sie k_v ab und setzen Sie die Ableitung gleich null.",
   "k_v′(λ) = 0,04λ − 0,48 = 0",
   "0,04λ = 0,48 → λopt = 12 Gestelle/h"
  ],
  "fehler": [
   {
    "wert": -12,
    "rueckmeldung": "Vorzeichenfehler: Aus 0,04λ − 0,48 = 0 folgt 0,04λ = +0,48."
   },
   {
    "wert": 24,
    "rueckmeldung": "Beim Ableiten fehlt der Faktor 2: Die Ableitung von 0,02λ² ist 0,04λ."
   },
   {
    "wert": 3.62,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind die minimalen variablen Stückkosten k_v,min. Gefragt ist die Intensität λopt."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-D-04",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Für die Fräsanlage (d in Gestellen/h) haben wir: k₁ = 5,40 € (Material), k₂(d) = 0,003d² − 0,18d + 3,6 (Strom), k₃(d) = 0,002d² − 0,16d + 4 (Druckluft). Der Techniker will die Anlage auf das Minimum der Stromkosten einstellen.",
  "frage": "Bestimmen Sie die kostenoptimale Intensität d_opt der Fräsanlage.",
  "antwort": {
   "wert": 34,
   "einheit": "Gestelle/h",
   "toleranz": 0.001
  },
  "hilfen": [
   "Entscheidend ist das Minimum der Summe k_v = k₁ + k₂ + k₃, nicht das Minimum einer einzelnen Funktion.",
   "k_v(d) = 0,005d² − 0,34d + 13; k_v′(d) = 0,01d − 0,34 = 0",
   "0,01d = 0,34 → d_opt = 34 Gestelle/h"
  ],
  "fehler": [
   {
    "wert": 30,
    "rueckmeldung": "Das ist nur das Teilminimum der Stromkosten k₂. Gesucht ist das Minimum der Summe k_v."
   },
   {
    "wert": 40,
    "rueckmeldung": "Das ist nur das Teilminimum der Druckluftkosten k₃. Gesucht ist das Minimum der Summe k_v."
   },
   {
    "wert": 68,
    "rueckmeldung": "Beim Ableiten fehlt der Faktor 2: Die Ableitung von 0,005d² ist 0,01d."
   },
   {
    "wert": -34,
    "rueckmeldung": "Vorzeichenfehler: Aus 0,01d − 0,34 = 0 folgt 0,01d = +0,34."
   },
   {
    "wert": 7.22,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind die minimalen variablen Stückkosten. Gefragt ist die Intensität d_opt."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-D-05",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Der Stromversorger erhöht den Preis je kWh. Am Stromverbrauch je Gestell ändert sich nichts.",
  "frage": "Was passiert mit der Kurve der Stromkosten je Gestell k_Strom(λ)?",
  "optionen": [
   "Sie wird gestreckt (höher und steiler); ihr Minimum bleibt bei derselben Intensität.",
   "Sie verschiebt sich nach rechts zu höheren Intensitäten.",
   "Sie verschiebt sich nach links zu niedrigeren Intensitäten.",
   "Sie bleibt unverändert, weil sich der Verbrauch nicht ändert."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "k_Strom = v · q. Ein höherer Preis multipliziert jeden Wert – die Lage des Minimums ändert sich dadurch nicht."
   },
   {
    "option": 2,
    "rueckmeldung": "k_Strom = v · q. Ein höherer Preis multipliziert jeden Wert – die Lage des Minimums ändert sich dadurch nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Der Verbrauch bleibt gleich, aber die Kosten k = v · q steigen mit dem Preis."
   }
  ],
  "hilfen": [
   "k_Strom(λ) = v(λ) · q. Was macht ein größeres q mit allen Funktionswerten?",
   "Wo v(λ) minimal ist, ist auch v(λ) · q minimal."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-D-06",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "An der Stanzanlage liegt das Teilminimum der Stromkosten bei λ = 10, das der Schmierstoffkosten bei λ = 16. Die Optimalintensität λopt liegt bei 12 Gestellen/h. Jetzt steigt der Strompreis deutlich.",
  "frage": "Wie verschiebt sich λopt?",
  "optionen": [
   "λopt sinkt in Richtung 10, weil die Stromkosten in der Summe stärker ins Gewicht fallen.",
   "λopt steigt in Richtung 16, weil die Anlage den teureren Strom schneller verarbeiten soll.",
   "λopt bleibt bei 12, weil der Preis die Verbrauchsmengen nicht ändert.",
   "λopt springt genau auf 10, das Teilminimum der Stromkosten."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die Summenkurve wird zum Minimum des Faktors gezogen, der teurer geworden ist – das ist der Strom mit Minimum bei 10."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Mengen bleiben gleich, aber die Gewichte in der Summe ändern sich. Deshalb verschiebt sich λopt."
   },
   {
    "option": 3,
    "rueckmeldung": "Solange auch Schmierstoff Kosten verursacht, liegt λopt zwischen den Teilminima – es nähert sich 10, erreicht es aber nicht."
   }
  ],
  "hilfen": [
   "Die Stromkurve wird steiler. Welches Teilminimum „zieht“ die Summenkurve stärker zu sich?",
   "Wenn die Kostenkurven u-förmig sind, liegt λopt zwischen den Teilminima – näher an dem Faktor mit dem größeren Gewicht."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-DB-01",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Der Schweißroboter verbraucht je Gestell v(λ) = 0,05λ² − 1,2λ + 9 kWh Strom. Strom kostet 0,20 € je kWh.",
  "frage": "Wie hoch sind die Stromkosten je Gestell bei λ = 8?",
  "antwort": {
   "wert": 0.52,
   "einheit": "€/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "Monetäre Verbrauchsfunktion: k = v · q.",
   "v(8) = 0,05 · 64 − 1,2 · 8 + 9 = 3,2 − 9,6 + 9 = 2,6 kWh/Gestell.",
   "k_Strom(8) = 2,6 kWh/Gestell · 0,20 €/kWh = 0,52 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 2.6,
    "toleranz": 0.001,
    "rueckmeldung": "Das ist der Verbrauch in kWh je Gestell. Multiplizieren Sie noch mit dem Strompreis."
   },
   {
    "wert": 13,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben durch den Preis geteilt. Kosten = Verbrauch · Preis."
   },
   {
    "wert": 4.36,
    "toleranz": 0.001,
    "rueckmeldung": "Vorzeichenfehler: −1,2 · 8 = −9,6, also v(8) = 3,2 − 9,6 + 9 = 2,6 kWh."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-DB-02",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Lackieranlage (d = Intensität in Gestellen/h): Lackkosten k₁ = 3,00 € je Gestell, Stromkosten k₂(d) = 0,001d² − 0,08d + 2,25 (€/Gestell). Dazu kommt Gas für den Einbrennofen: v₃(d) = 0,002d² − 0,1d + 2 m³/Gestell zu 0,80 €/m³.",
  "frage": "Stellen Sie k₃(d) auf und addieren Sie zu k_v(d). Wie hoch sind die variablen Stückkosten bei d = 40?",
  "antwort": {
   "wert": 4.61,
   "einheit": "€/Gestell",
   "toleranz": 0.01
  },
  "hilfen": [
   "k₃ = v₃ · q, dann k_v = k₁ + k₂ + k₃.",
   "k₃(d) = 0,0016d² − 0,08d + 1,6; k_v(d) = 0,0026d² − 0,16d + 6,85.",
   "k_v(40) = 0,0026 · 1.600 − 0,16 · 40 + 6,85 = 4,16 − 6,4 + 6,85 = 4,61 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 1.61,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben die Lackkosten k₁ = 3,00 € vergessen. Auch konstante Faktoren gehören zu k_v."
   },
   {
    "wert": 4.85,
    "toleranz": 0.01,
    "rueckmeldung": "Beim Gas fehlt der Preis: k₃ = v₃ · 0,80 €/m³. Sie haben m³ statt Euro addiert."
   },
   {
    "wert": 3.0,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind nur die Lackkosten k₁. Strom- und Gaskosten fehlen noch."
   },
   {
    "wert": 3.96,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben k₂ vergessen. k_v ist die Summe aller drei Kostenfunktionen."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-DB-03",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Für den Schweißroboter gilt k_v(λ) = 0,04λ² − 1,2λ + 14 (in €/Gestell).",
  "frage": "Bei welcher Intensität λopt sind die variablen Stückkosten minimal?",
  "antwort": {
   "wert": 15,
   "einheit": "Gestelle/h",
   "toleranz": 0.001
  },
  "hilfen": [
   "Leiten Sie k_v ab und setzen Sie die Ableitung gleich null.",
   "k_v′(λ) = 0,08λ − 1,2 = 0",
   "0,08λ = 1,2 → λopt = 15 Gestelle/h"
  ],
  "fehler": [
   {
    "wert": -15,
    "rueckmeldung": "Vorzeichenfehler: Aus 0,08λ − 1,2 = 0 folgt 0,08λ = +1,2."
   },
   {
    "wert": 30,
    "rueckmeldung": "Beim Ableiten fehlt der Faktor 2: Die Ableitung von 0,04λ² ist 0,08λ."
   },
   {
    "wert": 5,
    "toleranz": 0.001,
    "rueckmeldung": "Das sind die minimalen variablen Stückkosten k_v,min. Gefragt ist die Intensität λopt."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-DB-04",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Für die Lackieranlage gilt k_v(d) = 0,0012d² − 0,3d + 24,2 (in €/Gestell, d in Gestellen/h). Die Optimalintensität ist d_opt = 125 Gestelle/h. Morgen soll die Anlage 8 Stunden mit d_opt laufen.",
  "frage": "Wie hoch sind die variablen Kosten für diesen Tag?",
  "antwort": {
   "wert": 5450,
   "einheit": "€",
   "toleranz": 0.5
  },
  "hilfen": [
   "K_v pro Tag = k_v(d_opt) · d_opt · T.",
   "k_v(125) = 0,0012 · 15.625 − 0,3 · 125 + 24,2 = 18,75 − 37,5 + 24,2 = 5,45 €/Gestell.",
   "K_v = 5,45 €/Gestell · 125 Gestelle/h · 8 h = 5,45 € · 1.000 Gestelle = 5.450 €"
  ],
  "fehler": [
   {
    "wert": 5.45,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind die variablen Stückkosten k_v,min je Gestell. Gefragt sind die Kosten des ganzen Tages: · d_opt · T."
   },
   {
    "wert": 681.25,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind die variablen Kosten pro Stunde (k_v · d). Multiplizieren Sie noch mit T = 8 h."
   },
   {
    "wert": 43.6,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben k_v nur mit T multipliziert. Die Tagesmenge ist x = d_opt · T = 1.000 Gestelle."
   },
   {
    "wert": 1000,
    "rueckmeldung": "Das ist die Tagesmenge x. Multiplizieren Sie sie noch mit k_v,min."
   },
   {
    "wert": 80450,
    "toleranz": 0.5,
    "rueckmeldung": "Vorzeichenfehler bei k_v(125): −0,3 · 125 = −37,5."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-DB-05",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Im Diagramm des Steuerrechners liegt das Minimum der Stromkostenkurve bei λ = 9 und das Minimum der Summenkurve k_v bei λ = 11.",
  "frage": "Auf welche Intensität soll der Steuerrechner die Anlage einstellen, damit die variablen Stückkosten minimal sind?",
  "optionen": [
   "λ = 9 Gestelle/h",
   "λ = 11 Gestelle/h",
   "λ = 10 Gestelle/h (Mittelwert)",
   "die maximale Intensität λmax"
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "λ = 9 ist nur das Teilminimum der Stromkosten. Entscheidend ist das Minimum der Summenkurve."
   },
   {
    "option": 2,
    "rueckmeldung": "Einen Mittelwert zu bilden ist kein Verfahren. Lesen Sie das Minimum der Summenkurve ab."
   },
   {
    "option": 3,
    "rueckmeldung": "Bei λmax sind die variablen Stückkosten meist hoch, nicht minimal."
   }
  ],
  "hilfen": [
   "Welche Kurve enthält alle variablen Kosten?",
   "λopt ist das Minimum der Summenkurve k_v, nicht einer Einzelkurve."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-DB-06",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "An der Fräsanlage liegt das Teilminimum der Stromkosten bei d = 30, das der Druckluftkosten bei d = 40. Die Optimalintensität d_opt liegt bei 34 Gestellen/h. Der Versorger erhöht den Preis für Druckluft.",
  "frage": "Wie verschiebt sich d_opt?",
  "optionen": [
   "d_opt sinkt in Richtung 30.",
   "d_opt steigt in Richtung 40, weil die Druckluftkosten in der Summe stärker ins Gewicht fallen.",
   "d_opt bleibt bei 34, weil sich die Verbrauchsmengen nicht ändern.",
   "d_opt steigt über 40 hinaus."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "In Richtung 30 zieht der Strom. Teurer geworden ist aber die Druckluft mit Teilminimum bei 40."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Mengen bleiben gleich, aber die Gewichte in der Summe ändern sich. Deshalb verschiebt sich d_opt."
   },
   {
    "option": 3,
    "rueckmeldung": "d_opt liegt immer zwischen den Teilminima (30 und 40) – es nähert sich 40, geht aber nicht darüber hinaus."
   }
  ],
  "hilfen": [
   "Welcher Faktor wird teurer – und wo liegt sein Teilminimum?",
   "Die Summenkurve wird zum Teilminimum des teurer gewordenen Faktors gezogen."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-01",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Ein Fußgestell braucht 3,2 m Aluprofil. Der Meter kostet 2,50 €.",
  "frage": "Wie hoch sind die Materialkosten je Gestell?",
  "antwort": {
   "wert": 8,
   "einheit": "€/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "k = v · q",
   "k = 3,2 m/Gestell · 2,50 €/m = 8,00 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 1.28,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben geteilt. Kosten je Stück = Verbrauch je Stück · Preis."
   },
   {
    "wert": 5.7,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben addiert. Kosten je Stück = Verbrauch je Stück · Preis."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-02",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "An der Stanzanlage betragen die Materialkosten k₁ = 4,00 € je Gestell. Die Stromkosten je Gestell sind k₂(λ) = 0,01λ² − 0,2λ + 2.",
  "frage": "Wie hoch sind die variablen Stückkosten k_v bei λ = 10?",
  "antwort": {
   "wert": 5,
   "einheit": "€/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "k_v = k₁ + k₂(λ)",
   "k₂(10) = 0,01 · 100 − 0,2 · 10 + 2 = 1; k_v(10) = 4 + 1 = 5,00 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 1,
    "toleranz": 0.001,
    "rueckmeldung": "Das sind nur die Stromkosten. Addieren Sie noch die Materialkosten k₁."
   },
   {
    "wert": 9,
    "toleranz": 0.001,
    "rueckmeldung": "Vorzeichenfehler: −0,2 · 10 = −2, also k₂(10) = 1 − 2 + 2 = 1."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-03",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Die Stanzanlage verbraucht bei λ = 10 Gestellen pro Stunde 25 kWh pro Stunde. Strom kostet 0,28 € je kWh.",
  "frage": "Wie hoch sind die Stromkosten je Gestell?",
  "antwort": {
   "wert": 0.7,
   "einheit": "€/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "Rechnen Sie zuerst den Verbrauch je Gestell aus (kWh/h : λ), dann mit dem Preis multiplizieren.",
   "v = 25 kWh/h : 10 Gestelle/h = 2,5 kWh/Gestell.",
   "k = 2,5 kWh/Gestell · 0,28 €/kWh = 0,70 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 7,
    "toleranz": 0.001,
    "rueckmeldung": "Das sind die Stromkosten pro Stunde (25 · 0,28). Teilen Sie noch durch λ = 10."
   },
   {
    "wert": 2.5,
    "toleranz": 0.001,
    "rueckmeldung": "Das ist der Verbrauch in kWh je Gestell. Multiplizieren Sie noch mit dem Preis."
   },
   {
    "wert": 70,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben mit λ multipliziert statt geteilt. kWh/h : Gestelle/h = kWh/Gestell."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-04",
  "station": 3,
  "kann": [
   "K5"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Stanzanlage: Materialkosten k₁ = 7,20 € je Gestell, Stromkosten k₂(λ) = 0,005λ² − 0,1λ + 1 (€/Gestell). Dazu kommt Schmierstoff: v₃(λ) = 0,1λ² − 1,6λ + 10 ml/Gestell zu 0,05 €/ml.",
  "frage": "Stellen Sie k₃(λ) auf und addieren Sie zu k_v(λ). Wie hoch sind die variablen Stückkosten bei λ = 12?",
  "antwort": {
   "wert": 7.98,
   "einheit": "€/Gestell",
   "toleranz": 0.01
  },
  "hilfen": [
   "k₃ = v₃ · q, dann k_v = k₁ + k₂ + k₃.",
   "k₃(λ) = 0,005λ² − 0,08λ + 0,5; k_v(λ) = 0,01λ² − 0,18λ + 8,7.",
   "k_v(12) = 0,01 · 144 − 0,18 · 12 + 8,7 = 1,44 − 2,16 + 8,7 = 7,98 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 0.78,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben die Materialkosten k₁ = 7,20 € vergessen."
   },
   {
    "wert": 12.92,
    "toleranz": 0.01,
    "rueckmeldung": "Beim Schmierstoff fehlt der Preis: k₃ = v₃ · 0,05 €/ml. Sie haben ml statt Euro addiert."
   },
   {
    "wert": 12.3,
    "toleranz": 0.01,
    "rueckmeldung": "Vorzeichenfehler: Die linearen Glieder sind negativ (−0,18λ), also −0,18 · 12 = −2,16."
   }
  ],
  "nachlesen": "Skript 3.2 Bewertung mit Preisen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-05",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die Ableitung der variablen Stückkosten der Fräsanlage lautet k_v′(λ) = 0,06λ − 0,9.",
  "frage": "Setzen Sie k_v′(λ) = 0. Wie groß ist λopt?",
  "antwort": {
   "wert": 15,
   "einheit": "Gestelle/h",
   "toleranz": 0.001
  },
  "hilfen": [
   "0,06λ − 0,9 = 0 → 0,06λ = 0,9",
   "λ = 0,9 : 0,06 = 15 Gestelle/h"
  ],
  "fehler": [
   {
    "wert": -15,
    "rueckmeldung": "Vorzeichenfehler: Bringen Sie −0,9 auf die andere Seite, dann wird es +0,9."
   },
   {
    "wert": 0.0667,
    "toleranz": 0.001,
    "rueckmeldung": "Umgekehrt geteilt: λ = 0,9 : 0,06."
   },
   {
    "wert": 0.054,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben multipliziert. λ = 0,9 : 0,06."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-06",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Für die Stanzanlage gilt k_v(λ) = 0,02λ² − 0,8λ + 12. Die Optimalintensität ist λopt = 20 Gestelle/h.",
  "frage": "Wie hoch sind die minimalen variablen Stückkosten k_v,min?",
  "antwort": {
   "wert": 4,
   "einheit": "€/Gestell",
   "toleranz": 0.001
  },
  "hilfen": [
   "Setzen Sie λopt in k_v(λ) ein.",
   "k_v(20) = 0,02 · 400 − 0,8 · 20 + 12 = 8 − 16 + 12 = 4,00 €/Gestell"
  ],
  "fehler": [
   {
    "wert": 36,
    "toleranz": 0.001,
    "rueckmeldung": "Vorzeichenfehler: −0,8 · 20 = −16."
   },
   {
    "wert": 20,
    "toleranz": 0.001,
    "rueckmeldung": "Das ist λopt. Setzen Sie λopt in k_v(λ) ein."
   },
   {
    "wert": -3.6,
    "toleranz": 0.001,
    "rueckmeldung": "Das Quadrat fehlt: 0,02 · 20² = 0,02 · 400 = 8."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-07",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Stanzanlage: k₁ = 7,20 € (Material), k₂(λ) = 0,005λ² − 0,1λ + 1 (Strom), k₃(λ) = 0,005λ² − 0,08λ + 0,5 (Schmierstoff). Der Elektriker sagt: „Bei λ = 10 sind die Stromkosten am niedrigsten – stellen wir das ein!“",
  "frage": "Bei welcher Intensität λopt sind die variablen Stückkosten insgesamt minimal?",
  "antwort": {
   "wert": 9,
   "einheit": "Gestelle/h",
   "toleranz": 0.001
  },
  "hilfen": [
   "Gesucht ist das Minimum der Summe k_v = k₁ + k₂ + k₃, nicht das Teilminimum der Stromkosten.",
   "k_v(λ) = 0,01λ² − 0,18λ + 8,7; k_v′(λ) = 0,02λ − 0,18 = 0",
   "0,02λ = 0,18 → λopt = 9 Gestelle/h"
  ],
  "fehler": [
   {
    "wert": 10,
    "rueckmeldung": "Das ist das Teilminimum der Stromkosten k₂. Gesucht ist das Minimum der Summe k_v."
   },
   {
    "wert": 8,
    "rueckmeldung": "Das ist das Teilminimum der Schmierstoffkosten k₃. Gesucht ist das Minimum der Summe k_v."
   },
   {
    "wert": 18,
    "rueckmeldung": "Beim Ableiten fehlt der Faktor 2: Die Ableitung von 0,01λ² ist 0,02λ."
   },
   {
    "wert": -9,
    "rueckmeldung": "Vorzeichenfehler: Aus 0,02λ − 0,18 = 0 folgt 0,02λ = +0,18."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-08",
  "station": 3,
  "kann": [
   "K6"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Für die Fräsanlage gilt k_v(d) = 0,002d² − 0,2d + 12 (in €/Gestell). Die Optimalintensität ist d_opt = 50 Gestelle/h. Die Anlage läuft 8 Stunden am Tag mit d_opt.",
  "frage": "Wie hoch sind die variablen Kosten pro Tag?",
  "antwort": {
   "wert": 2800,
   "einheit": "€",
   "toleranz": 0.5
  },
  "hilfen": [
   "Berechnen Sie k_v,min = k_v(50) und die Tagesmenge x = d_opt · T.",
   "k_v(50) = 0,002 · 2.500 − 0,2 · 50 + 12 = 5 − 10 + 12 = 7 €/Gestell; x = 50 · 8 = 400 Gestelle.",
   "K_v = 7 €/Gestell · 400 Gestelle = 2.800 €"
  ],
  "fehler": [
   {
    "wert": 7,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind die variablen Stückkosten je Gestell. Gefragt sind die Kosten pro Tag."
   },
   {
    "wert": 350,
    "toleranz": 0.01,
    "rueckmeldung": "Das sind die variablen Kosten pro Stunde (k_v · d). Multiplizieren Sie noch mit T = 8 h."
   },
   {
    "wert": 56,
    "toleranz": 0.01,
    "rueckmeldung": "Sie haben k_v nur mit T multipliziert. Die Tagesmenge ist x = d_opt · T = 400 Gestelle."
   },
   {
    "wert": 400,
    "rueckmeldung": "Das ist die Tagesmenge x. Multiplizieren Sie noch mit k_v,min."
   },
   {
    "wert": 10800,
    "rueckmeldung": "Vorzeichenfehler bei k_v(50): −0,2 · 50 = −10."
   }
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-09",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Aluprofil wird teurer. Je Gestell brauchen wir bei jeder Intensität gleich viel Profil.",
  "frage": "Was passiert mit der Optimalintensität λopt?",
  "optionen": [
   "Sie bleibt gleich – die Summenkurve verschiebt sich nur parallel nach oben.",
   "Sie steigt.",
   "Sie sinkt.",
   "Sie sinkt auf λmin."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Konstante Kosten je Stück verschieben k_v um denselben Betrag nach oben – das Minimum bleibt an derselben Stelle."
   },
   {
    "option": 2,
    "rueckmeldung": "Konstante Kosten je Stück verschieben k_v um denselben Betrag nach oben – das Minimum bleibt an derselben Stelle."
   },
   {
    "option": 3,
    "rueckmeldung": "Ein konstanter Kostenblock je Stück ändert die Lage des Minimums nicht."
   }
  ],
  "hilfen": [
   "Ein konstanter Faktor erhöht k_v bei jeder Intensität um denselben Betrag.",
   "Beim Ableiten fällt eine Konstante weg."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-10",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Auf dem Bildschirm des Steuerrechners sehen Sie drei Einzelkurven und eine Summenkurve k_v.",
  "frage": "Was gilt für die Summenkurve k_v(λ)?",
  "optionen": [
   "Für jede Intensität ist ihr Wert die Summe der Werte der Einzelkurven.",
   "Ihr Minimum liegt bei der Summe der Intensitäten der Teilminima.",
   "Sie ist immer gleich der höchsten Einzelkurve.",
   "Ihr Minimum liegt immer beim Minimum der Stromkostenkurve."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Addiert werden die Kosten (senkrecht), nicht die Intensitäten (waagerecht)."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Summenkurve liegt über allen Einzelkurven, weil sie alle addiert."
   },
   {
    "option": 3,
    "rueckmeldung": "Das Minimum der Summe liegt zwischen den Teilminima – nicht automatisch beim Strom."
   }
  ],
  "hilfen": [
   "k_v(λ) = k₁(λ) + k₂(λ) + k₃(λ)",
   "Addiert wird senkrecht, also für jede Intensität einzeln."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-11",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Die Fräswerkzeuge werden teurer. Die Werkzeugkosten je Gestell steigen mit der Intensität (steigender Verlauf).",
  "frage": "Wie verändert sich die Optimalintensität λopt?",
  "optionen": [
   "Sie sinkt, weil hohe Intensitäten jetzt verhältnismäßig teurer werden.",
   "Sie steigt, damit die teuren Werkzeuge schneller abgenutzt sind.",
   "Sie bleibt gleich, weil nur ein Preis steigt.",
   "Sie sinkt auf λmin, weil Werkzeuge dort gar nicht verschleißen."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Bei höherer Intensität steigt der Verschleiß je Gestell – das macht teure Werkzeuge noch teurer."
   },
   {
    "option": 2,
    "rueckmeldung": "Der Preisanstieg wirkt bei hohen Intensitäten stärker als bei niedrigen. Deshalb verschiebt sich das Minimum."
   },
   {
    "option": 3,
    "rueckmeldung": "λopt verschiebt sich nach links, aber die anderen Faktoren (z. B. Strom) verhindern, dass es bis λmin geht."
   }
  ],
  "hilfen": [
   "Bei welchen Intensitäten trifft der höhere Werkzeugpreis besonders stark?",
   "Wird der rechte Ast der Summenkurve steiler, wandert das Minimum nach links."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S3-W-12",
  "station": 3,
  "kann": [
   "K7"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Tariferhöhung: Der Stundenlohn der Bediener an der Lackieranlage steigt. Sie werden im Zeitlohn bezahlt, die Lohnkosten je Gestell fallen also mit steigender Intensität.",
  "frage": "Wie verändert sich die Optimalintensität λopt?",
  "optionen": [
   "Sie steigt, weil sich der höhere Stundenlohn bei höherer Intensität auf mehr Gestelle verteilt.",
   "Sie sinkt, weil Personal teurer wird und deshalb langsamer gearbeitet werden soll.",
   "Sie bleibt gleich, weil der Lohn ein Fixkostenblock ist.",
   "Sie steigt auf λmax, weil Lohnkosten immer überwiegen."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Langsamer arbeiten heißt: Der Stundenlohn verteilt sich auf weniger Gestelle – die Lohnkosten je Gestell steigen."
   },
   {
    "option": 2,
    "rueckmeldung": "Beim Zeitlohn sind die Lohnkosten je Gestell variabel: Stundenlohn / λ. Sie hängen von der Intensität ab."
   },
   {
    "option": 3,
    "rueckmeldung": "λopt verschiebt sich nach rechts, aber steigende Kosten anderer Faktoren (Strom, Verschleiß) bremsen das."
   }
  ],
  "hilfen": [
   "Lohnkosten je Gestell = Stundenlohn / λ – diese Kurve fällt.",
   "Wird der fallende Ast teurer, lohnt sich ein höheres Tempo."
  ],
  "nachlesen": "Skript 3.4 Die Optimalintensität",
  "geprueft": "2026-12-13"
 }
]
);

// Aufgabenpool Station 4 (Hilfs-Agent, per Code geprüft am 13.12.2026; S4-W-07 umformuliert, S4-W-08 entfernt – Susanne 13.12.)
window.TYPB.aufgaben.push(...
[
 {
  "id": "S4-D-01",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "In der Stanzerei stehen 2 gleichartige Stanzanlagen für die Fußplatten. Beide laufen mit λ = 30 Fußplatten/h, die Schicht dauert 7,5 Stunden.",
  "frage": "Wie viele Fußplatten stellt die Stanzerei pro Schicht her?",
  "antwort": {
   "wert": 450,
   "einheit": "Stück",
   "toleranz": 0.001
  },
  "hilfen": [
   "Nutzen Sie x = T · λ · n.",
   "T = 7,5 h, λ = 30 Stück/h, n = 2 Anlagen",
   "x = 7,5 · 30 · 2 = 450 Fußplatten"
  ],
  "fehler": [
   {
    "wert": 225,
    "rueckmeldung": "Das ist die Menge einer Anlage. Es arbeiten aber n = 2 gleichartige Anlagen."
   },
   {
    "wert": 60,
    "rueckmeldung": "Hier fehlt die Produktionsdauer T: 30 · 2 = 60 ist die Menge pro Stunde."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-D-02",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Ein Kunde bestellt 4.800 Fräsplatten pro Woche. Wir haben 3 gleichartige Fräsanlagen, die alle mit der optimalen Intensität d_opt = 40 Stück/h laufen sollen.",
  "frage": "Wie viele Stunden pro Woche muss jede Fräsanlage laufen?",
  "antwort": {
   "wert": 40,
   "einheit": "h",
   "toleranz": 0.001
  },
  "hilfen": [
   "Stellen Sie x = T · d · n nach T um.",
   "T = x / (d · n) = 4.800 / (40 · 3)",
   "T = 4.800 / 120 = 40 Stunden pro Woche"
  ],
  "fehler": [
   {
    "wert": 120,
    "rueckmeldung": "Sie haben n vergessen: 120 h bräuchte eine einzige Anlage. Die Menge verteilt sich auf 3 Anlagen."
   },
   {
    "wert": 1600,
    "rueckmeldung": "Sie haben nur durch n geteilt. Teilen Sie auch durch die Intensität d = 40 Stück/h."
   },
   {
    "wert": 0.025,
    "toleranz": 0.001,
    "rueckmeldung": "Sie haben den Bruch umgedreht: (d · n) / x. Richtig ist T = x / (d · n)."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-D-03",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Wegen eines Eilauftrags lassen wir die Biegeanlage samstags 6 Stunden zusätzlich laufen. Das Tempo bleibt bei λopt = 10 Gestellen/h, eine zweite Anlage haben wir nicht.",
  "frage": "Welche Anpassungsform liegt vor?",
  "optionen": [
   "zeitliche Anpassung",
   "intensitätsmäßige Anpassung",
   "quantitative Anpassung",
   "kombinierte zeitlich-intensitätsmäßige Anpassung"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Die Intensität bleibt bei λopt = 10. Intensitätsmäßig hieße: λ ändert sich."
   },
   {
    "option": 2,
    "rueckmeldung": "Es kommt keine Anlage dazu – n bleibt gleich."
   },
   {
    "option": 3,
    "rueckmeldung": "Kombiniert wäre es, wenn zusätzlich zur Arbeitszeit auch die Intensität erhöht würde. Hier ändert sich nur T."
   }
  ],
  "hilfen": [
   "Welche Größe in x = T · λ · n ändert sich?",
   "Mehr Stunden am Samstag = längere Produktionsdauer T."
  ],
  "nachlesen": "Skript 4.3 Die drei Anpassungsformen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-D-04",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Unsere Pulverlackieranlage mit Durchlaufofen läuft schon rund um die Uhr, auch am Wochenende. Abschalten und Wiederanfahren des Ofens ist sehr teuer. Jetzt brauchen wir für zwei Monate 10 % mehr lackierte Gestelle.",
  "frage": "Welche Anpassungsform kommt kurzfristig in Frage?",
  "optionen": [
   "Zeitliche Anpassung, weil sie für die meisten Betriebe der Normalfall ist.",
   "Quantitative Anpassung, weil eine zweite Anlage kurzfristig immer am günstigsten ist.",
   "Zeitliche Anpassung durch eine zusätzliche Nachtschicht.",
   "Intensitätsmäßige Anpassung, weil die Produktionsdauer T bereits ausgeschöpft ist."
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Grundsätzlich richtig – aber hier läuft die Anlage schon 24 Stunden an 7 Tagen. T lässt sich nicht weiter verlängern."
   },
   {
    "option": 1,
    "rueckmeldung": "Eine zweite Anlage erhöht die Fixkosten dauerhaft. Für zwei Monate lohnt sich das im Normalfall nicht."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Anlage läuft schon rund um die Uhr – eine zusätzliche Nachtschicht gibt es nicht mehr."
   }
  ],
  "hilfen": [
   "Welche Größe in x = T · λ · n ist bereits am Maximum?",
   "Bei kontinuierlicher Produktion (24-Stunden-Betrieb) bleibt bei konstanter Arbeitszeit nur die Intensität."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-DB-01",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die 2 gleichartigen Schweißroboter schweißen Rahmen. Optimal sind λopt = 12 Rahmen/h, maximal schaffen sie λmax = 18 Rahmen/h. Gearbeitet wird 8 Stunden am Tag.",
  "frage": "Wie hoch ist die maximale Kapazität der Schweißerei pro Tag?",
  "antwort": {
   "wert": 288,
   "einheit": "Stück",
   "toleranz": 0.001
  },
  "hilfen": [
   "Für die maximale Kapazität setzen Sie die Maximalintensität ein.",
   "x = T · λmax · n = 8 · 18 · 2",
   "x = 288 Rahmen pro Tag"
  ],
  "fehler": [
   {
    "wert": 192,
    "rueckmeldung": "Das ist die optimale Kapazität (mit λopt = 12). Gefragt ist die maximale Kapazität mit λmax = 18."
   },
   {
    "wert": 144,
    "rueckmeldung": "Das ist die Kapazität eines Roboters. Es arbeiten aber n = 2 Roboter."
   },
   {
    "wert": 96,
    "rueckmeldung": "Hier fehlen zwei Dinge: Sie haben λopt statt λmax genommen und n = 2 vergessen."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-DB-02",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "In der Lackiererei arbeiten 2 gleichartige Lackieranlagen. Die Schicht dauert fest 8 Stunden, länger geht nicht. Heute müssen 336 Gestelle lackiert werden.",
  "frage": "Mit welcher Intensität λ müssen die Anlagen laufen?",
  "antwort": {
   "wert": 21,
   "einheit": "Gestelle/h",
   "toleranz": 0.001
  },
  "hilfen": [
   "Stellen Sie x = T · λ · n nach λ um.",
   "λ = x / (T · n) = 336 / (8 · 2)",
   "λ = 336 / 16 = 21 Gestelle/h"
  ],
  "fehler": [
   {
    "wert": 42,
    "rueckmeldung": "Sie haben n vergessen: 42 Gestelle/h bräuchte eine einzige Anlage. Es arbeiten aber 2 Anlagen."
   },
   {
    "wert": 168,
    "rueckmeldung": "Sie haben nur durch n geteilt. Teilen Sie auch durch die Produktionsdauer T = 8 h."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-DB-03",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Die Geschäftsleitung hat entschieden: Wir kaufen eine zweite Fräsanlage derselben Bauart. Arbeitszeit und Tempo bleiben wie bisher.",
  "frage": "Welche Anpassungsform liegt vor?",
  "optionen": [
   "zeitliche Anpassung",
   "intensitätsmäßige Anpassung",
   "quantitative Anpassung",
   "kombinierte zeitlich-intensitätsmäßige Anpassung"
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Arbeitszeit T bleibt gleich – also keine zeitliche Anpassung."
   },
   {
    "option": 1,
    "rueckmeldung": "Das Tempo λ bleibt gleich – also keine intensitätsmäßige Anpassung."
   },
   {
    "option": 3,
    "rueckmeldung": "Weder T noch λ ändern sich. Es ändert sich nur die Zahl der Anlagen."
   }
  ],
  "hilfen": [
   "Welche Größe in x = T · λ · n ändert sich?",
   "Eine zusätzliche gleichartige Anlage erhöht n."
  ],
  "nachlesen": "Skript 4.3 Die drei Anpassungsformen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-DB-04",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Bei der Biegeanlage haben wir zuerst die Arbeitszeit von 8 auf 16 Stunden (zwei Schichten) verlängert – mehr erlaubt die Betriebsvereinbarung nicht. Weil das immer noch nicht reicht, erhöhen wir jetzt das Tempo von λopt = 10 auf 11 Gestelle/h.",
  "frage": "Wie heißt diese Anpassung?",
  "optionen": [
   "zeitliche Anpassung",
   "intensitätsmäßige Anpassung",
   "quantitative Anpassung",
   "kombinierte zeitlich-intensitätsmäßige Anpassung"
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Das trifft nur den ersten Teil (T von 8 auf 16 h). Danach wird zusätzlich λ erhöht."
   },
   {
    "option": 1,
    "rueckmeldung": "Das trifft nur den zweiten Teil. Vorher wurde die Arbeitszeit bereits bis zum Maximum verlängert."
   },
   {
    "option": 2,
    "rueckmeldung": "Es kommt keine Anlage dazu – n bleibt 1."
   }
  ],
  "hilfen": [
   "Gehen Sie Schritt für Schritt: Was ändert sich zuerst, was danach?",
   "Erst T bis Tmax, dann λ über λopt hinaus – das ist eine Kombination."
  ],
  "nachlesen": "Skript 5.5 Kombiniert zeitlich-intensitätsmäßig",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-01",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Unsere Fräsanlage hat d_opt = 45 Stück/h und d_max = 60 Stück/h. Sie läuft 8 Stunden am Tag.",
  "frage": "Wie hoch ist die optimale Kapazität pro Tag?",
  "antwort": {
   "wert": 360,
   "einheit": "Stück",
   "toleranz": 0.001
  },
  "hilfen": [
   "Für die optimale Kapazität setzen Sie die optimale Intensität ein (n = 1).",
   "x = T · d_opt · n = 8 · 45 · 1",
   "x = 360 Stück pro Tag"
  ],
  "fehler": [
   {
    "wert": 480,
    "rueckmeldung": "Das ist die maximale Kapazität (mit d_max = 60). Gefragt ist die optimale Kapazität."
   },
   {
    "wert": 45,
    "rueckmeldung": "Das ist die Menge pro Stunde. Multiplizieren Sie noch mit T = 8 h."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-02",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Wir brauchen täglich 1.200 gestanzte Winkel. Ein Stanzautomat schafft λ = 50 Winkel/h, die Schicht dauert 8 Stunden.",
  "frage": "Wie viele gleichartige Stanzautomaten brauchen wir?",
  "antwort": {
   "wert": 3,
   "einheit": "Anlagen",
   "toleranz": 0.001
  },
  "hilfen": [
   "Stellen Sie x = T · λ · n nach n um.",
   "n = x / (T · λ) = 1.200 / (8 · 50)",
   "n = 1.200 / 400 = 3 Stanzautomaten"
  ],
  "fehler": [
   {
    "wert": 24,
    "rueckmeldung": "Sie haben nur durch λ geteilt. 24 wären die nötigen Stunden für einen Automaten – teilen Sie noch durch T = 8 h."
   },
   {
    "wert": 150,
    "rueckmeldung": "Sie haben nur durch T geteilt. Teilen Sie auch durch λ = 50 Winkel/h."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-03",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Zwei gleichartige Schweißroboter arbeiten mit d_opt = 75 Stück/h (d_max = 100 Stück/h). Im Monat haben wir 20 Arbeitstage zu je 8 Stunden.",
  "frage": "Wie hoch ist die optimale Kapazität der beiden Roboter pro Monat?",
  "antwort": {
   "wert": 24000,
   "einheit": "Stück",
   "toleranz": 0.001
  },
  "hilfen": [
   "Berechnen Sie zuerst die Produktionsdauer T pro Monat.",
   "T = 20 · 8 = 160 h; x = T · d_opt · n = 160 · 75 · 2",
   "x = 24.000 Stück pro Monat"
  ],
  "fehler": [
   {
    "wert": 1200,
    "rueckmeldung": "Das ist die Menge pro Tag. Gefragt ist der Monat: T = 20 · 8 = 160 h."
   },
   {
    "wert": 12000,
    "rueckmeldung": "Das ist die Kapazität eines Roboters. Es arbeiten aber n = 2 Roboter."
   },
   {
    "wert": 32000,
    "rueckmeldung": "Das ist die maximale Kapazität (mit d_max = 100). Gefragt ist die optimale Kapazität."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-04",
  "station": 4,
  "kann": [
   "K8"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Zwei gleichartige Stanzanlagen laufen mit d = 120 Stück/h. Bisher arbeiten wir 8 Stunden am Tag, ab nächster Woche 9,5 Stunden.",
  "frage": "Um wie viele Stück steigt die Tagesmenge?",
  "antwort": {
   "wert": 360,
   "einheit": "Stück",
   "toleranz": 0.001
  },
  "hilfen": [
   "Nur T ändert sich: um 9,5 − 8 = 1,5 h.",
   "Δx = ΔT · d · n = 1,5 · 120 · 2",
   "Δx = 360 Stück mehr pro Tag"
  ],
  "fehler": [
   {
    "wert": 180,
    "rueckmeldung": "Das ist die Mehrmenge einer Anlage. Es arbeiten aber n = 2 Anlagen."
   },
   {
    "wert": 2280,
    "rueckmeldung": "Das ist die neue Tagesmenge (9,5 · 120 · 2). Gefragt ist nur der Zuwachs."
   },
   {
    "wert": 1920,
    "rueckmeldung": "Das ist die bisherige Tagesmenge (8 · 120 · 2). Gefragt ist der Zuwachs."
   }
  ],
  "nachlesen": "Skript 4.2 Mehrere gleichartige Maschinen (x = T · λ · n)",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-05",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Die Aufträge gehen zurück. Die Stanzanlage läuft deshalb nur noch 6 statt 8 Stunden am Tag – im gleichen Tempo.",
  "frage": "Welche Anpassungsform liegt vor?",
  "optionen": [
   "zeitliche Anpassung",
   "intensitätsmäßige Anpassung",
   "quantitative Anpassung",
   "kombinierte zeitlich-intensitätsmäßige Anpassung"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Das Tempo bleibt gleich – λ ändert sich nicht."
   },
   {
    "option": 2,
    "rueckmeldung": "Es wird keine Anlage stillgelegt oder verkauft – n bleibt gleich."
   },
   {
    "option": 3,
    "rueckmeldung": "Nur die Arbeitszeit ändert sich, nicht zusätzlich die Intensität."
   }
  ],
  "hilfen": [
   "Anpassungen gibt es auch bei sinkender Menge.",
   "Welche Größe in x = T · λ · n wird kleiner?"
  ],
  "nachlesen": "Skript 4.3 Die drei Anpassungsformen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-06",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Kurze Begriffsfrage für die Notations-Karte.",
  "frage": "Welche Größe in x = T · λ · n ändert sich bei der intensitätsmäßigen Anpassung?",
  "optionen": [
   "Die Produktionsdauer T",
   "Die Anzahl gleichartiger Anlagen n",
   "Die Intensität λ",
   "Die Fixkosten Kfix"
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Eine Änderung von T ist die zeitliche Anpassung."
   },
   {
    "option": 1,
    "rueckmeldung": "Eine Änderung von n ist die quantitative Anpassung."
   },
   {
    "option": 3,
    "rueckmeldung": "Kfix ist kein Bestandteil von x = T · λ · n. Fixkosten ändern sich bei der quantitativen Anpassung."
   }
  ],
  "hilfen": [
   "Intensität = Stück pro Zeiteinheit.",
   "Bei der intensitätsmäßigen Anpassung bleiben T und n konstant."
  ],
  "nachlesen": "Skript 4.3 Die drei Anpassungsformen",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S4-W-07",
  "station": 4,
  "kann": [
   "K9"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Eine unserer drei gleichartigen Fräsanlagen fällt für drei Wochen aus. Die beiden anderen laufen deshalb jeden Tag zwei Stunden länger – im gleichen Tempo –, damit wir lieferfähig bleiben.",
  "frage": "Welche Anpassung nehmen die beiden übrigen Anlagen vor?",
  "optionen": [
   "Zeitliche Anpassung – sie laufen länger, im gleichen Tempo.",
   "Intensitätsmäßige Anpassung – sie müssen mehr leisten.",
   "Quantitative Anpassung – die Zahl der Anlagen ändert sich.",
   "Kombinierte zeitlich-intensitätsmäßige Anpassung."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Das Tempo bleibt gleich. Die Anlagen leisten pro Stunde nicht mehr, sie laufen nur länger."
   },
   {
    "option": 2,
    "rueckmeldung": "Dass n von 3 auf 2 sinkt, ist der Anlass – ein Ausfall, keine geplante Anpassung. Die übrigen Anlagen gleichen das aus, indem sie länger laufen."
   },
   {
    "option": 3,
    "rueckmeldung": "λ bleibt unverändert – kombiniert zeitlich-intensitätsmäßig hieße, dass auch das Tempo erhöht wird."
   }
  ],
  "hilfen": [
   "Prüfen Sie für die beiden übrigen Anlagen: Was ändert sich – T, λ oder n?",
   "Der Ausfall selbst ist der Anlass. Gefragt ist, wie die anderen Anlagen reagieren."
  ],
  "nachlesen": "Skript 4.3 Die drei Anpassungsformen",
  "geprueft": "2026-12-13"
 }
]
);

// Aufgabenpool Station 5 (Hilfs-Agent, per Code geprüft am 13.12.2026; Zuschlag nur auf Lohnanteil, Stufenform = Fixkostensprung – von Susanne bestätigt)
window.TYPB.aufgaben.push(...
[
 {
  "id": "S5-D-01",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die Stanzanlage hat Fixkosten von 4.000 € im Monat. Bei λopt = 50 Stück/h betragen die variablen Stückkosten k_v,min = 2,40 €. Die Normalarbeitszeit beträgt 160 h im Monat. Im Juni brauchen wir 6.000 Stück.",
  "frage": "Wie hoch sind die Gesamtkosten im Juni bei zeitlicher Anpassung?",
  "antwort": {
   "wert": 18400,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Bei zeitlicher Anpassung gilt K = Kfix + k_v,min · x für 0 ≤ x ≤ λopt · Tmax.",
   "Gültig bis 50 · 160 = 8.000 Stück – 6.000 liegt im Bereich. K = 4.000 + 2,40 · 6.000",
   "K = 4.000 + 14.400 = 18.400 €"
  ],
  "fehler": [
   {
    "wert": 14400,
    "rueckmeldung": "Das sind nur die variablen Kosten. Die Fixkosten Kfix = 4.000 € fehlen."
   },
   {
    "wert": 23200,
    "rueckmeldung": "Sie haben mit der Kapazitätsgrenze 8.000 Stück gerechnet. Setzen Sie die tatsächliche Menge x = 6.000 ein."
   }
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-D-02",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Fräsanlage: Kfix = 8.000 € im Monat, Normalarbeitszeit 160 h, d_opt = 60 Stück/h, k_v,min = 3,20 € je Stück – davon 0,80 € Lohnkosten. Bis zu 40 Überstunden im Monat sind möglich, mit 25 % Überstundenzuschlag auf den Lohn. Wir brauchen 11.400 Stück.",
  "frage": "Wie hoch sind die Gesamtkosten für 11.400 Stück?",
  "antwort": {
   "wert": 44840,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "In der Normalarbeitszeit schafft die Anlage 60 · 160 = 9.600 Stück. Nur die übrigen 1.800 Stück entstehen in Überstunden.",
   "Steigung in Überstunden: 3,20 + 0,25 · 0,80 = 3,40 €. K = 8.000 + 3,20 · 9.600 + 3,40 · 1.800",
   "K = 8.000 + 30.720 + 6.120 = 44.840 €"
  ],
  "fehler": [
   {
    "wert": 44480,
    "rueckmeldung": "Der Überstundenzuschlag fehlt: Die 1.800 Stück in Überstunden kosten 3,40 € statt 3,20 €."
   },
   {
    "wert": 45920,
    "rueckmeldung": "Sie haben den Zuschlag auf die gesamten variablen Stückkosten gerechnet (3,20 · 1,25 = 4,00 €). Der Zuschlag gilt nur für den Lohnanteil: 3,20 + 0,25 · 0,80 = 3,40 €."
   },
   {
    "wert": 36840,
    "rueckmeldung": "Die Fixkosten Kfix = 8.000 € fehlen."
   },
   {
    "wert": 46760,
    "rueckmeldung": "Sie haben alle 11.400 Stück mit 3,40 € bewertet. Der Zuschlag fällt nur für die 1.800 Stück in Überstunden an."
   }
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-D-03",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Wir passen die Stanzanlage rein zeitlich an: immer mit λopt, ohne Überstunden.",
  "frage": "Welchen Verlauf hat die Gesamtkostenkurve K(x)?",
  "optionen": [
   "Eine Gerade mit dem Achsenabschnitt Kfix und der Steigung k_v,min",
   "Eine überproportional steigende Kurve",
   "Eine Treppe mit Sprüngen",
   "Eine Gerade durch den Ursprung"
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Eine gekrümmte Kurve entsteht bei intensitätsmäßiger Anpassung, weil sich k_v mit λ ändert. Hier bleibt λ = λopt."
   },
   {
    "option": 2,
    "rueckmeldung": "Sprünge entstehen durch zusätzliche Anlagen (sprungfixe Kosten) – hier bleibt n gleich."
   },
   {
    "option": 3,
    "rueckmeldung": "Bei x = 0 fallen trotzdem die Fixkosten an. Die Gerade beginnt bei Kfix."
   }
  ],
  "hilfen": [
   "K = Kfix + k_v,min · x – welche Art Funktion ist das?",
   "k_v,min ist bei λopt eine feste Zahl."
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-D-04",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Ab 160 Stunden im Monat zahlen wir an der Fräsanlage 25 % Überstundenzuschlag auf den Lohn.",
  "frage": "Wie verlaufen die Gesamtkosten K(x) und die Grenzkosten K′(x) bei zeitlicher Anpassung über die Normalarbeitszeit hinaus?",
  "optionen": [
   "K(x) springt senkrecht nach oben; K′(x) bleibt konstant.",
   "K(x) steigt überproportional (gekrümmt); K′(x) steigt stetig.",
   "K(x) ist geknickt (ab dem Ende der Normalarbeitszeit steiler); K′(x) springt stufenförmig nach oben.",
   "K(x) bleibt eine durchgehende Gerade; K′(x) bleibt konstant."
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Ein senkrechter Sprung in K(x) entsteht durch sprungfixe Kosten (z. B. zusätzliche Anlage). Der Zuschlag erhöht dagegen die Kosten je Stück."
   },
   {
    "option": 1,
    "rueckmeldung": "Eine gekrümmte Kurve entsteht bei intensitätsmäßiger Anpassung. In den Überstunden bleibt λ = λopt, die Kosten je Stück sind abschnittsweise konstant."
   },
   {
    "option": 3,
    "rueckmeldung": "Das gilt nur ohne Zuschlag. Mit Zuschlag wird jedes Stück in Überstunden teurer – die Steigung ändert sich."
   }
  ],
  "hilfen": [
   "Was passiert mit den Kosten je zusätzlichem Stück ab der 161. Stunde?",
   "K(x) ist abschnittsweise linear mit größerer Steigung; die Steigung ist die Grenzkosten."
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-D-05",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Für drei Wochen brauchen wir 15 % mehr Fußgestelle, danach normalisiert sich die Nachfrage wieder. Zur Wahl stehen Überstunden an der vorhandenen Anlage oder der Kauf einer zweiten Anlage.",
  "frage": "Welche Beurteilung ist fachlich am besten begründet?",
  "optionen": [
   "Zweite Anlage kaufen, weil eine größere Kapazität die Stückkosten immer senkt.",
   "Überstunden, weil der Mehrbedarf nur kurzfristig ist und eine zweite Anlage dauerhaft höhere Fixkosten verursacht – vorausgesetzt, der Betriebsrat stimmt zu.",
   "Intensität auf λmax erhöhen, weil das keine Mehrkosten verursacht.",
   "Gar nicht anpassen, weil Typ-B-Anlagen nur mit λopt laufen dürfen."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Nach drei Wochen steht die zweite Anlage still – ihre Fixkosten fallen aber weiter an. Quantitative Anpassung lohnt sich eher bei längerfristiger Mengenänderung."
   },
   {
    "option": 2,
    "rueckmeldung": "Abseits von λopt steigen die variablen Stückkosten (k_v > k_v,min), dazu kommen Verschleiß und Qualitätsrisiken."
   },
   {
    "option": 3,
    "rueckmeldung": "Typ-B-Anlagen können zwischen λmin und λmax laufen. λopt ist nur die kostengünstigste Intensität."
   }
  ],
  "hilfen": [
   "Ist der Mehrbedarf kurzfristig oder dauerhaft?",
   "Welche Anpassungsform verursacht keine zusätzlichen Fixkosten?"
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-D-06",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "diagnose",
  "satz": "A",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Für einen Zusatzauftrag haben wir an der Biegeanlage verglichen: Überstunden mit Zuschlag oder Tempo erhöhen auf λ = 13 Gestelle/h (empfohlener Bereich 4–11). Rechnerisch ist das höhere Tempo etwas günstiger.",
  "frage": "Welche Beurteilung ist fachlich am besten begründet?",
  "optionen": [
   "Das höhere Tempo wählen, denn entscheidend sind allein die Kosten.",
   "Überstunden wählen, weil Zuschläge in der Kostenrechnung keine Rolle spielen.",
   "Eine zweite Biegeanlage kaufen, weil quantitative Anpassung kurzfristig am günstigsten ist.",
   "Eher Überstunden: Der Kostenvorteil ist klein, und λ = 13 liegt außerhalb des empfohlenen Bereichs – mehr Ausschuss, Verschleiß und Ausfallrisiko gefährden die Lieferfähigkeit. Voraussetzung: Betriebsrat und Personal machen mit."
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Kostenrechnung bildet Ausschuss, Verschleiß und Ausfallrisiko bei hoher Intensität nicht vollständig ab. Eine Beurteilung (AFB III) bezieht diese Aspekte ein."
   },
   {
    "option": 1,
    "rueckmeldung": "Zuschläge erhöhen die Kosten je Stück in den Überstunden – sie gehören in die Rechnung. Das Argument für Überstunden muss anders lauten."
   },
   {
    "option": 2,
    "rueckmeldung": "Eine zweite Anlage verursacht dauerhaft Fixkosten. Für einen einzelnen Zusatzauftrag ist das im Normalfall nicht sinnvoll."
   }
  ],
  "hilfen": [
   "Kosten sind ein Kriterium – welche weiteren Aspekte gehören in eine Beurteilung?",
   "Denken Sie an Qualität, Verschleiß, Personal und Lieferfähigkeit."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-DB-01",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die Lackieranlage hat Fixkosten von 2.500 € pro Woche. Bei λopt = 20 Gestellen/h betragen die variablen Stückkosten k_v,min = 4,10 €. Pro Woche stehen 40 Stunden zur Verfügung. Diese Woche lackieren wir 700 Gestelle.",
  "frage": "Wie hoch sind die Gesamtkosten dieser Woche bei zeitlicher Anpassung?",
  "antwort": {
   "wert": 5370,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Bei zeitlicher Anpassung gilt K = Kfix + k_v,min · x für 0 ≤ x ≤ λopt · Tmax.",
   "Gültig bis 20 · 40 = 800 Gestelle – 700 liegt im Bereich. K = 2.500 + 4,10 · 700",
   "K = 2.500 + 2.870 = 5.370 €"
  ],
  "fehler": [
   {
    "wert": 2870,
    "rueckmeldung": "Das sind nur die variablen Kosten. Die Fixkosten Kfix = 2.500 € fehlen."
   },
   {
    "wert": 5780,
    "rueckmeldung": "Sie haben mit der Kapazitätsgrenze 800 Gestelle gerechnet. Setzen Sie die tatsächliche Menge x = 700 ein."
   }
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-DB-02",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Schweißroboter: Kfix = 5.000 € im Monat, Normalarbeitszeit 160 h, λopt = 30 Rahmen/h, k_v,min = 5,00 € je Rahmen – davon 1,20 € Lohnkosten. Bis zu 40 Überstunden im Monat kosten 25 % Zuschlag auf den Lohn, danach gilt ein Nachtzuschlag von 50 %. Wir brauchen 5.400 Rahmen.",
  "frage": "Wie hoch sind die Gesamtkosten für 5.400 Rahmen?",
  "antwort": {
   "wert": 32180,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Normalarbeitszeit: 30 · 160 = 4.800 Rahmen. Überstunden reichen bis 30 · 200 = 6.000 Rahmen – 5.400 liegt also im Überstundenbereich.",
   "Steigung in Überstunden: 5,00 + 0,25 · 1,20 = 5,30 €. K = 5.000 + 5,00 · 4.800 + 5,30 · 600",
   "K = 5.000 + 24.000 + 3.180 = 32.180 €"
  ],
  "fehler": [
   {
    "wert": 32000,
    "rueckmeldung": "Der Überstundenzuschlag fehlt: Die 600 Rahmen in Überstunden kosten 5,30 € statt 5,00 €."
   },
   {
    "wert": 32750,
    "rueckmeldung": "Sie haben den Zuschlag auf die gesamten variablen Stückkosten gerechnet (5,00 · 1,25 = 6,25 €). Er gilt nur für den Lohnanteil: 5,00 + 0,25 · 1,20 = 5,30 €."
   },
   {
    "wert": 27180,
    "rueckmeldung": "Die Fixkosten Kfix = 5.000 € fehlen."
   },
   {
    "wert": 32360,
    "rueckmeldung": "Sie haben den Nachtzuschlag (50 %) verwendet. Die 600 Rahmen liegen aber noch innerhalb der 40 Überstunden – dort gilt 25 %."
   }
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-DB-03",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Eine Stanzanlage schafft 8.000 Stück im Monat. Für jede weitere angefangene 8.000 Stück brauchen wir eine weitere gleichartige Anlage mit eigenen Fixkosten.",
  "frage": "Wie verlaufen die Fixkosten in Abhängigkeit von der Menge?",
  "optionen": [
   "Als waagerechte Gerade – Fixkosten ändern sich nie.",
   "Treppenförmig: Sie springen jeweils, wenn eine weitere Anlage nötig wird (sprungfixe Kosten).",
   "Als überproportional steigende Kurve.",
   "Als Gerade mit Knick bei 8.000 Stück."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Fixkosten sind nur innerhalb der Kapazität einer Anlage konstant. Kommt eine Anlage dazu, steigen sie."
   },
   {
    "option": 2,
    "rueckmeldung": "Eine gekrümmte Kurve entsteht bei intensitätsmäßiger Anpassung durch steigende k_v."
   },
   {
    "option": 3,
    "rueckmeldung": "Ein Knick (steilere Gerade) entsteht durch Lohnzuschläge. Eine neue Anlage lässt die Fixkosten springen."
   }
  ],
  "hilfen": [
   "Was passiert bei 8.001 Stück mit den Fixkosten?",
   "Quantitative Anpassung → sprungfixe Kosten."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-DB-04",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "An der Fräsanlage passen wir uns kombiniert zeitlich-intensitätsmäßig an: Erst verlängern wir die Arbeitszeit bei d_opt bis Tmax, danach erhöhen wir das Tempo.",
  "frage": "Wie verläuft die Gesamtkostenkurve K(x)?",
  "optionen": [
   "Erst eine überproportional steigende Kurve, ab d_opt · Tmax eine Gerade.",
   "Erst eine Gerade, ab d_opt · Tmax eine Gerade mit größerer Steigung (Knick).",
   "Eine Treppe mit einem Sprung bei d_opt · Tmax.",
   "Bis d_opt · Tmax eine Gerade, danach eine überproportional steigende Kurve."
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Reihenfolge ist vertauscht: Zuerst wird mit d_opt zeitlich angepasst (Gerade), danach intensitätsmäßig (Kurve)."
   },
   {
    "option": 1,
    "rueckmeldung": "Ein Knick mit Gerade entsteht durch Lohnzuschläge bei zeitlicher Anpassung. Über d_opt hinaus steigt k_v(d) aber mit jeder Intensitätsstufe weiter – das ergibt eine Kurve."
   },
   {
    "option": 2,
    "rueckmeldung": "Ein Sprung entsteht nur durch zusätzliche Fixkosten (weitere Anlage). Hier bleibt n gleich."
   }
  ],
  "hilfen": [
   "Bis d_opt · Tmax: K = Kfix + k_v,min · x. Danach: K = Kfix + k_v(d) · x mit d = x / Tmax.",
   "Welche Form hat jeder der beiden Abschnitte?"
  ],
  "nachlesen": "Skript 5.5 Kombiniert zeitlich-intensitätsmäßig",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-DB-05",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Ein Großkunde hat einen Vertrag über fünf Jahre unterschrieben: Wir brauchen dauerhaft 40 % mehr Gestelle. Die Anlage läuft schon zwei Schichten plus Überstunden.",
  "frage": "Welche Beurteilung ist fachlich am besten begründet?",
  "optionen": [
   "Dauerhaft weitere Überstunden, weil zeitliche Anpassung der Normalfall ist.",
   "Dauerhaft mit λmax produzieren, weil dann keine Investition nötig ist.",
   "Quantitative Anpassung (zweite Anlage), weil der Mehrbedarf langfristig gesichert ist und Zeit- und Tempo-Reserven ausgeschöpft sind.",
   "Den Auftrag ablehnen, weil jede Anpassung die Kosten erhöht."
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Zeitliche Anpassung ist der Normalfall bei kurzfristigen Schwankungen. Dauerhafte Überstunden belasten das Personal, kosten Zuschläge und stoßen an rechtliche Grenzen."
   },
   {
    "option": 1,
    "rueckmeldung": "Dauerhaft λmax bedeutet hohe variable Stückkosten, mehr Verschleiß und Qualitätsrisiken."
   },
   {
    "option": 3,
    "rueckmeldung": "Höhere Kosten allein sind kein Grund zur Ablehnung – entscheidend ist, ob der Auftrag sie deckt. Ein langfristiger Vertrag spricht für eine Investition."
   }
  ],
  "hilfen": [
   "Kurzfristig oder langfristig?",
   "Die quantitative Anpassung erhöht die Fixkosten – das lohnt sich bei dauerhaft höherer Menge."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-DB-06",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "diagnose",
  "satz": "B",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Ein Kollege sagt: „Unsere Rechnung zeigt, dass die kombinierte zeitlich-intensitätsmäßige Anpassung am günstigsten ist. Damit ist die Entscheidung klar.“",
  "frage": "Welcher Einwand ist fachlich am besten begründet?",
  "optionen": [
   "Das Modell gilt nur für eine Anlage und ist deshalb hier unbrauchbar.",
   "Das Modell setzt bekannte Verbrauchsfunktionen, feste Faktorpreise und eine sichere Nachfrage voraus; Personal, Qualität und Verschleiß bildet es nur teilweise ab. Diese Aspekte müssen in die Entscheidung einfließen.",
   "Kostenrechnungen spielen bei Anpassungsentscheidungen keine Rolle.",
   "Die kombinierte Anpassung ist im Modell nicht erlaubt."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Mit n lässt sich das Modell auf mehrere gleichartige Anlagen übertragen. Der Einwand trifft nicht den Kern."
   },
   {
    "option": 2,
    "rueckmeldung": "Die Kosten sind ein zentrales Kriterium – nur eben nicht das einzige."
   },
   {
    "option": 3,
    "rueckmeldung": "Die kombinierte zeitlich-intensitätsmäßige Anpassung ist ausdrücklich Teil des Modells."
   }
  ],
  "hilfen": [
   "Was nimmt das Modell vereinfachend an?",
   "Eine gute Beurteilung nennt die Grenzen des Modells und weitere Kriterien."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-01",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die Fräsanlage passt sich rein zeitlich an: λopt = 40 Stück/h, λmin = 15 Stück/h, λmax = 55 Stück/h. Pro Tag sind höchstens 8 Stunden möglich.",
  "frage": "Bis zu welcher Tagesmenge x gilt die Kostenfunktion K = Kfix + k_v,min · x?",
  "antwort": {
   "wert": 320,
   "einheit": "Stück",
   "toleranz": 0.001
  },
  "hilfen": [
   "Bei zeitlicher Anpassung wird immer mit λopt produziert.",
   "Obergrenze: x = λopt · Tmax = 40 · 8",
   "Gültig für 0 ≤ x ≤ 320 Stück"
  ],
  "fehler": [
   {
    "wert": 440,
    "rueckmeldung": "Das ist λmax · Tmax. Bei rein zeitlicher Anpassung bleibt die Intensität aber bei λopt."
   },
   {
    "wert": 120,
    "rueckmeldung": "Das ist λmin · Tmax – die Untergrenze bei intensitätsmäßiger Anpassung, nicht die Obergrenze bei zeitlicher."
   }
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-02",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "zahl",
  "chefin": "Die Stanzanlage hat Fixkosten von 900 € pro Tag. Bei λopt betragen die variablen Stückkosten 1,80 €, bei λmax wären es 2,30 €. Heute stanzen wir 250 Stück im Rahmen der optimalen Kapazität.",
  "frage": "Wie hoch sind die Gesamtkosten des Tages?",
  "antwort": {
   "wert": 1350,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Im Rahmen der optimalen Kapazität passen wir zeitlich an: K = Kfix + k_v,min · x.",
   "K = 900 + 1,80 · 250",
   "K = 900 + 450 = 1.350 €"
  ],
  "fehler": [
   {
    "wert": 450,
    "rueckmeldung": "Das sind nur die variablen Kosten. Die Fixkosten Kfix = 900 € fehlen."
   },
   {
    "wert": 1475,
    "rueckmeldung": "Sie haben k_v bei λmax verwendet. Bei zeitlicher Anpassung gilt k_v,min = 1,80 €."
   }
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-03",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Schweißanlage, intensitätsmäßige Anpassung: Die Arbeitszeit ist fest 8 h pro Tag, möglich sind d_min = 40 bis d_max = 120 Stück/h, Kfix = 1.200 € pro Tag, k_v(d) = 0,002d² − 0,24d + 12 (€/Stück). Heute müssen 720 Stück geschweißt werden.",
  "frage": "Wie hoch sind die Gesamtkosten des Tages?",
  "antwort": {
   "wert": 5952,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Bestimmen Sie zuerst die nötige Intensität: d = x / T.",
   "d = 720 / 8 = 90; k_v(90) = 0,002 · 8.100 − 0,24 · 90 + 12 = 6,60 €",
   "K = 1.200 + 6,60 · 720 = 1.200 + 4.752 = 5.952 €"
  ],
  "fehler": [
   {
    "wert": 4656,
    "rueckmeldung": "Sie haben k_v,min (4,80 € bei d_opt = 60) verwendet. Bei intensitätsmäßiger Anpassung gilt k_v(d) bei der tatsächlichen Intensität d = 90."
   },
   {
    "wert": 4752,
    "rueckmeldung": "Das sind nur die variablen Kosten. Die Fixkosten Kfix = 1.200 € fehlen."
   }
  ],
  "nachlesen": "Skript 5.4 Intensitätsmäßige Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-04",
  "station": 5,
  "kann": [
   "K10"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "zahl",
  "chefin": "Eine Stanzanlage schafft bei λopt höchstens 8.000 Stück im Monat. Jede Anlage verursacht Fixkosten von 3.000 € im Monat, k_v,min = 1,20 €. Im Herbst brauchen wir dauerhaft 13.000 Stück pro Monat und passen uns quantitativ mit gleichartigen Anlagen an (alle bei λopt).",
  "frage": "Wie hoch sind die Gesamtkosten für 13.000 Stück pro Monat?",
  "antwort": {
   "wert": 21600,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Wie viele Anlagen braucht man für 13.000 Stück, wenn jede höchstens 8.000 schafft?",
   "2 Anlagen → Kfix = 2 · 3.000 = 6.000 €; K = 6.000 + 1,20 · 13.000",
   "K = 6.000 + 15.600 = 21.600 €"
  ],
  "fehler": [
   {
    "wert": 18600,
    "rueckmeldung": "Sie haben nur die Fixkosten einer Anlage angesetzt. Für 13.000 Stück braucht man 2 Anlagen – die Fixkosten springen auf 6.000 €."
   },
   {
    "wert": 24600,
    "rueckmeldung": "Sie haben 3 Anlagen angesetzt. 2 Anlagen schaffen bereits 16.000 Stück."
   },
   {
    "wert": 15600,
    "rueckmeldung": "Das sind nur die variablen Kosten. Die Fixkosten der beiden Anlagen fehlen."
   }
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-05",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Die Schweißanlage läuft fest 8 Stunden am Tag. Mehr oder weniger Menge erreichen wir nur über das Tempo.",
  "frage": "Welchen Verlauf hat die Gesamtkostenkurve K(x)?",
  "optionen": [
   "Eine Gerade ab x = 0",
   "Eine Treppe",
   "Eine überproportional steigende Kurve, definiert nur zwischen λmin · T und λmax · T",
   "Eine Gerade mit Knick"
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Eine Gerade entsteht bei zeitlicher Anpassung mit konstantem k_v,min. Hier ändert sich λ – und damit k_v(λ)."
   },
   {
    "option": 1,
    "rueckmeldung": "Eine Treppe entsteht durch zusätzliche Anlagen (sprungfixe Kosten)."
   },
   {
    "option": 3,
    "rueckmeldung": "Ein Knick entsteht durch Lohnzuschläge bei zeitlicher Anpassung."
   }
  ],
  "hilfen": [
   "K = Kfix + k_v(λ) · x mit λ = x / T.",
   "Unter λmin und über λmax kann die Anlage nicht laufen."
  ],
  "nachlesen": "Skript 5.4 Intensitätsmäßige Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-06",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Auf dem Whiteboard hängen vier Kostenkurven. Eine davon ist eine Gerade, die bei Kfix beginnt und mit der Steigung k_v,min steigt.",
  "frage": "Zu welcher Anpassungsform gehört diese Kurve?",
  "optionen": [
   "Intensitätsmäßige Anpassung",
   "Zeitliche Anpassung mit λopt, ohne Zuschläge",
   "Quantitative Anpassung",
   "Zeitliche Anpassung mit Überstundenzuschlag"
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Bei intensitätsmäßiger Anpassung ändert sich k_v(λ) – die Kurve ist gekrümmt."
   },
   {
    "option": 2,
    "rueckmeldung": "Quantitative Anpassung erzeugt Sprünge (sprungfixe Kosten)."
   },
   {
    "option": 3,
    "rueckmeldung": "Mit Zuschlag wird die Kurve ab dem Ende der Normalarbeitszeit steiler – sie hat einen Knick."
   }
  ],
  "hilfen": [
   "Konstante Steigung k_v,min heißt: immer λopt, immer gleiche Kosten je Stück.",
   "K = Kfix + k_v,min · x"
  ],
  "nachlesen": "Skript 5.2 Zeitliche Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-07",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Wir vergleichen zwei Kurven für die Lackieranlage: zeitliche Anpassung (bei λopt) und intensitätsmäßige Anpassung (bei Tmax). Für Mengen unter λopt · Tmax liegt die Kurve der intensitätsmäßigen Anpassung höher.",
  "frage": "Warum ist das so?",
  "optionen": [
   "Weil bei intensitätsmäßiger Anpassung höhere Fixkosten anfallen.",
   "Weil die Anlage bei kleinen Mengen gar nicht laufen kann.",
   "Das stimmt nicht – beide Kurven sind identisch.",
   "Weil die Anlage dann mit λ < λopt läuft und k_v(λ) größer als k_v,min ist."
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Beide Anpassungsformen haben dieselben Fixkosten, weil n gleich bleibt. Der Unterschied liegt bei den variablen Stückkosten."
   },
   {
    "option": 1,
    "rueckmeldung": "Die Anlage kann ab λmin · Tmax laufen – nur eben mit höheren Kosten je Stück."
   },
   {
    "option": 2,
    "rueckmeldung": "Nur bei x = λopt · Tmax treffen sich die Kurven. Dort läuft die Anlage auch bei intensitätsmäßiger Anpassung mit λopt."
   }
  ],
  "hilfen": [
   "Mit welcher Intensität läuft die Anlage bei intensitätsmäßiger Anpassung, wenn x kleiner als λopt · Tmax ist?",
   "Abseits von λopt gilt immer k_v(λ) > k_v,min."
  ],
  "nachlesen": "Skript 5.4 Intensitätsmäßige Anpassung",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-08",
  "station": 5,
  "kann": [
   "K11"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "In einer Abiturgrafik springt die Gesamtkostenkurve bei x = 8.000 senkrecht nach oben und verläuft danach mit derselben Steigung weiter.",
  "frage": "Welche Anpassung zeigt die Grafik ab x = 8.000?",
  "optionen": [
   "Zeitliche Anpassung mit Überstundenzuschlag",
   "Quantitative Anpassung (zusätzliche Anlage)",
   "Intensitätsmäßige Anpassung",
   "Kombinierte zeitlich-intensitätsmäßige Anpassung"
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Ein Zuschlag macht jedes weitere Stück teurer: Die Steigung ändert sich (Knick), es gibt keinen Sprung."
   },
   {
    "option": 2,
    "rueckmeldung": "Bei intensitätsmäßiger Anpassung wird die Kurve gekrümmt, sie springt nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Ab λopt · Tmax würde die Kurve gekrümmt weiterlaufen – kein Sprung, keine gleiche Steigung."
   }
  ],
  "hilfen": [
   "Sprung = plötzlich mehr Fixkosten. Gleiche Steigung = gleiche Kosten je Stück.",
   "Wodurch steigen die Fixkosten sprunghaft?"
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-09",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Wir brauchen für zwei Wochen mehr Rahmen. Der Betriebsrat stimmt den Überstunden nicht zu.",
  "frage": "Welche Alternative ist fachlich am besten begründet?",
  "optionen": [
   "Die Überstunden trotzdem anordnen.",
   "Die Intensität über λmax hinaus erhöhen.",
   "Sofort eine zweite Anlage kaufen.",
   "Die Intensität im zulässigen Bereich (bis λmax) erhöhen und dafür höhere k_v sowie mehr Verschleiß in Kauf nehmen."
  ],
  "antwort": {
   "richtig": 3
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Überstunden sind mitbestimmungspflichtig. Ohne Zustimmung des Betriebsrats geht das nicht."
   },
   {
    "option": 1,
    "rueckmeldung": "Über λmax kann die Anlage technisch nicht laufen."
   },
   {
    "option": 2,
    "rueckmeldung": "Für zwei Wochen lohnen sich dauerhafte zusätzliche Fixkosten im Normalfall nicht."
   }
  ],
  "hilfen": [
   "Welche Größe in x = T · λ · n bleibt kurzfristig noch veränderbar?",
   "Intensitätsmäßige Anpassung: höhere Kosten je Stück, aber ohne Überstunden."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-10",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "basis",
  "typ": "auswahl",
  "chefin": "Für drei Monate sinkt die Nachfrage um 20 %.",
  "frage": "Wie sollten wir uns aus Kostensicht anpassen?",
  "optionen": [
   "Arbeitszeit verkürzen und bei λopt bleiben (zeitliche Anpassung).",
   "Arbeitszeit beibehalten und mit niedrigerer Intensität produzieren.",
   "Eine Anlage verkaufen.",
   "Die Intensität auf λmax erhöhen, um schneller fertig zu sein."
  ],
  "antwort": {
   "richtig": 0
  },
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Abseits von λopt steigen die variablen Stückkosten: k_v(λ) > k_v,min."
   },
   {
    "option": 2,
    "rueckmeldung": "Das ist eine langfristige Entscheidung. Nach drei Monaten fehlt die Kapazität wieder."
   },
   {
    "option": 3,
    "rueckmeldung": "Bei λmax sind die variablen Stückkosten hoch – und mehr Menge wird gar nicht gebraucht."
   }
  ],
  "hilfen": [
   "Bei welcher Intensität sind die variablen Stückkosten am niedrigsten?",
   "Zeitliche Anpassung ist der Normalfall der kurzfristigen Anpassung."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-11",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Die Pulverlackieranlage mit Durchlaufofen läuft rund um die Uhr. Für zwei Monate brauchen wir 8 % mehr lackierte Gestelle.",
  "frage": "Welche Beurteilung ist fachlich am besten begründet?",
  "optionen": [
   "Zeitliche Anpassung, weil sie immer am günstigsten ist.",
   "Intensitätsmäßige Anpassung, aber nur wenn λmax reicht; dabei Schichtdicke und Ausschuss prüfen, weil höheres Tempo die Qualität gefährden kann.",
   "Quantitative Anpassung, weil eine zweite Anlage für zwei Monate am günstigsten ist.",
   "Intensitätsmäßige Anpassung – Qualität spielt dabei keine Rolle, solange λmax nicht überschritten wird."
  ],
  "antwort": {
   "richtig": 1
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Die Anlage läuft bereits rund um die Uhr – T lässt sich nicht verlängern."
   },
   {
    "option": 2,
    "rueckmeldung": "Eine zweite Anlage verursacht dauerhaft Fixkosten; für zwei Monate lohnt sich das im Normalfall nicht."
   },
   {
    "option": 3,
    "rueckmeldung": "Auch unterhalb von λmax kann hohes Tempo zu mehr Ausschuss führen. Das gehört in die Beurteilung."
   }
  ],
  "hilfen": [
   "Welche Größe ist bei 24-Stunden-Betrieb ausgeschöpft?",
   "Eine Beurteilung nennt die Kosten UND weitere Aspekte wie Qualität."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 },
 {
  "id": "S5-W-12",
  "station": 5,
  "kann": [
   "K12"
  ],
  "rolle": "wiederholung",
  "stufe": "abinah",
  "typ": "auswahl",
  "chefin": "Ein Großkunde deutet an, dass sein Mehrbedarf von 20 % „vielleicht dauerhaft“ wird. Sicher ist das noch nicht.",
  "frage": "Welche Beurteilung ist fachlich am besten begründet?",
  "optionen": [
   "Sofort zwei neue Anlagen kaufen, um auf jeden Fall lieferfähig zu sein.",
   "Den Mehrbedarf ablehnen, bis der Kunde einen Vertrag unterschreibt.",
   "Zunächst zeitlich anpassen, weil das flexibel und umkehrbar ist; die Nachfrage beobachten und eine zweite Anlage erst prüfen, wenn der Mehrbedarf gesichert ist.",
   "Dauerhaft mit λmax produzieren, weil das keine Investition erfordert."
  ],
  "antwort": {
   "richtig": 2
  },
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Bei unsicherer Nachfrage drohen dauerhaft hohe Fixkosten für ungenutzte Kapazität."
   },
   {
    "option": 1,
    "rueckmeldung": "Damit riskieren Sie den Kunden. Kurzfristig gibt es flexible Anpassungsformen."
   },
   {
    "option": 3,
    "rueckmeldung": "Dauerhaft λmax heißt: hohe variable Stückkosten, Verschleiß und Qualitätsrisiken."
   }
  ],
  "hilfen": [
   "Welche Anpassungsform lässt sich leicht wieder rückgängig machen?",
   "Die Nachfrageerwartung entscheidet, ob sich eine Investition (quantitative Anpassung) lohnt."
  ],
  "nachlesen": "Skript 4.4 Welche Anpassungsform wann?",
  "geprueft": "2026-12-13"
 }
]
);
