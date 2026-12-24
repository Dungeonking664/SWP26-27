import { assertEquals } from "@std/assert";
import { Brief, Paket, versandliste, type Versendbar } from "./versandbar.ts";

Deno.test("beide Klassen erfüllen den Vertrag und die Funktion akzeptiert beide", () => {
  const paket = new Paket("Monitor", 6);
  const brief = new Brief("Rechnung", 85);
  assertEquals(
    versandliste([paket, brief]),
    ["Monitor: 1600 Cent", "Rechnung: 85 Cent"],
  );
});

Deno.test("structural typing: Objekt-Literal ohne implements wird akzeptiert", () => {
  const fremd: Versendbar = {
    bezeichnung: "Eigenbau",
    versandkosten: () => 0,
  };
  assertEquals(versandliste([fremd]), ["Eigenbau: 0 Cent"]);
});
