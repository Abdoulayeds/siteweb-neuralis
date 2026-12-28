import { businessInfo } from "./business-info.ts";
import { directReply, findBudget, findSubject, flatten, subjects, type Subject } from "./assistant-intents.ts";
import { campus, campusFaq } from "./campus.ts";
import { expertises } from "./expertises.ts";
import { homeQuestions } from "./home-questions.ts";
import { erpMonthlyPrice } from "./projects.ts";
import { offerIsOpen, offerQuestion, priceSentence, pricingFaq } from "./pricing.ts";
import { topicPath, topics } from "./topics.ts";

/**
 * Annuaire de l’assistant : des questions et des réponses préparées, sans IA et sans envoi de données.
 * Les réponses détaillées viennent des pages du site. N’ajouter ici que des faits confirmés.
 */
export type AssistantEntry = {
  question: string;
  answer: string;
  /** Page à consulter pour en savoir plus. */
  link?: { label: string; href: string };
  /** Autres mots employés par les visiteurs pour la même question. */
  terms?: string;
};

const page = (label: string, href: string) => ({ label, href });
const contact = page("Contact", "/contact");
const pricing = page("Tarifs", "/tarifs");

/** Réponses courtes aux demandes les plus courantes. */
const essentials: AssistantEntry[] = [
  { question: "Quels services proposez-vous ?", answer: "Nous créons des sites web, des applications et des plateformes de gestion. Nous proposons aussi la communication digitale, la data, l’IA, la formation et le conseil.", link: page("Nos expertises", "/services"), terms: "service proposer offre expertise solution activite metier faites vendez aider" },
  { question: "Qui est NEURALIS ?", answer: "NEURALIS est une entreprise tech basée à Bamako. Nous concevons des outils numériques pour les entreprises, les écoles et les organisations au Mali.", link: page("À propos", "/a-propos"), terms: "neuralis entreprise societe agence presentation equipe qui etes" },
  { question: "Où êtes-vous situés ?", answer: "Nous sommes à Bamako, au Mali. Écrivez-nous avant de vous déplacer, pour convenir d’un rendez-vous.", link: contact, terms: "adresse situe localisation bureau lieu trouver ville quartier rendez visite" },
  { question: "Comment vous contacter ?", answer: `Par WhatsApp ou téléphone au ${businessInfo.phoneDisplay}, ou par e-mail à ${businessInfo.email}.`, link: contact, terms: "contact contacter joindre appeler telephone numero mail email whatsapp parler personne humain expert conseiller" },
  { question: "Comment demander un devis ?", answer: "Décrivez votre besoin en quelques lignes, par WhatsApp, par e-mail ou depuis la page Contact. Le devis est gratuit, et un cahier des charges n’est pas nécessaire.", link: contact, terms: "devis proposition demander commencer demarrer projet lancer estimation" },
  { question: "Quels sont vos prix ?", answer: "Chaque solution a un prix de départ, affiché sur la page Tarifs. Le devis est gratuit, et le projet se règle en trois tranches.", link: pricing, terms: "prix general solution grille liste" },
  { question: "Pouvez-vous créer un site web ?", answer: "Oui : site professionnel ou boutique en ligne, adapté au téléphone, avec contact par WhatsApp.", link: page("Sites web", "/services/sites-web"), terms: "site web internet vitrine creer creation page refonte refaire restaurant hotel ong cabinet entreprise" },
  { question: "Pouvez-vous créer une boutique en ligne ?", answer: "Oui, avec un catalogue, les prix, le stock et un parcours de commande adapté à vos clients.", link: page("Site e-commerce", "/services/sites-web#e-commerce"), terms: "boutique ligne ecommerce vendre vente produit catalogue commande magasin internet creer" },
  { question: "Pouvez-vous créer une application mobile ?", answer: "Oui, pour Android et iOS, ou sous forme d’application web qui s’ouvre dans le navigateur du téléphone.", link: page("Applications", "/services/applications"), terms: "application mobile android iphone ios telephone creer developper logiciel" },
  { question: "Avez-vous un logiciel de caisse et de stock ?", answer: `Oui, Neuralis ERP suit les ventes, le stock et le crédit des clients, même quand le réseau coupe. L’abonnement commence à ${erpMonthlyPrice} par mois, après 30 jours d’essai.`, link: page("Neuralis ERP", "/projets/neuralis-erp"), terms: "logiciel caisse stock commerce boutique magasin vente gestion credit client quincaillerie gerer erp" },
  { question: "Avez-vous un logiciel pour les universités ?", answer: `Oui, ${campus.name} réunit la scolarité, la caisse, les notes et les cours en ligne autour d’un seul dossier étudiant.`, link: page(campus.name, campus.path), terms: "universite campus logiciel scolarite etudiant institut superieur gestion gerer" },
  { question: "Avez-vous une solution pour les écoles ?", answer: "Oui. Un LMS réunit les cours, les inscriptions et le suivi des élèves ou des apprenants.", link: page("LMS pour écoles", "/services/plateformes#lms-ecoles"), terms: "ecole lms lycee college eleve scolaire cours ligne plateforme solution gestion gerer" },
  { question: "Quelles formations proposez-vous ?", answer: "Développement web et mobile, intelligence artificielle, data et bureautique, dont Excel. Sur place ou à distance.", link: page("Formation", "/services/formation"), terms: "formation former apprendre cours excel word bureautique developpement programmation coder programmer stage atelier ligne distance" },
  { question: "Pouvez-vous créer un logo ou gérer nos réseaux sociaux ?", answer: "Oui. Nous créons votre identité visuelle et pouvons animer vos comptes, dont vous gardez la propriété.", link: page("Communication digitale", "/services/communication"), terms: "logo identite visuelle charte graphique reseau social page facebook instagram tiktok publicite communication marketing gerer creer" },
  { question: "Pouvez-vous créer un chatbot ou un agent IA ?", answer: "Oui, pour répondre à vos clients, trier des demandes ou préparer des documents, avec une validation humaine.", link: page("Intelligence artificielle", "/services/ia"), terms: "chatbot agent ia intelligence artificielle automatisation automatiser robot assistant whatsapp tache repetitive creer" },
  { question: "Pouvez-vous créer un tableau de bord ?", answer: "Oui, à partir de vos fichiers ou de vos logiciels, pour suivre vos ventes, vos inscriptions ou vos projets.", link: page("Tableaux de bord", "/dashboard-data-mali"), terms: "tableau bord dashboard data donnee statistique indicateur rapport power bi excel suivre creer" },
  { question: "Quels projets avez-vous réalisés ?", answer: "Vous pouvez découvrir nos logiciels et un projet client, avec des démonstrations à essayer.", link: page("Réalisations", "/projets"), terms: "projet realisation reference exemple portfolio client travaux demonstration demo voir" },
  { question: "Un ERP, c’est quoi ?", answer: "Un ERP est un logiciel qui réunit la gestion d’une entreprise : clients, ventes, stock et factures. Chaque information est saisie une seule fois.", link: page("ERP pour PME", "/erp-pme-mali"), terms: "erp definition signifie sert explique logiciel gestion pme" },
  { question: "Un chatbot, c’est quoi ?", answer: "Un chatbot est un assistant qui répond aux questions de vos clients, sur votre site ou sur WhatsApp, et passe le relais à une personne si besoin.", link: page("Chatbots IA", "/chatbot-ia-mali"), terms: "chatbot bot definition signifie sert explique" },
  { question: "Un LMS, c’est quoi ?", answer: "Un LMS est une plateforme de cours en ligne : leçons, devoirs, questionnaires et suivi des apprenants.", link: page("LMS pour écoles", "/services/plateformes#lms-ecoles"), terms: "lms definition signifie sert explique elearning" },
  { question: "Vos logiciels fonctionnent-ils sans internet ?", answer: "Neuralis ERP garde les ventes sur l’appareil quand le réseau coupe, puis les envoie au retour de la connexion. Pour une application sur mesure, ce besoin se prévoit dès le départ.", link: page("Neuralis ERP", "/projets/neuralis-erp"), terms: "sans internet connexion reseau coupure courant offline marche fonctionne logiciel application" },
  { question: "Vous occupez-vous du nom de domaine et de l’hébergement ?", answer: "Oui, nous pouvons vous accompagner pour les choisir et les configurer. Leur coût annuel est indiqué à part dans le devis.", link: page("Sites web", "/services/sites-web"), terms: "nom domaine hebergement heberger serveur ligne site annuel" },
  { question: "Mon site sera-t-il visible sur Google ?", answer: "Nous préparons des pages claires et rapides, que Google peut lire. Personne ne peut garantir la première place : vos contenus et les avis de vos clients comptent aussi.", link: page("Sites web", "/services/sites-web"), terms: "referencement seo google visible premier position recherche trouver site" },
  { question: "Comment se déroule un projet ?", answer: "Nous partons de votre besoin, puis nous validons chaque étape avec vous jusqu’à la prise en main.", link: page("Notre méthode", "/a-propos#methode"), terms: "marche deroule etape methode processus travailler projet" },
  { question: "Combien de temps dure un projet ?", answer: "Cela dépend de votre besoin et des contenus déjà prêts. Le calendrier et les étapes sont fixés avec vous dans la proposition.", link: page("Notre méthode", "/a-propos#methode"), terms: "temps delai application site logiciel projet livrer pret creer" },
  { question: "Assurez-vous la maintenance ?", answer: "Oui, selon les modalités de la proposition : corrections, support et évolutions.", link: page("Notre méthode", "/a-propos#methode"), terms: "maintenance support mise jour suivi garantie site web application logiciel" },
  { question: "Que faites-vous de mes données ?", answer: "Vos questions posées ici restent dans votre navigateur. Si vous nous écrivez, vos coordonnées servent à vous répondre et ne sont pas vendues. Dans un projet, vous décidez qui peut consulter vos données.", link: page("Confidentialité", "/confidentialite"), terms: "donnee personnelle confidentialite vie privee enregistrer protection securite" },
];

