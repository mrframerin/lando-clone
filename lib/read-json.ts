import fs from "node:fs";
import path from "node:path";

export function readJson<T>(relativePath: string) {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), relativePath), "utf8")) as T;
}
