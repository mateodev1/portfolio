import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

const html = () => readOut("index.html");

describe("home", () => {
  it("renders every section in order", () => {
    const ids = ["inicio", "servicios", "como-trabajo", "casos", "quien-soy", "contacto"];
    const positions = ids.map((id) => html().indexOf(`id="${id}"`));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("offers email as the only contact action", () => {
    expect(html()).toContain('href="mailto:mateopedehonta@gmail.com');
    expect(html()).not.toMatch(/wa\.me|whatsapp/i);
  });

  it("links to the recruiter page", () => {
    expect(html()).toContain('href="/sobre-mi/"');
  });

  it("opens external links safely", () => {
    for (const tag of html().match(/<a [^>]*target="_blank"[^>]*>/g) ?? []) {
      expect(tag).toContain('rel="noopener noreferrer"');
    }
  });

  it("has absolute Open Graph metadata", () => {
    expect(html()).toContain('property="og:url" content="https://matdev.site/"');
    expect(html()).toMatch(/property="og:title" content="[^"]+"/);
    expect(html()).toMatch(/property="og:description" content="[^"]+"/);
  });

  it("keeps technical jargon off the home page", () => {
    expect(html()).not.toMatch(/CI\/CD|Docker|Prometheus|ISCO|monorepo/);
  });
});