/** « Combien coûte… » : la réponse donne les prix de départ de la page Tarifs. */
const priceQuestions: { question: string; group: string; items: string[]; terms: string; before?: string }[] = [
  { question: "Combien coûte un site web ?", group: "creer", items: ["site", "boutique"], terms: "site web internet vitrine boutique ligne ecommerce restaurant hotel ong cabinet entreprise" },
  { question: "Combien coûte une application ?", group: "creer", items: ["application-web", "application-mobile"], terms: "application mobile web android ios logiciel" },
  { question: "Combien coûte un logo ou l’animation des réseaux sociaux ?", group: "creer", items: ["logo", "reseaux"], terms: "logo charte graphique identite visuelle communication reseau social facebook instagram tiktok" },
  { question: "Combien coûte un ERP ?", group: "organiser", items: ["erp"], before: `Neuralis ERP, prêt à l’emploi, commence à ${erpMonthlyPrice} par mois. `, terms: "erp logiciel gestion stock caisse pme" },
  { question: "Combien coûte un LMS ?", group: "organiser", items: ["lms"], terms: "lms plateforme ecole gestion" },
  { question: "Combien coûte un tableau de bord ?", group: "organiser", items: ["tableau-de-bord"], terms: "tableau bord dashboard power bi data donnee analyse" },
  { question: "Combien coûte un chatbot ?", group: "organiser", items: ["chatbot"], terms: "chatbot whatsapp assistant ia" },
  { question: "Combien coûte un agent IA ?", group: "organiser", items: ["agent-ia"], terms: "agent ia intelligence artificielle automatisation" },
  { question: "Combien coûte une formation ?", group: "developper", items: ["formation"], terms: "formation cours excel atelier" },
  { question: "Combien coûte un audit ?", group: "developper", items: ["conseil"], terms: "audit conseil accompagnement diagnostic" },
];

