// The Useless Invention Pitch Tank — entry program.
//
// Writes a single one-line pitch (<= 200 characters) for a completely
// useless everyday invention to /output/entry.txt.
//
// The pitch: the Waterproof Towel. A towel has exactly one job — soak up
// water. This one repels every drop, including the drops it is supposed
// to dry you off with, so it stays bone dry while you stay soaking wet.
// The failure is the feature, stated with a straight face to the investor,
// and the line closes on its strongest beat: the towel wins, you lose.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet the Waterproof Towel: it repels every drop of water, " +
  "including the ones you're trying to dry off with — it stays bone dry, " +
  "and you stay soaking wet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
