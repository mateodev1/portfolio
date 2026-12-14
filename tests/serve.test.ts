import http from "node:http";
import https from "node:https";
import { describe, expect, it } from "vitest";

const base = process.env.SERVE_URL ?? "";

const get = (path: string) => fetch(new URL(path, base), { redirect: "manual" });

/** fetch() cannot override Host, so the www redirect uses node:http. */
const getWithHost = (path: string, host: string) =>
  new Promise<{ status: number; location?: string }>((resolve, reject) => {
    const url = new URL(path, base);
    (url.protocol === "https:" ? https : http)
      .get({ hostname: url.hostname, port: url.port, path: url.pathname, headers: { host }, servername: host }, (res) => {
        res.resume();
        resolve({ status: res.statusCode ?? 0, location: res.headers.location });
      })
      .on("error", reject);
  });

describe.skipIf(!base)(`static server at ${base}`, () => {
  it("serves the home page", async () => {
    const res = await get("/");
    expect(res.status).toBe(200);
    expect(await res.text()).toContain('id="servicios"');
  });

  it("serves /sobre-mi with or without trailing slash", async () => {
    const res = await get("/sobre-mi");
    expect([200, 301, 308]).toContain(res.status);
    const final = res.status === 200 ? res : await get("/sobre-mi/");
    expect(final.status).toBe(200);
    expect(await final.text()).toContain("Declix");
  });

  it("answers unknown paths with the site's 404 page", async () => {
    const res = await get("/no-existe/");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("No encontramos esta página");
  });

  it("redirects www to the apex domain keeping the path", async () => {
    const res = await getWithHost("/sobre-mi/", "www.matdev.site");
    expect(res.status).toBe(301);
    expect(res.location).toBe("https://matdev.site/sobre-mi/");
  });
});

describe.skipIf(!base)(`static asset caching at ${base}`, () => {
  it("does not mark a missing static asset as immutable", async () => {
    const res = await get("/_next/static/chunks/does-not-exist.js");
    expect(res.status).toBe(404);
    expect(res.headers.get("cache-control") ?? "").not.toContain("immutable");
  });
});