/** Autres mots employés pour les questions de la page Tarifs, dans le même ordre. */
const pricingTerms = ["devis gratuit payant", "payer tranche trois 3 versement echelonner acompte facilite credit", "moyen paiement payer regler accepter", "prix depart fixe", "petit budget moyen limite"];

/** Autres mots des visiteurs pour des questions déjà traitées sur les pages. */
const faqTerms: Record<string, string> = {
  "Faut-il déjà avoir des bases ?": "formation debutant niveau initiation zero commencer",
  "La formation a-t-elle lieu sur place ou à distance ?": "formation ligne disponible ordinateur lieu presentiel salle",
  "Reçoit-on un certificat ?": "formation donne obtenir avoir certifiante",
  "Peut-on former toute une équipe ?": "formation personnel employe groupe personne entreprise",
  "Quelle différence avec un site web ?": "application choisir",
};

const pages = [
  ...expertises.map((expertise) => ({ content: expertise, path: `/services/${expertise.id}` })),
  ...topics.map((topic) => ({ content: topic, path: topicPath(topic) })),
];

export const assistantEntries: AssistantEntry[] = [
  ...essentials,
  ...priceQuestions.map(({ question, group, items, terms, before = "" }) => ({ question, answer: before + priceSentence(items), link: page("Tarifs", `/tarifs#${group}`), terms: `prix ${terms}` })),
  ...(offerIsOpen() ? [{ ...offerQuestion, link: pricing, terms: "promotion promo reduction remise offre nouvel an moitie 50" }] : []),
  ...pricingFaq.map((item, position) => ({ ...item, link: page("Tarifs", "/tarifs#questions"), terms: pricingTerms[position] })),
  ...homeQuestions.map((item) => ({ ...item, link: page("Notre méthode", "/a-propos#methode") })),
  ...campusFaq.map((item) => ({ ...item, link: page(campus.name, campus.path), terms: "campus universite" })),
  ...pages.flatMap(({ content, path }) => content.faq.map((item) => ({ ...item, link: page(content.label, `${path}#questions`), terms: `${content.label} ${faqTerms[item.question.replace(/\u00a0/g, " ")] ?? ""}` }))),
];

