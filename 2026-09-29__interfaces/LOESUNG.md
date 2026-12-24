# Lösung — Schnittstellen als Vertrag (2026-09-29)

Vorhersage: [`VORHERSAGEN.md`](./VORHERSAGEN.md)

## Umsetzung

`Produkt implements Comparable<Produkt>, Versendbar` implementiert beide
Verträge:

- `compareTo(other)` gibt `this.preisCent - other.preisCent` zurück.
  Damit beschreibt das Vorzeichen die Reihenfolge nach dem Vertrag.
- `versandkosten()` gibt `400 + 200 * gewichtKg` zurück.

## Structural typing

Das Objekt-Literal wird akzeptiert, weil es zur geforderten Form passt:
`Versendbar` verlangt eine Methode `versandkosten(): number`; das Literal besitzt
genau diese Methode. Die gemeinsame Vererbung oder ein `implements` ist dafür
nicht nötig. `implements` ist eine zusätzliche, explizite Zusage einer Klasse.

## Test-Nachweis

Mit `deno task test` sind alle Tests grün. Geprüft werden Reihenfolge,
Versandkosten, structural typing und die unveränderten Negativ-Invarianten.
