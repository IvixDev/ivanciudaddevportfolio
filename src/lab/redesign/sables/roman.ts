const numerals = [
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
] as const;

/** Número romano para la numeración de episodios (1–39 es todo lo que hace falta aquí). */
export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 39) throw new RangeError(`toRoman: ${value} fuera de 1–39`);
  let rest = value;
  let out = "";
  for (const [n, symbol] of numerals) {
    while (rest >= n) {
      out += symbol;
      rest -= n;
    }
  }
  return out;
}
