// KM5-01: Klasse, Instanz und Zustand.
// Die IBAN ist Identität, der Kontostand ist Zustand der Instanz.
export class Konto {
  readonly iban: string;
  private kontostand: number;

  constructor(iban: string, startBetrag: number) {
    this.iban = iban;
    this.kontostand = startBetrag;
  }

  get saldo(): number {
    return this.kontostand;
  }

  einzahlen(betrag: number): void {
    this.kontostand += betrag;
  }

  // Vergleicht die IBAN (Identität), nicht den Kontostand (Zustand).
  equals(other: Konto): boolean {
    return this.iban === other.iban;
  }

  toString(): string {
    return `Konto ${this.iban} (${this.kontostand} €)`;
  }
}
