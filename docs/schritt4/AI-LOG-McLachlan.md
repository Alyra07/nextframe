# AI-LOG - Mirjam McLachlan


## Eintrag 1 - Grundlegende Einrichtung von ESLint

**Datum:** 11.12.2026

**Tool:** ChatGPT (GPT 6.2)

### Prompt:

„Erkläre mir wie ich ESLint in unserem bestehenden Nuxt-4-Projekt mit TypeScript einrichte. Ich hab noch nie mit einem Linter gearbeitet“

**Zweck:**

Da ich bisher keine Erfahrung mit Lintern hatte, wollte ich zunächst verstehen, welche Funktion ESLint erfüllt und wie es in unser bestehendes Projekt integriert werden kann. Die Anfrage sollte mir eine verständliche Schritt-für-Schritt-Anleitung als Grundlage für die Umsetzung des Qualitäts-Gate aus Aufgabe B geben.

### Übernommen:

- Installation von ESLint und des offiziellen Nuxt-ESLint-Moduls `@nuxt/eslint`
- Verwendung der automatisch generierten `eslint.config.mjs` mit `withNuxt()` als Grundlage für spätere Regelkonfiguration
- Ergänzung der npm-Skripte `lint` und `lint:fix` in der `package.json`
- Durchführung einer ersten Codeanalyse mit `npm run lint`

### Korrigiert/Abgelehnt:

Die vorgeschlagenen Konfigurationsbeispiele wurden nicht vollständig übernommen, sondern in die bestehende Projektkonfiguration integriert -> Die vorhandenen Rendering-Einstellungen, die PWA-Einbindung sowie die projektspezifischen npm-Skripte habe ich erhalten. Auf eine sofortige automatische Fehlerkorrektur mittels `npm run lint:fix` habe ich verzichtet, um die gefundenen Probleme vor einer Änderung des bestehenden Codes nachvollziehen zu können.

### Prüfmethode:

- Manuelle Überprüfung der installierten Abhängigkeiten in der `package.json`
- Überprüfung der Moduleinbindung in der `nuxt.config.ts`
- Kontrolle der generierten `eslint.config.mjs`
- Ausführung von `npm run lint` im Terminal

Die erste Ausführung von ESLint erkannte insgesamt acht Probleme: einen Fehler und sieben Warnungen. Damit konnte ich sehen, dass ESLint korrekt ausgeführt wird und Regelverstöße im bestehenden Vue-Code erkennt.


## Eintrag 2 - Analyse & Behebung bestehender ESLint-Fehler und Warnungen

**Datum:** 11.12.2026

**Tool:** ChatGPT (GPT 6.2)

### Prompt:

„Ich glaube ich hab den EsLint erfolgreich eingerichtet weil meine Fehleranalyse gibt folgendes aus: 

D:\Users\mirja\Documents\FHTW\NextGen-Web-Frontend\nextframe\app\components\features\schedule\ScheduleOverview.vue
  41:19  warning  Require self-closing on HTML elements (<th>)  vue/html-self-closing

D:\Users\mirja\Documents\FHTW\NextGen-Web-Frontend\nextframe\app\components\features\sessions\SessionFilters.vue
   6:3   warning  Prop 'tracks' requires a default value to be set  vue/require-default-prop
   7:3   warning  Prop 'days' requires a default value to be set    vue/require-default-prop
   8:3   warning  Prop 'levels' requires a default value to be set  vue/require-default-prop
  11:23  warning  Prop "track" should define at least its type      vue/require-prop-types
  12:21  warning  Prop "day" should define at least its type        vue/require-prop-types
  13:23  warning  Prop "level" should define at least its type      vue/require-prop-types

D:\Users\mirja\Documents\FHTW\NextGen-Web-Frontend\nextframe\app\pages\index.vue
  40:3  error  The template root requires exactly one element  vue/no-multiple-template-root

Welche Fehler kann man normalerweise mit --fix beheben und um welche sollte ich mich manuell kümmern? Was sind eigentlich allgemein Vor-/Nachteile wenn ich derartige ESLint warnings behebe?“

**Zweck:**

Nach der erfolgreichen Einrichtung von ESLint wollte ich die beim ersten Lint-Durchlauf gefundenen Probleme verstehen. Insbesondere wollte ich herausfinden, welche Regelverstöße automatisch behoben werden können und welche eine bewusste manuelle Anpassung erfordern. Außerdem wollte ich die Vor- & Nachteile der Behebung von ESLint-Warnungen verstehen, anstatt Änderungen ohne Kenntnis ihrer Auswirkungen vorzunehmen.

### Übernommen:

- Automatische Korrektur eines leeren `th`-Elements in `ScheduleOverview.vue` mittels `--fix`
- Ergänzung eines gemeinsamen Root-Elements in `index.vue`
- Explizite Definition der drei Array-Props in `SessionFilters.vue` als verpflichtende Props mittels `required: true`
- Ergänzung expliziter String-Typdefinitionen für die drei `defineModel()`-Deklarationen in `SessionFilters.vue`

### Korrigiert/Abgelehnt:

Die AI hat für die fehlenden Default-Werte zwei mögliche Lösungsansätze vorgestellt: die Verwendung leerer Arrays als Standardwerte oder die Definition verpflichtender Props mittels `required: true`. Für unsere Anwendung habe ich mich für `required: true` entschieden, da die übergeordnete Komponente bereits alle notwendigen Daten übergibt und eine fehlende Datenübergabe nicht durch leere Standardwerte verschleiert werden soll.

