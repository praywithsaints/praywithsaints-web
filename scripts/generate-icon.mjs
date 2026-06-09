// Circular-masks the existing favicon (src/app/icon.png) — same artwork, just
// clips the corners to a circle (transparent) so it renders round in the tab.
// This does NOT redraw the icon.
//
//   node scripts/generate-icon.mjs

import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const iconPath = join(root, "src/app/icon.png");

const src = readFileSync(iconPath);
// PNG dimensions live in the IHDR chunk (width @16, height @20, big-endian).
const W = src.readUInt32BE(16);
const H = src.readUInt32BE(20);
const r = Math.min(W, H) / 2;
const b64 = src.toString("base64");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><clipPath id="c"><circle cx="${W / 2}" cy="${H / 2}" r="${r}"/></clipPath></defs>
  <image href="data:image/png;base64,${b64}" width="${W}" height="${H}" clip-path="url(#c)"/>
</svg>`;

const out = new Resvg(svg, { fitTo: { mode: "width", value: 512 } }).render().asPng();
writeFileSync(iconPath, out);
console.log(`circular-masked src/app/icon.png (${W}x${H} source → 512px round)`);
