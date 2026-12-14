import { describe, expect, it } from "vitest";
import { buildCodeLineRows } from "../src/lib/codeLines";

describe("buildCodeLineRows", () => {
  it("is deterministic for a seed", () => {
    expect(buildCodeLineRows(7, 12)).toEqual(buildCodeLineRows(7, 12));
  });

  it("differs between seeds", () => {
    expect(buildCodeLineRows(7, 12)).not.toEqual(buildCodeLineRows(8, 12));
  });

  it("builds slow rows in both directions", () => {
    const rows = buildCodeLineRows(7, 12);
    expect(rows).toHaveLength(12);
    expect(rows.every((r) => r.duration >= 40 && r.duration <= 110)).toBe(true);
    expect(rows.some((r) => r.reverse) && rows.some((r) => !r.reverse)).toBe(true);
    expect(rows.every((r) => r.pills.length >= 6)).toBe(true);
  });
});
