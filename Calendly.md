# Terminbuchung mit Calendly

Ein Knopf „Gespräch buchen“, der auf deinen Online-Kalender führt. Die
Leute suchen sich einen freien Termin aus, du bekommst eine Mail – fertig.
Diese Anleitung zeigt, wie du Calendly so einrichtest, dass es zu deiner
Seite passt und du beim Datenschutz auf der sicheren Seite bleibst.

Zeitaufwand: etwa eine Stunde, alles kostenlos.

*Stand: November 2026.* Die Screenshots zeigen die Calendly-Oberfläche
von diesem Zeitpunkt. Calendly baut sie gelegentlich um – wenn ein Knopf
anders heißt oder woanders sitzt, gilt der Sinn des Schritts, nicht die
genaue Beschriftung. Die rechtlichen Angaben (DPF-Status, DPA) bitte
einmal im Jahr neu prüfen.

---

## 1. Das Prinzip: verlinken, nicht einbetten

Calendly bietet an, den Kalender direkt in deine Seite einzubauen
(„Embed“). **Mach das nicht.** Sobald der Kalender auf deiner Seite liegt,
lädt dein Browser beim Öffnen der Seite Programmcode von Calendly, und das
braucht nach § 25 TDDDG eine Einwilligung – also einen Cookie-Banner.

Stattdessen ist der Knopf ein ganz normaler **Link** auf deine
Calendly-Seite (`https://calendly.com/dein-name/20min`). Solange niemand
klickt, passiert nichts. Wer klickt, ist danach bei Calendly, und dort
gelten Calendlys eigene Regeln. Deine Seite bleibt cookie-frei.

Das ist der einzige Grund, warum der Starter keinen Cookie-Banner braucht.
Halte es so.

## 2. Calendly-Konto einrichten

Konto anlegen unter https://calendly.com/signup. Der kostenlose Plan reicht.
Dann der Reihe nach:

### 2.1 Den Termin-Typ anlegen

Calendly legt automatisch ein „30 Minute Meeting“ an. Klick rechts in der
Zeile auf die drei Punkte → *Edit*:

![Drei-Punkte-Menü rechts am Termin-Typ, Eintrag „Edit“](docs/calendly/01-menue-edit.png)

Rechts öffnet sich die Bearbeitung. Ändere:

| Feld               | Empfehlung                                           |
| ------------------ | ---------------------------------------------------- |
| Name               | „Kennenlerngespräch“ (das sehen die Leute)           |
| Dauer              | so wie auf deiner Angebotsseite – 20 oder 30 Minuten |
| URL (am Ende)      | kurz und klar, z. B. `20min` oder `kennenlernen`     |
| Verfügbarkeit      | nur die Zeiten, in denen du wirklich erreichbar bist |

![Bearbeitung rechts: Duration 20 min, Location, Availability](docs/calendly/02-dauer-ort.png)

Unten rechts immer mit *Save changes* speichern.

### 2.2 Wie das Gespräch stattfindet: Telefon oder Zoom

Unter *Location* legst du fest, wo das Gespräch stattfindet. Zwei
Möglichkeiten sind unproblematisch:

- **Telefon** (Calendly: *Phone call* → *Invitee should call me* oder
  *I will call my invitee*). Am einfachsten und datensparsamsten: Es ist
  niemand außer dir und Calendly beteiligt.
- **Zoom.** Zoom kannst du in Calendly verbinden; die Leute brauchen kein
  Zoom-Konto, nur den Link aus der Bestätigungsmail.

Zoom verbindest du links im Menü unter **Automations → Integrations &
apps**: Zoom-Kachel anklicken → *Connect* → mit deinem Zoom-Konto
anmelden (ein kostenloses reicht). Danach steht auf der Kachel
„Connected“:

![Automations → Integrations & apps: Zoom-Kachel mit grünem „Connected“](docs/calendly/02a-zoom-verbinden.png)

Du kannst beides anbieten – dann wählen die Leute selbst beim Buchen. Im
Abschnitt *Invitee form* siehst du die beiden Optionen untereinander:

![Invitee form: Name und E-Mail, „Allow invitees to add guests“ aus, darunter Location options Zoom und Phone call](docs/calendly/03-formular-ort.png)

Zwei Dinge in diesem Abschnitt noch prüfen:

- **Invitee details:** „Name, Email“ – mehr nicht.
- **Allow invitees to add guests:** aus (grauer Schalter wie im Bild).
  Sonst können Buchende E-Mail-Adressen Dritter eintragen, die dann ohne
  deren Wissen bei Calendly landen. Für ein Kennenlerngespräch braucht das
  niemand.

**Notetaker ausschalten.** Sobald du Zoom als Ort wählst, hängt Calendly
automatisch seinen KI-Protokollanten an – im Termin steht dann
„Zoom (Notetaker: On)“:

![Location-Abschnitt: „Zoom (Notetaker: On)“ und „Phone call“](docs/calendly/02b-ort-notetaker.png)

Der Notetaker ist ein Bot, der sich ins Gespräch einwählt, aufzeichnet
und transkribiert – mit allem, was die Person dir erzählt, auf Calendlys
Servern in den USA. Für ein Gespräch, in dem es um Gesundheit und
Persönliches geht, ist das ein Nein. Am Termin selbst gibt es keinen
Schalter dafür; du schaltest ihn zentral ab: links im Hauptmenü auf
**Notetaker**, dann oben rechts auf das **Zahnrad**:

![Notetaker-Seite: „Review recording for your meetings here“, oben rechts das Zahnrad für die Einstellungen](docs/calendly/02c-notetaker-seite.png)

Hinter dem Zahnrad öffnet sich *Notetaker → Settings*:

![Notetaker-Einstellungen: oben der Kasten „Notetaker enabled“ mit Schalter, darunter „Notetaker should join: all meetings“, unten „Delete Calendly Notetaker data“ und „Save changes“](docs/calendly/02c2-notetaker-einstellungen.png)

Ganz oben steht ein farbiger Kasten **„Notetaker enabled“** mit einem
Schalter rechts – im Bild noch an (blau). Den auf **Aus** stellen und
unten rechts *Save changes*. (Darunter gibt es
noch „Notetaker should join: all meetings“ – das allein auf „keine“ zu
stellen reicht nicht; der Hauptschalter muss aus.) Falls schon ein
Gespräch aufgezeichnet wurde, unten links **„Delete Calendly Notetaker
data“** anklicken.

Ausgeschaltet sieht die Seite so aus – der Kasten heißt jetzt „Re-enable
your Notetaker“ und der Schalter ist grau:

![Notetaker-Einstellungen nach dem Ausschalten: „Re-enable your Notetaker“ mit grauem Schalter](docs/calendly/02c3-notetaker-aus.png)

Danach zurück zum Termin: Bei *Location* muss nur noch „Zoom“ stehen,
ohne Klammerzusatz – so soll es aussehen:

![Location-Abschnitt nach dem Abschalten: nur „Zoom“ und „Phone call“, kein „Notetaker: On“ mehr](docs/calendly/02d-ort-ohne-notetaker.png)

Die Datenschutzerklärung unten sagt „wird nicht aufgezeichnet“ – das muss
stimmen.

**Nicht Google Meet**, wenn du ein privates Google-Konto hast. Für private
Konten gibt es von Google keinen Auftragsverarbeitungsvertrag (dazu
gleich mehr), und deine Kundendaten würden in deinem privaten Kalender
landen. Google Meet geht nur mit einem bezahlten Google-Workspace-Konto.

### 2.3 Keinen privaten Google-Kalender verbinden

Calendly fragt beim Einrichten, ob es deinen Kalender verbinden darf,
damit es keine Doppelbuchungen gibt. Mit einem **privaten** Google-Konto:
**Nein.** Grund wie oben – deine Kundendaten dürfen nicht ohne Vertrag bei
Google liegen.

Calendly verwaltet deine Verfügbarkeit dann selbst (die Zeiten aus 2.1).
Du musst nur selbst darauf achten, in diesen Zeiten nichts anderes zu
planen. Prüfen: *Settings → Calendar connections* muss leer sein.

### 2.4 Keine Gesundheitsfragen im Formular

Calendly fragt beim Buchen standardmäßig: „Please share anything that will
help prepare for our meeting.“ Wer so ein Feld sieht, schreibt rein, was
ihn bedrückt – Beschwerden, Diagnosen, Medikamente. Das sind
Gesundheitsdaten (Art. 9 DSGVO), die dann bei einem US-Anbieter liegen.

Entweder das Feld löschen (Papierkorb rechts neben *Question 1*) oder so
umbenennen, dass klar ist, was reingehört – und *Required* aus lassen:

![Invitee questions: Frage „Wie hast du von mir erfahren? (Bitte keine Angaben zu deiner Gesundheit – die besprechen wir im Gespräch.)“, Required nicht angehakt](docs/calendly/04-fragen.png)

