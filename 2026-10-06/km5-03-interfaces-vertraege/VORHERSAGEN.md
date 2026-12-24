# Vorhersagen KM5-03 (erst hinschreiben, dann mit `deno test` prüfen)

**a)** Eine Klasse schreibt `implements Verzinsbar`, vergisst aber
`jahresZins()`. Kompiliert das – und wo meckert TypeScript?

> **Nein**, das kompiliert nicht. `deno check` meldet einen Fehler an der
> `implements`-Klausel bzw. an der Klasse: die Klasse erfüllt den Vertrag nicht,
> weil die geforderte Methode `jahresZins(): number` fehlt. Der Fehler entsteht
> schon beim Kompilieren, nicht erst zur Laufzeit.

**b)** Ein Objekt mit `jahresZins`, aber ohne `implements`, wird einer Variablen
vom Typ `Verzinsbar` zugewiesen. Erlaubt oder nicht – und warum?

> **Erlaubt**, wegen structural typing: TypeScript vergleicht die Form des
> Objekts mit dem Interface (hier: eine Methode `jahresZins(): number`), nicht
> seine Abstammung. `implements` ist für Klassen eine explizite Kontrolle, aber
> keine Voraussetzung, um als Wert des Interface-Typs zu gelten.

## Umsetzung

- Vertrag `Versendbar`: `readonly bezeichnung: string` + `versandkosten(): number`.
- Zwei Klassen mit unterschiedlicher Berechnung: `Paket` (nach Gewicht) und
  `Brief` (Pauschale).
- Funktion `versandliste(artikel: Versendbar[])` kennt nur den Vertrag und wird
  mit beiden Klassen sowie einem Objekt-Literal ohne `implements` aufgerufen.

## Prüfung

`deno test` in diesem Ordner: alle 2 Tests grün.
