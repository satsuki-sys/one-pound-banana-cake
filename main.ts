// One Pound, One Perfect Banana Cake — make.fun entry
// Writes the complete recipe to /output/entry.txt (UTF-8, 1-1000 chars).
// Deterministic and self-contained: no network, no input, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `ONE POUND BANANA CAKE
One pound (454 g) each: plain flour; softened butter; caster sugar; eggs (9 large); very ripe bananas, mashed. Plus 2 tsp baking powder, 1 tsp soda, 1/2 tsp salt, 2 tsp vanilla.
1. Heat oven to 350 F (175 C); grease a 9x13 tin.
2. Cream butter and sugar 4 min until pale and fluffy.
3. Beat in eggs one by one, then vanilla and bananas.
4. Fold in flour, raising agents and salt until mixed.
5. Bake 45-50 min until golden; a skewer comes out clean.
6. Cool 15 min.
Tender buttery crumb; caramelised banana aroma; deep, unmistakable banana flavour.
VARIATIONS: Chocolate walnut: fold in 100 g dark chocolate chunks and 100 g walnuts. Spiced crumble: swap half the sugar for brown sugar, add 1 tsp cinnamon and a butter-flour crumble topping.
TIPS: Moist crumb — use bananas with nearly black skins; their sugars keep the crumb damp. Even rise — cream butter and sugar a full 4 min; the trapped air lifts it. Banana flavour — rest the batter 10 min to deepen the flavour.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
