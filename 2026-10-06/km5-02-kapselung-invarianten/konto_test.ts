import { assertEquals, assertThrows } from "@std/assert";
import { Konto } from "./konto.ts";

Deno.test("Invariante I1 (kontostand >= 0): Konstruktor und abheben werfen", () => {
  assertThrows(
    () => new Konto("AT1", -1),
    Error,
    "I1",
  );
  const k = new Konto("AT1", 100);
  assertThrows(
    () => k.abheben(101),
    Error,
    "I1",
  );
  assertEquals(k.saldo, 100); // ungültiger Übergang hat keinen Zustand verändert
});

Deno.test("Invariante I2 (kontostand <= KONTOLIMIT): Konstruktor und einzahlen werfen", () => {
  assertThrows(
    () => new Konto("AT1", 1_000_001),
    Error,
    "I2",
  );
  const k = new Konto("AT1", 999_000);
  assertThrows(
    () => k.einzahlen(2_000),
    Error,
    "I2",
  );
  assertEquals(k.saldo, 999_000);
});

Deno.test("ungültige Beträge (<= 0) werden in jeder mutierenden Methode abgewiesen", () => {
  const k = new Konto("AT1", 500);
  assertThrows(() => k.einzahlen(0), Error, "positiv");
  assertThrows(() => k.einzahlen(-5), Error, "positiv");
  assertThrows(() => k.abheben(0), Error, "positiv");
  assertThrows(() => k.abheben(-5), Error, "positiv");
});

Deno.test("grüner Pfad: gültige Übergänge ändern den Saldo korrekt", () => {
  const k = new Konto("AT1", 500);
  k.einzahlen(200);
  assertEquals(k.saldo, 700);
  k.abheben(700);
  assertEquals(k.saldo, 0);
});
