import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { campus, campusScreens } from "../src/lib/campus.ts";
import { projects } from "../src/lib/projects.ts";
import { expertiseGroups, expertises } from "../src/lib/expertises.ts";
import { menuLinks, navMenus } from "../src/lib/navigation.ts";
import { searchEntries, searchSite } from "../src/lib/site-search.ts";
import { topicPath, topics } from "../src/lib/topics.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const anchors = new Set(expertises.flatMap((expertise) => expertise.sections.map((section) => `/services/${expertise.id}#${section.id}`)));

test("every expertise page is unique, complete and sized for search results", () => {
  assert.deepEqual(expertises.map((expertise) => expertise.id).sort(), ["applications", "communication", "consulting", "data", "formation", "ia", "plateformes", "sites-web"]);
  for (const field of ["label", "teaser", "h1", "intro", "metaTitle", "metaDescription"]) {
    const values = expertises.map((expertise) => expertise[field]);
    assert.equal(new Set(values).size, values.length, `duplicate ${field}`);
  }
  for (const page of [...expertises, ...topics, campus]) {
    const name = page.id ?? page.path;
    assert.ok(`${page.metaTitle} | NEURALIS`.length <= 70, `${name}: title ${page.metaTitle.length + 11}`);
    assert.ok(page.metaDescription.length >= 110 && page.metaDescription.length <= 160, `${name}: description ${page.metaDescription.length}`);
  }
  for (const expertise of expertises) {
    assert.ok(expertiseGroups.some((group) => group.id === expertise.group), expertise.id);
    assert.ok(expertise.sections.length >= 2, expertise.id);
    assert.equal(expertise.budget.length, 2, expertise.id);
    assert.ok(expertise.faq.length >= 4 && expertise.faq.length <= 5, expertise.id);
    const ids = [...expertise.sections.map((section) => section.id), "budget", "questions", "sommaire"];
    assert.equal(new Set(ids).size, ids.length, expertise.id);
  }
});

test("expertise pages never repeat a text and make no unprovable claim", () => {
  const texts = [...expertises, ...topics].flatMap((expertise) => [
    expertise.intro,
    ...expertise.sections.flatMap((section) => [section.title, section.text, ...section.points, section.advice?.title, section.advice?.text]),
    ...expertise.budget.map((item) => item.text),
    ...expertise.faq.flatMap((item) => [item.question, item.answer]),
  ]).filter(Boolean);
  const repeated = texts.filter((text, index) => texts.indexOf(text) !== index);
  assert.deepEqual(repeated.filter((text) => text !== "Intelligence artificielle"), []);
  assert.doesNotMatch(JSON.stringify([expertises, topics]), /NEURALIS est la meilleure|n°\s?1|numéro un|leader|100 ?%/i);
});

test("each topic keeps its ranked address, and its expertise only sums it up", async () => {
  // These addresses, titles and headings rank first on Google: check Search Console before changing them.
  assert.deepEqual(topics.map((topic) => [topicPath(topic), topic.metaTitle, topic.h1]), [
    ["/erp-pme-mali", "ERP et outils de gestion pour PME au Mali", "ERP et outils de gestion pour PME au Mali"],
    ["/dashboard-data-mali", "Tableaux de bord, data et Business Intelligence au Mali", "Tableaux de bord et Business Intelligence au Mali"],
    ["/chatbot-ia-mali", "Chatbots IA et automatisation pour entreprises au Mali", "Chatbots IA et automatisation pour entreprises au Mali"],
  ]);
  const titles = [...expertises, ...topics].flatMap((page) => [page.metaTitle, page.metaDescription]);
  assert.equal(new Set(titles).size, titles.length);
  assert.match(await read("src/app/sitemap.ts"), /\.\.\.topics\.map/);
  for (const topic of topics) {
    const ids = [...topic.sections.map((section) => section.id), "budget", "questions", "sommaire"];
    assert.equal(new Set(ids).size, ids.length, topic.id);
    const expertise = expertises.find((item) => item.id === topic.expertiseId);
    const summary = expertise.sections.filter((section) => section.link?.href === topicPath(topic));
    assert.equal(summary.length, 1, topic.id);
    assert.ok(summary[0].points.length <= 3, topic.id);
    assert.ok(navMenus.flatMap(menuLinks).includes(topicPath(topic)), topic.id);
  }
  for (const link of topics.flatMap((topic) => topic.sections.flatMap((section) => section.link ?? []))) {
    if (link.href.includes("#")) assert.ok(anchors.has(link.href), link.href);
  }
});

