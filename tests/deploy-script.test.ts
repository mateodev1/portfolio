import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const script = readFileSync("scripts/deploy.sh", "utf8");
const readme = readFileSync("deploy/README.md", "utf8");

describe("deploy script", () => {
  it("recreates the web container so a changed Caddyfile is picked up", () => {
    expect(script).toMatch(/up -d --force-recreate web/);
  });

  it("fails if the tunnel is not running after the deploy", () => {
    expect(script).toMatch(/ps --status running --services/);
    expect(script).toMatch(/curl -fsS[^\n]*https:\/\/matdev\.site/);
  });

  it("documents credentials readable by the nonroot cloudflared user", () => {
    expect(readme).toMatch(/chmod 644 [^\n]*cloudflare_credentials/);
  });
});
