// Les illustrations « -technical.svg » contiennent des animations infinies : chaque carte
// obligeait le navigateur à redessiner toute l'image à chaque trame. Ce script en tire des
// copies fixes, au dessin identique (l'état déjà prévu pour « réduire les animations »).
// Usage : node scripts/still-illustrations.mjs
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("../public/images/services/", import.meta.url);
const target = new URL("fixes/", source);

/** @param {string} svg */
export function freeze(svg) {
  return svg
    .replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "")
    .replace(/@media \(prefers-reduced-motion: reduce\)\{((?:[^{}]*\{[^{}]*\})*)\}/g, "$1");
}

if (process.argv[1]?.endsWith("still-illustrations.mjs")) {
  await mkdir(target, { recursive: true });
  for (const name of (await readdir(source)).filter((file) => file.endsWith("-technical.svg"))) {
    await writeFile(new URL(name, target), freeze(await readFile(new URL(name, source), "utf8")));
  }
}
