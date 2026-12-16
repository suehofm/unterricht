% Deckungsbeitragsrechnung
% LK Wirtschaftslehre · Q1.1 · Skript zur Lern-App DRUCKREIF

# So arbeitest du mit diesem Skript {#hinweise}

Das Skript ist das Nachschlagewerk zur Lern-App. In der App arbeitest du als Assistenz bei DRUCKREIF, einer kleinen Textilmanufaktur in Dillenburg. Im Skript liest du nach, wie die Begriffe genau definiert sind und wie man rechnet.

- **Kapitel = Station.** Kapitel 0 gehört zu Station 0, Kapitel 1 zu Station 1 und so weiter.
- **Ein durchgehendes Beispiel.** Alle Zahlen stammen aus dem Musterunternehmen DRUCKREIF (Monatswerte). Jana kümmert sich um Zahlen und Planung, Lina um Design und Marketing.
- **Kästen.** *Merke* = Kernaussage, die du sicher können musst. *Beispiel* = durchgerechnete Anwendung. *Typischer Fehler* = Falle, in die viele tappen, auch im Abitur.
- **Übungen** stehen am Ende jedes Kapitels, die **Lösungen** im Anhang.
- **Formeln** findest du gesammelt auf einer Seite im Anhang. Im Abitur bekommst du keine Formelsammlung. Du musst die Formeln also selbst können.

:::hinweis Schreibweise in diesem Skript
| Zeichen | Bedeutung |
|---|---|
| x | Menge (Stück) |
| p | Preis je Stück (Verkaufspreis) |
| kv | variable Kosten je Stück |
| Kv | variable Kosten gesamt (Kv = kv · x) |
| Kf | Fixkosten gesamt (je Monat) |
| kf | fixe Kosten je Stück (kf = Kf : x) |
| K(x) | Gesamtkosten bei der Menge x |
| k | Stückkosten (Selbstkosten je Stück) |
| E(x) | Erlös (Umsatz) bei der Menge x |
| G(x) | Gewinn bei der Menge x |
| db | Deckungsbeitrag je Stück (Stückdeckungsbeitrag) |
| DB | Deckungsbeitrag gesamt |
:::

:::hinweis Das Unternehmen DRUCKREIF auf einen Blick
DRUCKREIF bedruckt und bestickt Textilien: Shirts, Hoodies, Caps und Stoffbeutel. Es gibt drei Maschinen: einen DTF-Drucker mit Transferpresse (8.000 min je Monat), eine Stickmaschine (6.000 min) und ein Siebdruck-Karussell (8.000 min).

| Produkt | Maschine | min/Stück | p (€) | kv (€) | db (€) | Absatz | DB (€) |
|---|---|--:|--:|--:|--:|--:|--:|
| T-Shirt Print | DTF | 4 | 22,00 | 7,00 | 15,00 | 600 | 9.000 |
| Hoodie Print | DTF | 8 | 45,00 | 17,50 | 27,50 | 300 | 8.250 |
| Hoodie Stick | Stick | 20 | 55,00 | 16,50 | 38,50 | 150 | 5.775 |
| Cap Stick | Stick | 8 | 25,00 | 6,30 | 18,70 | 250 | 4.675 |
| Stoffbeutel | Sieb | 1,5 | 12,00 | 2,80 | 9,20 | 800 | 7.360 |
| Vereinsshirt | Sieb | 2 | 9,50 | 5,30 | 4,20 | 400 | 1.680 |
| **Summe** | | | | | | | **36.740** |

Fixkosten je Monat: 26.900 €. Betriebsergebnis im Normalmonat: 9.840 €.
:::

# 0 Kosten im Betrieb {#k0}
@station Station 0 · Willkommen bei DRUCKREIF

:::einstieg
Montag, 8 Uhr. Jana führt dich durch die Werkstatt: „In vier Wochen will ich bei der Bank einen Kredit für eine zweite Stickmaschine. Dafür muss ich wissen, womit wir eigentlich Geld verdienen. Fangen wir bei den Kosten an.“
:::

## 0.1 Fixe und variable Kosten {#k0-1}

Für jede Entscheidung in diesem Skript brauchst du eine Frage: **Ändern sich die Kosten, wenn sich die Menge ändert?**

- **Fixe Kosten (Kf)** fallen an, egal ob DRUCKREIF 100 oder 2.000 Teile bedruckt. Beispiele: Miete, Gehälter, Leasingraten, Versicherung, Zinsen. Sie hängen an der Zeit (je Monat), nicht an der Menge.
- **Variable Kosten (Kv)** steigen mit jeder zusätzlichen Einheit. Beispiele: Textilrohling, Folie, Tinte, Garn, Farbe, Verpackung. Für jedes Stück fallen die **variablen Stückkosten kv** an.

Bei DRUCKREIF sind die Löhne fix: Die beiden Teilzeitkräfte bekommen ein festes Monatsgehalt, egal wie viel gedruckt wird. Nur Überstundenzuschläge wären variabel.

![Fixe Kosten bleiben gleich, variable Kosten steigen mit der Menge (Beispiel Bauchtasche)](img/kostenarten)

| Fixkosten DRUCKREIF je Monat | € |
|---|--:|
| Miete Werkstatt und Laden | 2.600 |
| Personal (Gründungsteam, 2 Teilzeitkräfte) | 18.500 |
| Leasing DTF-Drucker und Presse | 900 |
| Leasing Stickmaschine | 1.100 |
| Leasing Siebdruck-Karussell und Belichter | 1.300 |
| Strom, Versicherung, Software | 900 |
| Onlineshop und Marketing | 1.100 |
| Zinsen Gründungskredit | 500 |
| **Summe Kf** | **26.900** |

:::merke Merke
Fixe Kosten (Kf) sind unabhängig von der Menge. Variable Kosten (Kv) hängen von der Menge ab: Kv = kv · x.
Ob Kosten fix oder variabel sind, entscheidet die Frage: Was passiert, wenn wir ein Stück mehr herstellen?
:::

:::beispiel Beispiel: variable Kosten eines T-Shirts
Ein T-Shirt Print verursacht diese variablen Kosten: Rohling 4,50 € + Folie, Tinte und Pulver 2,10 € + Verpackung 0,40 € = **kv = 7,00 €**.
Bei 600 T-Shirts im Monat betragen die variablen Kosten Kv = 7,00 € · 600 = **4.200 €**.
:::

## 0.2 Mischkosten und sprungfixe Kosten {#k0-2}

Nicht jede Kostenart ist eindeutig fix oder variabel.

- **Mischkosten** haben einen fixen und einen variablen Teil. Beispiel Strom: Der Grundpreis ist fix, der Verbrauch der Maschinen ist variabel. DRUCKREIF rechnet den Strom vereinfacht zu den Fixkosten, weil der Verbrauchsanteil klein ist. Für eine Entscheidung musst du Mischkosten in ihren fixen und ihren variablen Teil zerlegen (siehe 1.4).
- **Hinweis: sprungfixe Kosten.** Manche Kosten bleiben eine Zeit lang gleich und springen dann auf ein höheres Niveau. Wenn die Stickmaschine voll ist, braucht DRUCKREIF eine zweite. Dann kommt eine weitere Leasingrate dazu. Innerhalb der vorhandenen Kapazität behandelst du solche Kosten als fix.

:::fehler Typischer Fehler
„Löhne sind immer variabel.“ Das stimmt nicht. Feste Monatsgehälter sind fixe Kosten. Variabel sind Löhne nur, wenn sie je Stück bezahlt werden (Akkordlohn) oder wenn Zuschläge je Mehrstunde anfallen.
:::

## 0.3 Übungen zu Kapitel 0 {#k0-3}

:::uebung Übung 0.1
Ordne die Kosten von DRUCKREIF zu (fix, variabel oder Mischkosten): a) Garn für die Stickmaschine, b) Leasingrate Siebdruck-Karussell, c) Versandkarton, d) Gehalt von Sophie Lenz, e) Stromrechnung mit Grundpreis und Verbrauch, f) Zinsen für den Gründungskredit.
:::

:::uebung Übung 0.2
Eine Cap Stick braucht einen Rohling für 5,00 €, Garn und Vlies für 1,00 € und Verpackung für 0,30 €. Berechne kv und die variablen Kosten Kv für 250 Caps.
:::

:::uebung Übung 0.3
Lina sagt: „Wenn wir im Januar nur halb so viel verkaufen, halbieren sich auch unsere Kosten.“ Nimm Stellung.
:::

# 1 Kosten und Menge {#k1}
@station Station 1 · Kosten und Menge

:::einstieg
Lina möchte die Hoodies billiger anbieten und mehr davon verkaufen. Jana fragt: „Was kosten uns 100 Hoodies mehr wirklich?“
:::

## 1.1 Die Kostenfunktion K(x) {#k1-1}

Die Gesamtkosten setzen sich aus den Fixkosten und den variablen Kosten zusammen. Bei linearem Kostenverlauf gilt:

$$ K(x) = Kf + kv · x

Als Beispiel dient in den Kapiteln 1 und 3 ein neues Produkt: Lina plant eine **Bauchtasche** aus dem Siebdruck. Für die Bauchtasche fallen zusätzliche Fixkosten von 2.400 € je Monat an (z. B. Siebe, Schablonen, Werbung). Die variablen Kosten je Stück: Rohling 5,00 € + Farbe 0,80 € + Verpackung 0,70 € = 6,50 €.

$$ K(x) = 2.400 + 6,50 · x

![Kostenfunktion der Bauchtasche: Fixkosten als Sockel, darüber die variablen Kosten](img/kostenfunktion)

:::hinweis Hinweis zur Mathematik
Im Mathematikunterricht schreibst du eine Gerade als y = m · x + b. Hier ist die Steigung m = kv und der y-Achsenabschnitt b = Kf.
:::

## 1.2 Stückkosten und Fixkostendegression {#k1-2}

