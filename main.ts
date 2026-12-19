// Late to Work — one-line excuse entry.
// Pure Node: writes the line to entry.txt under MAKEFUN_OUTPUT_DIR and prints it.
const fs = require("node:fs");
const path = require("node:path");

const excuse =
  "Sorry I'm late — my GPS rerouted me through my own bad decisions, and traffic was the least of them.";

function deliver(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

deliver(excuse);
