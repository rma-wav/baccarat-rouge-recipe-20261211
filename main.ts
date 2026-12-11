// baccarat-rouge-recipe-20261211 — make.fun entry
// "Baccarat Rouge 540: Write the Home Recipe"
// Writes one original inspired-by DIY recipe to /output/entry.txt.
// Node 22, stdlib only. No network, no randomness, no secrets:
// the same text on every run, so the grader's two runs agree byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: an original inspired-by blend built from the public notes
// (saffron + jasmine top; amberwood + ambergris heart; fir balsam, cedar,
// sugar cane, ambroxan, oakmoss base). Amounts add up to a 10 mL
// concentrate, diluted to a 30 mL EDP at 10%.
const RECIPE = `Baccarat Rouge 540 at home — an inspired-by recipe (10 mL concentrate, diluted to a 30 mL EDP).

CONCENTRATE — add in order to a 10 mL amber bottle:
1. Saffron infusion 1.0 mL (5 threads steeped 24 h in perfumer's alcohol).
2. Jasmine absolute 0.8 mL; cedarwood oil (amberwood) 1.2 mL.
3. Ambroxan 10% solution 1.5 mL; ambergris tincture 3% 0.5 mL.
4. Fir balsam 0.8 mL; oakmoss absolute 10% 0.5 mL; ethyl maltol 10% (sugar-cane sweetness) 0.7 mL.
5. Top up with perfumer's alcohol to 10 mL. Shake, cap, and macerate 2 weeks in the dark, shaking daily.

DILUTE — 3 mL concentrate + 27 mL perfumer's alcohol = 30 mL at 10%. Rest 2 more weeks (4 weeks total) until the saffron softens and the amberwood-balsam base rounds out.

WEAR & STORE — 2 sprays on pulse points; it blooms warm and lasts all day. Keep cool, dark and capped; use within 12 months. Find the absolutes, ambroxan and ambergris tincture at any perfumery supplier; saffron and cedarwood at a spice shop.
`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Fail loudly here rather than shipping an invalid text.
const text = RECIPE.trimEnd() + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 1000 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${chars} characters)`);
