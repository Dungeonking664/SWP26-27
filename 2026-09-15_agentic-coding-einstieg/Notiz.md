# HÜ 2026-09-15 – Agentic Coding (nur Gruppe X)

- `opencode` ist installiert und lauffähig (`opencode --version`).
- Provider ist verbunden.
- Im Repo-Wurzelverzeichnis wurde `AGENTS.md` angelegt und angepasst (siehe `../AGENTS.md`).

## Was `AGENTS.md` steuert

`AGENTS.md` ist die Projekt-Anweisung für Coding-Agenten (z. B. `/init` in opencode).
Sie gibt dem Agenten vor, welche Werkzeuge und Konventionen in diesem Repo gelten:

- Deno + TypeScript mit `deno test` und `@std/assert` als Abnahmekriterium,
- die Hausübungen aus `GRG-SWP/3ahwii/README.md` in eigenen `YYYY-MM-DD_...`-Ordnern,
- Fail-Fast, `private`/`readonly`, getter statt ungeprüfter setter,
- explizite Typen, kurze deutsche Kommentare, kleine Commits mit sprechender Message,
- Prüfen des Diffs vor dem Committen und keine Secrets im Repo.

Damit arbeitet der Agent konsistent zum Unterrichtsstil, ohne bei jeder Aufgabe
neu erklärt werden zu müssen.
