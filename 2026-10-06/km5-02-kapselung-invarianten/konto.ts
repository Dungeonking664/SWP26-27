// KM5-02: Kapselung & Invarianten (fail-fast).
// Zwei Invarianten auf dem veränderlichen Feld kontostand:
//   (I1) 0 <= kontostand
//   (I2) kontostand <= KONTOLIMIT
// Beide werden im Konstruktor und in jeder mutierenden Methode geprüft.
export class Konto {
  private static readonly KONTOLIMIT = 1_000_000;

  readonly iban: string;
  private kontostand: number;

  constructor(iban: string, startBetrag: number) {
    Konto.pruefeInvarianten(startBetrag);
    this.iban = iban;
    this.kontostand = startBetrag;
  }

  // Lesen über getter, kein setter - Zustand nur über geprüfte Methoden ändern.
  get saldo(): number {
    return this.kontostand;
  }

  einzahlen(betrag: number): void {
    if (betrag <= 0) {
      throw new Error(`Betrag muss positiv sein (war ${betrag})`);
    }
    Konto.pruefeInvarianten(this.kontostand + betrag);
    this.kontostand += betrag;
  }

  abheben(betrag: number): void {
    if (betrag <= 0) {
      throw new Error(`Betrag muss positiv sein (war ${betrag})`);
    }
    Konto.pruefeInvarianten(this.kontostand - betrag);
    this.kontostand -= betrag;
  }

  private static pruefeInvarianten(kontostand: number): void {
    if (!Number.isFinite(kontostand) || kontostand < 0) {
      throw new Error(`Invariante I1 verletzt: kontostand >= 0 (war ${kontostand})`);
    }
    if (kontostand > Konto.KONTOLIMIT) {
      throw new Error(
        `Invariante I2 verletzt: kontostand <= ${Konto.KONTOLIMIT} (war ${kontostand})`,
      );
    }
  }

  toString(): string {
    return `Konto ${this.iban} (${this.kontostand} €)`;
  }
}