Am Ende fragt Calendly nur: Name, E-Mail, bei Telefon die Nummer. Mehr
brauchst du für ein Kennenlerngespräch nicht.

### 2.5 Den Link kopieren

Zurück in der Übersicht steht rechts am Termin-Typ *Copy link*. Ein Klick,
und der Link ist in der Zwischenablage – den brauchst du in Schritt 3:

![Termin-Typ in der Übersicht mit Knopf „Copy link“](docs/calendly/05-link-kopieren.png)

Er sieht so aus: `https://calendly.com/dein-name/20min`. Das `https://`
am Anfang muss mit – ohne läuft der Knopf später ins Leere.

### 2.6 Vertrag mit Calendly ablegen

Calendly verarbeitet die Buchungsdaten in deinem Auftrag. Dafür verlangt
Art. 28 DSGVO einen **Auftragsverarbeitungsvertrag** (englisch: DPA).
Calendly hat ihn in seine Nutzungsbedingungen eingebaut – du musst nichts
unterschreiben, er gilt automatisch, auch im kostenlosen Plan.

Trotzdem: Öffne https://calendly.com/legal/data-processing-addendum, speichere
die Seite als PDF (Drucken → „Als PDF speichern“) und leg sie in einen
Ordner „Verträge/Datenschutz“. Wenn jemals jemand fragt, kannst du ihn
zeigen. Dasselbe für Zoom, falls du Zoom nutzt: https://www.zoom.com/en/trust/legal/.

### 2.7 Einmal nachsehen: Data Privacy Framework

Calendly und Zoom sitzen in den USA. Daten dürfen dorthin, wenn das
Unternehmen beim „EU-US Data Privacy Framework“ (DPF) registriert ist.
Prüfen unter https://www.dataprivacyframework.gov/list: „Calendly“ bzw.
„Zoom“ eingeben, Status muss **Active** sein. Datum notieren, einmal im
Jahr wiederholen. Steht einer nicht mehr drauf, frag Claude oder eine
Anwältin, was zu tun ist – dann reicht die Datenschutzerklärung unten
nicht mehr.

## 3. Den Knopf auf die Seite bringen

Der Starter hat noch keinen Kalender-Knopf eingebaut. Lass ihn Claude
machen, mit genau dieser Anweisung (Claude Code oder claude.ai, siehe
README Abschnitt 5):

> Füge in `src/inhalte/allgemein.js` ein Feld `kalender` hinzu, mit
> Kommentar wie bei `instagram`: Link zu meiner Calendly-Seite, leer
> lassen wenn keiner. Mein Link: `https://calendly.com/dein-name/20min`.
> In `src/bausteine/AngebotKarte.vue` soll der Knopf „Anfragen“ bei dem
> Angebot „Kennenlerngespräch“ stattdessen „Gespräch buchen“ heißen und
> auf `allgemein.kalender` führen, in einem neuen Tab
> (`target="_blank" rel="noopener noreferrer"`). Ist `kalender` leer,
> bleibt alles wie bisher. Kein Calendly-Code einbetten, nur ein Link.

Dann im Browser prüfen: Knopf klicken, Calendly öffnet sich in einem neuen
Tab, Probetermin buchen, Bestätigungsmail kommt an. Probetermin wieder
absagen.

## 4. Datenschutzerklärung ergänzen

In `src/seiten/DatenschutzSeite.vue` steht die Markierung
`<!-- [SPÄTER] Kalender-Einbettung … -->`. Ersetze sie durch den folgenden
Block. Lies ihn vorher Satz für Satz – jeder Satz beschreibt, was du
**tatsächlich** tust. Stimmt etwas nicht (du nimmst doch Zoom-Gespräche
auf, du löschst Termine nie), ändere den Text, nicht die Wirklichkeit
verschweigen.

