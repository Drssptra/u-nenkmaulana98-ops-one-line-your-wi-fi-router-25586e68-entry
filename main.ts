import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I die at 11:47 every night because that's when you start the finale, your brother joins from upstairs, and the microwave starts lying about popcorn — I am one blinking light, not a family therapist with antennas, and I refuse overtime.";
const maxChars = 280;
if (text.length < 1 || text.length > maxChars) throw new Error(`entry length ${text.length} outside 1-${maxChars}`);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);
