import { mkdirSync as loopMk, writeFileSync as loopWr } from "node:fs";
const loopLine = "Continue around the roundabout. Lap 11: six cars are following us for directions now, so I have started giving them.";
const loopDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
loopMk(loopDir, { recursive: true });
loopWr(loopDir + "/entry.txt", loopLine + "\n", "utf8");
