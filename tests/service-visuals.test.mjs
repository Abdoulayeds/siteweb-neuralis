import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const reducedMotion = /@media \(prefers-reduced-motion:\s*reduce\)/;

test("inner page heroes show a discreet decorative neural constellation", async () => {
  const [hero, styles] = await Promise.all([
    read("src/components/page-hero.tsx"),
    read("src/components/page-hero.module.css"),
  ]);

  assert.match(hero, /import styles from "\.\/page-hero\.module\.css"/);
  assert.match(hero, /data-testid="hero-constellation"/);
  assert.match(hero, /<svg[^>]*aria-hidden="true"/);
  assert.match(hero, /className=\{`absolute /, "decoration stays out of the document flow");
  assert.match(styles, /@keyframes/);
  assert.match(styles, reducedMotion);
});

test("technical service illustrations include a gentle, motion-safe neural pulse layer", async () => {
  const names = ["sites-web", "applications", "plateformes", "data", "ia", "campus", "mobility"];
  for (const name of names) {
    const svg = await read(`public/images/services/${name}-technical.svg`);
    assert.equal((svg.match(/id="neural-pulse"/g) ?? []).length, 1, name);
    assert.match(svg, /@keyframes/, name);
    assert.match(svg, reducedMotion, name);
    assert.match(svg, /Illustration conceptuelle/, name);
    assert.doesNotMatch(svg, /<script|<foreignObject|href=["']https?:/, name);
  }
});
