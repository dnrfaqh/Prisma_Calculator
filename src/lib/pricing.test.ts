import { expect, test } from "vitest";
import { finalPrice, formatPrice, toSen } from "./pricing";

test("contoh PRD bagian 4", () => {
  expect(["15", "20", "25", "35"].map((m) => finalPrice(10000000, m))).toEqual([131000, 139000, 148000, 171000]);
});
test("margin tidak valid", () => {
  for (const m of ["", "-1", "100", "abc"]) expect(finalPrice(10000000, m)).toBeNull();
});
test("desimal / sen", () => {
  expect(formatPrice("100000,5")).toBe("100.000,5");
  expect(toSen("100.000,5")).toBe(10000050);
  expect(finalPrice(10000000, "25")).toBe(148000);
  expect(finalPrice(10000001, "25")).toBe(148500);
});
