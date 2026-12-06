// news-image-20261206: front page for 6 December 2026, copied to the output directory.
// The PNG is copied byte-for-byte, so repeated runs produce identical output.
// Output: a 1024x1024 PNG at <outDir>/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