test("menu and finder links lead to existing expertise sections", () => {
  const links = [...navMenus.flatMap(menuLinks), ...searchEntries.map((entry) => entry.href)].filter((href) => /^\/services\/.*#/.test(href));
  assert.ok(links.length >= 20);
  for (const href of links) assert.ok(anchors.has(href), href);
});

test("former addresses redirect permanently to an existing page", async () => {
  const rules = [...(await read("render.yaml")).matchAll(/- type: redirect\s+source: (\S+)\s+destination: (\S+)/g)];
  const pages = new Set(["/projets", "/services", ...expertises.map((expertise) => `/services/${expertise.id}`)]);
  assert.equal(rules.length, 15);
  for (const topic of topics) assert.ok(!rules.some(([, source]) => source === topicPath(topic)), topic.id);
  assert.equal(new Set(rules.map(([, source]) => source)).size, rules.length);
  for (const [, source, destination] of rules) {
    assert.ok(pages.has(destination), `${source} -> ${destination}`);
    await assert.rejects(access(new URL(`../src/app${source}`, import.meta.url)), source);
  }
});

const queries = [
  ["meilleure entreprise au Mali", "/services/consulting#choisir-un-prestataire"],
  ["entreprise création site web", "/services/sites-web#site-professionnel"],
  ["site internet Bamako", "/services/sites-web#site-professionnel"],
  ["entreprise mobile", "/services/applications#application-mobile"],
  ["mobile application entreprise Mali", "/services/applications#application-mobile"],
  ["entreprise application", "/services/applications#application-mobile"],
  ["création application web", "/services/applications#application-web"],
  ["entreprise dashboard", "/dashboard-data-mali"],
  ["data", "/dashboard-data-mali"],
  ["entreprise IA", "/services/ia#agents-ia"],
  ["agent ia", "/services/ia#agents-ia"],
  ["chatbot whatsapp", "/chatbot-ia-mali"],
  ["entreprise formation", "/services/formation#web-et-mobile"],
  ["formation application mobile", "/services/formation#web-et-mobile"],
  ["formation ia", "/services/formation#intelligence-artificielle"],
  ["formation excel", "/services/formation#data-et-bureautique"],
  ["boutique en ligne", "/services/sites-web#e-commerce"],
  ["logiciel université", "/neuralis-campus"],
  ["logo", "/services/communication#identite-visuelle"],
  ["community manager", "/services/communication#reseaux-sociaux"],
  ["gestion de stock", "/erp-pme-mali"],
];

test("the service finder understands any word order, accents and filler words", () => {
  for (const [query, expected] of queries) {
    const found = searchSite(query).map((entry) => entry.href);
    assert.ok(found.slice(0, 3).includes(expected), `${query}: ${found.join(", ")}`);
  }
  assert.deepEqual(searchSite("plombier"), []);
});

test("share images are real PNG files, because social networks reject SVG and typeless files", async () => {
  const [route, metadata, service, layout] = await Promise.all([
    read("src/app/partage-neuralis.png/route.tsx"),
    read("src/lib/page-metadata.ts"),
    read("src/app/services/[service]/page.tsx"),
    read("src/app/layout.tsx"),
  ]);
  assert.match(route, /force-static/);
  for (const source of [metadata, layout]) assert.match(source, /\/partage-neuralis\.png|SHARE_IMAGE/);
  assert.doesNotMatch(service, /images:[^\n]*image/);
});

test("Campus is presented as available, with real screens and its official address", async () => {
  const project = projects.find((item) => /campus/i.test(item.name));
  assert.equal(project.live, true);
  assert.equal(project.path, campus.path);
  for (const screen of campusScreens) await access(new URL(`../public${screen.image}`, import.meta.url));
  const [sitemap, page] = await Promise.all([read("src/app/sitemap.ts"), read("src/app/neuralis-campus/page.tsx")]);
  assert.match(sitemap, /campus\.path/);
  assert.match(page, /SoftwareApplication/);
  assert.match(page, /campus\.url/);
});

test("les cartes utilisent des illustrations fixes, fidèles aux originaux", async () => {
  const { freeze } = await import("../scripts/still-illustrations.mjs");
  const { readFile } = await import("node:fs/promises");
  for (const name of ["sites-web", "applications", "plateformes", "data", "ia", "campus", "mobility"]) {
    const file = (folder) => readFile(new URL(`../public/images/services/${folder}${name}-technical.svg`, import.meta.url), "utf8");
    const still = await file("fixes/");
    assert.equal(still, freeze(await file("")), name);
    assert.doesNotMatch(still, /@keyframes|@media/, name);
  }
});
