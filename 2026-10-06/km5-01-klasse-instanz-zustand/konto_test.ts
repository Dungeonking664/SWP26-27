import { assertEquals } from "@std/assert";
import { Konto } from "./konto.ts";

Deno.test("gleiche IBAN, unterschiedlicher Stand -> equals() ist true", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT1", 999);
  assertEquals(a.equals(b), true);
});

Deno.test("unterschiedliche IBAN, gleicher Stand -> equals() ist false", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT2", 500);
  assertEquals(a.equals(b), false);
});

Deno.test("zwei new Konto(.) sind nicht === (Identität ≠ Zustand)", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT1", 500);
  assertEquals(a === b, false);
  assertEquals(a.equals(b), true);
});

Deno.test("const c = a: Referenzsemantik, Zustand wird geteilt", () => {
  const a = new Konto("AT1", 500);
  const c = a;
  assertEquals(c === a, true);
  a.einzahlen(100);
  assertEquals(c.saldo, 600);
});

Deno.test("einzahlen ändert nur den Zustand der aufgerufenen Instanz", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT2", 500);
  a.einzahlen(100);
  assertEquals(a.saldo, 600);
  assertEquals(b.saldo, 500);
});
