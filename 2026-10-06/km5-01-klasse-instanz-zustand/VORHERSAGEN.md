# Vorhersagen KM5-01 (erst hinschreiben, dann mit `deno test` prüfen)

**a)** `const c = a;` – wie viele Konto-Objekte gibt es, wie viele Variablen?
Gilt `c === a`?

> Es gibt **ein** Konto-Objekt und **zwei** Variablen (`a` und `c`), die beide
> auf dasselbe Objekt zeigen. Deshalb gilt `c === a` → `true`.

**b)** Nach `a.einzahlen(100)`: Was liefert `c.kontostand` – 500 oder 600? Warum?

> **600**, weil `a` und `c` dieselbe Instanz referenzieren. Die Methode ändert
> das Feld `kontostand` genau dieses einen Objekts; über `c` sieht man denselben
> Zustand. (Im Code lesbar über den getter `c.saldo`, da `kontostand` private ist.)

## Prüfung

`deno test` in diesem Ordner: alle 5 Tests grün.
