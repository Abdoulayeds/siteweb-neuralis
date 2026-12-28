import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { menuLinks, navMenus } from "../src/lib/navigation.ts";
import { projectPages, projects } from "../src/lib/projects.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("each project has its own page, picture, menu entry and demonstration", async () => {
  assert.equal(projects.length, 5);
  assert.equal(new Set(projects.map((project) => project.path)).size, projects.length);
  const links = menuLinks(navMenus.find((menu) => menu.id === "realisations"));
  const page = await read("src/app/projets/[project]/page.tsx");
  for (const project of projects) {
    assert.ok(links.includes(project.path), project.path);
    await access(new URL(`../public${project.image}`, import.meta.url));
    if (project.detail) assert.match(page, new RegExp(`"?${project.id}"?: \\w+Demo`));
  }
});

test("project titles and descriptions fit search results", () => {
  for (const { detail, id } of projectPages) {
    assert.ok(detail.metaTitle.length <= 50, `${id} title ${detail.metaTitle.length}`);
    assert.ok(detail.metaDescription.length >= 120 && detail.metaDescription.length <= 165, `${id} description ${detail.metaDescription.length}`);
  }
});

test("BlockTask and Wassa Sugu are shown without a direct link, and BlockTask without escrow", async () => {
  const demos = await Promise.all((await readdir(new URL("../src/components/demos", import.meta.url))).map((file) => read(`src/components/demos/${file}`)));
  const published = [await read("src/lib/projects.ts"), await read("src/lib/navigation.ts"), await read("src/lib/site-search.ts"), ...demos].join("\n");
  assert.doesNotMatch(published, /onrender\.com|demo\.neuralis-mali\.com/);
  assert.doesNotMatch(published, /séquestre|escrow|blockchain|assourita/i);
});

test("the former Portfolio address leads to the projects page", async () => {
  assert.match(await read("render.yaml"), /source: \/portfolio\s+destination: \/projets\n/);
});