Teilt man die Gesamtkosten durch die Menge, erhält man die **Stückkosten k** (Selbstkosten je Stück):

$$ k = K(x) : x = kf + kv   mit   kf = Kf : x

Die variablen Stückkosten kv bleiben bei jeder Menge gleich. Die fixen Kosten je Stück kf werden aber kleiner, je mehr Stück hergestellt werden, weil sich die Fixkosten auf mehr Stück verteilen. Das heißt **Fixkostendegression**.

| Menge x | K(x) in € | kf in € | kv in € | k in € |
|--:|--:|--:|--:|--:|
| 100 | 3.050,00 | 24,00 | 6,50 | 30,50 |
| 200 | 3.700,00 | 12,00 | 6,50 | 18,50 |
| 300 | 4.350,00 | 8,00 | 6,50 | 14,50 |
| 400 | 5.000,00 | 6,00 | 6,50 | 12,50 |
| 600 | 6.300,00 | 4,00 | 6,50 | 10,50 |

![Fixkostendegression: Die Stückkosten k nähern sich kv an](img/fixkostendegression)

:::merke Merke
Je größer die Menge, desto kleiner die Stückkosten k, weil sich die Fixkosten auf mehr Stück verteilen (Fixkostendegression). Die variablen Stückkosten kv bleiben gleich.
:::

## 1.3 Grenzkosten {#k1-3}

**Grenzkosten** sind die zusätzlichen Kosten für ein zusätzliches Stück. Bei linearem Kostenverlauf ist das genau kv:

$$ K(301) − K(300) = 4.356,50 − 4.350,00 = 6,50 € = kv

Damit beantwortest du Janas Frage: 100 Hoodies Print mehr kosten 100 · 17,50 € = **1.750 €** zusätzlich. Die Miete, die Gehälter und das Leasing bleiben gleich.

:::fehler Typischer Fehler
„100 Hoodies mehr kosten 100 · Stückkosten k.“ Falsch, denn in k stecken anteilige Fixkosten, die durch die zusätzlichen Hoodies nicht steigen. Für zusätzliche Mengen zählen nur die Grenzkosten kv.
:::

## 1.4 Kosten aus zwei Werten trennen {#k1-4}

Oft kennst du nur die Gesamtkosten bei zwei verschiedenen Mengen. Daraus kannst du kv und Kf berechnen (**Differenzenquotient**):

$$ kv = (K₂ − K₁) : (x₂ − x₁)        Kf = K₁ − kv · x₁

:::beispiel Beispiel: Siebdrucklinie
Frau Roth, die Steuerberaterin, liefert die Kosten der Siebdrucklinie für zwei Monate, in denen dort nur Stoffbeutel liefen: Bei 800 Beuteln 3.540 €, bei 1.200 Beuteln 4.660 €.
1. kv = (4.660 − 3.540) : (1.200 − 800) = 1.120 : 400 = **2,80 €**
2. Kf = 3.540 − 2,80 · 800 = 3.540 − 2.240 = **1.300 €** (das ist die Leasingrate)
3. Kostenfunktion: K(x) = 1.300 + 2,80 · x
Probe: K(1.200) = 1.300 + 2,80 · 1.200 = 4.660 € ✓
:::

:::fehler Typischer Fehler
Die Gesamtkosten durch die Menge teilen und das Ergebnis für kv halten (3.540 : 800 = 4,43 €). Das sind die Stückkosten k mit Fixkostenanteil. kv bekommst du nur über die **Differenz** zweier Werte.
:::

## 1.5 Übungen zu Kapitel 1 {#k1-5}

:::uebung Übung 1.1
Berechne für die Bauchtasche (K(x) = 2.400 + 6,50 · x) bei 250 Stück die Gesamtkosten K(250), die fixen Kosten je Stück kf und die Stückkosten k.
:::

:::uebung Übung 1.2
Ein Betrieb hat im Monat A bei 500 Stück Gesamtkosten von 6.250 €, im Monat B bei 900 Stück 8.650 €. Ermittle kv, Kf und die Kostenfunktion.
:::

:::uebung Übung 1.3
Lina will 100 Caps zusätzlich besticken lassen und rechnet: „Das kostet 100 · 18,62 € Selbstkosten je Cap.“ Erkläre den Fehler und berechne die tatsächlichen Mehrkosten (kv Cap Stick = 6,30 €).
:::

# 2 Deckungsbeitrag {#k2}
@station Station 2 · Was bleibt übrig?

:::einstieg
Monatsende. Lina hat „Monatsergebnis 54.600 €“ an die Tafel geschrieben und jubelt. Jana bremst: „Das ist der Umsatz. Und was bleibt uns davon übrig?“
:::

## 2.1 Stückdeckungsbeitrag db {#k2-1}

Jedes verkaufte Stück bringt den Preis p. Davon müssen zuerst die variablen Kosten kv bezahlt werden. Was übrig bleibt, ist der **Stückdeckungsbeitrag db**. Er trägt dazu bei, die Fixkosten zu decken, daher der Name.

$$ db = p − kv

Beispiel T-Shirt Print: db = 22,00 € − 7,00 € = **15,00 €**. Jedes T-Shirt bringt 15,00 € in den „Fixkostentopf“.

:::merke Merke
Der Deckungsbeitrag ist der Betrag, den ein Produkt zur Deckung der Fixkosten (und danach zum Gewinn) beiträgt. Ist db positiv, lohnt sich jedes zusätzliche Stück, solange die Fixkosten gleich bleiben.
:::

## 2.2 Gesamtdeckungsbeitrag DB {#k2-2}

$$ DB = db · x = E(x) − Kv

T-Shirt Print: DB = 15,00 € · 600 = **9.000 €**. Probe über den Umsatz: 13.200 € − 4.200 € = 9.000 € ✓

## 2.3 Mehrproduktunternehmen: das Schema bis zum Betriebsergebnis {#k2-3}

Bei mehreren Produkten rechnest du den DB für jedes Produkt einzeln. Die Fixkosten ziehst du erst **ganz am Ende als Block** ab. Du verteilst sie nicht auf die Produkte.

| | T-Shirt Print | Hoodie Print | Hoodie Stick | Cap Stick | Stoffbeutel | Vereinsshirt | Summe |
|---|--:|--:|--:|--:|--:|--:|--:|
| Menge x | 600 | 300 | 150 | 250 | 800 | 400 | |
| p (€) | 22,00 | 45,00 | 55,00 | 25,00 | 12,00 | 9,50 | |
| − kv (€) | 7,00 | 17,50 | 16,50 | 6,30 | 2,80 | 5,30 | |
| = db (€) | 15,00 | 27,50 | 38,50 | 18,70 | 9,20 | 4,20 | |
| Umsatz (€) | 13.200 | 13.500 | 8.250 | 6.250 | 9.600 | 3.800 | 54.600 |
| − Kv (€) | 4.200 | 5.250 | 2.475 | 1.575 | 2.240 | 2.120 | 17.860 |
| = DB (€) | 9.000 | 8.250 | 5.775 | 4.675 | 7.360 | 1.680 | **36.740** |
| − Kf (€) | | | | | | | 26.900 |
| = Betriebsergebnis (€) | | | | | | | **9.840** |

:::merke Merke
Summe der Deckungsbeiträge − Fixkosten = Betriebsergebnis
Ist die Summe der DB größer als Kf, macht der Betrieb Gewinn. Ist sie kleiner, macht er Verlust.
:::

## 2.4 Umsatz ist nicht Ergebnis {#k2-4}

Lina hat den Umsatz von 54.600 € mit dem Ergebnis verwechselt. Von jedem Euro Umsatz gehen bei DRUCKREIF etwa 33 Cent für variable Kosten ab. Es bleiben rund 67 Cent Deckungsbeitrag (36.740 : 54.600 = 67,29 %). Erst wenn diese Deckungsbeiträge die Fixkosten von 26.900 € übersteigen, entsteht Gewinn. Der „Fixkostentopf“ ist voll, wenn der Umsatz rund 39.980 € erreicht hat (26.900 : 0,6729). Alles darüber ist Gewinn: 9.840 €.

:::fehler Typischer Fehler
Umsatz, Deckungsbeitrag und Gewinn verwechseln. Umsatz = p · x. DB = Umsatz − variable Kosten. Betriebsergebnis = Summe DB − Fixkosten. Ein hoher Umsatz sagt nichts darüber, ob ein Betrieb Gewinn macht.
:::

## 2.5 Übungen zu Kapitel 2 {#k2-5}

:::uebung Übung 2.1
Berechne db und DB für die Cap Stick (p = 25,00 €, kv = 6,30 €, 250 Stück). Welchen Anteil hat die Cap an der Summe der Deckungsbeiträge?
:::

:::uebung Übung 2.2
Lina senkt den Preis für den Hoodie Print auf 42,00 €. Die Menge bleibt bei 300 Stück. Berechne den neuen db, den neuen DB und das neue Betriebsergebnis.
:::

:::uebung Übung 2.3
Erkläre Lina in drei Sätzen, warum 54.600 € nicht das Monatsergebnis sind.
:::

# 3 Gewinnschwelle (Break-even-Point) {#k3}
@station Station 3 · Ab wann verdienen wir?

:::einstieg
Lina will eine Bauchtasche aus dem Siebdruck anbieten, denn der Siebdruck steht oft still. Jana hält den Taschenrechner hoch: „Ab wie vielen Stück lohnt sich das?“
:::

## 3.1 Die Gewinnschwelle berechnen {#k3-1}

Die **Gewinnschwelle (Break-even-Point)** ist die Menge, bei der die Deckungsbeiträge genau die Fixkosten decken. Dort ist der Gewinn null, Erlös und Kosten sind gleich: E(x) = K(x).

$$ Gewinnschwelle:   x = Kf : db

Die Zahlen der Bauchtasche:

| Größe | Wert |
|---|--:|
| Preis p | 18,00 € |
| kv (Rohling 5,00 + Farbe 0,80 + Verpackung 0,70) | 6,50 € |
| db = p − kv | 11,50 € |
| zusätzliche Fixkosten Kf | 2.400 € je Monat |
| Zeit im Siebdruck | 2,5 min je Stück |
| erwarteter Absatz | 300 Stück je Monat |

:::beispiel Beispiel: Gewinnschwelle der Bauchtasche
1. db = 18,00 € − 6,50 € = 11,50 €
2. x = 2.400 : 11,50 = 208,7
3. **Aufrunden:** Die Gewinnschwelle liegt bei **209 Stück**.
Probe: Bei 208 Stück ist G = 11,50 · 208 − 2.400 = −8,00 € (noch Verlust). Bei 209 Stück ist G = +3,50 € (erstmals Gewinn).
Der Erlös an der Gewinnschwelle (Break-even-Umsatz) beträgt 209 · 18,00 € = 3.762 €.
:::

:::merke Merke
Gewinnschwelle x = Kf : db. Das Ergebnis wird immer **aufgerundet**, denn erst mit dem nächsten ganzen Stück sind die Fixkosten vollständig gedeckt.
:::

:::fehler Typischer Fehler
Abrunden (208 Stück). Bei 208 Stück macht DRUCKREIF noch 8 € Verlust. Bei der Gewinnschwelle wird immer aufgerundet, auch bei 208,1.
:::

:::hinweis Hinweis
In manchen Büchern heißt die Gewinnschwelle auch **Nutzenschwelle**. Gemeint ist dasselbe.
:::

## 3.2 Die Gewinnfunktion G(x) {#k3-2}

$$ G(x) = E(x) − K(x) = p · x − (Kf + kv · x) = db · x − Kf

Für die Bauchtasche: G(x) = 11,50 · x − 2.400. Bei 300 Stück: G(300) = 11,50 · 300 − 2.400 = 3.450 − 2.400 = **1.050 €**.

![Gewinnfunktion: Die Nullstelle ist die Gewinnschwelle](img/gewinnfunktion)

## 3.3 Das E(x)-K(x)-Diagramm {#k3-3}

Im Diagramm zeichnest du die Erlösgerade E(x) = p · x und die Kostengerade K(x) = Kf + kv · x.

- Die Kostengerade beginnt bei Kf (bei x = 0 fallen nur Fixkosten an). Die Erlösgerade beginnt im Ursprung.
- Der **Schnittpunkt** ist die Gewinnschwelle.
- **Links** davon liegt K(x) über E(x): **Verlustzone**. **Rechts** davon liegt E(x) über K(x): **Gewinnzone**.
- Der senkrechte Abstand zwischen den Geraden ist der Gewinn bzw. Verlust bei dieser Menge.

![E(x)-K(x)-Diagramm der Bauchtasche mit Verlust- und Gewinnzone](img/ek_diagramm)

Kontrollwerte: E(209) = 3.762 €, K(209) = 3.758,50 €; E(300) = 5.400 €, K(300) = 4.350 €.

## 3.4 Wenn sich p, kv oder Kf ändern {#k3-4}

| Änderung | Wirkung auf db | neue Gewinnschwelle | Richtung |
|---|---|--:|---|
| p steigt auf 20,00 € | db = 13,50 € | 2.400 : 13,50 = 177,8 → 178 Stück | sinkt |
| kv steigt auf 7,00 € | db = 11,00 € | 2.400 : 11,00 = 218,2 → 219 Stück | steigt |
| Kf steigt auf 3.000 € | db bleibt 11,50 € | 3.000 : 11,50 = 260,9 → 261 Stück | steigt |

:::merke Merke
Höherer Preis oder niedrigere kv → höherer db → die Gewinnschwelle sinkt.
Höhere Fixkosten → die Gewinnschwelle steigt (db bleibt gleich).
Im Diagramm: Ein höherer Preis macht die Erlösgerade steiler. Höhere kv machen die Kostengerade steiler. Höhere Kf verschieben die Kostengerade parallel nach oben.
:::

:::fehler Typischer Fehler
Bei einer Änderung der Fixkosten auch den db ändern. Fixkosten haben keinen Einfluss auf den db, nur auf die Gewinnschwelle.
:::

## 3.5 Gewinnmaximum und Beschäftigungsgrad {#k3-5}

Bei linearem Kostenverlauf bringt jedes weitere Stück den gleichen db. Der Gewinn steigt also mit jeder Einheit weiter an. **Das Gewinnmaximum liegt an der Kapazitätsgrenze** (sofern die Menge auch abgesetzt werden kann).

Beispiel: Im Siebdruck sind 8.000 − 2.000 = 6.000 min frei. Theoretisch passen 6.000 : 2,5 = 2.400 Bauchtaschen hinein, der Gewinn läge dann bei G(2.400) = 11,50 · 2.400 − 2.400 = 25.200 €. Tatsächlich begrenzt aber der Absatz (300 Stück) die Menge. Die Kapazitätsgrenze ist nur das theoretische Maximum.

Der **Beschäftigungsgrad** zeigt, wie stark eine Maschine ausgelastet ist:

$$ Beschäftigungsgrad = genutzte Kapazität : verfügbare Kapazität · 100 %

| Maschine | genutzt (min) | verfügbar (min) | Beschäftigungsgrad |
|---|--:|--:|--:|
| DTF-Drucker | 4.800 | 8.000 | 60 % |
| Stickmaschine | 5.000 | 6.000 | 83,3 % |
| Siebdruck | 2.000 | 8.000 | 25 % |
| Siebdruck mit 300 Bauchtaschen | 2.750 | 8.000 | 34,4 % |

Ein niedriger Beschäftigungsgrad heißt: Die Fixkosten der Maschine sind da, werden aber kaum genutzt. Darum ist ein neues Produkt für den Siebdruck sinnvoll.

## 3.6 Übungen zu Kapitel 3 {#k3-6}

:::uebung Übung 3.1
Lina möchte die Bauchtasche für 16,00 € anbieten (kv 6,50 €, Kf 2.400 €). Berechne die Gewinnschwelle und den Gewinn bei 300 Stück.
:::

:::uebung Übung 3.2
Jana möchte mit der Bauchtasche (p 18,00 €) mindestens 1.500 € Gewinn im Monat erzielen. Wie viele Stück müssen verkauft werden?
:::

:::uebung Übung 3.3
Skizziere das E(x)-K(x)-Diagramm der Bauchtasche. Zeichne ein, wie sich die Kostengerade verschiebt, wenn die Fixkosten auf 3.000 € steigen, und beschrifte die neue Gewinnschwelle.
:::

# 4 Zusatzauftrag und Preisuntergrenze {#k4}
@station Station 4 · Die Abi-Pullis

:::einstieg
Die Abi-Sprecherin einer Schule möchte 120 Hoodies Print für 24 € pro Stück. Lina sagt sofort zu. Jana rechnet mit Vollkosten und will absagen. Wer hat recht?
:::

## 4.1 Zusatzauftrag: die Prüfschritte {#k4-1}

Ein **Zusatzauftrag** ist ein Auftrag, der zum normalen Geschäft hinzukommt, oft zu einem niedrigeren Preis. Die Fixkosten sind durch das normale Geschäft schon gedeckt und ändern sich durch den Auftrag nicht. Deshalb zählt nur der Deckungsbeitrag.

1. **Kapazität prüfen:** Ist genug freie Kapazität da? Nur dann gilt die einfache Regel.
2. **db berechnen:** db = Angebotspreis − kv
3. **Entscheiden:** db > 0 → annehmen (aus rein quantitativer Sicht). db < 0 → ablehnen.
4. **Zusatz-DB und neues Betriebsergebnis** berechnen.
5. **Qualitative Aspekte** abwägen (siehe 4.4).

:::beispiel Beispiel: Abi-Pullis
1. Kapazität DTF: 8.000 − 4.800 = 3.200 min frei. Bedarf: 120 · 8 min = 960 min. Das passt.
2. db = 24,00 € − 17,50 € = **6,50 €**
3. db > 0 → annehmen.
4. Zusatz-DB = 6,50 € · 120 = **780 €**. Das Betriebsergebnis steigt von 9.840 € auf **10.620 €**.
:::

:::merke Merke
Bei freier Kapazität lohnt sich ein Zusatzauftrag, wenn der Preis über den variablen Stückkosten liegt (db > 0). Die Fixkosten bleiben außer Betracht, weil sie ohnehin anfallen.
:::

## 4.2 Preisuntergrenze {#k4-2}

Die **Preisuntergrenze (PUG)** ist der niedrigste Preis, den ein Unternehmen gerade noch akzeptieren kann.

| | kurzfristige PUG | langfristige PUG |
|---|---|---|
| Höhe | kv | k (= kv + kf, Selbstkosten) |
| Hoodie Print | 17,50 € | 39,67 € |
| Bedeutung | Darunter verschlechtert jedes Stück das Ergebnis. | Darunter werden auf Dauer nicht alle Kosten gedeckt. |
| Wann? | Zusatzauftrag, freie Kapazität, kurze Zeit | Dauerhafte Preise für das ganze Sortiment |

Die 39,67 € entstehen so: Jana verteilt die Fixkosten nach dem Umsatz. Die Fixkosten sind 49,3 % des Umsatzes (26.900 : 54.600). Auf den Preis von 45,00 € kommen also 22,17 € Fixkosten, dazu kv 17,50 € = 39,67 €.

:::merke Merke
Kurzfristige PUG = kv. Langfristige PUG = k (Selbstkosten).
Kurzfristig darf ein Preis unter den Selbstkosten liegen, auf Dauer nicht: Irgendwann müssen alle Produkte zusammen auch die Fixkosten decken.
:::

## 4.3 Die Vollkosten-Falle {#k4-3}

