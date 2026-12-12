import { describe, expect, it } from "vitest";
import { cases, processSteps, profile, services, site } from "../src/content";

const allStrings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : value && typeof value === "object"
      ? Object.values(value).flatMap(allStrings)
      : [];

const content = { site, services, processSteps, cases, profile };

describe("content", () => {
  it("never promises a low price", () => {
    for (const text of allStrings(content)) {
      expect(text).not.toMatch(/barat|económic|low.?cost|precio bajo/i);
    }
  });

  it("uses the canonical site data", () => {
    expect(site.url).toBe("https://matdev.site");
    expect(site.email).toBe("mateopedehonta@gmail.com");
    expect(site.links.github).toBe("https://github.com/mateodev1");
  });

  it("only links over https", () => {
    const urls = allStrings(content).filter((text) => /^[a-z]+:\/\//.test(text));
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });

  it("has the planned home structure", () => {
    expect(services.map((s) => s.id)).toEqual(["sistemas", "tiendas", "mvp", "ia"]);
    expect(processSteps).toHaveLength(3);
    expect(cases.map((c) => c.id)).toEqual(["agro-prevision", "tienda-supermercado", "serengpt"]);
  });

  it("matches the LinkedIn experience", () => {
    expect(profile.experience.map((e) => [e.company, e.start, e.end])).toEqual([
      ["Declix", "2024-12", null],
      ["Freelance", "2024-05", "2024-12"],
    ]);
    expect(profile.projects[0]).toMatchObject({
      name: "Agro Previsión",
      url: "https://agroprevision.com.ar",
      start: "2026-10",
    });
  });
});
