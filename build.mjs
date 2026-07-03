/**
 * Pour & Pull — production build script
 * Run: node build.mjs
 * Output: index.html (no Babel warning, no CDN dependency for React in prod)
 */

import { readFileSync, writeFileSync } from "fs";
import { transformSync } from "@babel/core";

const html = readFileSync("pour-and-pull.html", "utf8");

// Extract JSX between <script type="text/babel"> ... </script>
const jsxMatch = html.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);
if (!jsxMatch) { console.error("Could not find JSX block"); process.exit(1); }
const jsxSource = jsxMatch[1];

// Compile JSX → plain JS
const result = transformSync(jsxSource, {
  presets: [
    ["@babel/preset-react", { runtime: "classic" }],
    ["@babel/preset-env", { targets: "defaults", modules: false }],
  ],
  sourceMaps: false,
});

if (!result?.code) { console.error("Babel transform failed"); process.exit(1); }

// Build production HTML:
// - Remove babel-standalone CDN script tag
// - Replace <script type="text/babel"> with compiled <script>
// - Keep React + ReactDOM from CDN (tiny, well-cached)
let output = html
  .replace(
    `  <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.2/babel.min.js"></script>\n`,
    ""
  )
  .replace(
    /<script type="text\/babel">[\s\S]*?<\/script>/,
    `<script>\n${result.code}\n</script>`
  );

writeFileSync("index.html", output, "utf8");
console.log("✅ Built index.html — ready to deploy to GitHub Pages.");
