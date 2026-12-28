import assert from "node:assert/strict";
import test from "node:test";
import { expertises } from "../src/lib/expertises.ts";
import { navMenus } from "../src/lib/navigation.ts";
import { projects } from "../src/lib/projects.ts";
import { sectors } from "../src/lib/sectors.ts";
import { topicPath, topics } from "../src/lib/topics.ts";

test("each sector leads to an existing answer, never listed twice", () => {
  const targets = new Set([...topics.map(topicPath), ...expertises.flatMap((expertise) => [`/services/${expertise.id}`, ...expertise.sections.map((section) => `/services/${expertise.id}#${section.id}`)])]);
  const links = sectors.flatMap((sector) => sector.situations.map((situation) => situation.href));
  for (const sector of sectors) assert.equal(sector.situations.length, 3, sector.id);
  for (const href of links) assert.ok(targets.has(href), href);
  assert.equal(new Set(links).size, links.length);
});

test("each project illustrates one sector at most", () => {
  const demos = sectors.flatMap((sector) => sector.demo ? [sector.demo.project] : []);
  assert.equal(new Set(demos).size, demos.length);
  for (const id of demos) assert.ok(projects.some((project) => project.id === id), id);
});

test("the menu and the page list the same sectors in the same order", () => {
  const menu = navMenus.find((item) => item.id === "secteurs");
  assert.deepEqual(menu.groups.flatMap((group) => group.entries.map((entry) => entry.href)), sectors.map((sector) => `/solutions#${sector.id}`));
});
