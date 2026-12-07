import { mkdirSync as gpsMkdir, writeFileSync as gpsWrite } from "node:fs";
const gpsOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gpsEntryText = "This is the third time we have passed this gas station. He waves now. Wave back.";
gpsMkdir(gpsOutDir, { recursive: true });
gpsWrite(`${gpsOutDir}/entry.txt`, gpsEntryText);
