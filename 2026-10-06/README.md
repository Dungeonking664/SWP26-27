# Aufgabe 2026-10-06 – OOP in TypeScript: `equals` & Verträge

Abgabe: Commit im eigenen Repo. Jede Teilaufgabe ist ein eigenes Deno-Projekt
mit `deno test` grün.

## 1. Folie Interfaces studieren (KM5-03)

**Frage:** Was passiert, wenn eine Klasse `implements Verzinsbar` schreibt, aber
`jahresZins()` vergisst?

> Die Klasse kompiliert **nicht**. TypeScript prüft die `implements`-Klausel
> bereits beim Type-Checking (`deno check`) und meldet, dass die Klasse die
> geforderte Methode `jahresZins(): number` nicht bereitstellt. `implements` ist
> also ein Vertrag, den der Compiler aktiv kontrolliert.

**Frage:** Warum akzeptiert TypeScript auch ein Objekt **ohne** `implements`,
wenn es die passende Form hat (structural typing)?

> TypeScript prüft die **Struktur** (Form) eines Werts, nicht seine Abstammung
> oder eine explizite Deklaration. Hat ein Objekt alle Mitglieder des
> Interface-Typs mit kompatiblen Signaturen, gilt es als Erfüllung des Vertrags
> – auch als Objekt-Literal ohne `class` und ohne `implements`.

## 2. KM5 Hausübung 1 – Klasse, Instanz, Zustand

→ [`km5-01-klasse-instanz-zustand/`](./km5-01-klasse-instanz-zustand/)
(`class Konto`, `equals()` über IBAN, Vorhersagen zu `c === a`, `deno test` grün)

## 3. KM5 Hausübung 2 – Kapselung & Invarianten

→ [`km5-02-kapselung-invarianten/`](./km5-02-kapselung-invarianten/)
(zwei Invarianten, fail-fast im Konstruktor und in jeder mutierenden Methode,
je Invariante ein Test)

## 4. KM5 Hausübung 3 – Interfaces als Vertrag

→ [`km5-03-interfaces-vertraege/`](./km5-03-interfaces-vertraege/)
(eigener Vertrag mit Methode + `readonly`-Eigenschaft, zwei Klassen, eine
Funktion nur über den Vertragstyp, structural typing)