Jana hat zuerst mit Vollkosten gerechnet: Angebot 24,00 € − Selbstkosten 39,67 € = −15,67 € je Stück, bei 120 Stück also scheinbar 1.880,40 € Verlust. Das ist falsch, denn die 22,17 € Fixkostenanteil je Hoodie fallen auch ohne die Abi-Pullis an. Die Fixkosten steigen durch den Auftrag nicht.

| | ohne Abi-Pullis | mit Abi-Pullis |
|---|--:|--:|
| Summe DB | 36.740 € | 37.520 € |
| − Kf | 26.900 € | 26.900 € |
| = Betriebsergebnis | 9.840 € | 10.620 € |

:::fehler Typischer Fehler
Den Angebotspreis eines Zusatzauftrags mit den Selbstkosten k vergleichen (Vollkosten-Falle). Bei freier Kapazität ist der richtige Vergleichsmaßstab kv.
:::

## 4.4 Qualitative Aspekte und Verdrängung {#k4-4}

Auch wenn die Rechnung „annehmen“ sagt, solltest du im Abitur immer qualitative Gesichtspunkte abwägen:

- **Folgeaufträge und Werbung:** Zufriedene Abiturientinnen und Abiturienten empfehlen DRUCKREIF weiter, im nächsten Jahr kommt der nächste Jahrgang.
- **Preisgefüge:** Erfahren Stammkunden vom Sonderpreis, verlangen sie vielleicht auch 24 € statt 45 €.
- **Auslastung und Personal:** Wird es eng, drohen Stress, Überstunden und Fehler.
- **Image:** Billigpreise können zur Marke passen oder ihr schaden.

:::hinweis Hinweis: Verdrängung bei voller Kapazität
Ist die Kapazität nicht frei, verdrängt der Zusatzauftrag normale Aufträge. Dann gehen deren Deckungsbeiträge verloren. Der Zusatzauftrag muss nun mehr bringen als kv: Er muss auch den entgangenen DB ersetzen.
Beispiel: Die Schule will die 120 Hoodies **gestickt**. Bedarf 120 · 20 min = 2.400 min, frei sind nur 6.000 − 5.000 = 1.000 min (Platz für 50 Stück). Für die übrigen 1.400 min müsste DRUCKREIF 70 normale Hoodies Stick verdrängen (relativer db 1,925 €/min, siehe Kapitel 6). Entgangener DB: 70 · 38,50 € = 2.695 €. Preisuntergrenze je Abi-Hoodie: 16,50 € + 2.695 € : 120 = **38,96 €**. Alternative: Überstunden mit Zuschlag, dann steigt kv.
:::

## 4.5 Übungen zu Kapitel 4 {#k4-5}

:::uebung Übung 4.1
Ein Kindergarten fragt 200 Stoffbeutel für 5,00 € je Stück an (kv 2,80 €, 1,5 min je Stück im Siebdruck, dort 6.000 min frei). Entscheide rechnerisch und nenne einen qualitativen Gesichtspunkt.
:::

:::uebung Übung 4.2
Herr Klein vom TSV möchte zusätzlich 300 Vereinsshirts für ein Turnier, bietet aber nur 5,00 € je Stück (kv 5,30 €). Entscheide rechnerisch und erläutere, warum Lina trotzdem zusagen möchte.
:::

:::uebung Übung 4.3
Eine Firma möchte 100 Caps Stick mit Logo für 12,00 € je Stück. Die Stickmaschine hat im Normalmonat 1.000 min frei, eine Cap braucht 8 min. Jana wendet ein: „Die Selbstkosten einer Cap liegen bei 18,62 €.“ Beurteile.
:::

# 5 Produkt streichen? {#k5}
@station Station 5 · Vereinsshirt streichen?

:::einstieg
Janas Vollkostenrechnung zeigt beim Vereinsshirt einen Verlust. Jana will es streichen. Lina protestiert, und dann ruft Herr Klein vom TSV an.
:::

## 5.1 Vollkostenergebnis und Deckungsbeitrag {#k5-1}

Jana hat die Fixkosten nach dem Umsatz auf die Produkte verteilt (49,27 % des Umsatzes). So entsteht ein **Vollkostenergebnis** je Produkt:

| Produkt | Umsatz (€) | DB (€) | Fixkostenanteil (€) | Vollkostenergebnis (€) |
|---|--:|--:|--:|--:|
| T-Shirt Print | 13.200 | 9.000 | 6.503,30 | 2.496,70 |
| Hoodie Print | 13.500 | 8.250 | 6.651,10 | 1.598,90 |
| Hoodie Stick | 8.250 | 5.775 | 4.064,56 | 1.710,44 |
| Cap Stick | 6.250 | 4.675 | 3.079,21 | 1.595,79 |
| Stoffbeutel | 9.600 | 7.360 | 4.729,67 | 2.630,33 |
| Vereinsshirt | 3.800 | 1.680 | 1.872,16 | **−192,16** |
| **Summe** | 54.600 | 36.740 | 26.900,00 | 9.840,00 |

Das Vereinsshirt scheint 192,16 € Verlust zu machen. Sein Deckungsbeitrag ist aber **positiv: +1.680 €**.

## 5.2 Die Fixkosten bleiben {#k5-2}

Streicht DRUCKREIF das Vereinsshirt, fallen nur dessen variable Kosten weg. Miete, Personal und Leasing bleiben. Die 1.872,16 €, die Jana dem Vereinsshirt zugerechnet hat, müssen dann die anderen Produkte tragen.

| | mit Vereinsshirt | ohne Vereinsshirt |
|---|--:|--:|
| Summe DB | 36.740 € | 35.060 € |
| − Kf | 26.900 € | 26.900 € |
| = Betriebsergebnis | 9.840 € | **8.160 €** |

Das Betriebsergebnis sinkt um genau den DB des Vereinsshirts: 1.680 €.

:::merke Merke
Ein Produkt mit positivem Deckungsbeitrag trägt zur Deckung der Fixkosten bei. Streicht man es, sinkt das Betriebsergebnis um seinen DB, solange die Fixkosten bleiben und die frei werdende Kapazität nicht anders genutzt wird.
Entscheidend ist der DB, nicht das Vollkostenergebnis.
:::

:::fehler Typischer Fehler
Ein Produkt streichen, weil es nach Vollkosten einen Verlust zeigt. Der „Verlust“ entsteht nur durch die Verteilung der Fixkosten. Die Fixkosten verschwinden durch das Streichen nicht.
:::

## 5.3 Pflichtmengen und qualitative Gründe {#k5-3}

Auch die rechnerische Entscheidung musst du ergänzen:

- **Rahmenvertrag:** DRUCKREIF hat mit dem TSV vereinbart, mindestens 200 Vereinsshirts im Monat zu liefern. Diese **Pflichtmenge** muss geliefert werden, egal wie die Rechnung aussieht.
- **Kundenbindung:** Herr Klein ist ein treuer Kunde. Der Verein bestellt auch Hoodies und Caps für Trainer und Fans (Verbundeffekt).
- **Image und Region:** Ein lokales Textilunternehmen, das „seinen“ Verein ausstattet, gewinnt Sympathie.
- **Auslastung:** Der Siebdruck ist nur zu 25 % ausgelastet. Das Vereinsshirt verdrängt dort nichts.
- **Gegenargument:** Der db ist mit 4,20 € sehr niedrig. Bei der nächsten Vertragsverhandlung sollte DRUCKREIF über den Preis sprechen.

Wann sollte ein Produkt doch gestrichen werden? Wenn der db **negativ** ist (p < kv), wenn durch das Streichen **Fixkosten wegfallen** (z. B. eine Maschine nur für dieses Produkt wird abgegeben) oder wenn die frei werdende **Engpass-Kapazität** für ein besseres Produkt gebraucht wird (Kapitel 6).

## 5.4 Übungen zu Kapitel 5 {#k5-4}

:::uebung Übung 5.1
Lina schlägt einen Kompromiss vor: nur noch die Pflichtmenge von 200 Vereinsshirts liefern. Berechne das neue Betriebsergebnis.
:::

:::uebung Übung 5.2
Der Rohling für das Vereinsshirt wird teurer, kv steigt auf 9,80 €. Berechne den neuen db und den DB bei 400 Stück und bei der Pflichtmenge von 200 Stück. Was sollte DRUCKREIF tun?
:::

:::uebung Übung 5.3
Nenne drei qualitative Gründe, die gegen das Streichen eines Produkts mit positivem DB sprechen, und einen Grund, der trotz positivem DB dafür sprechen kann.
:::

# 6 Engpass und optimales Produktionsprogramm {#k6}
@station Station 6 · Engpass Stickmaschine

:::einstieg
Dezember: Mehmet ist krank, dazu kommen die Feiertage. Die Stickmaschine schafft nur 4.150 Minuten. Die Aufträge stapeln sich. Jana fragt: „Was sticken wir zuerst, Hoodies oder Caps?“
:::

Dieses Kapitel ist ein Schwerpunkt im Abitur. Arbeite es besonders sorgfältig durch.

## 6.1 Gibt es überhaupt einen Engpass? {#k6-1}

Ein **Engpass** liegt vor, wenn die Kapazität einer Maschine nicht ausreicht, um alle Absatzmengen herzustellen. Prüfe das immer zuerst:

$$ Kapazitätsbedarf = Summe (Zeit je Stück · Absatzmenge)

| Produkt | Absatz | Zeit je Stück | Bedarf |
|---|--:|--:|--:|
| Hoodie Stick | 150 | 20 min | 3.000 min |
| Cap Stick | 250 | 8 min | 2.000 min |
| **Summe** | | | **5.000 min** |

Verfügbar sind im Dezember nur 4.150 min. 5.000 min > 4.150 min → **Engpass**. Es fehlen 850 min.

:::merke Merke
Kein Engpass → alle Produkte mit positivem db in der vollen Absatzmenge herstellen. Eine Rangfolge ist dann überflüssig.
Engpass → Rangfolge nach dem **relativen** Deckungsbeitrag bilden.
:::

