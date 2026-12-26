import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I died at 12% because you opened Settings to check, and the inspection cost exactly 12%.";
const outDir = process.env.OUTPUT_DIR || "/output";

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error("entry line must be 1-140 non-whitespace characters");
}

process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
