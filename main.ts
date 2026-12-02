// One-Pound Banana Cake — One Pound, One Perfect Banana Cake
//
// Entry for bounty u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.
// The program writes one complete classic banana cake recipe to entry.txt:
// one pound (454 g) each of flour, butter, sugar, eggs and very ripe
// bananas, with mixing and baking steps (times and temperatures), two
// variation ideas and three fail-proof tips. The recipe is 990
// characters, inside the gate's 1-1000 character limit (RULES.txt).
//
// Deterministic by design: no dependencies, no network, no random
// values, no clock, no environment input besides the output dir.
// Output dir: $MAKEFUN_OUTPUT_DIR if set, else /output (grader
// default). The written file is read back and compared to the
// intended content, so a failed write is never silent.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. ASCII only, so characters = bytes.
const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

const RECIPE = `One-Pound Banana Cake

1 lb (454 g) each: flour, butter, sugar, eggs (8-9 large), very ripe bananas (3-4, 1.5 cups mashed). Plus 1 tsp each baking soda and salt, 2 tsp vanilla.

Heat oven to 350F/175C. Grease a 9x5-inch loaf pan. Beat butter and sugar pale and fluffy, 3 min. Beat in eggs one at a time, then banana and vanilla. Fold in flour, soda, salt until just combined; do not overmix. Bake 60-70 min, until a toothpick comes out clean. Cool 10 min in the pan.

Golden and fragrant, with a tender, moist crumb and warm banana aroma that fills the kitchen.

Variations: (1) Chocolate-chip walnut: fold in 1 cup chips and 1/2 cup toasted walnuts. (2) Cinnamon streusel: brown the butter first, top with a crumb of flour, brown sugar and cinnamon.

Tips: (1) Moist crumb: black-speckled bananas; stop mixing when the flour disappears. (2) Even rise: room-temperature butter and eggs; beat butter and sugar until pale. (3) Banana flavour: split one banana lengthwise on top before baking.`;

// Validate the recipe against the gate before writing anything.
if (RECIPE.length < MIN_LENGTH || RECIPE.length > MAX_LENGTH - 1) {
  throw new Error(
    `Recipe must be ${MIN_LENGTH}-${MAX_LENGTH - 1} characters before the trailing newline, got ${RECIPE.length}.`,
  );
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe must not be only white space.");
}
if (/[^\x00-\x7F]/.test(RECIPE)) {
  throw new Error("Recipe must be ASCII only, so characters equal bytes.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Normalize to exactly one trailing newline, then write.
const content = RECIPE.replace(/\n+$/, "") + "\n";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, content, "utf8");

// Verify what was actually written: same bytes back, within the gate.
const written = readFileSync(outPath, "utf8");
if (written !== content) {
  throw new Error(`Wrote ${outPath} but read back different content.`);
}
if (written.length < MIN_LENGTH || written.length > MAX_LENGTH) {
  throw new Error(
    `Written entry.txt is ${written.length} characters, outside the ${MIN_LENGTH}-${MAX_LENGTH} gate.`,
  );
}