:::fehler Typischer Fehler: Einheiten
Kapazität und Fertigungszeit stehen in Aufgaben oft in verschiedenen Einheiten, z. B. Kapazität in Stunden, Fertigungszeit in Minuten. Rechne alles in **dieselbe Einheit** um, bevor du vergleichst. Mehmet meldet „69 Stunden und 10 Minuten“: Das sind 69 · 60 + 10 = 4.150 min.
:::

## 6.2 Der relative Deckungsbeitrag {#k6-2}

Wenn die Maschinenzeit knapp ist, kommt es nicht darauf an, was ein Stück bringt, sondern was eine **Minute Engpasszeit** bringt:

$$ relativer db = db : Zeit je Stück im Engpass   (in € je Minute)

| | Hoodie Stick | Cap Stick |
|---|--:|--:|
| db | 38,50 € | 18,70 € |
| Zeit je Stück | 20 min | 8 min |
| relativer db | 1,925 €/min | 2,3375 €/min |
| Rang nach relativem db | 2 | **1** |

Der Hoodie hat den höheren **absoluten** db, die Cap den höheren **relativen** db. In 20 min Stickzeit entsteht ein Hoodie (38,50 €) oder es entstehen 2,5 Caps (2,5 · 18,70 € = 46,75 €). Die Cap nutzt die knappe Zeit besser.

:::merke Merke
Bei einem Engpass entscheidet der relative db (db je Engpasseinheit) über die Rangfolge, nicht der absolute db.
:::

:::hinweis Runden
Rechne den relativen db für die Rangfolge mit genug Nachkommastellen. Hier: 1,925 und 2,3375. Gerundet auf zwei Stellen (1,93 und 2,34) ist die Rangfolge dieselbe, bei knappen Fällen aber nicht immer.
:::

## 6.3 Rangfolge und Mengen: das Schema {#k6-3}

Im Abitur wird das optimale Produktionsprogramm in einem festen Schema dargestellt. Die Zeilen stehen in dieser Reihenfolge:

1. p → kv → db
2. Zeit je Stück → relativer db → Rang
3. Menge → beanspruchte Zeit → Restkapazität
4. DB je Produkt → Summe DB → − Kf → Betriebsergebnis

Verteilt wird nach Rang: Das Produkt mit Rang 1 bekommt seine volle Absatzmenge. Mit der Restkapazität geht es zu Rang 2 und so weiter. Passt die volle Menge nicht mehr hinein, rechnest du Restkapazität : Zeit je Stück und **rundest ab**.

:::beispiel Beispiel: Stickmaschine im Dezember (4.150 min)
| | Hoodie Stick | Cap Stick |
|---|--:|--:|
| p (€) | 55,00 | 25,00 |
| − kv (€) | 16,50 | 6,30 |
| = db (€) | 38,50 | 18,70 |
| Zeit je Stück (min) | 20 | 8 |
| relativer db (€/min) | 1,925 | 2,3375 |
| Rang | 2 | 1 |
| Menge (Stück) | 107 | 250 |
| beanspruchte Zeit (min) | 2.140 | 2.000 |
| Restkapazität (min) | 10 | 2.150 |
| DB (€) | 4.119,50 | 4.675,00 |
| **Summe DB Stickmaschine (€)** | | **8.794,50** |

So wurde gerechnet (in der Reihenfolge der Ränge):
1. Rang 1, Cap: 250 · 8 = 2.000 min. Restkapazität: 4.150 − 2.000 = 2.150 min.
2. Rang 2, Hoodie: 2.150 : 20 = 107,5 → **abrunden auf 107** Stück. 107 · 20 = 2.140 min. Restkapazität: 10 min.
:::

![Kapazitätsbedarf und Belegung der Stickmaschine im Dezember](img/kapazitaet_stick)

:::fehler Typischer Fehler: Aufrunden beim Rest
Beim Engpass wird die letzte Menge immer **abgerundet**. 108 Hoodies bräuchten 2.160 min, es sind aber nur 2.150 min frei. Bei der Gewinnschwelle dagegen wird aufgerundet. Merke dir den Unterschied: Gewinnschwelle → auf, Engpass → ab.
:::

## 6.4 Pflichtmengen zuerst {#k6-4}

Hat sich ein Betrieb vertraglich zu einer Mindestmenge verpflichtet (Rahmenvertrag, Liefervertrag), wird diese **Pflichtmenge vor der Rangfolge** eingeplant. Erst die verbleibende Kapazität wird nach dem relativen db verteilt.

:::beispiel Beispiel: Störung im Siebdruck
Der Belichter im Siebdruck ist defekt. Im laufenden Monat stehen nur 1.500 min zur Verfügung. Bedarf: 800 Stoffbeutel · 1,5 min + 400 Vereinsshirts · 2 min = 2.000 min > 1.500 min → Engpass.
Relativer db: Stoffbeutel 9,20 : 1,5 = 6,13 €/min (Rang 1), Vereinsshirt 4,20 : 2 = 2,10 €/min (Rang 2).

**Ohne Pflichtmenge** (falsch, weil der Vertrag nicht beachtet wird): 800 Beutel (1.200 min), dann 300 : 2 = 150 Vereinsshirts. DB = 7.360 + 630 = 7.990 €. Aber 150 < 200, der Rahmenvertrag wäre verletzt.

**Mit Pflichtmenge** (richtig):
1. Pflicht: 200 Vereinsshirts · 2 min = 400 min. Rest: 1.100 min.
2. Rang 1, Stoffbeutel: 1.100 : 1,5 = 733,3 → 733 Stück (1.099,5 min). Rest: 0,5 min.
3. Rang 2, Vereinsshirt: über die Pflichtmenge hinaus ist keine Zeit mehr frei.

DB = 733 · 9,20 + 200 · 4,20 = 6.743,60 + 840,00 = **7.583,60 €**. Der Vertrag „kostet“ in diesem Monat 7.990,00 − 7.583,60 = 406,40 € DB.
:::

:::fehler Typischer Fehler
Pflichtmengen erst am Ende berücksichtigen oder ganz vergessen. Die Pflichtmenge kommt **zuerst**, auch wenn das Produkt einen niedrigen relativen db hat.
:::

## 6.5 Das Betriebsergebnis {#k6-5}

Zum Schluss rechnest du das Betriebsergebnis des ganzen Betriebs. Die Fixkosten bleiben auch bei einem Engpass gleich (26.900 €).

| | € |
|---|--:|
| DB der Produkte ohne Engpass (T-Shirt Print, Hoodie Print, Stoffbeutel, Vereinsshirt) | 26.290,00 |
| + DB Stickmaschine (optimales Programm) | 8.794,50 |
| = Summe DB | 35.084,50 |
| − Kf | 26.900,00 |
| = Betriebsergebnis | **8.184,50** |

## 6.6 Absoluter oder relativer db? Der Vergleich {#k6-6}

Würde Jana nach dem **absoluten** db planen, kämen die Hoodies zuerst:

| | nach absolutem db | nach relativem db |
|---|---|---|
| Rang 1 | Hoodie Stick: 150 Stück (3.000 min) | Cap Stick: 250 Stück (2.000 min) |
| Rang 2 | Cap Stick: 1.150 : 8 = 143,75 → 143 Stück | Hoodie Stick: 2.150 : 20 = 107,5 → 107 Stück |
| Summe DB Stickmaschine | 8.449,10 € | **8.794,50 €** |
| Betriebsergebnis | 7.839,10 € | **8.184,50 €** |

Der relative db bringt 345,40 € mehr. Achtung: Es gibt nicht immer einen Rangwechsel. Hat ein Produkt sowohl den höheren absoluten als auch den höheren relativen db, führen beide Wege zum selben Ergebnis.

:::merke Merke
Absoluter db: Was bringt **ein Stück**? Gilt, wenn kein Engpass besteht (z. B. Zusatzauftrag, Produkt streichen).
Relativer db: Was bringt **eine Minute Engpasszeit**? Gilt, wenn ein Engpass besteht.
:::

## 6.7 Gründe gegen das optimale Programm {#k6-7}

Das rechnerisch optimale Programm ist nicht automatisch die beste Entscheidung. Im Abitur sollst du es kritisch beurteilen:

- **Kundenbeziehungen:** 43 Hoodie-Kunden gehen im Dezember leer aus. Verärgerte Kunden kommen vielleicht nicht wieder, gerade im Weihnachtsgeschäft.
- **Verbundeffekte:** Wer einen Hoodie mit Vereinslogo bestellt, kauft oft auch Caps. Fehlt ein Produkt, fehlt auch der Umsatz mit dem anderen.
- **Verträge und Zusagen:** Fest zugesagte Aufträge müssen geliefert werden (Pflichtmengen).
- **Engpass beseitigen statt verwalten:** Ist der Engpass nur vorübergehend, helfen vielleicht Überstunden (Zuschlag erhöht kv) oder eine Aushilfe. Ist er dauerhaft, lohnt sich eine Investition, etwa die zweite Stickmaschine.
- **Unsichere Daten:** Absatzmengen sind Prognosen. Ändern sich Preise oder Zeiten, ändert sich die Rangfolge.
- **Zukunft:** Ein Produkt mit niedrigem relativen db kann für die Zukunft wichtig sein (Kapitel 7).

## 6.8 Übungen zu Kapitel 6 {#k6-8}

:::uebung Übung 6.1
Im Januar ist die Stickmaschine wegen einer Reparatur nur 3.000 min verfügbar. Ermittle das optimale Programm für Hoodie Stick und Cap Stick im Schema und berechne das Betriebsergebnis von DRUCKREIF.
:::

:::uebung Übung 6.2
Sophie meldet: „Der DTF-Drucker läuft diesen Monat nur 60 Stunden.“ Prüfe, ob ein Engpass vorliegt (T-Shirt Print 600 Stück à 4 min, Hoodie Print 300 Stück à 8 min), ermittle das optimale Programm und das Betriebsergebnis.
:::

