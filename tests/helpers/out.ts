import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = join(process.cwd(), "out");

export function readOut(path: string): string {
  const file = join(OUT_DIR, path);
  if (!existsSync(file)) {
    throw new Error(`Missing out/${path}. Run npm run build first.`);
  }
  return readFileSync(file, "utf8");
}

/** Every stylesheet the static export ships, concatenated. */
export function readOutCss(): string {
  const dir = join(OUT_DIR, "_next", "static", "css");
  if (!existsSync(dir)) {
    throw new Error("Missing out/_next/static/css. Run npm run build first.");
  }
  return readdirSync(dir)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(join(dir, file), "utf8"))
    .join("\n");
}
