import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const headline =
  "Last Crypto Exchange Freezes Withdrawals Forever, Rebrands As Museum Of Other People's Money; Admission Cash Only";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline + "\n", "utf8");
console.log(headline);
console.log(`chars=${headline.length}`);