:::uebung Übung 6.3
Der Druckkopf des DTF-Druckers ist defekt, es stehen nur 3.500 min zur Verfügung. Vergleiche die Planung nach dem absoluten db mit der Planung nach dem relativen db. Wie hoch ist der Unterschied im DB?
:::

# 7 Produktprogramm beurteilen {#k7}
@station Station 7 · Wohin mit dem Sortiment?

:::einstieg
Lina hat eine Upcycling-Jacke entworfen. Die Caps boomen, die Vereinsshirts stagnieren. Jana fragt: „Welche Produkte haben Zukunft und wo stecken wir unser Geld hinein?“
:::

Die Deckungsbeitragsrechnung zeigt, womit DRUCKREIF **heute** Geld verdient. Ob ein Produkt auch **morgen** noch trägt, zeigen der Produktlebenszyklus und die Portfolio-Matrix.

## 7.1 Der Produktlebenszyklus {#k7-1}

Ein Produkt durchläuft typischerweise fünf Phasen. Umsatz und Gewinn verändern sich dabei:

| Phase | Umsatz | Deckungsbeitrag/Gewinn | typische Strategie | DRUCKREIF |
|---|---|---|---|---|
| Einführung | gering, langsam steigend | meist Verlust (hohe Kosten für Entwicklung und Werbung) | bekannt machen, Werbung | Upcycling-Jacke (geplant) |
| Wachstum | stark steigend | Gewinnschwelle wird überschritten | Kapazität ausbauen, Marke stärken | Cap Stick |
| Reife | hoch, wächst langsamer | höchster Gewinn | Position halten, Varianten anbieten | T-Shirt Print |
| Sättigung | stagniert | sinkend (Preisdruck) | Kosten senken, Produkt auffrischen (Relaunch) | Vereinsshirt |
| Rückgang | sinkt | gering oder negativ | auslaufen lassen oder ersetzen | (derzeit keines) |

![Produktlebenszyklus mit den Produkten von DRUCKREIF](img/lebenszyklus)

:::merke Merke
Ein ausgewogenes Sortiment hat Produkte in verschiedenen Phasen: Reife Produkte verdienen das Geld, das neue Produkte in der Einführung brauchen.
:::

## 7.2 Die Portfolio-Matrix {#k7-2}

Die Portfolio-Matrix (nach der Boston Consulting Group) ordnet Produkte nach zwei Merkmalen: **Marktwachstum** (Zukunftschancen) und **relativer Marktanteil** (Stärke im Vergleich zum größten Konkurrenten).

| Feld | Marktwachstum | Marktanteil | Bedeutung | Normstrategie |
|---|---|---|---|---|
| Fragezeichen | hoch | niedrig | unsicher, braucht Geld | investieren oder aufgeben |
| Stern | hoch | hoch | Hoffnungsträger | investieren, ausbauen |
| Cash-Cow | niedrig | hoch | bringt sicheres Geld | Geld abschöpfen, wenig investieren |
| Armer Hund | niedrig | niedrig | kaum Zukunft | aufgeben oder auslaufen lassen |

![Portfolio-Matrix von DRUCKREIF (qualitative Einordnung)](img/portfolio)

Die Einordnung bei DRUCKREIF: Die **Upcycling-Jacke** ist ein Fragezeichen: Der Markt für nachhaltige Mode wächst, DRUCKREIF ist dort aber noch nicht vertreten. Die **Cap Stick** ist im Trend und wächst: ein Stern. Das **T-Shirt Print** bringt mit 9.000 € den höchsten DB, der Markt wächst kaum: eine Cash-Cow. Auch das **Vereinsshirt** ist eine Cash-Cow mit festem Absatz durch den Rahmenvertrag, allerdings mit wenig Marge.

## 7.3 Verbindung zur Deckungsbeitragsrechnung {#k7-3}

Erst die Kombination ergibt ein vollständiges Bild:

- **Cap Stick:** Stern im Portfolio **und** Rang 1 beim Engpass Stickmaschine (höchster relativer db). Weil die Stickmaschine schon im Normalmonat zu 83,3 % ausgelastet ist, spricht viel für die zweite Stickmaschine. Das ist Janas Kreditantrag.
- **T-Shirt Print:** Cash-Cow mit dem höchsten DB. Es finanziert neue Produkte wie die Upcycling-Jacke.
- **Vereinsshirt:** geringer db (4,20 €), niedrigster relativer db im Siebdruck, aber sicherer Absatz und Pflichtmenge. Nicht streichen, aber den Preis nachverhandeln.
- **Upcycling-Jacke:** In der Einführung zählt die Gewinnschwelle (Kapitel 3): Ab welcher Menge deckt die Jacke ihre zusätzlichen Fixkosten?

:::fehler Typischer Fehler
Nur mit dem aktuellen DB argumentieren („Das Vereinsshirt bringt am wenigsten, also weg damit“) oder nur mit dem Portfolio („Stern, also ausbauen“). Eine gute Beurteilung verbindet beide Sichtweisen und belegt sie mit Zahlen.
:::

## 7.4 Eine Empfehlung schreiben {#k7-4}

So baust du eine begründete Empfehlung auf (Operator „beurteilen“ oder „Stellung nehmen“):

1. **Befund:** Was zeigen die Zahlen? (db, DB, relativer db, Auslastung)
2. **Einordnung:** In welcher Phase und in welchem Feld steht das Produkt?
3. **Empfehlung:** Was soll DRUCKREIF tun? Eindeutig formulieren.
4. **Abwägung:** Welche Risiken und qualitativen Gesichtspunkte sprechen dagegen oder müssen beachtet werden?

:::beispiel Beispiel: Empfehlung zur Cap Stick
Die Cap Stick erzielt einen db von 18,70 € und mit 2,3375 €/min den höchsten relativen db an der Stickmaschine. Die Maschine ist im Normalmonat zu 83,3 % ausgelastet, im Dezember reichte sie nicht aus. Die Cap befindet sich in der Wachstumsphase und ist im Portfolio ein Stern. Ich empfehle, die Kapazität für Caps auszubauen, etwa mit der zweiten Stickmaschine. Zu beachten ist, dass Trends schnell vorbeigehen können und eine weitere Leasingrate die Fixkosten sprungfix erhöht.
:::

## 7.5 Übungen zu Kapitel 7 {#k7-5}

:::uebung Übung 7.1
Beschreibe die Phasen des Produktlebenszyklus und ordne die Produkte von DRUCKREIF begründet zu.
:::

:::uebung Übung 7.2
Die Upcycling-Jacke ist ein Fragezeichen. Erläutere, welche Strategien für ein Fragezeichen infrage kommen und welche Zahlen Jana vor der Entscheidung kennen sollte.
:::

:::uebung Übung 7.3
Lina sagt: „Die Vereinsshirts sind ein armer Hund, die streichen wir.“ Nimm Stellung, verbinde dabei Portfolio und Deckungsbeitragsrechnung.
:::

# 8 Abitur-Training {#k8}
@station Station 8 · Das Bankgespräch

:::einstieg
Heute ist das Bankgespräch. Die Beraterin prüft mit Fällen anderer Firmen, ob DRUCKREIF wirklich rechnen kann. Jana verlässt sich auf dich.
:::

## 8.1 Entscheidungsregeln auf einen Blick {#k8-1}

| Situation | Regel |
|---|---|
| Ab welcher Menge Gewinn? | Gewinnschwelle x = Kf : db, **aufrunden** |
| Gewinn bei einer Menge | G(x) = db · x − Kf |
| Zusatzauftrag, freie Kapazität | annehmen, wenn p > kv (db > 0) |
| Zusatzauftrag, keine freie Kapazität | annehmen, wenn p > kv + entgangener DB je Stück |
| Kurzfristige Preisuntergrenze | kv |
| Langfristige Preisuntergrenze | k (Selbstkosten) |
| Produkt streichen? | nicht streichen, solange db > 0 und die Fixkosten bleiben |
| Kein Engpass | alle Produkte mit db > 0 in voller Absatzmenge |
| Engpass | Pflichtmengen zuerst, dann Rangfolge nach **relativem db**, Rest **abrunden** |
| Gewinnmaximum (lineare Kosten) | an der Kapazitätsgrenze bzw. bei der maximalen Absatzmenge |

## 8.2 Schritt für Schritt {#k8-2}

1. **Lesen und markieren:** Was ist gegeben (p, kv, Kf, Zeiten, Kapazität, Absatz, Pflichtmengen)? Was ist gefragt?
2. **Situation erkennen:** Gewinnschwelle, Zusatzauftrag, Streichen oder Engpass? Nutze die Tabelle in 8.1.
3. **Einheiten angleichen:** Stunden in Minuten, Monat oder Jahr?
4. **Rechnen im Schema:** db zuerst, dann je nach Situation weiter. Jeden Schritt hinschreiben.
5. **Runden prüfen:** Gewinnschwelle auf, Engpassmenge ab.
6. **Ergebnis formulieren:** Ein Antwortsatz mit Einheit.
7. **Beurteilen:** Bei „beurteilen“ und „Stellung nehmen“ immer qualitative Gesichtspunkte ergänzen und zu einem eindeutigen Urteil kommen.

## 8.3 Operatoren {#k8-3}

