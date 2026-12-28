import assert from "node:assert/strict";
import test from "node:test";
import { answerQuestion } from "../src/lib/assistant.ts";
import { findBudget } from "../src/lib/assistant-intents.ts";

const say = (question, subject) => { const reply = answerQuestion(question, subject); return { ...reply, answer: reply.answer.replace(/\u00a0/g, " ") }; };
const check = (cases) => {
  const wrong = cases.map(([question, pattern]) => [question, pattern, say(question)]).filter(([, pattern, reply]) => !pattern.test(reply.answer));
  assert.deepEqual(wrong.map(([question, pattern, reply]) => `${question} -> ${reply.answer} (attendu ${pattern})`), []);
};

test("amounts are read as visitors write them, and nothing else is taken for money", () => {
  for (const [text, amount] of [["avec 20000 ?", 20_000], ["20 000", 20_000], ["20.000 f", 20_000], ["100k", 100_000], ["25 mille", 25_000], ["1,5 million", 1_500_000], ["cinquante mille francs", 50_000], ["deux cent mille", 200_000], ["à 0 franc", 0]]) assert.equal(findBudget(text)?.amount, amount, text);
  for (const text of ["un site de 5 pages", "en 2027", "10000 visiteurs", "1 million d'utilisateurs", "mon numéro est le 89989304", "3 tranches", "800 élèves"]) assert.equal(findBudget(text), undefined, text);
  assert.equal(findBudget("500 euros")?.foreign, true);
});

test("nothing is ever promised for free or below the starting price", () => {
  const no = /^Non/;
  check([
    ["est ce que vous pouvez créer un site web gratuitement ?", no], ["logo gratuit ?", no], ["faites moi un site gratos", no], ["site web à 0 franc", no], ["vous faites des formations gratuites ?", no], ["ERP gratuit ?", no], ["hébergement gratuit ?", no], ["créer un compte facebook gratuitement", no],
    ["est ce que je peux créer un site web avec 20000 ?", no], ["est ce que je peux créer un site web avec 10000 ?", no], ["application mobile avec 100k", no], ["15000 francs suffisent pour une boutique en ligne ?", no], ["avec 25 mille je peux avoir un logo ?", no], ["cent mille francs pour une application", no], ["je veux vendre mes habits en ligne avec 50 mille", no],
    ["vous travaillez gratuitement pour les ONG ?", /services sont payants/], ["le devis est payant ?", /devis est gratuit/], ["un devis gratuit pour une appli", /devis est gratuit/],
    ["un site à 300 000 fcfa c'est possible ?", /version simple est possible/], ["500 euros pour un site", /prix sont en FCFA/], ["erp avec 20 000", /^Neuralis ERP.*2 500 FCFA par mois/], ["j'ai 5000", /en dessous de nos prix/],
  ]);
});

test("prices, payments and conditions match the pricing page", () => {
  check([
    ["combien par mois pour gérer ma page facebook", /60 000 FCFA par mois/], ["quel est le prix du site le plus cher", /200 000 FCFA/], ["combien coute un site e-commerce avec orange money", /600 000 FCFA/],
    ["peut-on payer en 5 fois", /^Le projet se règle en trois tranches/], ["peut-on payer 10000 par mois", /trois tranches/], ["puis-je payer après la livraison", /trois tranches/], ["c'est trop cher", /version limitée/],
    ["la maintenance coûte combien", /comptés à part/], ["l'hébergement est compris dans le prix ?", /^Non.*comptés à part/], ["campus coûte combien par étudiant", /sur devis/], ["vous acceptez moov money ?", /Orange Money, Moov Money, virement ou espèces/], ["je peux payer en espèces ?", /espèces/], ["quels moyens de paiement acceptez-vous", /virement/], ["combien pour une vidéo publicitaire", /sur devis, selon la durée/], ["prix des flyers", /sur devis, selon le format/], ["une vidéo gratuite ?", /^Non.*sur devis/], ["neuralis erp coûte combien", /2 500 FCFA/], ["essai gratuit de campus", /30 jours.*après étude/],
  ]);
});

test("what the team alone knows is never invented", () => {
  for (const question of ["Qui est le pdg de Neuralis ?", "combien de clients avez-vous", "quelle université utilise campus", "quels sont vos horaires", "je cherche un stage", "mon site est en panne", "mon site a été piraté", "je veux être remboursé", "paiement par chèque", "vous acceptez wave ?", "vous développez des jeux vidéo ?", "comment s'appelle le patron", "livrez-vous un site en 2 jours ?", "un logo en 24h", "la formation dure combien de temps", "est-ce que wassa sugu est gratuit", "vendez-vous des ordinateurs ?", "es-tu un robot ?", "how much for a website"]) {
    const reply = say(question);
    assert.equal(reply.found, false, `${question}: ${reply.answer}`);
    assert.match(reply.answer, /WhatsApp/, question);
  }
  assert.match(say("es-tu un robot ?").answer, /assistant automatique/);
  assert.match(say("pouvez-vous pirater un compte facebook").answer, /^Non, nous ne faisons pas cela/);
  assert.doesNotMatch(say("vous garantissez la première place sur google ?").answer, /^Oui/);
  assert.doesNotMatch(say("c'est quoi l'ia").answer, /Oui|Non/);
  assert.doesNotMatch(say("qui a développé blocktask").answer, /https?:|vercel/);
});

test("simple questions get a simple answer, and special needs are sent for confirmation", () => {
  check([["qui êtes vous", /entreprise tech/], ["vous faites quoi", /sites web/], ["Comment protégez-vous les données des clients ?", /vous décidez qui peut consulter/], ["c'est quoi la différence entre un site et une application", /Un site présente/], ["est-ce que l'erp marche hors connexion", /garde les ventes/], ["je veux une application de livraison", /applications web et mobiles/], ["vous êtes à Dakar ?", /Bamako/], ["vous faites du marketing digital ?", /animons vos comptes/], ["bonsoir vous allez bien", /^Bonjour/], ["je veux un site mais je n'ai pas de logo", /sites professionnels/], ["ça prend combien de temps un site", /calendrier dépend/], ["avez-vous une page facebook", /nous suivre sur/], ["est-ce que je peux modifier le site moi-même", /accès/], ["combien de pages dans le site à 200 000", /nombre de pages/]]);
  assert.equal(say("je veux un site pour ma pharmacie").confirm, false);
  for (const question of ["je veux une application de livraison", "vous faites des sites en wordpress", "campus fonctionne avec moodle ?"]) assert.equal(say(question).confirm, true, question);
});

test("a follow-up question keeps the subject, a new subject replaces it", () => {
  let subject;
  for (const [question, pattern] of [["je veux un site", /site/], ["c'est combien ?", /site professionnel commence/], ["et avec 20000 ?", /^Non : 20 000 FCFA.*site professionnel/], ["c'est gratuit ?", /^Non.*site professionnel/], ["et une application ?", /Android/], ["ça coûte combien", /application web commence/], ["vous êtes où ?", /Bamako/]]) {
    const reply = say(question, subject);
    subject = reply.subject;
    assert.match(reply.answer, pattern, question);
  }
});
