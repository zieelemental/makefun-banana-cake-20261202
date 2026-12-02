// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes a single classic banana cake recipe to /output/entry.txt.
// Node 22, standard library only: no network, no randomness, no clock.
// The output is a fixed string, so every run is byte-identical:
// one pound of each main ingredient, weighed in grams too, mixed
// and baked once, with two variations and three fail-proof tips.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `ONE-POUND BANANA CAKE

1 lb (454 g) each: flour, soft butter, caster sugar, eggs (about 9), very ripe bananas (about 4).

Heat oven to 180°C (160°C fan). Grease and line a 23 cm tin. Mash bananas with 1 tsp vanilla and a pinch of salt.

Cream butter and sugar 4 minutes until pale and fluffy. Beat in eggs one at a time, then bananas. Fold in flour and 2 tsp baking powder in two goes, just until no streaks show.

Bake 55-65 minutes until golden and a skewer comes out clean. Cool 15 minutes in the tin, then on a rack. Tender, buttery, caramel-edged, banana in every bite.

VARIATIONS: 1) Chocolate chip: fold in 100 g dark chips and 1 tsp cinnamon. 2) Caramel top: use brown sugar for half the sugar; lay sliced banana and demerara on top.

TIPS: 1) Moist crumb: blackest bananas; stop mixing once the flour disappears. 2) Even rise: room-temperature butter and eggs, middle shelf, no peeking for 40 minutes. 3) Banana flavour: ripest bananas, a pinch of salt, rest overnight - flavour deepens.`;

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, RECIPE, "utf8");
