// HÜ-Domäne UE 3: Interface als Vertrag am Produkt (Shop).
// Dein Job: Produkt implementiert beide Verträge, bis produkt_test.ts grün ist.
export interface Comparable<T> {
  compareTo(other: T): number; // <0: dieses kleiner · 0: gleich · >0: größer
}

export interface Versendbar {
  versandkosten(): number; // in Cent
}

export interface Benannt {
  readonly name: string;
}

export class Produkt implements Comparable<Produkt>, Versendbar, Benannt {
  readonly name: string;
  private preisCent: number;
  private gewichtKg: number;

  constructor(name: string, preisCent: number, gewichtKg: number) {
    if (preisCent < 0) {
      throw new Error(`Preis darf nicht negativ sein (war ${preisCent})`);
    }
    if (gewichtKg < 0) {
      throw new Error(`Gewicht darf nicht negativ sein (war ${gewichtKg})`);
    }
    this.name = name;
    this.preisCent = preisCent;
    this.gewichtKg = gewichtKg;
  }

  get preis(): number {
    return this.preisCent;
  }

  // Vertrag 1: Vergleich nach preisCent (<0 / 0 / >0).
  compareTo(other: Produkt): number {
    return this.preisCent - other.preisCent;
  }

  // Vertrag 2: 400 Cent Grundgebühr + 200 Cent je kg.
  versandkosten(): number {
    return 400 + 200 * this.gewichtKg;
  }

  toString(): string {
    return `${this.name} (${
      (this.preisCent / 100).toFixed(2)
    } €, ${this.gewichtKg} kg)`;
  }
}

// Antwort zur schriftlichen HÜ (structural typing):
// TypeScript prüft die Form (Struktur) eines Werts, nicht seine Abstammung.
// `Versendbar` verlangt nur die Methode `versandkosten(): number`. Das
// Objekt-Literal `{ versandkosten: () => 0 }` hat genau diese Methode,
// deshalb erfüllt es den Vertrag - ohne `implements` und ohne `class`.
// `implements` ist lediglich eine explizite Dokumentation/Prüfung für Klassen.
export function akzeptiereVersendbar(v: Versendbar): number {
  return v.versandkosten();
}