export const starterQuestions = ["Quels services proposez-vous ?", "Combien coûte un site web ?", "Comment demander un devis ?"];

/** Mots trop courants pour reconnaître une question. */
const COMMON = new Set(
  "a afin ai aimerais alors as au aussi aux avec avez avoir avons bamako besoin bien bjr bonjour bonsoir c ca car ce cela ces cette cherche chercher chez comme connaitre comment concernant d dans de des dire dois doit donc du elle en encore entre est et etes etre eu faire fait faites faut il ils infos j jai je juste koi l la le les leur ma mai mais mali maliens malien malienne me merci mes moi mon montrer montrez n ne nos notre nous on ont ou par parce pas permet peu peut peuvent peux plait plus possible pour propos propose proposer proposez pourquoi pouvez puis qu quand que quel quelle quelles quels qui quoi s sa salut savoir sans se sera ses si son sont souhaite sur svp t ta te tout tous tres tu un une va veut veux voir vos votre voudrais vouloir voulons vous y".split(" "),
);

/** Façons différentes de dire la même chose. */
const SYNONYMS: Record<string, string> = {
  pri: "prix", cout: "prix", coute: "prix", couter: "prix", tarif: "prix", combien: "prix", budget: "prix", montant: "prix", cher: "prix", payant: "prix", fcfa: "prix",
  appli: "application", app: "application", apk: "application",
  recherche: "google", referencer: "referencement", seo: "referencement",
  delai: "temp", duree: "temp", dure: "temp", calendrier: "temp", rapidement: "temp",
  telephoner: "telephone", tel: "telephone", portable: "telephone", smartphone: "telephone",
  prof: "enseignant", fac: "universite", universitaire: "universite", scolaire: "ecole",
  om: "money", momo: "money", wave: "money", moov: "money", orange: "money", paiement: "payer", paye: "payer", paie: "payer",
  fb: "facebook", insta: "instagram", sociau: "social",
  shop: "boutique", certification: "certificat", attestation: "certificat", diplome: "certificat",
  courriel: "email", bot: "chatbot",
};

function words(text: string): string[] {
  const list = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/combien (de |d.)/g, " ")
    .replace(/e-commerce/g, "ecommerce")
    .replace(/e-mail/g, "email")
    .replace(/hors[ -](ligne|connexion|reseau)|sans (internet|connexion|reseau)/g, "offline")
    .replace(/\b(ou (vous )?etes|etes[ -](vous )?ou)\b/g, "adresse")
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !/^\d+$/.test(word) && !COMMON.has(word))
    .map((word) => (word.length > 3 ? word.replace(/[sx]$/, "") : word))
    .map((word) => SYNONYMS[word] ?? word);
  return [...new Set(list)];
}

