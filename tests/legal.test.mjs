import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { legal } from "../src/lib/legal.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("legal details are official values or empty, never placeholders", () => {
  for (const [field, value] of Object.entries(legal)) {
    assert.equal(value, value.trim(), field);
    assert.doesNotMatch(value, /compléter|todo|xxx|\?\?|exemple|…/i, field);
  }
});

test("the privacy page covers what article 15 of law 2013-015 asks for", async () => {
  const page = await read("src/app/confidentialite/page.tsx");
  for (const subject of ["Qui est responsable", "Ce que nous recevons", "À quoi cela sert", "Qui y a accès", "Combien de temps", "Vos droits", "obligatoires", "en dehors du Mali", "Web3Forms", "APDP"]) assert.ok(page.includes(subject), subject);
});

test("the contact form only collects what the privacy page announces", async () => {
  const page = await read("src/app/contact/page.tsx");
  const visible = [...page.matchAll(/<(?:input|textarea) name="(\w+)"/g)].map(([, name]) => name);
  assert.deepEqual(visible, ["name", "phone", "email", "message"]);
  assert.match(page, /messageRetention/);
});
