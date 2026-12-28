import assert from "node:assert/strict";
import test from "node:test";
import { answerQuestion, assistantEntries, starterQuestions } from "../src/lib/assistant.ts";
import { expertises } from "../src/lib/expertises.ts";
import { priceGroups } from "../src/lib/pricing.ts";
import { projects } from "../src/lib/projects.ts";
import { topicPath, topics } from "../src/lib/topics.ts";

const understood = [
  ["Combien coûte un site web ?", "/tarifs#creer"],
  ["c'est combien une application mobile", "/tarifs#creer"],
  ["prix d'un logo", "/tarifs#creer"],
  ["tarif formation excel", "/tarifs#developper"],
  ["prix chatbot whatsapp", "/tarifs#organiser"],
  ["combien coute un ERP", "/tarifs#organiser"],
  ["quels sont vos tarifs", "/tarifs"],
  ["vous faites des applis android ?", "/services/applications"],
  ["je veux une aplication mobile", "/services/applications"],
  ["je veux vendre mes produits en ligne", "/services/sites-web#e-commerce"],
  ["logiciel pour gérer le stock de ma boutique", "/projets/neuralis-erp"],
  ["logiciel pour université", "/neuralis-campus"],
  ["vous gérez facebook et instagram ?", "/services/communication"],
  ["où êtes-vous situés", "/contact"],
  ["votre numéro de téléphone", "/contact"],
  ["je veux parler à une personne", "/contact"],
  ["Comment avoir un devis ?", "/contact"],
  ["peut-on payer avec orange money", "/tarifs#questions"],
  ["mes clients peuvent payer par orange money sur le site ?", "/services/sites-web#questions"],
  ["faites-vous des vidéos publicitaires", "/services/communication#reseaux-sociaux"],
  ["impression de flyers et cartes de visite", "/services/communication#identite-visuelle"],
  ["combien de temps pour créer un site", "/services/sites-web#questions"],
  ["est-ce que la formation donne un certificat", "/services/formation#questions"],
  ["montrez-moi vos réalisations", "/projets"],
  ["que faites-vous de mes données personnelles", "/confidentialite"],
  ["je veux automatiser mes tâches avec l'IA", "/services/ia"],
  ["bjr je veux un site", "/services/sites-web"],
  ["site pour mon restaurant combien ?", "/tarifs#creer"],
  ["j'ai une école, que proposez vous", "/services/plateformes#lms-ecoles"],
  ["ERP c'est quoi", "/erp-pme-mali"],
  ["ça marche sans internet ?", "/projets/neuralis-erp"],
  ["hébergement et nom de domaine", "/services/sites-web"],
  ["référencement google", "/services/sites-web"],
  ["je veux apprendre à coder", "/services/formation"],
  ["créer page facebook", "/services/communication"],
  ["combien coute neuralis campus", "/neuralis-campus"],
  ["puis-je payer en plusieurs fois", "/tarifs#questions"],
  ["paiement en 3 tranches", "/tarifs#questions"],
  ["le devis est gratuit ?", "/tarifs#questions"],
  ["prix dashboard power bi", "/tarifs#organiser"],
  ["vous travaillez avec les petites entreprises ?", "/a-propos#methode"],
];

test("the assistant finds the prepared answer, whatever the wording", () => {
  const wrong = understood.map(([query, href]) => [query, href, answerQuestion(query)]).filter(([, href, reply]) => reply.link?.href !== href);
  assert.deepEqual(wrong.map(([query, href, reply]) => `${query}: ${reply.link?.href ?? "aucune"} au lieu de ${href}`), []);
});

test("the assistant leads to the team instead of guessing", () => {
  for (const query of ["Qui a gagné le match hier ?", "quel temps fait-il à Paris", "recette du thiéboudienne", "vendez-vous des voitures d'occasion", "azertyuiop", "Vendez-vous des voitures ?", "faites-vous des gâteaux ?", "réparez-vous les téléphones cassés ?", "combien coûte une voiture ?", "écris-moi un poème", "???", "vous recrutez ?", "président de la république"]) {
    const reply = answerQuestion(query);
    assert.equal(reply.found, false, `${query}: ${reply.answer}`);
    assert.match(reply.answer, /WhatsApp.*e-mail/);
  }
  assert.equal(answerQuestion("Bonjour !").found, true);
});

test("prepared questions are unique, answer themselves and link to existing pages", () => {
  const pages = new Set(["/services", "/a-propos", "/contact", "/projets", "/confidentialite", "/neuralis-campus", ...projects.map((project) => project.path)]);
  for (const [path, content] of [...expertises.map((item) => [`/services/${item.id}`, item]), ...topics.map((item) => [topicPath(item), item])]) {
    for (const id of ["", "#budget", "#questions", ...content.sections.map((section) => `#${section.id}`)]) pages.add(path + id);
  }
  pages.add("/a-propos#methode");
  for (const path of ["", "#questions", ...priceGroups.map((group) => `#${group.id}`)]) pages.add(`/tarifs${path}`);
  const questions = assistantEntries.map((entry) => entry.question);
  assert.deepEqual(questions.filter((question, position) => questions.indexOf(question) !== position), []);
  for (const entry of assistantEntries) {
    assert.ok(pages.has(entry.link.href), entry.link.href);
    const reply = answerQuestion(entry.question);
    assert.equal(reply.answer, entry.answer);
    for (const suggestion of reply.suggestions) assert.ok(questions.includes(suggestion));
  }
  for (const question of starterQuestions) assert.ok(questions.includes(question), question);
});
