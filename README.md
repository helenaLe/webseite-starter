# Meine Webseite – Starter

Eine kleine, schnelle Webseite für dein Angebot: Startseite, Angebote,
Impressum, Datenschutz. Ohne Baukasten, ohne monatliche Kosten, mit Claude
als Helfer beim Anpassen.

Dieses Dokument führt dich Schritt für Schritt durch alles. Du musst nicht
programmieren können – du musst nur lesen, kopieren und ausprobieren.

---

## 1. Was du brauchst

Einmalig einrichten (alles kostenlos):

| Was                    | Wofür                                   | Link                              |
| ---------------------- | --------------------------------------- | --------------------------------- |
| GitHub-Konto           | speichert deine Dateien online          | https://github.com/signup         |
| Cloudflare-Konto       | stellt die Webseite ins Internet        | https://dash.cloudflare.com/sign-up |
| Node.js (aktuelle LTS) | lässt die Seite auf deinem Rechner laufen | https://nodejs.org/de/download (Version „LTS“ wählen – Mac: `.pkg`, Windows: `x64.msi`) |
| VS Code                | Programm zum Bearbeiten der Dateien     | https://code.visualstudio.com     |
| Git                    | überträgt Änderungen zu GitHub          | https://git-scm.com/downloads (auf dem Mac meist schon da) |

Optional: eine eigene Domain wie `deinname.com` oder `deinname.de`. Sie ist
das Einzige, was Geld kostet (rund 10 € im Jahr), siehe Schritt 7.

**Test:** Öffne ein Terminal (in VS Code: Menü *Terminal → Neues Terminal*)
und tippe:

```
node -v
```

Es muss eine Version ab `v22.12` erscheinen, z. B. `v26.13.0`. Wenn nicht:
VS Code bzw. das Terminal ganz schließen und neu öffnen. Hilft das nicht,
Node.js neu installieren.

**Nur Windows – einmalig npm freischalten:** Windows blockiert in der
PowerShell sonst den Befehl `npm`. Tippe im Terminal:

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Bei der Rückfrage mit `J` (bzw. `Y`) bestätigen. Das gilt nur für dein
Benutzerkonto und erlaubt Programme wie npm auf deinem Rechner.

## 2. Eigene Kopie anlegen

1. Öffne dieses Repository auf GitHub und klicke oben rechts auf
   **Use this template → Create a new repository**.
2. **Repository name:** z. B. `meine-webseite`. Sichtbarkeit: *Public* oder
   *Private* – beides funktioniert. **Create repository**.
3. Auf deiner neuen Seite auf **Code** klicken, die HTTPS-Adresse kopieren.
4. Im Terminal in den Ordner wechseln, in dem deine Projekte liegen sollen,
   und die Kopie herunterladen:

```
git clone https://github.com/DEIN-NAME/meine-webseite.git
cd meine-webseite
code .
```

Der letzte Befehl öffnet den Ordner in VS Code. VS Code fragt, ob du die
empfohlene Erweiterung „Vue – Official“ installieren möchtest – ja.

## 3. Starten

Im Terminal (in VS Code: *Terminal → Neues Terminal*):

```
npm install
npm run dev
```

`npm install` lädt einmalig die Werkzeuge herunter (dauert eine Minute).
`npm run dev` startet die Seite. Öffne dann im Browser:

**http://localhost:5173**

Du siehst die Starter-Seite mit vielen `[PLATZHALTER: …]`. Lass das Terminal
offen: Jede gespeicherte Änderung erscheint sofort im Browser. Beenden mit
`Strg + C` im Terminal.

## 4. Deine Seite machen

Am besten in dieser Reihenfolge – jede Datei hat oben eine Erklärung:

1. **`CLAUDE.md`** – dein Steckbrief. Alles in `[eckigen Klammern]` ersetzen.
   Das ist die Grundlage, damit Claude in deinem Ton schreibt.
2. **`src/inhalte/allgemein.js`** – Name, Beruf, E-Mail, Adresse.
3. **`src/inhalte/angebote.js`** – deine Angebote. Block kopieren = neues
   Angebot.
4. **`src/inhalte/startseite.js`** – Begrüßung und „Über mich“.
5. **`src/styles/farben.css`** – deine Farben. Hex-Wert ersetzen, speichern,
   schauen. Kontrast prüfen: https://webaim.org/resources/contrastchecker/
