/** größter gemeinsamer Teiler (Euklid), immer positiv. */
function ggt(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const rest = a % b;
    a = b;
    b = rest;
  }
  return a === 0 ? 1 : a;
}

export class Bruch {
  private zaehler: number;
  private nenner: number;

  constructor(zaehler: number, nenner: number) {
    if (nenner === 0) {
      throw new Error("Nenner darf nicht 0 sein.");
    }
    // Vorzeichen immer im Zähler tragen, Nenner positiv halten.
    if (nenner < 0) {
      zaehler = -zaehler;
      nenner = -nenner;
    }
    const teiler = ggt(zaehler, nenner);
    this.zaehler = zaehler / teiler;
    this.nenner = nenner / teiler;
  }

  addiere(other: Bruch): Bruch {
    return new Bruch(
      this.zaehler * other.nenner + other.zaehler * this.nenner,
      this.nenner * other.nenner,
    );
  }

  toString(): string {
    if (this.nenner === 1) {
      return `${this.zaehler}`;
    }
    const ganz = Math.trunc(this.zaehler / this.nenner);
    const rest = Math.abs(this.zaehler % this.nenner);
    if (ganz === 0) {
      return `${this.zaehler}/${this.nenner}`;
    }
    return `${ganz} ${rest}/${this.nenner}`;
  }
}
