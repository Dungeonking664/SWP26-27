# AGENTS.md – Projektanweisungen für SWP26-27 (3AHWII)

Dieses Repo enthält die Hausübungen und Projekte des Fachs **Softwareentwicklung
und Projektmanagement (SWP)**, Schuljahr 2026/27, Klasse 3AHWII.

## Kontext

- **Werkzeug:** Deno + TypeScript, Tests mit `deno test` und `@std/assert`.
- **Themen:** OO-Fundament (Klasse/Instanz/Zustand, Kapselung & Invarianten,
  Interfaces als Vertrag, ggf. Vererbung/Polymorphismus).
- **Aufgabenquelle:** `GRG-SWP/3ahwii/README.md` – Hausübungen stehen immer oben
  im README. Jede Übung hat ein eigenes Unterverzeichnis (`YYYY-MM-DD_...`).
- **Didaktik:** testgetrieben (rot → grün); die Starter-Tests in `*_test.ts`
  definieren die Abgabe.

## Regeln für Coding-Agenten

1. **Erst lesen, dann ändern:** README/Aufgabe der jeweiligen UE und die Tests
   lesen, bevor Code geschrieben wird.
2. **Tests sind die Spezifikation:** Jede Hausübung endet mit `deno test` grün
   (im jeweiligen Übungsordner ausführen, damit `deno.json` greift).
3. **Invarianten fail-fast:** Ungültige Zustände im Konstruktor und in jeder
   mutierenden Methode per `throw` mit verständlicher deutscher Meldung abweisen;
   Felder `private`/`readonly`, Lesen über getter, keine ungeprüften setter.
4. **Stil:** explizite Typen, keine `any`, kurze deutsche Kommentare, Uh- und
   Test-Dateien konsistent zum bestehenden Stil (`deno.json` mit `@std/assert`).
5. **Keine unnötigen Abhängigkeiten:** nur `@std/assert` aus dem Deno-Standard.
6. **Git-Disziplin:** kleine, nachvollziehbare Commits mit sprechender Message
   (z. B. `equals für Tier implementiert`), kein Commit ohne Prüfung des Diffs.
   Nicht committen/pushen, ohne dass der Nutzer es ausdrücklich verlangt.
7. **Keine Secrets/API-Keys** in Prompts oder im Repo.
8. **Aufgaben nicht vermischen:** Neue UE bekommt ein eigenes Verzeichnis;
   bestehende, grüne Abgaben nicht ohne Not umschreiben.

## Was diese Datei steuert

`AGENTS.md` ist die Projekt-Anweisung für Coding-Agenten (z. B. bei `/init` in
opencode). Sie legt fest: Deno/TS als Stack, Tests als Abnahmekriterium,
Fail-Fast/Kapselung als Qualitätsstandard, deutsche Commit- und Kommentarweise
sowie die Regel, Änderungen vor dem Committen zu prüfen.