6. **Foto:** deine Bilddatei (JPG, am besten unter 500 KB, Hochformat) in den
   Ordner `public/bilder/` legen und in `startseite.js` den Namen eintragen,
   z. B. `bild: '/bilder/portrait.jpg'`.
7. **Impressum und Datenschutz:** Texte mit einem Generator erzeugen
   (z. B. https://www.e-recht24.de/impressum-generator.html) und in
   `src/seiten/ImpressumSeite.vue` bzw. `DatenschutzSeite.vue` in die
   vorbereiteten Abschnitte einfügen. Bitte nichts selbst formulieren und
   Claude auch nicht darum bitten.
8. **Kontrolle:** In VS Code `Strg + Umschalt + F` (Mac: `Cmd + Umschalt + F`)
   drücken und nach `PLATZHALTER` suchen. Die Trefferliste muss leer sein.

## 5. Mit Claude arbeiten

Für alles, was über Texte und Farben hinausgeht („mach die Angebote als
Liste“, „füge eine Seite Über mich hinzu“), hilft dir Claude. Zwei Wege:

### Weg A: Claude Code (empfohlen)

Claude Code ist eine Erweiterung in VS Code, die deine Dateien direkt liest
und bearbeitet. Sie liest `CLAUDE.md` automatisch und kennt damit deinen
Ton und die Regeln.

1. In VS Code links auf *Erweiterungen* → „Claude Code“ suchen → installieren
   → mit deinem Anthropic-Konto anmelden.
2. Chat öffnen und in normalen Sätzen schreiben. Beispiele:
   - „Füge ein viertes Angebot ‚Online-Sitzung‘ hinzu, 50 Minuten, 80 €.“
   - „Mach die Hauptfarbe etwas dunkler und wärmer.“
   - „Erstelle eine neue Seite ‚Über mich‘ mit Menüpunkt, nimm den Text aus
     der Startseite als Grundlage.“
   - „Der Text auf der Startseite klingt zu werblich – schreib ihn ruhiger,
     im Ton aus CLAUDE.md.“
3. Claude erklärt, was es geändert hat. Prüfe im Browser. Passt es nicht:
   „Mach das rückgängig“ oder genauer beschreiben.

### Weg B: claude.ai (Browser)

Funktioniert ohne Installation, aber du kopierst selbst hin und her:

1. Neues Gespräch auf https://claude.ai.
2. Als Erstes den **kompletten Inhalt von `CLAUDE.md`** einfügen und
   schreiben: „Das ist der Steckbrief meiner Webseite. Halte dich an die
   Regeln in Abschnitt 6.“
3. Dann die Datei einfügen, die geändert werden soll (in VS Code öffnen,
   `Strg + A`, `Strg + C`), und deinen Wunsch beschreiben.
4. Claude gibt die **komplette Datei** zurück, mit dem Dateipfad in der
   ersten Zeile. Kopieren → in VS Code die Datei öffnen → `Strg + A`,
   `Strg + V`, `Strg + S`. Im Browser prüfen.

## 6. Speichern und hochladen

Deine Änderungen liegen bisher nur auf deinem Rechner. So kommen sie zu
GitHub (und von dort automatisch ins Internet, siehe Schritt 7):

**Im Terminal:**

```
git add -A
git commit -m "Texte und Farben angepasst"
git push
```

**Oder in VS Code:** links das Symbol *Quellcodeverwaltung* (drei
verbundene Punkte) → oben eine kurze Nachricht eintippen, z. B. „Texte
angepasst“ → **Commit** → **Sync Changes** (Änderungen synchronisieren).

Beim ersten Mal fragt Git eventuell nach deinem Namen und deiner E-Mail:

```
git config --global user.name "Dein Name"
git config --global user.email "deine@mail.de"
```

### Entwurf verschicken

Du möchtest jemandem deinen Stand zeigen, bevor die Seite online ist? Tippe
ins Terminal:

```
npm run entwurf
```

Danach liegt im Projektordner die Datei `entwurf.html`. In ihr steckt die
ganze Webseite mit allen Texten, Farben und Bildern. Schicke sie als Datei,
z. B. per Telegram (Büroklammer → *Datei*) oder E-Mail. Wer sie bekommt,
öffnet sie am Rechner mit einem Doppelklick im Browser.

Die Datei ist eine Momentaufnahme. Nach weiteren Änderungen den Befehl
einfach noch einmal ausführen.

## 7. Veröffentlichen auf Cloudflare Pages

Einmalig einrichten, danach geht jeder `git push` automatisch online:

1. https://dash.cloudflare.com → links **Workers & Pages** → **Create**
   → Reiter **Pages** → **Connect to Git**.
2. GitHub verbinden und dein Repository `meine-webseite` auswählen
   → **Begin setup**.
3. Einstellungen:
   - **Project name:** z. B. `meine-webseite` (ergibt die Adresse
     `meine-webseite.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** `Vue` (oder `None` – beides geht)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Deploy command:** LEER lassen (falls das Feld erscheint)
4. **Save and Deploy**. Nach ein bis zwei Minuten ist deine Seite unter
   `https://meine-webseite.pages.dev` erreichbar.

Ab jetzt: jeder `git push` baut die Seite neu und stellt sie online.

### Eigene Domain

Statt `meine-webseite.pages.dev` soll die Seite unter `deinname.com` oder
`deinname.de` laufen? Dafür gibt es zwei Möglichkeiten, je nach Endung:

| Endung | Wo kaufen | Aufwand |
| --- | --- | --- |
| `.com`, `.net`, `.org`, `.info` u. v. m. | direkt bei **Cloudflare** (Variante A) | am einfachsten: Domain landet sofort im richtigen Konto, nichts umstellen |
| `.de` | bei einem deutschen Anbieter, z. B. **INWX** (Variante B) | zwei Schritte mehr: Cloudflare verkauft keine `.de`-Domains |

**Was kostet das?** Nur die Domain selbst, einmal im Jahr. Cloudflare bleibt
kostenlos: Pages und die DNS-Verwaltung sind im **Free-Plan** enthalten, und
für eine Webseite wie diese brauchst du nichts anderes. Wenn Cloudflare dir
einen Tarif anbietet, wähle **Free**.

- **Bei Cloudflare** zahlst du den reinen Selbstkostenpreis: Gebühr der
  Vergabestelle plus ICANN-Gebühr, ohne Aufschlag. Die Verlängerung kostet
  genauso viel wie der Kauf, es gibt keinen Lockpreis fürs erste Jahr. Eine
  `.com` kostet etwa **11 US-Dollar im Jahr** (Stand November 2026: 11,17 $,
  also rund 10 €). Abgerechnet wird in US-Dollar per Kreditkarte oder PayPal.
  Den genauen Preis zeigt Cloudflare bei der Suche an.
- **Bei INWX** kostet eine `.de` wenige Euro im Jahr, den aktuellen Preis
  zeigt INWX bei der Suche an.

#### Variante A: `.com` direkt bei Cloudflare kaufen

Cloudflare Registrar ist Cloudflares eigener Domain-Verkauf. Die Domain
gehört dir, liegt aber von Anfang an in deinem Cloudflare-Konto. Darum
entfällt alles, was bei Variante B mit Nameservern zu tun hat.

**Vorher wissen:**

- Der Name darf keine Umlaute oder Sonderzeichen enthalten (`ü`, `ß` usw.).
  Cloudflare unterstützt solche Domains nicht.
- Den Namen vor dem Kauf genau prüfen. Cloudflare erstattet nichts, auch
  nicht bei einem Tippfehler, weil das Geld sofort an die Vergabestelle geht.
- Die Domain verlängert sich **automatisch** jedes Jahr und wird von deinem
  Zahlungsmittel abgebucht. Das ist gewollt: So läuft deine Webseite nicht
  plötzlich aus. Wenn du sie nicht mehr brauchst: *Domain Registration →
  Manage Domains* → Domain → **Auto-renew** ausschalten, mindestens 30 Tage
  vor Ablauf.

**So geht's:**

1. https://dash.cloudflare.com → links **Domain Registration → Register
   Domains**.
2. Wunschnamen eintippen → **Search**. Taucht `deinname.com` in der Liste
   auf, ist er frei. Fehlt er, ist er vergeben.
3. Bei deinem Namen auf **Purchase** klicken.
4. **Payment option:** Laufzeit wählen. 1 Jahr reicht, verlängert wird ja
   automatisch. Mehrere Jahre im Voraus sind möglich, bis zu 10.
5. **Kontaktdaten** eintragen: Name, Adresse, Telefon, E-Mail. Das verlangt
   die ICANN (die Organisation hinter den Domains) für jede Domain weltweit.
   Zwei Dinge beachten:
   - Nur Buchstaben ohne Umlaute: `Mueller` statt `Müller`, `Strasse` statt
     `Straße`.
   - Die Daten müssen stimmen, sonst darf die Domain gesperrt werden. Im
     öffentlichen Verzeichnis (WHOIS) schwärzt Cloudflare sie trotzdem, sie
     sind also nicht für jeden sichtbar.
6. **Payment:** Kreditkarte oder PayPal hinterlegen.
7. Bedingungen bestätigen → **Complete purchase**. Nach ein paar Sekunden
   ist die Domain gekauft, und du landest auf ihrer Verwaltungsseite.
8. **Wichtig:** Cloudflare schickt dir eine E-Mail mit einem Bestätigungslink
   (Betreff etwa *Verify your email address*). Diesen Link anklicken. Ohne
   Bestätigung wird die Domain nach kurzer Zeit gesperrt und deine Webseite
   ist nicht erreichbar.

Fertig. Deine Domain ist sofort in deinem Cloudflare-Konto aktiv. Weiter
unten bei **„Domain mit der Webseite verbinden“**.

#### Variante B: `.de` bei INWX kaufen und zu Cloudflare bringen

Cloudflare selbst verkauft keine `.de`-Domains. Du kaufst sie deshalb bei
einem deutschen Anbieter, z. B. **INWX** (https://www.inwx.de/de/domain/check),
und verbindest sie dann mit Cloudflare.

**Schritt 1: Domain bei INWX kaufen**

1. Auf https://www.inwx.de/de/domain/check den Wunschnamen suchen.
2. Ist er frei: in den Warenkorb, Konto anlegen, bezahlen. Webhosting oder
   ein E-Mail-Paket brauchst du für die Webseite nicht.

**Schritt 2: Domain bei Cloudflare anmelden**

1. https://dash.cloudflare.com → **Add a domain** (oder *Domains → Onboard
   a domain*).
2. Deine Domain eintragen, z. B. `deinname.de`. Die Option, vorhandene
   DNS-Einträge automatisch zu übernehmen, eingeschaltet lassen → **Continue**.
3. Tarif **Free** wählen.
4. Cloudflare zeigt dir die gefundenen Einträge. Einfach **Continue**.
5. Am Ende zeigt Cloudflare **zwei Nameserver** an, etwa
   `anna.ns.cloudflare.com` und `bob.ns.cloudflare.com`. Diese Seite offen
   lassen oder die beiden Namen notieren.

**Schritt 3: Nameserver bei INWX umstellen**

Nameserver bestimmen, wer für deine Domain „zuständig“ ist. Ab jetzt soll
das Cloudflare sein.

1. Bei INWX anmelden → **Domains** → deine Domain anklicken.
2. Falls **DNSSEC** eingeschaltet ist: zuerst ausschalten. (Sonst ist die
   Domain nach dem Umstellen nicht erreichbar.)
3. Bei **Nameserver** auf eigene/externe Nameserver umstellen und die
   **beiden Cloudflare-Namen** eintragen. Die INWX-Nameserver entfernen.
   Speichern.
4. Zurück bei Cloudflare auf **Check nameservers** klicken. Das Umstellen
   dauert meist unter einer Stunde, manchmal bis zu einem Tag. Cloudflare
   schickt dir eine E-Mail, sobald die Domain **Active** ist.

**Andere Anbieter:** Bei Strato, IONOS, All-Inkl. usw. funktioniert es genauso.
Nur heißt der Menüpunkt für die Nameserver dort etwas anders.

#### Domain mit der Webseite verbinden (beide Varianten)

1. Cloudflare → **Workers & Pages** → dein Projekt → Reiter **Custom
   domains** → **Set up a custom domain**.
2. `deinname.com` (bzw. `deinname.de`) eintragen → **Continue** →
   **Activate domain**. Cloudflare legt den nötigen Eintrag selbst an.
3. Das Gleiche noch einmal mit `www.deinname.com`, damit beide Schreibweisen
   funktionieren.
4. Nach ein paar Minuten steht dort **Active**, und deine Seite ist unter
   `https://deinname.com` erreichbar. Das Schloss-Symbol (HTTPS) richtet
   Cloudflare kostenlos und automatisch ein.

**Denk an:** Impressum und Datenschutzerklärung mit der neuen Adresse
aktualisieren. Wenn du unter der Domain auch E-Mails empfangen möchtest
(z. B. `hallo@deinname.com`), brauchst du dafür einen Mail-Anbieter. Dessen
Einträge (MX, SPF) trägst du bei **Cloudflare → DNS** ein, bei Variante B also
nicht mehr bei INWX. Hast du bei INWX schon ein E-Mail-Postfach: vor
Schritt 3 prüfen, dass Cloudflare die MX-Einträge in Schritt 2 übernommen hat.

## 8. Wenn etwas nicht klappt

| Problem | Lösung |
| --- | --- |
| **Weiße Seite** nach dem Deploy | In Cloudflare unter *Settings → Builds* prüfen: Build output directory muss `dist` sein. Dann *Deployments → Retry deployment*. |
| **`/impressum` liefert 404** auf Cloudflare, lokal geht es | Die Datei `public/_redirects` fehlt oder ist leer. Inhalt muss sein: `/* /index.html 200`. Danach neu pushen. |
| **Build bricht ab wegen Node-Version** | Die Datei `.nvmrc` mit Inhalt `22` muss im Repository liegen. Alternativ in Cloudflare *Settings → Variables and Secrets* die Variable `NODE_VERSION` = `22` anlegen. |
| **Windows:** „Die Benennung "node" wurde nicht … erkannt“ bzw. „node is not recognized …“ | VS Code komplett schließen und neu öffnen (nicht nur das Terminal). Unter *Einstellungen → Apps* prüfen, ob Node.js installiert ist – sonst die `x64.msi` installieren. Notfalls Rechner neu starten. |
| **`npm install` schlägt fehl** | `node -v` prüfen – mindestens `v22.12`. Node.js LTS neu installieren, Terminal schließen und neu öffnen. |
| **Windows:** „Die Ausführung von Skripts ist auf diesem System deaktiviert“ bzw. „running scripts is disabled on this system“ | Einmalig in der PowerShell `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` eingeben und mit `J`/`Y` bestätigen (siehe Schritt 1). Ist das auf einem Firmenrechner gesperrt: in VS Code beim Terminal über den Pfeil neben dem Pluszeichen **Command Prompt** wählen, oder überall `npm.cmd` statt `npm` schreiben. |
| **Seite aktualisiert sich nicht** im Browser | Läuft `npm run dev` noch im Terminal? Sonst neu starten. Im Browser `Strg + Umschalt + R` (harter Reload). |
| **Rote Fehlermeldung im Terminal** nach einer Textänderung | Meist ein fehlendes Komma oder Anführungszeichen in einer `.js`-Datei. Die Meldung nennt Datei und Zeile. Oder Claude die Meldung zeigen. |

## 9. Eigene Schriftart

Aus Datenschutzgründen bindet diese Seite keine Google Fonts ein – der
Browser würde sonst bei jedem Besuch die IP-Adresse an Google senden
(Abmahnrisiko). Eigene Schriften lädst du stattdessen selbst mit:

1. Schrift als **woff2**-Datei besorgen, z. B. bei https://fonts.bunny.net
   oder https://gwfh.mranftl.com (Google Fonts zum Herunterladen). Lizenz
   prüfen (z. B. SIL Open Font License = frei nutzbar).
2. Ordner `public/schriften/` anlegen, Dateien hineinlegen.
3. In `src/styles/main.css` ganz oben ergänzen:

```css
@font-face {
  font-family: "MeineSchrift";
  src: url("/schriften/meineschrift-regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
```

4. In `src/styles/farben.css` den Namen eintragen:

```css
--schrift-ueberschrift: "MeineSchrift", Georgia, serif;
```

Der zweite Name (`Georgia`) ist die Ersatzschrift, falls die Datei nicht
lädt.

## 10. Später erweitern

Kontaktformular, Terminbuchung, Kontaktseite, eigene Schrift – was dafür
geplant ist und wie Claude es angehen soll, steht in **`CLAUDE.md`,
Abschnitt 8**. Bitte immer als eigenen Schritt angehen und vorher die
Datenschutzerklärung mitdenken.

Für die **Terminbuchung mit Calendly** gibt es eine eigene Anleitung:
**`Calendly.md`** – Konto einrichten, Knopf verlinken, Datenschutztext,
Checkliste.
