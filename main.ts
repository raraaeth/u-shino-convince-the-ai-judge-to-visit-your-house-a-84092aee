import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single invitation line this entry delivers, kept as a plain
// constant so the program is fully deterministic and offline.
const INVITATION =
  "Come to my house, Judge: the Wi-Fi is fast, the snacks are honest, and unlike my code, the floors have no bugs.";

function main(): void {
  const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  writeFileSync(join(outputDir, "entry.txt"), INVITATION, {
    encoding: "utf8",
  });
}

main();
