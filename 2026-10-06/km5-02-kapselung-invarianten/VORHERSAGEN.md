# Vorhersagen KM5-02 (erst hinschreiben, dann mit `deno test` prüfen)

**a)** Bei welchem Feld schlägt `deno check` auf `k.kontostand = -1` fehl:
`public` oder `private`? Was passiert jeweils zur **Laufzeit**?

> Bei `private` schlägt `deno check` fehl (Kompilierzeit-Prüfung von TypeScript).
> Zur Laufzeit in JavaScript existiert das Feld trotzdem als normale Eigenschaft:
> `k.kontostand = -1` würde den ungültigen Wert setzen (Datenmüll), denn
> `private` ist keine echte Laufzeit-Kapselung (anders als JS-`#feld`).
> Bei `public` kompiliert die Zuweisung und zur Laufzeit wird der Saldo
> tatsächlich auf `-1` gesetzt – die Invariante ist verletzt.
> Deshalb: Feld `private`, Lesen über getter, Ändern nur über geprüfte Methoden.

**b)** Der Konstruktor wirft bei negativem Startwert. Wie viele Objekte
existieren nach `new Konto(-5)` – null oder ein halbfertiges?

> **Null** Objekte. Der Konstruktor prüft fail-fast, bevor ein Objekt
> zurückgegeben wird; die Ausnahme bricht die Konstruktion ab, es bleibt kein
> halbfertiges, nutzbares Objekt zurück.

## Invarianten in dieser Umsetzung

- **I1:** `0 <= kontostand` (nie negativ)
- **I2:** `kontostand <= 1_000_000` (Kontolimit)

Beide sind im Konstruktor und in `einzahlen()` / `abheben()` über
`pruefeInvarianten()` abgesichert; es gibt keinen setter.

## Prüfung

`deno test` in diesem Ordner: alle 4 Tests grün.