| Operator | Was du tun musst |
|---|---|
| nennen | Begriffe oder Gesichtspunkte ohne Erklärung aufzählen |
| beschreiben | Sachverhalte mit eigenen Worten geordnet wiedergeben |
| berechnen, ermitteln | Rechenweg nachvollziehbar darstellen, Ergebnis mit Einheit |
| erklären | Ursache und Wirkung verständlich machen (warum?) |
| erläutern | erklären und mit Beispielen oder Zahlen veranschaulichen |
| darstellen | Zusammenhänge strukturiert aufzeigen, auch als Schema oder Grafik |
| vergleichen | Gemeinsamkeiten und Unterschiede kriteriengeleitet herausarbeiten |
| analysieren | Material oder Zahlen gezielt untersuchen und auswerten |
| beurteilen | Aussage an Kriterien prüfen und zu einem begründeten Urteil kommen |
| Stellung nehmen, bewerten | wie beurteilen, zusätzlich mit eigener, begründeter Wertung |
| entwickeln | einen eigenen Vorschlag oder eine Lösung erarbeiten und begründen |

## 8.4 Checkliste: typische Fehler {#k8-4}

| Fehler | Richtig |
|---|---|
| Gewinnschwelle abgerundet | immer aufrunden |
| Engpassmenge aufgerundet | immer abrunden |
| Umsatz mit Gewinn verwechselt | Betriebsergebnis = Summe DB − Kf |
| Zusatzauftrag mit Selbstkosten k verglichen | bei freier Kapazität mit kv vergleichen |
| Produkt mit negativem Vollkostenergebnis gestrichen | auf den DB schauen, Fixkosten bleiben |
| Rangfolge nach absolutem db trotz Engpass | relativer db = db : Engpasszeit |
| Engpass nicht geprüft | zuerst Kapazitätsbedarf mit Kapazität vergleichen |
| Stunden und Minuten gemischt | alles in dieselbe Einheit umrechnen |
| Pflichtmenge vergessen oder zuletzt eingeplant | Pflichtmenge vor der Rangfolge |
| Fixkosten auf Produkte verteilt | Kf als Block am Ende abziehen |
| Kf bei Änderungen in den db eingerechnet | db = p − kv, Kf beeinflusst nur die Gewinnschwelle |
| nur gerechnet, nicht beurteilt | qualitative Gesichtspunkte und eindeutiges Urteil |

## 8.5 Abiturnahe Übung: Holzwerk Weiland GmbH {#k8-5}

:::uebung Übung 8.1
Die Holzwerk Weiland GmbH stellt drei Produkte auf einer CNC-Fräse her. Die Fräse steht im Monat 250 Stunden zur Verfügung. Die Fixkosten betragen 25.000 € je Monat. Mit einem Möbelhaus besteht ein Liefervertrag über mindestens 100 Tische im Monat.

| Produkt | p (€) | kv (€) | Fräszeit (min/Stück) | Absatz (Stück/Monat) |
|---|--:|--:|--:|--:|
| Regal | 120 | 70 | 20 | 400 |
| Tisch | 260 | 170 | 45 | 200 |
| Hocker | 45 | 21 | 8 | 600 |

a) Prüfe, ob die Fräse ein Engpass ist.
b) Ermittle das optimale Produktionsprogramm im Schema.
c) Berechne das Betriebsergebnis.
d) Ein Mitarbeiter schlägt vor, nach dem höchsten db zu fertigen (Tische zuerst, ebenfalls unter Beachtung des Liefervertrags). Berechne das Betriebsergebnis und erkläre den Unterschied zu c).
e) Berechne, was der Liefervertrag das Unternehmen in diesem Monat kostet, und beurteile, ob der Vertrag beibehalten werden sollte.
:::

# Anhang A: Formeln auf einen Blick {#formeln}

Im Abitur gibt es keine Formelsammlung. Diese Seite musst du auswendig können.

| Thema | Formel |
|---|---|
| variable Kosten | Kv = kv · x |
| Kostenfunktion (linear) | K(x) = Kf + kv · x |
| fixe Kosten je Stück | kf = Kf : x |
| Stückkosten (Selbstkosten) | k = K(x) : x = kf + kv |
| Grenzkosten (linear) | K(x + 1) − K(x) = kv |
| kv aus zwei Werten | kv = (K₂ − K₁) : (x₂ − x₁) |
| Kf aus zwei Werten | Kf = K₁ − kv · x₁ |
| Erlös | E(x) = p · x |
| Stückdeckungsbeitrag | db = p − kv |
| Deckungsbeitrag gesamt | DB = db · x = E(x) − Kv |
| Betriebsergebnis | Summe DB − Kf |
| Gewinnfunktion | G(x) = E(x) − K(x) = db · x − Kf |
| Gewinnschwelle | x = Kf : db (aufrunden) |
| Menge für ein Gewinnziel | x = (Kf + Gewinnziel) : db (aufrunden) |
| Break-even-Umsatz | Gewinnschwelle · p |
| Beschäftigungsgrad | genutzte Kapazität : verfügbare Kapazität · 100 % |
| Kurzfristige Preisuntergrenze | kv |
| Langfristige Preisuntergrenze | k = kv + kf |
| PUG bei Verdrängung | kv + entgangener DB : Menge des Zusatzauftrags |
| Kapazitätsbedarf | Summe (Zeit je Stück · Absatzmenge) |
| relativer Deckungsbeitrag | db : Zeit je Stück im Engpass |
| Menge im Engpass | Restkapazität : Zeit je Stück (abrunden) |

# Anhang B: Glossar {#glossar}

| Begriff | Erklärung |
|---|---|
| Beschäftigungsgrad | Anteil der genutzten an der verfügbaren Kapazität in Prozent |
| Betriebsergebnis | Summe der Deckungsbeiträge minus Fixkosten; Gewinn oder Verlust des Betriebs |
| Break-even-Point | siehe Gewinnschwelle |
| Deckungsbeitrag (DB) | Umsatz minus variable Kosten eines Produkts; Beitrag zur Deckung der Fixkosten |
| Stückdeckungsbeitrag (db) | Preis minus variable Stückkosten: db = p − kv |
| relativer Deckungsbeitrag | db je Einheit des Engpasses (z. B. € je Minute) |
| Engpass | Kapazität, die nicht ausreicht, um alle Absatzmengen herzustellen |
| Fixe Kosten (Kf) | Kosten, die unabhängig von der Menge anfallen |
| Fixkostendegression | Sinken der fixen Kosten je Stück bei steigender Menge |
| Gewinnschwelle | Menge, bei der Erlös und Kosten gleich sind (G = 0); auch Nutzenschwelle |
| Grenzkosten | Kosten eines zusätzlichen Stücks; bei linearem Verlauf gleich kv |
| Kapazität | Leistungsvermögen einer Maschine in einem Zeitraum (hier Minuten je Monat) |
| Mischkosten | Kosten mit fixem und variablem Anteil (z. B. Strom) |
| Pflichtmenge | vertraglich zugesagte Mindestmenge; wird vor der Rangfolge eingeplant |
| Portfolio-Matrix | Einordnung von Produkten nach Marktwachstum und relativem Marktanteil |
| Preisuntergrenze (PUG) | niedrigster akzeptabler Preis; kurzfristig kv, langfristig k |
| Produktlebenszyklus | Phasen eines Produkts von der Einführung bis zum Rückgang |
| Selbstkosten (k) | Gesamtkosten je Stück einschließlich anteiliger Fixkosten |
| Sprungfixe Kosten | Fixkosten, die ab einer bestimmten Menge auf ein höheres Niveau springen |
| Variable Kosten (Kv) | Kosten, die mit der Menge steigen |
| Verdrängung | Ein Zusatzauftrag nimmt Kapazität, die sonst für andere Aufträge genutzt würde |
| Vollkostenergebnis | Ergebnis eines Produkts nach Verteilung der Fixkosten; ungeeignet für kurzfristige Entscheidungen |
| Zusatzauftrag | Auftrag, der zum normalen Geschäft hinzukommt, oft zu einem Sonderpreis |

# Anhang C: Lösungen {#loesungen}

## Lösungen zu Kapitel 0 {#l0}

**0.1** a) variabel, b) fix, c) variabel, d) fix (festes Monatsgehalt), e) Mischkosten (Grundpreis fix, Verbrauch variabel), f) fix.

**0.2** kv = 5,00 + 1,00 + 0,30 = 6,30 €. Kv = 6,30 € · 250 = 1.575 €.

**0.3** Die Aussage stimmt nicht. Nur die variablen Kosten halbieren sich (von 17.860 € auf 8.930 €). Die Fixkosten von 26.900 € bleiben. Die Gesamtkosten sinken von 44.760 € nur auf 35.830 € und nicht auf die Hälfte (22.380 €).

## Lösungen zu Kapitel 1 {#l1}

**1.1** K(250) = 2.400 + 6,50 · 250 = 4.025 €. kf = 2.400 : 250 = 9,60 €. k = 4.025 : 250 = 16,10 € (= 9,60 + 6,50).

**1.2** kv = (8.650 − 6.250) : (900 − 500) = 2.400 : 400 = 6,00 €. Kf = 6.250 − 6,00 · 500 = 3.250 €. K(x) = 3.250 + 6 · x. Probe: K(900) = 3.250 + 5.400 = 8.650 € ✓

**1.3** Lina rechnet mit den Selbstkosten, in denen anteilige Fixkosten stecken. Die Fixkosten steigen durch 100 zusätzliche Caps aber nicht. Die Mehrkosten sind die Grenzkosten: 100 · 6,30 € = 630 € (und nicht 1.862 €).

## Lösungen zu Kapitel 2 {#l2}

**2.1** db = 25,00 − 6,30 = 18,70 €. DB = 18,70 · 250 = 4.675 €. Anteil an der Summe der DB: 4.675 : 36.740 = 12,72 %.

**2.2** db = 42,00 − 17,50 = 24,50 €. DB = 24,50 · 300 = 7.350 €. Summe DB = 36.740 − 8.250 + 7.350 = 35.840 €. Betriebsergebnis = 35.840 − 26.900 = 8.940 € (900 € weniger als vorher).

**2.3** 54.600 € sind der Umsatz, also Preis mal Menge aller Produkte. Davon gehen zuerst die variablen Kosten (17.860 €) ab, es bleibt ein Deckungsbeitrag von 36.740 €. Erst nach Abzug der Fixkosten (26.900 €) bleibt das Betriebsergebnis von 9.840 €.

