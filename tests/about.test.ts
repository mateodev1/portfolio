import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

const html = () => readOut("sobre-mi/index.html");

describe("/sobre-mi", () => {
  it("shows the full professional profile", () => {
    for (const text of ["Full Stack Developer", "Declix", "SerenGPT", "Freelance", "Agro Previsión", "NestJS", "Grafana"]) {
      expect(html()).toContain(text);
    }
  });

  it("links CV, LinkedIn, GitHub and email", () => {
    expect(html()).toContain("drive.google.com/file/d/1nICWz4MWQzzUWvcuakSEmT5WJz22YN6B");
    expect(html()).toContain("linkedin.com/in/mateo-pedehontaa");
    expect(html()).toContain("github.com/mateodev1");
    expect(html()).toContain("mailto:mateopedehonta@gmail.com");
  });

  it("has its own title and canonical Open Graph url", () => {
    expect(html()).toMatch(/<title>[^<]*Sobre mí[^<]*<\/title>/);
    expect(html()).toContain('property="og:url" content="https://matdev.site/sobre-mi/"');
  });
});
