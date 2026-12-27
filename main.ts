// Ten Seconds of Nineteen: the song on repeat, and why it never left.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Mr. Brightside — I loop the first ten seconds of that guitar riff on the night bus home, because for ten seconds I'm 19 and nothing has gone wrong yet.";
const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");
console.log(`Ten Seconds of Nineteen: wrote ${target} (${line.length} characters)`);
