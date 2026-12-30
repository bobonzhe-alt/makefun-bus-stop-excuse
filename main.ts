import { mkdirSync, writeFileSync } from "node:fs";

// The bus pleads its case: one sentence, first person, no second chance.
const excuse =
  "I saw you waving at the stop, but you were holding a leaking coffee in that hand, and since Tuesday's oat-milk redecoration of my doorway I no longer brake for a wave that comes with a beverage.";

const outputPath = "/output/entry.txt";

function deliver(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync(outputPath, text + "\n", "utf8");
  } catch {
    // The doorway stays shut; stdout still tells the story.
  }
  console.log(text);
}

deliver(excuse);
