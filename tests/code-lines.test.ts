import { describe, expect, it } from "vitest";
import { buildCodeLineRows, MIN_SET_WIDTH, PILL_GAP } from "../src/lib/codeLines";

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

  // The loop shifts by one pill set, so a set narrower than the screen leaves a gap.
  it.each([7, 23, 1, 99])("covers a 4K-wide screen with one pill set (seed %i)", (seed) => {
    expect(MIN_SET_WIDTH).toBeGreaterThanOrEqual(3840);
    for (const { pills } of buildCodeLineRows(seed, 14)) {
      const setWidth = pills.reduce((total, pill) => total + pill.width + PILL_GAP, 0);
      expect(setWidth).toBeGreaterThanOrEqual(MIN_SET_WIDTH);
    }
  });
});
