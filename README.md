# NextFrame

**NextFrame** ist eine Konferenzplattform, die im Rahmen der Lehrveranstaltung NextGen Web Frontends als Teamprojekt entwickelt wird.

Die Plattform präsentiert die fiktive zweitägige Web-Frontend-Konferenz **FrontendNow** und soll die Suche nach Sessions, die Anzeige von Speaker-Profilen und die Erstellung eines persönlichen Konferenzprogramms ermöglichen. Die Anwendung basiert auf **Nuxt 4 & Vue 3**.

### Contributors:
- Antonia Novak (GitHub: T0niana)
- Mirjam McLachlan (GitHub: Alyra07)


## Setup

### Voraussetzungen

- Node.js in einer aktuellen, von Nuxt unterstützten Version
- npm

### Installation

**Repository klonen:**
```bash
git clone https://github.com/Alyra07/nextframe.git
cd nextframe
```

**Dependencies installieren:**
```bash
npm ci
```
`npm ci` installiert die im `package-lock.json` festgelegten Dependency-Versionen.

**Note:** Bei der Überprüfung mit `npm audit` wurden kritische Sicherheitsmeldungen in indirekten Dependencies festgestellt. Kompatible Updates wurden mit `npm audit fix` durchgeführt - Auf einen erzwungenen Downgrade von Nuxt haben wir verzichtet, um die Kompatibilität des Projekts nicht zu gefährden. Verbleibende Meldungen werden bei zukünftigen Dependency-Updates erneut überprüft.

**Entwicklungsserver starten:**
```bash
npm run dev
```
Anschließend die im Terminal angezeigte Adresse öffnen (`http://127.0.0.1:3000/`).


### Statischen Build generieren (SSG + CSR)

NextFrame verwendet unterschiedliche Rendering-Strategien:

- **SSG:** Session-Übersicht, Session-Detailseiten & Speaker-Profile
- **CSR:** Das Dashboard „Mein Programm“ wird clientseitig gerendert. Die persönliche Session-Auswahl wird ausschließlich im Browser über `localStorage` verwaltet.

Die Rendering-Strategien sind in `nuxt.config.ts` konfiguriert und unter `docs/schritt2/01-rendering-strategie-adr.md` begründet.

**Statischen Build erstellen:**
```bash
npm run generate
```
Nuxt erstellt die Dateien im Verzeichnis `.output/public/`. Die dynamischen Detailrouten werden über die Prerender-Konfiguration registriert.

**Generierten Build testen:**
```bash
npx serve .output/public
```
Anschließend die im Terminal angezeigte Local oder Network Adresse öffnen.

**Funktionstest:** Die Session-Übersicht, Speaker-Profile und Detailseiten sollten direkt erreichbar sein. Im Dashboard „Mein Programm“ sollte die persönliche Session-Auswahl nach einem Neuladen erhalten bleiben.


## Projektstruktur

- `app/` – Anwendungscode, Seiten, Layouts und Komponenten
- `app/composables/` – Wiederverwendbare Anwendungslogik
- `data/` – Statischer Konferenzdatensatz
- `tokens/` – Design Tokens
- `docs/` – Dokumentation unserer Arbeit
- `public/` - Icons, Webmanifest & Service-Worker (`sw.js`)


## AI-Reflexion

### Einzelantworten

#### Mirjam McLachlan

**i. Was hat mich beim AI-Einsatz in diesem Schritt am meisten überrascht - positiv oder negativ - und warum?**

Grundsätzlich hat mich der AI-Einsatz in diesem Projektschritt nicht besonders überrascht, da die Unterstützung weitgehend meinen bisherigen Erfahrungen und Erwartungen entsprach. Obwohl ich zuvor noch keine Erfahrung mit ESLint und Husky hatte, konnte ich beide Werkzeuge anhand der vorgeschlagenen Anleitungen in unser bestehendes Nuxt-Projekt integrieren. Interessant fand ich allerdings den Unterschied zwischen einer technisch funktionierenden und einer tatsächlich benutzerfreundlichen Lösung. Der ursprünglich vorgeschlagene Pre-Commit-Hook blockierte fehlerhafte Commits korrekt, gab jedoch eine wenig aussagekräftige Fehlermeldung aus. Erst durch meine Rückfragen, wiederholte Tests und Anpassungen konnte die Meldung verständlicher gestaltet werden. Das hat mir erneut gezeigt, dass technisch korrekter AI-generierter Code nicht automatisch alle praktischen Anforderungen erfüllt.

**ii. An welcher konkreten Stelle habe ich einen AI-Vorschlag bewusst abgelehnt oder stark verändert - und was war der Auslöser?**

Ein konkretes Beispiel für einen bewusst abgelehnten AI-Vorschlag entstand bereits in Schritt 2 bei unseren gemeinsamen Rendering-Entscheidungen: Die AI schlug SSR als beste Option für die Session-Übersicht vor. Diesen Vorschlag haben wir natürlich abgelehnt, da sämtliche Konferenzdaten aus einer statischen JSON-Datei stammen und sich während der Laufzeit nicht verändern. Eine serverseitige Generierung bei jedem Seitenaufruf hätte für NextFrame daher keinen Aktualitätsvorteil gebracht. Stattdessen entschieden wir uns für SSG mit clientseitiger Filterung. In Schritt 4 habe ich außerdem den ursprünglich vorgeschlagenen Pre-Commit-Hook mehrfach überarbeiten lassen, da dessen Fehlermeldung nicht verständlich genug war. Beide Beispiele zeigen für mich, dass AI-Vorschläge immer im Kontext der tatsächlichen Projektanforderungen beurteilt werden müssen.

**iii. Wo würde ich AI künftig bewusst nicht einsetzen – und warum nicht?**

Auch zukünftig möchte ich AI bewusst nicht für die Erstellung visueller Gestaltungselemente wie Logos, Icons, Banner oder anderer Branding-Elemente einsetzen. Gerade bei einem Projekt wie NextFrame ist mir eine individuelle und konsistente visuelle Identität wichtig. AI-generierte Grafiken wirken meiner Einschätzung nach häufig generisch und entsprechen selten meinen konkreten Vorstellungen. Ähnlich verhält es sich mit AI-generiertem CSS, das oft umfangreiche Anpassungen braucht. Da ich jedoch weniger Erfahrung im UI-Design mit CSS habe, empfinde ich es insbesondere bei grundlegenden Layouts als effizienter, eine AI-generierte Grundlage anzupassen, anstatt diese vollständig selbst zu schreiben. Bei der grafischen Gestaltung bevorzuge ich hingegen Programme wie Adobe Illustrator oder Affinity, da ich damit mehr Kontrolle über Farben, Formen und Proportionen habe und nachträgliche Änderungen gezielter vornehmen kann. Während ich AI bei der technischen Umsetzung gerne als Unterstützung nutze, möchte ich kreative Gestaltungsentscheidungen und die Erstellung von Grafiken weiterhin selbst übernehmen.

#### Antonia Novak

### Gemeinsame Schlussbemerkung