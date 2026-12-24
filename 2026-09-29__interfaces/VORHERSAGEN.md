# Vorhersage — Schnittstellen als Vertrag (2026-09-29)

Vor dem Implementieren habe ich vorausgesagt:

- `compareTo(other)` liefert bei einem billigeren Produkt einen negativen Wert,
  bei einem teureren einen positiven Wert und bei gleichem Preis `0`.
- `versandkosten()` berechnet exakt `400 + 200 * gewichtKg` Cent.
- Das Objekt-Literal `{ versandkosten: () => 0 }` erfüllt `Versendbar` ohne
  `implements` und ohne `class`, weil TypeScript structural typing verwendet.
- Die Tests bleiben grün, wenn die vorhandenen Invarianten für negative
  Preise und Gewichte weiterhin gelten.
