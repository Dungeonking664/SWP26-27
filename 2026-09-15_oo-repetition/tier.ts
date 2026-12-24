// HÜ 1: Klasse/Instanz/Zustand - equals() vergleicht Zustand, nicht Identität.
export class Tier {
  readonly name: string;
  private gewicht: number;

  constructor(name: string, gewicht: number) {
    this.name = name;
    this.gewicht = gewicht;
  }

  // Vergleicht Zustand (Name + Gewicht), nicht Objektidentität.
  equals(other: Tier): boolean {
    if (this.name === other.name && this.gewicht === other.gewicht) {
      return true;
    }
    return false;
  }

  // Erhöht das Gewicht um kg (negative Werte erst in UE 2 abfangen).
  fuettern(kg: number): void {
    this.gewicht += kg;
  }

  toString(): string {
    return `${this.name} (${this.gewicht} kg)`;
  }
}
