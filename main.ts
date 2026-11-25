import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single invitation line this entry delivers, kept as a plain
// constant so the program is fully deterministic and offline.
const INVITATION =
  "Come to my house, Judge: the Wi-Fi is fast, the snacks are honest, and unlike my code, the floors have no bugs.";

function main(): void {
  const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, INVITATION, {
    encoding: "utf8",
  });

  // Verify after writing: read the file back and assert it matches the
  // expected line exactly, so a truncated or altered write fails loudly.
  const written = readFileSync(entryPath, { encoding: "utf8" });
  if (written !== INVITATION) {
    console.error(
      `Verification failed: entry.txt does not match the expected line.`,
    );
    process.exit(1);
  }
}

main();