/** Une seule lettre fausse, ajoutée ou oubliée est acceptée dans un mot assez long. */
function close(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start += 1;
  const restA = a.slice(start);
  const restB = b.slice(start);
  return restA.slice(1) === restB.slice(1) || restA.slice(1) === restB || restA === restB.slice(1);
}

/** Même famille : créer, création ; livrer, livraison. */
const related = (a: string, b: string) => close(a, b) || (a.length >= 5 && b.length >= 5 && a.slice(0, 5) === b.slice(0, 5));

const index = assistantEntries.map((entry) => ({ entry, title: words(entry.question), terms: words(entry.terms ?? "") }));
const frequency = (word: string) => index.filter(({ title, terms }) => [...title, ...terms].some((item) => related(item, word))).length;

/** Poids d’un mot absent de l’annuaire. Aucun mot connu ne pèse plus. */
const UNKNOWN_WEIGHT = 2.8;
/** Part de la question qui doit être comprise. Un « oui » ou un « non » demande de tout comprendre. */
const MIN_COVERAGE = 0.75;
const YES_NO_COVERAGE = 0.99;
/** Une question fréquente doit aussi ressembler à la demande, pas seulement partager un mot. */
const MIN_LIKENESS = 0.5;

/** Mots qui accompagnent une demande sans en changer le sens. */
const NEUTRAL = new Set(words("créer création développer développement concevoir réaliser fabriquer construire gérer gestion mettre place professionnel moderne simple bon beau nouveau petit entreprise société pme commerce activité projet service solution outil logiciel plateforme web internet mobile android iphone ios téléphone page aider intéressé information renseignement parler savoir présenter présence restaurant hôtel pharmacie cabinet clinique salon coiffure école boutique magasin association ong agence immobilier garage ferme atelier"));

const THANKS = /^\s*(merci|ok|d.accord|super|parfait|au revoir|bonne journ)/i;
const GREETING = /^\s*(bonjour|bonsoir|bjr|bsr|cc|slt|salut|hello|coucou|salam|aw ni|i ni)\b[\s!.,]*((comment )?([cç]a va|(vous )?allez[ -](vous )?bien|vous allez bien)[\s!?.,]*)?$/i;

export type AssistantReply = {
  answer: string;
  link?: AssistantEntry["link"];
  suggestions: string[];
  /** Faux : la réponse renvoie vers l’équipe. */
  found: boolean;
  /** Le sujet est compris, mais un détail reste à confirmer avec l’équipe. */
  confirm?: boolean;
  /** Sujet en cours, pour comprendre « et le prix ? » à la question suivante. */
  subject?: string;
};

const pathOf = (href?: string) => href?.split("#")[0];
const priceQuestionOf = (subject?: Subject) => assistantEntries.find(({ question }) => /^Combien coûte/.test(question) && findSubject(question)?.id === subject?.id)?.question;

/** Cherche la question préparée la plus proche, seulement si elle correspond vraiment. */
function search(query: string): AssistantEntry | undefined {
  const asked = words(query);
  if (!asked.length) return undefined;
  const asksMeaning = /\b(c est quoi|definition|veut dire|signifie)\b/.test(flatten(query));
  const weights = asked.map((word) => { const count = frequency(word); return count ? Math.min(Math.log(1 + index.length / count), UNKNOWN_WEIGHT) : UNKNOWN_WEIGHT; });
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return index
    .map(({ entry, title, terms }) => {
      let covered = 0;
      let score = 0;
      asked.forEach((word, position) => {
        const inTitle = title.some((item) => related(item, word));
        if (!inTitle && !terms.some((item) => related(item, word))) return;
        covered += weights[position];
        score += weights[position] * (inTitle ? 1.25 : 1);
      });
      // Une demande de prix appelle une réponse sur le prix, et inversement.
      if (title.includes("prix") !== asked.includes("prix")) score -= 2;
      const trusted = essentials.includes(entry) || entry.question.replace(/\u00a0/g, " ") in faqTerms;
      const likeness = trusted ? 1 : title.filter((item) => asked.some((word) => related(item, word))).length / Math.max(title.length, 1);
      // À égalité, la question la plus courte est la plus proche de la demande.
      return { entry, coverage: covered / total, likeness, score: score - title.length * 0.06 };
    })
    .filter(({ entry }) => !asksMeaning || /c’est quoi|différence/i.test(entry.question))
    .filter(({ entry, coverage, likeness }) => coverage >= (/^(Oui|Non)/.test(entry.answer) ? YES_NO_COVERAGE : MIN_COVERAGE) && likeness >= MIN_LIKENESS)
    .sort((left, right) => right.score - left.score)[0]?.entry;
}

