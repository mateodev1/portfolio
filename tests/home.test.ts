import { describe, expect, it } from "vitest";
import { readOut, readOutCss } from "./helpers/out";

const html = () => readOut("index.html");
const css = () => readOutCss();

describe("home", () => {
  it("renders every section in order", () => {
    const ids = ["inicio", "servicios", "planes", "como-trabajo", "casos", "quien-soy", "contacto"];
    const positions = ids.map((id) => html().indexOf(`id="${id}"`));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("shows the plans with a mail action each", () => {
    expect(html()).toContain("desde USD 80");
    expect(html()).toContain("desde USD 200");
    expect(html()).toContain("Recomendado");
    expect(html()).toContain(`subject=${encodeURIComponent("Plan: Sistema o plataforma")}`);
    expect(html()).toContain('href="/#planes"');
  });

  it("names the plan in each plan button for screen readers", () => {
    expect(html()).toContain('aria-label="Quiero una landing: Landing"');
    expect(html()).toContain('aria-label="Quiero este plan: Sistema o plataforma"');
    expect(html()).toContain('aria-label="Charlemos: Proyecto a medida"');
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

  it("uses the animated background instead of the images", () => {
    // Count rendered elements only: the RSC payload repeats the attribute name.
    expect(html().match(/<div[^>]*data-code-lines/g)).toHaveLength(2);
    expect(html()).not.toContain("/bg/Intro.png");
    expect(html()).not.toContain("/bg/Contacts.png");
  });

  it("stops the background under reduced motion", () => {
    expect(/prefers-reduced-motion:\s*reduce/.test(css())).toBe(true);
    expect(css().includes("code-lines-drift")).toBe(true);
  });

  it("wraps the sections below the hero in reveal containers", () => {
    expect(html().match(/<div[^>]*data-reveal/g)).toHaveLength(6);
  });

  it("only hides reveal content when JavaScript is running", () => {
    expect(/\.js \[data-reveal\]:not\(\[data-visible\]\)/.test(css())).toBe(true);
    expect(/(^|\})\[data-reveal\]\s*\{[^}]*opacity:\s*0/.test(css())).toBe(false);
  });

  it("marks the document as scripted before paint", () => {
    expect(html()).toContain('document.documentElement.classList.add("js")');
  });

  it("staggers the hero entrance", () => {
    expect(html().match(/hero-enter/g)!.length).toBeGreaterThanOrEqual(4);
    expect(css().includes("enter-up")).toBe(true);
  });

  it("gives cards and primary buttons a hover response", () => {
    expect(html().match(/class="[^"]*card-lift/g)!.length).toBeGreaterThanOrEqual(8);
    expect(html().match(/class="[^"]*btn-press/g)!.length).toBeGreaterThanOrEqual(5);
    expect(css().includes(".card-lift:hover")).toBe(true);
  });

  it("shows the sections again if the page scripts never start", () => {
    expect(html()).toContain('classList.remove("js")');
    expect(html()).toContain("__revealReady");
  });
});
