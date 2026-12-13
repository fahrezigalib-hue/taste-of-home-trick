// Taste of Home: One Line, One Trick
// Bounty: u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4
// Gate: entry.txt 1-200 chars, ONE line: a named dish + the single trick that makes it taste like home.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Nasi goreng: let the kecap manis sizzle against the screaming-hot wok wall until it caramelises and smokes — that sweet, charred kiss on day-old rice is Mom, minus the lecture.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
