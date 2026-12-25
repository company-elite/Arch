import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const styles = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

test("studio how cards swing around the pin by 45 degrees in both directions", () => {
  assert.match(styles, /\.studio-how-card-wrap\s*\{[^}]*transform-origin\s*:\s*50%\s+24px/s, "the card pivot should align with the pin center");
  assert.match(styles, /@keyframes\s+studio-how-card-swing\s*\{[\s\S]*?25%\s*\{[^}]*rotate\(45deg\)[^}]*\}[\s\S]*?75%\s*\{[^}]*rotate\(-45deg\)/s, "the swing should reach both 45-degree directions");
  assert.match(styles, /@media\s*\(hover\s*:\s*hover\)\s*and\s*\(pointer\s*:\s*fine\)[\s\S]*?\.studio-how-card-wrap:hover\s*\{[^}]*animation\s*:\s*studio-how-card-swing/s, "only precise hover pointers should start the swing animation");
});

test("studio how card swing is disabled for reduced-motion preferences", () => {
  assert.match(styles, /@media\s*\(prefers-reduced-motion\s*:\s*reduce\)[\s\S]*?studio-how-card-wrap:hover[^}]*animation\s*:\s*none/s, "reduced-motion should disable the hover animation");
});