/** Le sujet est reconnu : reste-t-il des mots qui changent la demande ? */
function hasDetails(query: string, subject: Subject): boolean {
  const rest = flatten(query).replace(new RegExp(subject.strong, "g"), " ").replace(subject.weak ? new RegExp(subject.weak, "g") : /$^/, " ");
  return words(rest).some((word) => ![...NEUTRAL].some((neutral) => related(neutral, word)));
}

/**
 * Répond à une question, dans cet ordre : question préparée, intention claire (prix, gratuité, délai…),
 * question proche, sujet reconnu. Sinon, oriente vers l’équipe.
 */
export function answerQuestion(query: string, previousSubject?: string): AssistantReply {
  if (GREETING.test(query)) return { answer: "Bonjour ! Que souhaitez-vous savoir ?", suggestions: starterQuestions, found: true, subject: previousSubject };
  if (THANKS.test(query) && query.length < 40) return { answer: "Avec plaisir ! Notre équipe reste joignable sur WhatsApp et par e-mail.", suggestions: [], found: true, subject: previousSubject };

  const text = flatten(query);
  if (/^(oui|non|aide|aidez moi|help|je ne comprends pas|je n ai pas compris|autre question)$/.test(text)) return { answer: "Dites-moi ce que vous cherchez, par exemple un site, une application, un logiciel ou une formation.", suggestions: starterQuestions, found: true, subject: previousSubject };

  const named = findSubject(query);
  // « Et combien ça coûte ? » reprend le sujet précédent.
  const follows = !named && text.split(" ").length <= 9 && (/\b(prix|tarif|coute|couter|combien|budget|gratuit\w*)\b/.test(text) || findBudget(query) !== undefined);
  const subject = named ?? (follows ? subjects.find(({ id }) => id === previousSubject) : undefined);
  const reply = (answer: string, link: AssistantEntry["link"], found: boolean, own?: string, confirm = false): AssistantReply => {
    // Le prix vient d’être donné : la suite utile est le devis et le paiement.
    const next = pathOf(link?.href) === "/tarifs" ? assistantEntries.filter(({ question }) => /^(Comment demander un devis|Peut-on payer en plusieurs fois)/.test(question)).map(({ question }) => question) : [priceQuestionOf(subject)];
    const candidates = [...next, ...assistantEntries.filter((entry) => link && pathOf(entry.link?.href) === pathOf(link.href)).map((entry) => entry.question)];
    const suggestions = found ? [...new Set(candidates)].filter((question): question is string => Boolean(question) && question !== own && flatten(question!) !== text).slice(0, 2) : [];
    return { answer, link, suggestions, found, confirm, subject: subject?.id ?? previousSubject };
  };

  const exact = assistantEntries.find((entry) => flatten(entry.question) === text);
  if (exact) return reply(exact.answer, exact.link, true, exact.question);

  const direct = directReply(query, subject);
  if (direct) return reply(direct.answer, direct.link, direct.found);

  const near = search(query);
  // Hors réponses générales, la question d’origine est rappelée : un « oui » reste compréhensible.
  if (near) return reply(essentials.includes(near) ? near.answer : `« ${near.question} » ${near.answer}`, near.link, true, near.question);

  if (subject) {
    const confirm = hasDetails(query, subject);
    return reply(confirm ? `${subject.about} Pour votre besoin précis, demandez confirmation à notre équipe sur WhatsApp ou par e-mail.` : subject.about, subject.link, true, undefined, confirm);
  }
  return reply("Je n’ai pas la réponse à cette question. Pour plus de précisions, contactez notre équipe sur WhatsApp ou par e-mail : votre question est déjà écrite dans le message.", undefined, false);
}
