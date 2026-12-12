import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

describe("static export", () => {
  it("generates the home page", () => {
    expect(readOut("index.html")).toContain("<html");
  });

  it("does not ship removed routes", () => {
    expect(existsSync("out/login")).toBe(false);
    expect(existsSync("out/dashboard")).toBe(false);
    expect(existsSync("out/api")).toBe(false);
  });
});
