import { describe, expect, it } from "vitest";
import { cases, plans, processSteps, profile, services, site } from "../src/content";

const allStrings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : value && typeof value === "object"
      ? Object.values(value).flatMap(allStrings)
      : [];

const content = { site, services, plans, processSteps, cases, profile };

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

  it("offers the three planned plans", () => {
    expect(plans.map((p) => [p.id, p.price])).toEqual([
      ["landing", "desde USD 80"],
      ["sistema", "desde USD 200"],
      ["a-medida", "A charlar"],
    ]);
    expect(plans.filter((p) => p.recommended).map((p) => p.id)).toEqual(["sistema"]);
    expect(plans.find((p) => p.id === "sistema")?.maintenance).toMatch(/USD 10\/mes/);
    expect(plans.find((p) => p.id === "a-medida")?.maintenance).toBeUndefined();
  });

  it("never promises guaranteed uptime or refunds", () => {
    for (const text of allStrings(plans)) {
      expect(text).not.toMatch(/99[,.]9|alta disponibilidad|garant|devol|reembols/i);
    }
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