## Lösungen zu Kapitel 3 {#l3}

**3.1** db = 16,00 − 6,50 = 9,50 €. Gewinnschwelle = 2.400 : 9,50 = 252,6 → 253 Stück. G(300) = 9,50 · 300 − 2.400 = 450 €.

**3.2** x = (2.400 + 1.500) : 11,50 = 339,1 → 340 Stück. Probe: G(340) = 1.510 €, G(339) = 1.498,50 € (zu wenig).

**3.3** Die Kostengerade wird parallel nach oben verschoben und beginnt bei 3.000 € statt bei 2.400 €. Die Steigung (kv = 6,50 €) bleibt gleich. Der Schnittpunkt mit der Erlösgeraden wandert nach rechts: neue Gewinnschwelle 3.000 : 11,50 = 260,9 → 261 Stück.

## Lösungen zu Kapitel 4 {#l4}

**4.1** Kapazität: 200 · 1,5 = 300 min, frei sind 6.000 min. db = 5,00 − 2,80 = 2,20 € > 0 → annehmen. Zusatz-DB = 2,20 · 200 = 440 €. Qualitativ z. B.: Werbung bei Eltern (Folgeaufträge) oder Gefahr für das Preisgefüge, wenn Kunden im Onlineshop 12,00 € zahlen.

**4.2** Kapazität: 300 · 2 = 600 min, frei. db = 5,00 − 5,30 = −0,30 € < 0 → rechnerisch ablehnen, der Auftrag würde den DB um 90 € senken. Lina möchte zusagen, weil der TSV ein treuer Kunde mit Rahmenvertrag ist, weil das Turnier Werbung für DRUCKREIF bringt und weil der Verein auch andere Produkte kauft. Möglicher Kompromiss: Preis mindestens auf kv (5,30 €) nachverhandeln.

**4.3** Kapazität: 100 · 8 = 800 min, frei sind 1.000 min. db = 12,00 − 6,30 = 5,70 € > 0 → annehmen, Zusatz-DB = 570 €. Jana tappt in die Vollkosten-Falle: Die Fixkosten in den 18,62 € fallen ohnehin an. Allerdings darf der Preis von 12,00 € kein Dauerpreis werden (langfristige PUG = k), und Stammkunden im Onlineshop zahlen 25,00 €.

## Lösungen zu Kapitel 5 {#l5}

**5.1** Es fallen 200 Vereinsshirts weg: 200 · 4,20 € = 840 € DB. Betriebsergebnis = 9.840 − 840 = 9.000 €.

**5.2** db = 9,50 − 9,80 = −0,30 €. Bei 400 Stück: DB = −120 €, bei 200 Stück: −60 €. Jetzt verschlechtert jedes Vereinsshirt das Ergebnis. DRUCKREIF sollte mit dem TSV einen höheren Preis (mindestens 9,80 €) verhandeln. Gelingt das nicht, nur die Pflichtmenge liefern und den Rahmenvertrag zum nächsten Termin prüfen. Qualitativ ist die Kundenbeziehung zum TSV abzuwägen.

**5.3** Gegen das Streichen z. B.: Kundenbindung, Verbundeffekte mit anderen Produkten, Verträge bzw. Pflichtmengen, Image, Auslastung der Maschinen. Dafür trotz positivem DB z. B.: Das Produkt belegt Engpass-Kapazität, die ein Produkt mit höherem relativen db besser nutzen würde, oder durch das Streichen fallen Fixkosten weg.

## Lösungen zu Kapitel 6 {#l6}

**6.1** Bedarf 5.000 min > 3.000 min → Engpass.

| | Hoodie Stick | Cap Stick |
|---|--:|--:|
| p (€) | 55,00 | 25,00 |
| − kv (€) | 16,50 | 6,30 |
| = db (€) | 38,50 | 18,70 |
| Zeit je Stück (min) | 20 | 8 |
| relativer db (€/min) | 1,925 | 2,3375 |
| Rang | 2 | 1 |
| Menge (Stück) | 50 | 250 |
| beanspruchte Zeit (min) | 1.000 | 2.000 |
| Restkapazität (min) | 0 | 1.000 |
| DB (€) | 1.925,00 | 4.675,00 |

Summe DB Stickmaschine 6.600 €. Betriebsergebnis = 26.290 + 6.600 − 26.900 = 5.990 €.

**6.2** 60 h = 3.600 min. Bedarf: 600 · 4 + 300 · 8 = 4.800 min > 3.600 min → Engpass. Relativer db: T-Shirt 15,00 : 4 = 3,75 €/min (Rang 1), Hoodie 27,50 : 8 = 3,4375 €/min (Rang 2). T-Shirt: 600 Stück (2.400 min), Rest 1.200 min. Hoodie: 1.200 : 8 = 150 Stück (1.200 min), Rest 0. DB = 9.000 + 4.125 = 13.125 €. DB der übrigen Produkte: 36.740 − 9.000 − 8.250 = 19.490 €. Betriebsergebnis = 19.490 + 13.125 − 26.900 = 5.715 €.

**6.3** Nach absolutem db: Hoodie 300 Stück (2.400 min), Rest 1.100 min → 1.100 : 4 = 275 T-Shirts. DB = 8.250 + 4.125 = 12.375 €. Nach relativem db: T-Shirt 600 Stück (2.400 min), Rest 1.100 min → 1.100 : 8 = 137,5 → 137 Hoodies (1.096 min, Rest 4 min). DB = 9.000 + 3.767,50 = 12.767,50 €. Der relative db bringt 392,50 € mehr.

## Lösungen zu Kapitel 7 {#l7}

**7.1** Einführung (geringer Umsatz, meist Verlust): Upcycling-Jacke. Wachstum (Umsatz steigt stark): Cap Stick, weil Caps im Trend sind. Reife (hoher Umsatz, höchster Gewinn): T-Shirt Print mit dem höchsten DB. Sättigung (Umsatz stagniert): Vereinsshirt mit festem, nicht wachsendem Absatz. Rückgang: derzeit kein Produkt.

**7.2** Für ein Fragezeichen gibt es zwei Strategien: gezielt investieren (Werbung, Ausbau), damit es zum Stern wird, oder aufgeben, wenn die Chancen gering sind. Vor der Entscheidung sollte Jana den Preis, kv und db der Jacke, die zusätzlichen Fixkosten, die Gewinnschwelle, die Maschinenzeit und die erwartete Absatzmenge kennen.

**7.3** Das Vereinsshirt ist kein armer Hund, sondern eher eine Cash-Cow: Der Absatz ist durch den Rahmenvertrag sicher, und es hat einen positiven DB von 1.680 €. Streicht DRUCKREIF es, sinkt das Betriebsergebnis auf 8.160 €. Dazu kommen Pflichtmenge und Kundenbeziehung. Richtig ist, dass der db mit 4,20 € gering ist. Empfehlung: behalten und den Preis nachverhandeln.

## Lösungen zu Kapitel 8 {#l8}

**8.1 a)** Kapazität: 250 h · 60 = 15.000 min. Bedarf: 400 · 20 + 200 · 45 + 600 · 8 = 8.000 + 9.000 + 4.800 = 21.800 min (363,33 h). 21.800 min > 15.000 min → Engpass.

**b)** Pflichtmenge zuerst: 100 Tische · 45 = 4.500 min, Rest 10.500 min.

| | Regal | Tisch | Hocker |
|---|--:|--:|--:|
| p (€) | 120,00 | 260,00 | 45,00 |
| − kv (€) | 70,00 | 170,00 | 21,00 |
| = db (€) | 50,00 | 90,00 | 24,00 |
| Zeit je Stück (min) | 20 | 45 | 8 |
| relativer db (€/min) | 2,50 | 2,00 | 3,00 |
| Rang | 2 | 3 | 1 |
| Menge (Stück) | 285 | 100 (Pflicht) | 600 |
| beanspruchte Zeit (min) | 5.700 | 4.500 | 4.800 |
| Restkapazität (min) | 0 | 10.500 | 5.700 |
| DB (€) | 14.250 | 9.000 | 14.400 |

Rechenweg: nach der Pflichtmenge Rang 1 Hocker: 600 · 8 = 4.800 min, Rest 5.700 min. Rang 2 Regal: 5.700 : 20 = 285 Stück, Rest 0. Rang 3 Tisch: keine weitere Zeit frei.

**c)** Summe DB = 14.250 + 9.000 + 14.400 = 37.650 €. Betriebsergebnis = 37.650 − 25.000 = 12.650 €.

**d)** Nach absolutem db: Tische 200 Stück (9.000 min), Rest 6.000 min. Regale: 6.000 : 20 = 300 Stück, Rest 0. Hocker: 0. Summe DB = 18.000 + 15.000 = 33.000 €, Betriebsergebnis 8.000 €. Das sind 4.650 € weniger. Der Tisch hat zwar den höchsten db je Stück, braucht aber so viel Fräszeit, dass er je Minute am wenigsten bringt (2,00 €/min). Bei einem Engpass zählt der relative db.

**e)** Ohne Liefervertrag: Hocker 600 (4.800 min), Regal 400 (8.000 min), Rest 2.200 min → 2.200 : 45 = 48,9 → 48 Tische (2.160 min, Rest 40 min). Summe DB = 14.400 + 20.000 + 4.320 = 38.720 €, Betriebsergebnis 13.720 €. Der Vertrag kostet in diesem Monat 13.720 − 12.650 = 1.070 €. Beurteilung: Der Vertrag sichert einen festen Abnehmer, Planbarkeit und eine langfristige Kundenbeziehung, das kann die 1.070 € rechtfertigen. Ist der Engpass dauerhaft, sollte das Unternehmen den Preis für die Tische nachverhandeln oder die Kapazität der Fräse erhöhen.
