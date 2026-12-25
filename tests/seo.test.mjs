import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { campus, campusScreens } from "../src/lib/campus.ts";
import { upcomingProjects } from "../src/lib/projects.ts";
import { seoLandingPages } from "../src/lib/seo-landing-pages.ts";
import { getService } from "../src/lib/service-catalog.ts";
import { searchSite } from "../src/lib/site-search.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const slugs = seoLandingPages.map((page) => page.slug);

test("every landing page is unique, linked and sized for search results", () => {
  for (const field of ["slug", "title", "metaTitle", "metaDescription", "h1", "intro"]) {
    const values = seoLandingPages.map((page) => page[field]);
    assert.equal(new Set(values).size, values.length, `duplicate ${field}`);
  }
  for (const page of [...seoLandingPages, campus]) {
    const name = page.slug ?? page.path;
    assert.ok(`${page.metaTitle} | NEURALIS`.length <= 70, `${name}: title ${page.metaTitle.length + 11}`);
    assert.ok(page.metaDescription.length >= 110 && page.metaDescription.length <= 160, `${name}: description ${page.metaDescription.length}`);
  }
  for (const page of seoLandingPages) {
    assert.ok(getService(page.serviceId), page.slug);
    assert.ok(page.guide?.length, `${page.slug} needs original content`);
    assert.ok(page.related.length >= 3 && !page.related.includes(page.slug), page.slug);
    for (const slug of page.related) assert.ok(slugs.includes(slug), `${page.slug} -> ${slug}`);
  }
});

test("every service has at least one local landing page, and none makes an unprovable claim", () => {
  for (const id of ["sites-web", "applications", "plateformes", "communication", "data", "ia", "formation", "consulting"]) {
    assert.ok(seoLandingPages.some((page) => page.serviceId === id), id);
  }
  const copy = JSON.stringify(seoLandingPages);
  assert.doesNotMatch(copy, /NEURALIS est la meilleure|n°\s?1|numéro un|leader|100 ?%/i);
});

const queries = [
  ["meilleure entreprise au Mali", "/entreprise-informatique-mali"],
  ["entreprise création site web", "/creation-site-web-bamako"],
  ["site internet Bamako", "/creation-site-web-bamako"],
  ["entreprise mobile", "/application-mobile-mali"],
  ["mobile application entreprise Mali", "/application-mobile-mali"],
  ["entreprise application", "/application-mobile-mali"],
  ["création application web", "/developpement-application-mali"],
  ["entreprise dashboard", "/dashboard-data-mali"],
  ["data", "/dashboard-data-mali"],
  ["entreprise IA", "/agent-ia-mali"],
  ["agent ia", "/agent-ia-mali"],
  ["chatbot whatsapp", "/chatbot-ia-mali"],
  ["entreprise formation", "/formation-developpement-web-mobile-bamako"],
  ["formation application mobile", "/formation-developpement-web-mobile-bamako"],
  ["formation ia", "/formation-intelligence-artificielle-bamako"],
  ["formation excel", "/formation-data-bureautique-bamako"],
  ["boutique en ligne", "/site-e-commerce-mali"],
  ["logiciel université", "/neuralis-campus"],
  ["logo et réseaux sociaux", "/communication-digitale-bamako"],
];

test("the service finder understands any word order, accents and filler words", () => {
  for (const [query, expected] of queries) {
    const found = searchSite(query).map((entry) => entry.href);
    assert.ok(found.slice(0, 3).includes(expected), `${query}: ${found.join(", ")}`);
  }
  assert.deepEqual(searchSite("plombier"), []);
});

test("share images are real PNG files, because social networks reject SVG and typeless files", async () => {
  const [route, metadata, landing, service, layout] = await Promise.all([
    read("src/app/partage-neuralis.png/route.tsx"),
    read("src/lib/page-metadata.ts"),
    read("src/app/[landing]/page.tsx"),
    read("src/app/services/[service]/page.tsx"),
    read("src/app/layout.tsx"),
  ]);
  assert.match(route, /force-static/);
  for (const source of [metadata, layout]) assert.match(source, /\/partage-neuralis\.png|SHARE_IMAGE/);
  for (const source of [landing, service]) assert.doesNotMatch(source, /images:[^\n]*service\.image/);
});

test("Campus is presented as available, with real screens and its official address", async () => {
  const project = upcomingProjects.find((item) => /campus/i.test(item.name));
  assert.equal(project.available, true);
  assert.equal(project.href, campus.path);
  assert.equal(upcomingProjects.filter((item) => item.available).length, 1, "ERP and Mobility are still in preparation");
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