Vor der Übernahme der vorgeschlagenen String-Typdefinitionen habe ich die bestehende Filterlogik in `useSessionFilters.js` überprüft. Die drei Filterwerte werden dort als leere Strings initialisiert und beim Zurücksetzen der Filter wieder auf leere Strings gesetzt. Der Konferenztag wird beim Vergleich zusätzlich explizit in einen String umgewandelt. Daher sind die vorgeschlagenen Typdefinitionen mit der bestehenden Filterlogik vereinbar.

### Prüfmethode:

- Manuelles Code-Review der vorgeschlagenen Änderungen an den Vue-Komponenten
- Überprüfung der Datentypen und Initialwerte in `useSessionFilters.js` anhand der bestehenden Initialisierung, Vergleichslogik und Reset-Funktion
- Überprüfung der Datenübergabe zwischen `index.vue` und `SessionFilters.vue` anhand der verwendeten Props und `v-model`-Bindings
- Erneute Ausführung von `npm run lint`, um die Behebung der bestehenden Regelverstöße zu überprüfen
- Runtime-Check `npm run dev`

**Testergebnis:** Ich habe alles behoben und der Runtime-Check war auch erfolgreich. Die ESLint Fehleranalyse zeigt momentan keine Warnings oder Errors an.


## Eintrag 3 - Konfiguration spezifischer ESLint-Regeln

**Datum:** 11.12.2026

**Tool:** ChatGPT (GPT 6.2)

### Prompt:

„Wie konfiguriere ich ESLint so, dass explizite any-Typen und ungenutzte Variablen als Fehler erkannt werden? Und wie führe ich eine Regel gegen typische AI-Code-Smells ein (z. B. no-unused-vars , Magic-Number-Regeln)? Gib mir bitte eine Anleitung und erkläre, wofür genau die jeweiligen Regeln sinnvoll sind“

**Zweck:**

Nach der grundlegenden Einrichtung von ESLint und der Behebung der bestehenden Regelverstöße wollte ich gezielt Regeln gegen typische Qualitätsprobleme in AI-generiertem und handgeschriebenem Code konfigurieren. Dabei wollte ich verstehen, welche Probleme die einzelnen Regeln erkennen, wie sie sich auf unser bestehendes Nuxt-Projekt auswirken und weshalb eine Unterscheidung zwischen JavaScript- und TypeScript-Regeln sinnvoll ist.

### Übernommen:

- Erweiterung der bestehenden `eslint.config.mjs` innerhalb von `withNuxt()`
- Aktivierung von `@typescript-eslint/no-explicit-any` als Error, um die explizite Verwendung von `any` und damit die weitgehende Umgehung der Typprüfung zu verhindern
- Aktivierung von `no-unused-vars` als Error für JavaScript-Dateien + `@typescript-eslint/no-unused-vars` für TypeScript- & Vue-Dateien
- Einschränkung der jeweiligen Regeln auf die entsprechenden Dateitypen mittels `files`

### Korrigiert/Abgelehnt:

Die zusätzliche Aktivierung einer Magic-Number-Regel wurde als mögliche Erweiterung vorgeschlagen, jedoch habe ich sie vorerst nicht umgesetzt. Eine solche Regel könnte abhängig von ihrer Konfiguration auch harmlose Zahlenwerte beanstanden und dadurch zusätzlichen Refactoring-Aufwand verursachen, ohne einen entsprechenden Mehrwert für unser Projekt zu bieten.

Die Erkennung ungenutzter Variablen und Imports erfüllt bereits die geforderte Regel gegen typische AI-Code-Smells. Daher habe ich die zusätzliche Regelkonfiguration auf die für unser Projekt relevanten Qualitätsanforderungen beschränkt. Außerdem habe ich die Regeln bewusst nach Dateitypen getrennt. Da JavaScript keine TypeScript-Typannotationen unterstützt, ist dort keine zusätzliche Regel gegen explizite `any`-Typen erforderlich.

### Prüfmethode:

- Manuelle Überprüfung der erweiterten `eslint.config.mjs` und der Zuordnung der Regeln zu den jeweiligen Dateitypen
- Temporäre TypeScript-Testdatei `app/composables/lint-test.ts` mit einem expliziten `any`-Typ + einer ungenutzten Variable
- Temporäre JavaScript-Testdatei `app/composables/lint-test.js` mit einer ungenutzten Variable
- Ausführung von `npm run lint` mit den bewusst eingebauten Regelverstößen (Testdateien) -> Kontrolle der Terminalausgabe

**Testergebnis:**

Die Terminalausgabe meldete insgesamt drei Fehler und keine Warnungen: `✖ 3 problems (3 errors, 0 warnings)`. ESLint hat alle drei absichtlich eingebauten Regelverstöße korrekt als Errors erkannt:

| Testdatei | Regel | Ergebnis |
|---|---|---|
| `lint-test.js` | `no-unused-vars` | Ungenutzte JavaScript-Variable erkannt |
| `lint-test.ts` | `@typescript-eslint/no-explicit-any` | Expliziter any-Typ erkannt |
| `lint-test.ts` | `@typescript-eslint/no-unused-vars` | Ungenutzte TypeScript-Variable erkannt |