```html
<h2>Terminbuchung</h2>
<p>
  Für die Buchung eines Kennenlerngesprächs verlinke ich auf meine
  Buchungsseite beim Terminplanungsdienst Calendly (Calendly, LLC, USA).
  Auf dieser Webseite selbst wird kein Calendly-Code geladen und es werden
  keine Daten an Calendly übertragen. Erst wenn du dem Link folgst, bist du
  auf der Seite von Calendly, für deren Cookies Calendly selbst
  verantwortlich ist (Datenschutzhinweise: calendly.com/privacy).
</p>
<p>
  Buchst du dort einen Termin, verarbeitet Calendly in meinem Auftrag
  (Art. 28 DSGVO) deinen Namen, deine E-Mail-Adresse, den gewählten Termin,
  deine Zeitzone und – wenn du „Telefon“ wählst – deine Telefonnummer, um
  den Termin zu organisieren sowie Bestätigungen und Erinnerungen zu
  versenden. Bitte trage in ein eventuelles Nachrichtenfeld keine Angaben
  zu deiner Gesundheit ein – alles Persönliche besprechen wir im Gespräch.
</p>
<p>
  Du wählst bei der Buchung selbst, ob das Gespräch per Telefon oder per
  Zoom stattfindet. Bei Telefon rufe ich dich zum vereinbarten Zeitpunkt
  an; es ist kein weiterer Dienstleister beteiligt. Bei Zoom erhältst du
  mit der Bestätigung einen Zoom-Link; für die Teilnahme brauchst du kein
  Zoom-Konto. Zoom (Zoom Video Communications, Inc., USA) verarbeitet dann
  in meinem Auftrag deinen angezeigten Namen sowie die technischen
  Verbindungsdaten für die Dauer des Gesprächs (Datenschutzhinweise:
  zoom.com/privacy). Das Gespräch wird nicht aufgezeichnet.
</p>
<p>
  Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, da die Buchung auf deine
  Anfrage hin der Anbahnung einer möglichen Zusammenarbeit dient. Calendly
  und Zoom verarbeiten Daten auch in den USA; beide Unternehmen sind nach
  dem EU-US Data Privacy Framework zertifiziert, ergänzend gelten die
  Standardvertragsklauseln der EU-Kommission (Art. 45, 46 DSGVO). Entsteht
  aus dem Gespräch keine Zusammenarbeit, lösche ich den Termin samt deiner
  Angaben spätestens [PLATZHALTER: sechs Monate] nach dem Termin aus
  Calendly. Wenn du nicht über Calendly buchen möchtest, kannst du
  jederzeit stattdessen per E-Mail einen Termin anfragen.
</p>
```

Anpassen:

- **Nur Telefon, kein Zoom?** Den dritten Absatz auf den Telefon-Satz
  kürzen und im vierten Absatz „Calendly und Zoom“ → „Calendly“.
- **Löschfrist:** Den Platzhalter durch das ersetzen, was du wirklich
  tust. Lieber „zwölf Monate“ und eingehalten als „sechs“ und vergessen.
  Trag dir eine Erinnerung ein.
- **Datum** am Ende der Datenschutzerklärung („Stand: …“) aktualisieren.

## 5. Checkliste vor dem Hochladen

- [ ] Termin-Typ heißt so wie das Angebot auf der Seite, Dauer stimmt überein
- [ ] Ort: Telefon und/oder Zoom – kein Google Meet mit privatem Konto
- [ ] Notetaker aus, „Allow invitees to add guests“ aus
- [ ] *Calendar connections* ist leer (privates Google-Konto)
- [ ] Freitext-Frage gelöscht oder mit „keine Gesundheitsangaben“ umbenannt
- [ ] Calendly-DPA (und ggf. Zoom-DPA) als PDF abgelegt
- [ ] DPF-Liste geprüft: Calendly (und Zoom) „Active“, Datum notiert
- [ ] Knopf auf der Seite ist ein Link, kein Embed; öffnet in neuem Tab
- [ ] Datenschutzerklärung ergänzt, jeder Satz stimmt, Löschfrist eingetragen
- [ ] Probebuchung gemacht, Bestätigungsmail erhalten, Probetermin abgesagt

## 6. Was das rechtlich ist – und was nicht

Diese Anleitung ist die technische Umsetzung dessen, was DSGVO, TDDDG und
die gängige Praxis verlangen. Sie ist keine Rechtsberatung, und
„abmahnsicher“ gibt es nicht. Wer eine Heilerlaubnis hat (Heilpraktiker,
Psychotherapeutin, Ärztin), unterliegt zusätzlich der Schweigepflicht
nach § 203 StGB – dann muss jeder Dienstleister, der Klientendaten sieht,
ausdrücklich zur Verschwiegenheit verpflichtet werden, und ein
EU-Anbieter (z. B. Zeeg, Calenso, cal.com mit EU-Hosting) ist die
sauberere Wahl als Calendly. Im Zweifel den Text von einer Anwältin
gegenlesen lassen, bevor die Seite live geht.
