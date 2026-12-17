import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Mahogany Teakwood, Inspired-By — an original blend from the public notes, not the proprietary formula. One 240 ml jar, 198 g poured.
Weigh: 180 g soy container wax; 18 g fragrance oil (10% load): 7 g rich mahogany, 6 g black teakwood, 3 g dark oak, 2 g frosted lavender; one CD-14 cotton wick, about 1 g. Mahogany and teakwood carry the warm woods, oak dries the base, a little lavender lifts it without turning floral.
1. Stick the wick dead-centre in a clean, dry jar; hold it straight with a pencil across the rim.
2. Melt wax in a jug set in simmering water to 75°C/170°F, stirring now and then — never over direct flame.
3. Off heat, cool to 65°C/150°F, add all 18 g fragrance, stir slowly 2 minutes so it binds, not pools.
4. At 60°C/140°F pour slowly in one steady stream, leaving 1 cm headroom.
5. Rest undisturbed 24 hours, trim wick to 5 mm, cure lidded 10 days before lighting.
Safety: never leave it burning unattended, and stop at the last 1 cm of wax.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
