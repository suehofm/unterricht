/* DRUCKREIF – Aufgabenpool. Erzeugt aus aufgaben_quelle.py, alle Zahlen per Code geprüft am 2026-12-14.
   Nicht von Hand bearbeiten: Änderungen in aufgaben_quelle.py vornehmen und neu erzeugen. */
window.DB = window.DB || {};
DB.aufgaben = [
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
  "frage": "Let’s start with the T-shirt: Printed T-shirt (p = €22.00, kv = €7.00). What is the contribution margin per unit (db)?",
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
    "rueckmeldung": "That is the price. The variable costs still have to be deducted."
   },
   {
    "wert": 7.0,
    "rueckmeldung": "Those are the variable costs. We want p − kv."
   },
   {
    "wert": 29.0,
    "rueckmeldung": "Subtract, don’t add: db = p − kv."
   }
  ],
  "erklaerung": "db = €22.00 − €7.00 = €15.00. Every T-shirt contributes €15 to covering the fixed costs.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "In a normal month DRUCKREIF sells 600 T-shirts with db = €15.00. What is the total contribution margin (DB) of the T-shirts?",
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
    "rueckmeldung": "That is the revenue. But Jana is asking: what is left over?"
   },
   {
    "wert": 15.0,
    "rueckmeldung": "That is the db of one shirt. Multiply by the quantity."
   }
  ],
  "erklaerung": "DB = €15 · 600 = €9,000.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "Mehmet wants to know what one cap brings in: Embroidered cap (p = €25.00, kv = €6.30). What is the db?",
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
    "rueckmeldung": "That is the price. kv still has to be deducted."
   },
   {
    "wert": 6.3,
    "rueckmeldung": "That is kv. We want p − kv."
   }
  ],
  "erklaerung": "db = €25.00 − €6.30 = €18.70.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "Lina has written “Monthly result €54,600” on the monthly board. What is this figure really?",
  "optionen": [
   "the operating result",
   "the total contribution margin",
   "the revenue",
   "the fixed costs"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "How do you get €54,600? Calculate p · x for all products."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "€54,600 is far from the operating result: all the costs still have to be deducted."
   },
   {
    "option": 1,
    "rueckmeldung": "For the DB, the variable costs would have to be deducted first."
   },
   {
    "option": 3,
    "rueckmeldung": "The fixed costs are €26,900."
   }
  ],
  "erklaerung": "€54,600 is the revenue: the sum of price times quantity for all products. Only after all costs have been deducted do we see the result.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Use the contribution margin scheme: revenue €54,600, variable costs €17,860, fixed costs €26,900. What is the operating result?",
  "antwort": {
   "wert": 9840.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Revenue − variable costs = DB",
   "DB − fixed costs = operating result"
  ],
  "fehler": [
   {
    "wert": 54600.0,
    "rueckmeldung": "That is the revenue. Revenue is not the result."
   },
   {
    "wert": 36740.0,
    "rueckmeldung": "That is the DB. The fixed costs still have to be deducted."
   },
   {
    "wert": 27700.0,
    "rueckmeldung": "The variable costs are still missing."
   }
  ],
  "erklaerung": "€54,600 − €17,860 = €36,740 DB; €36,740 − €26,900 = €9,840 operating result.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Lina wants to sell the T-shirts for €20.00 instead of €22.00; sales stay at 600. At the moment the operating result is €9,840. What will it be afterwards?",
  "antwort": {
   "wert": 8640.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "How does the db per shirt change? And the DB of all shirts?",
   "The fixed costs stay the same."
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "That is the old result. But the price falls by €2 per shirt."
   },
   {
    "wert": 1200.0,
    "rueckmeldung": "That is only the decrease. We want the new result."
   },
   {
    "wert": 7800.0,
    "rueckmeldung": "That is the new DB of the T-shirts. We want the operating result of DRUCKREIF."
   }
  ],
  "erklaerung": "New db = €13, DB of T-shirts €7,800 instead of €9,000. Result: €9,840 − €1,200 = €8,640.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Embroidered hoodie (p = €55.00, kv = €16.50). What is the db?",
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
    "rueckmeldung": "That is the price."
   },
   {
    "wert": 16.5,
    "rueckmeldung": "That is kv."
   }
  ],
  "erklaerung": "db = €55.00 − €16.50 = €38.50.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "Sophie has printed 800 tote bags, Tote bag (p = €12.00, kv = €2.80). What is the DB of the tote bags?",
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
    "rueckmeldung": "That is the revenue. But Jana is asking: what is left over?"
   },
   {
    "wert": 2240.0,
    "rueckmeldung": "Those are the variable costs."
   },
   {
    "wert": 9.2,
    "rueckmeldung": "That is the db. Multiply by the quantity."
   }
  ],
  "erklaerung": "DB = €9.20 · 800 = €7,360.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "The monthly board shows: revenue €54,600, DB €36,740, fixed costs €26,900. What is the operating result?",
  "antwort": {
   "wert": 9840.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Operating result = DB − fixed costs"
  ],
  "fehler": [
   {
    "wert": 27700.0,
    "rueckmeldung": "You can’t deduct the fixed costs directly from the revenue – the variable costs come first. Use the DB."
   },
   {
    "wert": 36740.0,
    "rueckmeldung": "That is the DB. The fixed costs are missing."
   }
  ],
  "erklaerung": "€36,740 − €26,900 = €9,840.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "In which order does the contribution margin scheme calculate?",
  "optionen": [
   "Revenue − fixed costs = DB; DB − variable costs = operating result",
   "Revenue − variable costs = DB; DB − fixed costs = operating result",
   "Revenue − all costs = DB; DB = operating result",
   "DB − revenue = fixed costs"
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "What is in the word contribution margin? What is the contribution supposed to cover?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "Fixed and variable are the wrong way round. The DB covers the fixed costs."
   },
   {
    "option": 2,
    "rueckmeldung": "DB and operating result are not the same – the fixed costs come in between."
   },
   {
    "option": 3,
    "rueckmeldung": "That makes no sense: the DB comes from the revenue."
   }
  ],
  "erklaerung": "First deduct the variable costs (DB), then the fixed costs (operating result).",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "January is weak: only 400 instead of 600 T-shirts (db €15.00) and 200 instead of 300 printed hoodies (db €27.50). Everything else as in a normal month (DB €36,740, Kf €26,900). What is the operating result in January?",
  "antwort": {
   "wert": 4090.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "How much DB is missing for T-shirts and hoodies?",
   "The fixed costs stay the same."
  ],
  "fehler": [
   {
    "wert": 30990.0,
    "rueckmeldung": "That is the DB in January. The fixed costs are still missing."
   },
   {
    "wert": 9840.0,
    "rueckmeldung": "That is a normal month. In January, T-shirts and hoodies are missing."
   },
   {
    "wert": 940.0,
    "rueckmeldung": "You calculated with the prices. But only the db is missing, because the variable costs disappear too."
   }
  ],
  "erklaerung": "200 · €15 + 100 · €27.50 = €5,750 DB are missing. €9,840 − €5,750 = €4,090.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Club shirt (p = €9.50, kv = €5.30). What is the db?",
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
    "rueckmeldung": "That is the price."
   },
   {
    "wert": 5.3,
    "rueckmeldung": "That is kv."
   }
  ],
  "erklaerung": "db = €9.50 − €5.30 = €4.20.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "Sophie has printed 300 printed hoodies, Printed hoodie (p = €45.00, kv = €17.50). What is the DB of the printed hoodies?",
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
    "rueckmeldung": "That is the revenue. But Jana is asking: what is left over?"
   },
   {
    "wert": 5250.0,
    "rueckmeldung": "Those are the variable costs."
   }
  ],
  "erklaerung": "DB = €27.50 · 300 = €8,250.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "December: revenue €61,000, variable costs €19,900, fixed costs €26,900. What is the operating result?",
  "antwort": {
   "wert": 14200.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "First the DB, then the operating result."
  ],
  "fehler": [
   {
    "wert": 41100.0,
    "rueckmeldung": "That is the DB. The fixed costs are missing."
   },
   {
    "wert": 34100.0,
    "rueckmeldung": "The variable costs are missing."
   },
   {
    "wert": 61000.0,
    "rueckmeldung": "That is the revenue, not the result."
   }
  ],
  "erklaerung": "€61,000 − €19,900 = €41,100 DB; − €26,900 = €14,200.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Lina: “The embroidered hoodie has a positive DB of €5,775. So we make a profit with the embroidered hoodie.” Is that true?",
  "optionen": [
   "Yes, a positive DB is profit.",
   "No, the DB is the revenue of the product.",
   "Yes, but only if all products have a positive DB.",
   "No, the DB first has to cover the fixed costs. Only the operating result shows whether there is a profit."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "What is the contribution margin for?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "The DB is a contribution to covering the fixed costs – it isn’t profit yet."
   },
   {
    "option": 1,
    "rueckmeldung": "The revenue would be €55 · 150 = €8,250. The DB is smaller."
   },
   {
    "option": 2,
    "rueckmeldung": "Even if all DBs are positive, their sum can be below the fixed costs."
   }
  ],
  "erklaerung": "The DB contributes to covering the fixed costs. Profit only arises when the sum of all DBs is greater than the fixed costs.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "Lina raises the price of the cap to €27.00. As a result, sales fall from 250 to 220 caps (kv €6.30). Before: operating result €9,840. What is it now?",
  "antwort": {
   "wert": 9719.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Calculate the new DB of the caps and compare it with the old one (€4,675)."
  ],
  "fehler": [
   {
    "wert": 9840.0,
    "rueckmeldung": "That is the old result."
   },
   {
    "wert": 4554.0,
    "rueckmeldung": "That is the new DB of the caps. We want the operating result."
   },
   {
    "wert": 10280.0,
    "rueckmeldung": "You only calculated the higher price. But 30 fewer caps are sold, too."
   }
  ],
  "erklaerung": "New DB caps: €20.70 · 220 = €4,554 (instead of €4,675). Result: €9,840 − €121 = €9,719.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Tote bag (p = €12.00, kv = €2.80). What is the db?",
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
    "rueckmeldung": "That is the price."
   },
   {
    "wert": 2.8,
    "rueckmeldung": "That is kv."
   }
  ],
  "erklaerung": "db = €12.00 − €2.80 = €9.20.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "Mehmet has embroidered 150 hoodies, Embroidered hoodie (p = €55.00, kv = €16.50). What is the DB?",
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
    "rueckmeldung": "That is the revenue. But Jana is asking: what is left over?"
   },
   {
    "wert": 38.5,
    "rueckmeldung": "That is the db. Times the quantity."
   }
  ],
  "erklaerung": "DB = €38.50 · 150 = €5,775.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "A case for the bank: a manufacturer of garden chairs earns a DB of €45,000 with 2,500 chairs. kv = €32. At what price does it sell the chairs?",
  "antwort": {
   "wert": 50.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "First db = DB ÷ x.",
   "Then p = db + kv."
  ],
  "fehler": [
   {
    "wert": 18.0,
    "rueckmeldung": "That is the db. The price is db + kv."
   },
   {
    "wert": -14.0,
    "rueckmeldung": "You subtracted kv. p = db + kv."
   }
  ],
  "erklaerung": "db = €45,000 ÷ 2,500 = €18; p = €18 + €32 = €50.",
  "nachlesen": "Script 2.1 Contribution margin per unit and total contribution margin",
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
  "frage": "February: revenue €50,000, variable costs €16,000, fixed costs €26,900. What is the operating result?",
  "antwort": {
   "wert": 7100.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Revenue − variable costs − fixed costs"
  ],
  "fehler": [
   {
    "wert": 34000.0,
    "rueckmeldung": "That is the DB."
   },
   {
    "wert": 23100.0,
    "rueckmeldung": "The variable costs are missing."
   },
   {
    "wert": 50000.0,
    "rueckmeldung": "That is the revenue."
   }
  ],
  "erklaerung": "€50,000 − €16,000 − €26,900 = €7,100.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Why does the contribution margin scheme deduct the fixed costs as one sum at the end instead of spreading them over the products?",
  "optionen": [
   "Because the fixed costs arise regardless of which product is sold how often.",
   "Because the fixed costs are unimportant.",
   "Because the fixed costs are already included in the db.",
   "Because the tax office requires it."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Does the rent disappear if a product is no longer sold?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "The fixed costs are €26,900 – very important! They just aren’t spread over the products."
   },
   {
    "option": 2,
    "rueckmeldung": "db = p − kv contains no fixed costs."
   },
   {
    "option": 3,
    "rueckmeldung": "The contribution margin scheme is a tool for internal planning, not a rule of the tax office."
   }
  ],
  "erklaerung": "Fixed costs cannot be assigned to a product according to who caused them. Any way of spreading them would be arbitrary.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "A case for the bank: a plastics factory makes three products. Buckets: p €6.00, kv €2.40, 20,000 units; Canisters: p €9.50, kv €4.70, 12,000 units; Tubs: p €14.00, kv €8.80, 5,000 units. Fixed costs €120,000. What is the operating result?",
  "antwort": {
   "wert": 35600.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Calculate the DB for each product.",
   "Add up the DBs and deduct the fixed costs."
  ],
  "fehler": [
   {
    "wert": 155600.0,
    "rueckmeldung": "That is the sum of the DBs. The fixed costs are missing."
   },
   {
    "wert": 184000.0,
    "rueckmeldung": "The variable costs still have to be deducted from the revenue."
   },
   {
    "wert": 304000.0,
    "rueckmeldung": "That is the revenue."
   }
  ],
  "erklaerung": "DB: €72,000 + €57,600 + €26,000 = €155,600; − €120,000 = €35,600.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "For the bank we practise with an electrical goods factory. Monthly figures – Power strips: p €18.00, kv €11.00, 8,000 units; Extension leads: p €12.00, kv €7.50, 10,000 units; Cable reels: p €45.00, kv €31.00, 2,000 units. What is the total contribution margin?",
  "antwort": {
   "wert": 129000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB per product = (p − kv) · x"
  ],
  "fehler": [
   {
    "wert": 354000.0,
    "rueckmeldung": "That is the revenue."
   },
   {
    "wert": 25.5,
    "rueckmeldung": "You only added up the db values. Multiply each db by its quantity."
   }
  ],
  "erklaerung": "€56,000 + €45,000 + €28,000 = €129,000.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Electrical goods factory continued: total DB €129,000, fixed costs €95,000. What is the operating result?",
  "antwort": {
   "wert": 34000.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Operating result = DB − Kf"
  ],
  "fehler": [
   {
    "wert": 129000.0,
    "rueckmeldung": "That is the DB."
   },
   {
    "wert": 259000.0,
    "rueckmeldung": "The variable costs still have to be deducted from the revenue."
   }
  ],
  "erklaerung": "€129,000 − €95,000 = €34,000.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Electrical goods factory continued: sales want to sell the cable reel for €40.00 instead of €45.00 and expect 2,600 instead of 2,000 units. What would the operating result be? (before: €34,000)",
  "antwort": {
   "wert": 29400.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "New DB cable reel = (40 − 31) · 2,600",
   "Compare it with the old DB of €28,000."
  ],
  "fehler": [
   {
    "wert": 34000.0,
    "rueckmeldung": "That is the old result."
   },
   {
    "wert": 42400.0,
    "rueckmeldung": "You calculated the extra quantity with the old db. But the db falls to €9 for all reels."
   },
   {
    "wert": 23400.0,
    "rueckmeldung": "That is only the new DB of the cable reel."
   },
   {
    "wert": 48000.0,
    "rueckmeldung": "You calculated with the revenue. The variable costs of the extra quantity are missing."
   }
  ],
  "erklaerung": "New DB cable reel: €9 · 2,600 = €23,400 instead of €28,000. Result: €34,000 − €4,600 = €29,400. The price cut is not worth it.",
  "nachlesen": "Script 2.3 The scheme up to the operating result",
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
  "frage": "Mehmet calculates: for 150 embroidered hoodies the machine needs 20 min each, for 250 caps 8 min each. In December only 4,150 min are available. How many minutes are missing?",
  "antwort": {
   "wert": 850.0,
   "einheit": "min",
   "toleranz": 0
  },
  "hilfen": [
   "First calculate what is required: quantity · minutes per unit, for both products.",
   "Required − available time"
  ],
  "fehler": [
   {
    "wert": 5000.0,
    "rueckmeldung": "That is the time required. We want to know how much is missing."
   },
   {
    "wert": 1850.0,
    "rueckmeldung": "That is the loss compared with a normal month (6,000 min). We need the time the orders require."
   },
   {
    "wert": 400.0,
    "rueckmeldung": "You counted units. Calculate in minutes."
   }
  ],
  "erklaerung": "Required 3,000 + 2,000 = 5,000 min. 850 min are missing – the embroidery machine is a bottleneck.",
  "nachlesen": "Script 6.1 Recognising a bottleneck",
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
  "frage": "Embroidered cap: db = €18.70, 8 min on the embroidery machine. What is the relative db per minute?",
  "antwort": {
   "wert": 2.3375,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "relative db = db ÷ bottleneck time"
  ],
  "fehler": [
   {
    "wert": 18.7,
    "rueckmeldung": "That is the absolute db. Divide by the minutes on the bottleneck machine."
   },
   {
    "wert": 3.125,
    "rueckmeldung": "You divided the price. Use the db."
   },
   {
    "wert": 1.7875,
    "rueckmeldung": "You deducted fixed costs (leasing). The fixed costs arise anyway – with a bottleneck only the db counts."
   }
  ],
  "erklaerung": "€18.70 ÷ 8 min = €2.34 per minute.",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "Embroidered hoodie: db = €38.50, 20 min on the embroidery machine. What is the relative db per minute?",
  "antwort": {
   "wert": 1.925,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "relative db = db ÷ bottleneck time"
  ],
  "fehler": [
   {
    "wert": 38.5,
    "rueckmeldung": "That is the absolute db. Divide by the minutes."
   },
   {
    "wert": 2.75,
    "rueckmeldung": "You divided the price. Use the db."
   }
  ],
  "erklaerung": "€38.50 ÷ 20 min = €1.93 per minute (exactly €1.925).",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "Embroidered hoodie: db €38.50, relative db €1.93/min. Cap: db €18.70, relative db €2.34/min. What should Mehmet embroider first in December?",
  "optionen": [
   "Hoodies, because they have the higher db",
   "Half and half",
   "Caps, because they earn more per bottleneck minute",
   "Hoodies, because they sell at a higher price"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "What is short is time, not the number of units."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "The absolute db only counts if there is enough capacity. With a bottleneck, the db per minute counts."
   },
   {
    "option": 1,
    "rueckmeldung": "Half and half throws away DB – the ranking counts."
   },
   {
    "option": 3,
    "rueckmeldung": "The price doesn’t decide – the db per bottleneck minute does."
   }
  ],
  "erklaerung": "With a bottleneck the relative db decides: cap €2.34/min > hoodie €1.93/min. So first all 250 caps.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Mehmet first embroiders all 250 caps (8 min per cap). The rest of the 4,150 min is left for embroidered hoodies (20 min per hoodie). How many hoodies can the machine still do?",
  "antwort": {
   "wert": 107.0,
   "einheit": "units",
   "toleranz": 0
  },
  "hilfen": [
   "Remaining time = 4,150 − 250 · 8",
   "Remaining time ÷ 20 – and then?"
  ],
  "fehler": [
   {
    "wert": 108.0,
    "rueckmeldung": "Rounded up! There isn’t enough time for the 108th hoodie. Here you round down."
   },
   {
    "wert": 107.5,
    "rueckmeldung": "There are no half hoodies – round down."
   },
   {
    "wert": 150.0,
    "rueckmeldung": "That many have been ordered, but there isn’t enough time."
   },
   {
    "wert": 207.0,
    "rueckmeldung": "You didn’t deduct the time for the caps."
   }
  ],
  "erklaerung": "4,150 − 2,000 = 2,150 min; 2,150 ÷ 20 = 107.5 → 107 hoodies (10 min left).",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "December plan: 250 caps (db €18.70) and 107 embroidered hoodies (db €38.50). What is the DB of the embroidery machine?",
  "antwort": {
   "wert": 8794.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "DB = sum of quantity · db"
  ],
  "fehler": [
   {
    "wert": 8449.1,
    "rueckmeldung": "That is the DB by absolute db (hoodies first). With caps first it is higher."
   },
   {
    "wert": 10450.0,
    "rueckmeldung": "That would be the DB of a normal month. In December there isn’t enough time for everything."
   },
   {
    "wert": 12135.0,
    "rueckmeldung": "That is the revenue."
   }
  ],
  "erklaerung": "250 · €18.70 + 107 · €38.50 = €4,675 + €4,119.50 = €8,794.50.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Sophie: “In January screen printing is available for 1,900 minutes. We have planned 800 tote bags (1.5 min) and 400 club shirts (2 min).” Is there a bottleneck?",
  "optionen": [
   "Yes, the 2,000 min required are more than 1,900 min.",
   "No, 1,900 min are enough.",
   "Yes, because screen printing is only 25 % utilised.",
   "You can’t tell without prices."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Required time = sum of quantity · minutes."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "800 · 1.5 + 400 · 2 = 2,000 min – that is 100 min too many."
   },
   {
    "option": 2,
    "rueckmeldung": "The 25 % applies to 8,000 min. In January there are only 1,900 min."
   },
   {
    "option": 3,
    "rueckmeldung": "For a bottleneck only times count, not prices."
   }
  ],
  "erklaerung": "Required 1,200 + 800 = 2,000 min > 1,900 min. There is a bottleneck.",
  "nachlesen": "Script 6.1 Recognising a bottleneck",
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
  "frage": "The DTF printer is playing up. We need to find out which order can be cut. Printed T-shirt: db = €15.00, 4 min on the DTF printer. What is the relative db?",
  "antwort": {
   "wert": 3.75,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "relative db = db ÷ bottleneck time"
  ],
  "fehler": [
   {
    "wert": 15.0,
    "rueckmeldung": "That is the absolute db."
   },
   {
    "wert": 5.5,
    "rueckmeldung": "You divided the price."
   }
  ],
  "erklaerung": "€15 ÷ 4 min = €3.75 per minute.",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "The DTF printer can only manage 3,500 min. Ranking by relative db: first all 600 T-shirts (4 min), then printed hoodies (8 min, up to 300 units). How many printed hoodies can be printed?",
  "antwort": {
   "wert": 137.0,
   "einheit": "units",
   "toleranz": 0
  },
  "hilfen": [
   "Remaining time = 3,500 − 600 · 4",
   "Remaining time ÷ 8, round down"
  ],
  "fehler": [
   {
    "wert": 138.0,
    "rueckmeldung": "Rounded up – there isn’t enough time for the 138th hoodie."
   },
   {
    "wert": 137.5,
    "rueckmeldung": "There are no half hoodies – round down."
   },
   {
    "wert": 300.0,
    "rueckmeldung": "That many have been ordered. Is there enough time?"
   }
  ],
  "erklaerung": "3,500 − 2,400 = 1,100 min; 1,100 ÷ 8 = 137.5 → 137 hoodies.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "DTF plan: 600 T-shirts (db €15.00) and 137 printed hoodies (db €27.50). What is the DB on the DTF printer?",
  "antwort": {
   "wert": 12767.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Sum of quantity · db"
  ],
  "fehler": [
   {
    "wert": 12375.0,
    "rueckmeldung": "That is the DB if the hoodies come first (absolute db). It is lower."
   },
   {
    "wert": 17250.0,
    "rueckmeldung": "That is a normal month."
   }
  ],
  "erklaerung": "600 · €15 + 137 · €27.50 = €9,000 + €3,767.50 = €12,767.50.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Mathematically, only 107 instead of 150 embroidered hoodies are optimal in December. Lina is unhappy. Which argument supports departing from the optimal programme?",
  "optionen": [
   "The embroidered hoodie has the higher absolute db.",
   "Hoodies are more expensive than caps.",
   "The hoodies need more thread.",
   "A business customer only orders hoodies and caps together. If the hoodies are missing, the customer drops out completely."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "We are looking for a reason that the calculation doesn’t capture."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "With a bottleneck, the absolute db is exactly what doesn’t decide."
   },
   {
    "option": 1,
    "rueckmeldung": "The price doesn’t change the ranking."
   },
   {
    "option": 2,
    "rueckmeldung": "More thread is rather an argument for the caps."
   }
  ],
  "erklaerung": "Links between products (the customer only buys the package) and customer loyalty are reasons to depart from the mathematical optimum.",
  "nachlesen": "Script 6.7 Reasons against the optimal programme",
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
  "frage": "The bank wants to see the relative db per machine hour. Printed hoodie: db = €27.50, 8 min on the DTF printer. What is the relative db per hour?",
  "antwort": {
   "wert": 206.25,
   "einheit": "€/h",
   "toleranz": 0.01
  },
  "hilfen": [
   "First calculate per minute, then scale up to 60 minutes.",
   "Or: how many hoodies can the printer do in one hour?"
  ],
  "fehler": [
   {
    "wert": 3.4375,
    "rueckmeldung": "That is the value per minute. We want it per hour – convert the unit!"
   },
   {
    "wert": 220.0,
    "rueckmeldung": "Multiplying is wrong – divide and then times 60."
   },
   {
    "wert": 343.75,
    "rueckmeldung": "An hour has 60 minutes, not 100."
   }
  ],
  "erklaerung": "€27.50 ÷ 8 min = €3.4375 per min · 60 = €206.25 per hour (7.5 hoodies per hour).",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "Sophie: “The DTF printer is only running for 60 hours this week.” Ranking: first all 600 T-shirts (4 min), then printed hoodies (8 min, up to 300 units). How many printed hoodies are possible?",
  "antwort": {
   "wert": 150.0,
   "einheit": "units",
   "toleranz": 0
  },
  "hilfen": [
   "Convert 60 hours into minutes!",
   "Remaining time after the T-shirts ÷ 8, round down"
  ],
  "fehler": [
   {
    "wert": 137.0,
    "rueckmeldung": "That is the result for 3,500 min. This week it is 60 h = 3,600 min."
   },
   {
    "wert": 300.0,
    "rueckmeldung": "That many have been ordered. Is there enough time?"
   },
   {
    "wert": 450.0,
    "rueckmeldung": "You didn’t deduct the time for the T-shirts."
   }
  ],
  "erklaerung": "60 h = 3,600 min; 3,600 − 2,400 = 1,200 min; 1,200 ÷ 8 = 150 hoodies.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Plan with 3,600 min: 600 T-shirts (db €15.00) and 150 printed hoodies (db €27.50). What is the DB on the DTF printer?",
  "antwort": {
   "wert": 13125.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Sum of quantity · db"
  ],
  "fehler": [
   {
    "wert": 12750.0,
    "rueckmeldung": "That is the DB with hoodies first (absolute db) – it is lower."
   },
   {
    "wert": 17250.0,
    "rueckmeldung": "That is a normal month."
   }
  ],
  "erklaerung": "€9,000 + 150 · €27.50 = €13,125.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Breakdown in screen printing: only 1,500 min. Under the framework contract at least 200 club shirts (2 min) must be printed. After that come the tote bags (1.5 min, highest relative db, up to 800 units). How many tote bags are possible?",
  "antwort": {
   "wert": 733.0,
   "einheit": "units",
   "toleranz": 0
  },
  "hilfen": [
   "First schedule the minimum quantity: 200 · 2 min.",
   "Remaining time ÷ 1.5, round down"
  ],
  "fehler": [
   {
    "wert": 800.0,
    "rueckmeldung": "The minimum quantity is missing: the 200 club shirts come first, even though their relative db is lower."
   },
   {
    "wert": 734.0,
    "rueckmeldung": "Rounded up – there isn’t enough time for the 734th bag."
   },
   {
    "wert": 733.33,
    "rueckmeldung": "There are no half bags – round down."
   }
  ],
  "erklaerung": "1,500 − 400 = 1,100 min; 1,100 ÷ 1.5 = 733.3 → 733 bags.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Lina: “The club shirts have the lowest relative db. With a bottleneck we’ll just leave them out completely!” What do you think?",
  "optionen": [
   "Understandable mathematically, but the framework contract requires 200 units. And the relationship with the TSV sports club is at stake.",
   "Right, the lowest relative db always gets dropped.",
   "Wrong, because the club shirts have the lowest price.",
   "Wrong, because with a bottleneck you always cut all products equally."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "Are there obligations that come before the ranking?"
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "Minimum quantities come first – they are scheduled before the ranking."
   },
   {
    "option": 2,
    "rueckmeldung": "The price doesn’t determine the ranking."
   },
   {
    "option": 3,
    "rueckmeldung": "Cutting equally throws away DB. The ranking applies – after the minimum quantities."
   }
  ],
  "erklaerung": "Contractual minimum quantities and customer loyalty speak against the pure calculated result.",
  "nachlesen": "Script 6.7 Reasons against the optimal programme",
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
  "frage": "Tote bag: db = €9.20, 1.50 min in screen printing. What is the relative db?",
  "antwort": {
   "wert": 6.133333333333334,
   "einheit": "€/min",
   "toleranz": 0.01
  },
  "hilfen": [
   "db ÷ bottleneck time"
  ],
  "fehler": [
   {
    "wert": 9.2,
    "rueckmeldung": "That is the absolute db."
   },
   {
    "wert": 13.8,
    "rueckmeldung": "Divide, don’t multiply."
   }
  ],
  "erklaerung": "€9.20 ÷ 1.5 min = €6.13 per minute.",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "Lina wants to deduct a share of the embroidery machine’s leasing rate from the db when calculating the relative db. What do you say?",
  "optionen": [
   "Good idea, then it will be more precise.",
   "Yes, but only for the product with the highest db.",
   "Yes, because the embroidery machine is the bottleneck.",
   "No. The leasing rate is fixed and has to be paid anyway. It doesn’t change the ranking and doesn’t belong in the relative db."
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Does the leasing rate change if Mehmet embroiders one more cap?"
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "The fixed costs stay the same whatever is embroidered. They only distort the ranking."
   },
   {
    "option": 1,
    "rueckmeldung": "Fixed costs don’t belong in the relative db of any product."
   },
   {
    "option": 2,
    "rueckmeldung": "Even on the bottleneck machine its fixed costs stay the same."
   }
  ],
  "erklaerung": "Relative db = (p − kv) ÷ bottleneck time. Fixed costs are left out.",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "A case for the bank: at a machine builder, a milling machine is the bottleneck. Its capacity is planned in hours. Product X has a db of €42 and needs 12 minutes on the milling machine. What is the relative db per machine hour?",
  "antwort": {
   "wert": 210.0,
   "einheit": "€/h",
   "toleranz": 0.01
  },
  "hilfen": [
   "How many units of X can the milling machine do in one hour?"
  ],
  "fehler": [
   {
    "wert": 3.5,
    "rueckmeldung": "That is the value per minute. The capacity is given in hours – convert!"
   },
   {
    "wert": 504.0,
    "rueckmeldung": "Multiplying is wrong."
   },
   {
    "wert": 350.0,
    "rueckmeldung": "12 minutes are 0.2 hours, not 0.12."
   }
  ],
  "erklaerung": "60 min ÷ 12 min = 5 units per hour; 5 · €42 = €210 per hour.",
  "nachlesen": "Script 6.2 The relative contribution margin",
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
  "frage": "Bottleneck in screen printing, no minimum quantity: tote bag €6.13/min, club shirt €2.10/min. Which product comes first?",
  "optionen": [
   "Club shirt, because it needs more minutes",
   "Club shirt, because of the contract with the TSV sports club",
   "Tote bag, because of the higher relative db",
   "Both at the same time"
  ],
  "antwort": {
   "richtig": 2
  },
  "hilfen": [
   "Without a minimum quantity, only the ranking decides."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "More minutes are rather bad with a bottleneck."
   },
   {
    "option": 1,
    "rueckmeldung": "No minimum quantity is given here."
   },
   {
    "option": 3,
    "rueckmeldung": "The ranking applies."
   }
  ],
  "erklaerung": "Without a minimum quantity: highest relative db first – the tote bags.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Screen printing 1,500 min, minimum 200 club shirts (db €4.20), then 733 tote bags (db €9.20). What is the DB in screen printing?",
  "antwort": {
   "wert": 7583.6,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Sum of quantity · db"
  ],
  "fehler": [
   {
    "wert": 7990.0,
    "rueckmeldung": "That is the DB without the minimum quantity (800 bags, 150 shirts). But the contract requires 200 shirts."
   },
   {
    "wert": 9040.0,
    "rueckmeldung": "That is a normal month."
   }
  ],
  "erklaerung": "200 · €4.20 + 733 · €9.20 = €840 + €6,743.60 = €7,583.60.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "The bank wants the operating result for December: the embroidery machine brings €8,794.50 DB, all other products together €26,290. Fixed costs €26,900. What is the operating result?",
  "antwort": {
   "wert": 8184.5,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Add up all DBs, then deduct the fixed costs."
  ],
  "fehler": [
   {
    "wert": 35084.5,
    "rueckmeldung": "That is the total DB. The fixed costs are missing."
   },
   {
    "wert": 7839.1,
    "rueckmeldung": "That would be the result with the absolute db (hoodies first)."
   },
   {
    "wert": -18105.5,
    "rueckmeldung": "The other products are missing."
   }
  ],
  "erklaerung": "€26,290 + €8,794.50 − €26,900 = €8,184.50.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Which reason speaks against the mathematically optimal programme?",
  "optionen": [
   "One product has a low relative db.",
   "Regular customers expect a complete range and would otherwise go elsewhere.",
   "The fixed costs are high.",
   "The bottleneck is very tight."
  ],
  "antwort": {
   "richtig": 1
  },
  "hilfen": [
   "We are looking for a reason outside the calculation."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "That is exactly why the product is at the back – that is part of the calculation."
   },
   {
    "option": 2,
    "rueckmeldung": "The fixed costs don’t change the ranking."
   },
   {
    "option": 3,
    "rueckmeldung": "That is exactly when the ranking matters."
   }
  ],
  "erklaerung": "Links within the product range and customer loyalty are typical reasons to depart from the optimum.",
  "nachlesen": "Script 6.7 Reasons against the optimal programme",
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
  "frage": "Lina: “When Mehmet is well again, the problem will be gone anyway.” Which solution tackles the bottleneck itself?",
  "optionen": [
   "calculate the ranking again",
   "lower the price of the caps",
   "reduce the fixed costs",
   "overtime or a second embroidery machine to increase capacity"
  ],
  "antwort": {
   "richtig": 3
  },
  "hilfen": [
   "Bottleneck means: too little capacity."
  ],
  "fehler": [
   {
    "option": 0,
    "rueckmeldung": "The ranking helps us live with the bottleneck – but it doesn’t remove it."
   },
   {
    "option": 1,
    "rueckmeldung": "A lower price increases demand – the bottleneck gets worse."
   },
   {
    "option": 2,
    "rueckmeldung": "The fixed costs don’t change the capacity."
   }
  ],
  "erklaerung": "Removing the bottleneck means increasing capacity – that is exactly why Jana wants the loan for a second embroidery machine.",
  "nachlesen": "Script 6.7 Reasons against the optimal programme",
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
  "frage": "A case for the bank: according to the optimal programme, a factory drops product C. But C is the entry-level product through which many customers later buy more expensive products. How do you judge the optimal programme?",
  "optionen": [
   "It needs checking: dropping C can endanger future contribution margins of other products that the calculation doesn’t show.",
   "It still applies without restriction.",
   "It has been calculated wrongly.",
   "C should be produced first, whatever its relative db."
  ],
  "antwort": {
   "richtig": 0
  },
  "hilfen": [
   "The calculation only looks at one period."
  ],
  "fehler": [
   {
    "option": 1,
    "rueckmeldung": "The calculation knows nothing about follow-up purchases – that has to be judged in addition."
   },
   {
    "option": 2,
    "rueckmeldung": "The calculation may be right. It just doesn’t show everything."
   },
   {
    "option": 3,
    "rueckmeldung": "That would be too sweeping. You have to weigh up how much C is really needed."
   }
  ],
  "erklaerung": "The optimal programme is a short-term calculation. Links between products and future purchases have to be judged in addition.",
  "nachlesen": "Script 6.7 Reasons against the optimal programme",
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
  "frage": "For the bank we practise with a metal works. The bottleneck is a laser cutting machine with 200 hours per month. Brackets: db €18, 6 min, sales up to 1,000 units; Housings: db €36, 18 min, sales up to 400 units; Covers: db €9, 2 min, sales up to 1,500 units. A major customer requires at least 200 housings. How many brackets are produced in the optimal programme?",
  "antwort": {
   "wert": 900.0,
   "einheit": "units",
   "toleranz": 0
  },
  "hilfen": [
   "Convert hours into minutes.",
   "Minimum quantity first, then by relative db: covers €4.50, brackets €3, housings €2 per minute."
  ],
  "fehler": [
   {
    "wert": 1000.0,
    "rueckmeldung": "The minimum quantity is missing: 200 housings come first and need 3,600 min."
   },
   {
    "wert": 800.0,
    "rueckmeldung": "You sorted by absolute db. With a bottleneck the db per minute counts."
   },
   {
    "wert": 33.0,
    "rueckmeldung": "Convert 200 hours into minutes."
   }
  ],
  "erklaerung": "12,000 min − 3,600 (housings) − 3,000 (1,500 covers) = 5,400 min; 5,400 ÷ 6 = 900 brackets.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Metal works continued: the optimal programme is 200 housings, 1,500 covers, 900 brackets. What is the total contribution margin?",
  "antwort": {
   "wert": 36900.0,
   "einheit": "€",
   "toleranz": 0.01
  },
  "hilfen": [
   "Sum of quantity · db"
  ],
  "fehler": [
   {
    "wert": 37476.0,
    "rueckmeldung": "That is the DB without the minimum quantity – higher, but not allowed under the contract."
   },
   {
    "wert": 28800.0,
    "rueckmeldung": "That is the DB by absolute db."
   },
   {
    "wert": 45900.0,
    "rueckmeldung": "That would be the DB if everything could be produced."
   }
  ],
  "erklaerung": "200 · €36 + 1,500 · €9 + 900 · €18 = €7,200 + €13,500 + €16,200 = €36,900.",
  "nachlesen": "Script 6.3 The optimal production programme",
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
  "frage": "Metal works continued: DB = €36,900, fixed costs €30,000. What is the operating result?",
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
    "rueckmeldung": "That is the DB."
   },
   {
    "wert": 7476.0,
    "rueckmeldung": "That is the result without the minimum quantity."
   }
  ],
  "erklaerung": "€36,900 − €30,000 = €6,900.",
  "nachlesen": "Script 6.3 The optimal production programme",
  "geprueft": "2026-12-14"
 }
];
