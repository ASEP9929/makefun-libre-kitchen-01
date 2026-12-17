import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Lavender Kitchen Perfume (inspired by Libre; original, not the proprietary formula)",
  "One 20 ml spray bottle, 15.00 g total; fragrance-grade materials, 0.01 g scale.",
  "Top: lavender oil 0.40 g, mandarin oil 0.40 g, blackcurrant bud absolute 0.15 g, petitgrain oil 0.30 g.",
  "Heart: lavender oil 0.40 g, orange blossom absolute 0.45 g, jasmine absolute 0.30 g.",
  "Base: synthetic musk 0.35 g, vanilla absolute 0.25 g, cedarwood oil 0.20 g, ambergris accord 0.15 g.",
  "Perfumer's alcohol: 11.65 g.",
  "Mix: alcohol first, then base, heart and top, swirling after each; cap and shake 10 seconds.",
  "Macerate dark 14 days, shaking gently daily for 7 days; rest 2 days before spraying.",
  "Patch test inside one elbow; wait 24 hours and skip use if red or itchy.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
