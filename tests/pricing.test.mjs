import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { expertises } from "../src/lib/expertises.ts";
import { navBar, navMenus } from "../src/lib/navigation.ts";
import { formatFcfa, newYearOffer, offerIsOpen, offerPrice, priceGroups, priceSentence, pricingFaq } from "../src/lib/pricing.ts";
import { projects } from "../src/lib/projects.ts";
import { searchSite } from "../src/lib/site-search.ts";
import { topicPath, topics } from "../src/lib/topics.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const items = priceGroups.flatMap((group) => group.items);
const plain = (text) => text.replace(/\u00a0/g, " ");

test("the New Year offer stops by itself at the end of January, Bamako time", () => {
  assert.equal(offerIsOpen(Date.parse("2027-01-31T23:59:59Z")), true);
  assert.equal(offerIsOpen(Date.parse("2027-02-01T00:00:00Z")), false);
  assert.match(plain(newYearOffer.period), /31 janvier 2027$/);
});

test("every price is a single starting price, halved only when the offer applies", () => {
  assert.equal(new Set(items.map((item) => item.id)).size, items.length);
  for (const item of items) {
    assert.notEqual(item.amount === undefined, item.fixed === undefined, item.id);
    if (item.amount) assert.equal(offerPrice(item.amount), item.amount / 2, item.id);
  }
  assert.deepEqual(items.filter((item) => item.fixed).map((item) => item.id), ["neuralis-erp", "campus"]);
  assert.equal(plain(formatFcfa(1_600_000)), "1 600 000 FCFA");
});

test("the assistant gives the prices of the page, with the offer only while it lasts", () => {
  const during = plain(priceSentence(["site", "reseaux"], true));
  const after = plain(priceSentence(["site", "reseaux"], false));
  assert.match(during, /200 000 FCFA et .*60 000 FCFA par mois\..*Nouvel An : 100 000 FCFA et 30 000 FCFA le premier mois/);
  assert.doesNotMatch(after, /Nouvel An|100 000|30 000/);
  for (const text of [during, after]) assert.match(text, /devis est gratuit/);
  assert.match(plain(JSON.stringify(pricingFaq)), /trois tranches/);
});

test("the pricing page is linked from the menu, the sitemap, the finder and every expertise", async () => {
  assert.deepEqual(navBar.map((item) => item.label), ["Expertises", "Secteurs", "Réalisations", "Tarifs", "À propos"]);
  assert.equal(navBar.length, navMenus.length + 1);
  assert.match(await read("src/app/sitemap.ts"), /"\/tarifs"/);
  assert.match(await read("src/components/expertise-view.tsx"), /\/tarifs#\$\{priceGroup\}/);
  for (const query of ["tarif site web", "prix", "combien ça coûte"]) assert.ok(searchSite(query).some((entry) => entry.href === "/tarifs"), query);
  const pages = new Set([...projects.map((project) => project.path), ...topics.map(topicPath), ...expertises.flatMap((item) => [`/services/${item.id}`, ...item.sections.map((section) => `/services/${item.id}#${section.id}`)])]);
  for (const item of items) assert.ok(pages.has(item.href), item.href);
  for (const expertise of expertises) assert.ok(priceGroups.some((group) => group.id === expertise.group), expertise.id);
});
