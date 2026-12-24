// KM5-03: Eigener Vertrag mit Methode + readonly-Eigenschaft.
export interface Versendbar {
  readonly bezeichnung: string;
  versandkosten(): number; // in Cent
}

// Klasse 1: Paket nach Gewicht.
export class Paket implements Versendbar {
  readonly bezeichnung: string;
  private gewichtKg: number;

  constructor(bezeichnung: string, gewichtKg: number) {
    if (gewichtKg <= 0) {
      throw new Error(`Gewicht muss positiv sein (war ${gewichtKg})`);
    }
    this.bezeichnung = bezeichnung;
    this.gewichtKg = gewichtKg;
  }

  versandkosten(): number {
    return 400 + 200 * this.gewichtKg;
  }
}

// Klasse 2: Brief mit Pauschale (andere Umsetzung desselben Vertrags).
export class Brief implements Versendbar {
  readonly bezeichnung: string;
  private readonly pauschaleCent: number;

  constructor(bezeichnung: string, pauschaleCent: number) {
    if (pauschaleCent < 0) {
      throw new Error(`Pauschale darf nicht negativ sein (war ${pauschaleCent})`);
    }
    this.bezeichnung = bezeichnung;
    this.pauschaleCent = pauschaleCent;
  }

  versandkosten(): number {
    return this.pauschaleCent;
  }
}

// Diese Funktion kennt nur den Vertrag - keine konkrete Klasse.
export function versandliste(artikel: Versendbar[]): string[] {
  return artikel.map((a) =>
    `${a.bezeichnung}: ${a.versandkosten()} Cent`
  );
}
