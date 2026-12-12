import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

/** Bytes of JS a modern browser downloads (noModule polyfills are skipped). */
const scriptBytes = (page: string) =>
  [...readOut(page).matchAll(/<script src="([^"]+\.js)"([^>]*)>/g)]
    .filter(([, , attrs]) => !/noModule/i.test(attrs))
    .map(([, src]) => statSync(`out${src}`).size)
    .reduce((total, size) => total + size, 0);

describe("client JavaScript", () => {
  // The site has no interactivity: only the Next.js runtime should ship
  // (about 340 KB raw). Unused UI components pushed it past 600 KB.
  it.each(["index.html", "sobre-mi/index.html"])("%s stays under 400 KB of raw JS", (page) => {
    expect(scriptBytes(page)).toBeLessThan(400_000);
  });
});
