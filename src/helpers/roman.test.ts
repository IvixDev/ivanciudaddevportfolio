import { describe, expect, it } from "vitest";
import { toRoman } from "./roman";

describe("toRoman", () => {
  it("convierte los episodios habituales", () => {
    expect([1, 2, 3, 4, 5, 6, 9, 14, 39].map(toRoman)).toEqual(["I", "II", "III", "IV", "V", "VI", "IX", "XIV", "XXXIX"]);
  });

  it("rechaza valores fuera de rango", () => {
    expect(() => toRoman(0)).toThrow(RangeError);
    expect(() => toRoman(40)).toThrow(RangeError);
    expect(() => toRoman(2.5)).toThrow(RangeError);
  });
});
