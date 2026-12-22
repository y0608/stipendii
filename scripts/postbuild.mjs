// GitHub Pages picks the Content-Type from the file extension, and Next writes share images
// as extensionless "opengraph-image" files. Rename them to .png and point the pages at them.
import { readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const OUT = path.join(import.meta.dirname, "..", "out");
let images = 0;
let pages = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) {
      walk(p);
    } else if (name === "opengraph-image") {
      renameSync(p, `${p}.png`);
      images++;
    } else if (name.endsWith(".html") || name.endsWith(".txt")) {
      const text = readFileSync(p, "utf8");
      const next = text.replaceAll("/opengraph-image?", "/opengraph-image.png?");
      if (next !== text) {
        writeFileSync(p, next);
        pages++;
      }
    }
  }
}

walk(OUT);
console.log(`postbuild: ${images} share images renamed, ${pages} files updated`);
