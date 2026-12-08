const gpsLine = "In 300 metres, turn left. I have alerted traffic police, two helicopters and one search dog; ETA 6 minutes. They are looking for me.";
import { mkdirSync, writeFileSync } from "node:fs";
const gpsOut = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(gpsOut, { recursive: true });
writeFileSync(`${gpsOut}/entry.txt`, gpsLine + "\n");
