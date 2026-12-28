import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";
import { expertises } from "../src/lib/expertises.ts";
import { projects } from "../src/lib/projects.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("every expertise has its own illustrated scene, readable at any size", async () => {
  const [scenes, styles] = await Promise.all([read("src/components/expertise-scene.tsx"), read("src/components/expertise-scene.module.css")]);
  for (const { id, photo, visualAlt } of expertises) {
    assert.match(scenes, new RegExp(`\\n  "?${id}"?: \\{`), id);
    assert.ok(visualAlt.length > 25, id);
    if (photo) assert.ok(scenes.includes(photo), photo);
  }
  for (const [, size] of styles.matchAll(/font-size: ([\d.]+)rem/g)) assert.ok(Number(size) * 16 >= 13, `${size}rem`);
});

test("every expertise and project image is present, described and lightweight enough for mobile", async () => {
  const images = [...expertises.filter(({ photo }) => photo).map(({ photo, visualAlt }) => [photo, visualAlt]), ...projects.map(({ image, alt }) => [image, alt])];
  for (const [image, alt] of images) {
    const { size } = await stat(new URL(`../public${image}`, import.meta.url));
    assert.ok(size > 1000 && size < 180000, image);
    assert.ok(alt.length > 25, image);
  }
});

test("the site only publishes photographs of Black teams listed with their credit", async () => {
  const credits = await read("docs/photo-credits.md");
  const files = (await readdir(new URL("../src", import.meta.url), { recursive: true })).filter((file) => /\.(tsx?|css)$/.test(file));
  const sources = (await Promise.all(files.map((file) => read(`src/${file.replaceAll("\\", "/")}`)))).join("\n");
  const photos = new Set([...sources.matchAll(/\/images\/services\/([\w-]+\.webp)/g)].map(([, name]) => name));
  assert.deepEqual([...photos].sort(), ["applications-africa.webp", "communication-africa.webp", "consulting.webp", "data-africa.webp", "formation-africa.webp", "ia-africa.webp", "sites-web.webp"]);
  for (const name of photos) assert.ok(credits.includes(`\`${name}\``), name);
});
