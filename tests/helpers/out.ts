import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = join(process.cwd(), "out");

export function readOut(path: string): string {
  const file = join(OUT_DIR, path);
  if (!existsSync(file)) {
    throw new Error(`Missing out/${path}. Run npm run build first.`);
  }
  return readFileSync(file, "utf8");
}
