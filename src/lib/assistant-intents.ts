import { businessInfo } from "./business-info.ts";
import { campus } from "./campus.ts";
import { formatFcfa, newYearOffer, offerIsOpen, offerPrice, offerQuestion, paymentMethods, priceGroups, priceSentence } from "./pricing.ts";
import { erpMonthlyPrice, projects } from "./projects.ts";

/**
 * Compréhension d’une question : de quoi parle-t-elle, et que demande-t-elle ?
 * Ces règles passent avant la recherche par mots, pour ne jamais promettre un prix, un délai ou une gratuité.
 */
export type Link = { label: string; href: string };
export type Subject = {
  id: string;
  /** Mots qui désignent toujours ce sujet. */
  strong: RegExp;
  /** Mots qui l’évoquent, si aucun autre sujet n’est nommé. */
  weak?: RegExp;
  /** Description vraie quelle que soit la question : ni « oui », ni promesse. */
  about: string;
  link: Link;
  /** Lignes de la page Tarifs. */
  prices?: { ids: string[]; group: string; before?: string };
  /** Réponse sur le prix, sans montant sur la page Tarifs. */
  quote?: string;
};

const erpPrice = `Neuralis ERP, prêt à l’emploi, commence à ${erpMonthlyPrice} par mois, après 30 jours d’essai. `;
const project = (id: string, strong: RegExp): Subject => {
  const item = projects.find((entry) => entry.id === id)!;
  return { id, strong, about: `${item.name} est ${item.group === "clients" ? "un projet réalisé pour un client" : "un logiciel conçu par NEURALIS"}. ${item.detail!.intro} ${item.detail!.status[0]}`, link: { label: item.name, href: item.path } };
};

/** Du plus précis au plus général. */
export const subjects: Subject[] = [
  { id: "formation", strong: /\bform(ation|ations|er|ez)\b|\bapprendre\b/, about: "Nous formons au développement web et mobile, à l’IA, à la data et à la bureautique, sur place ou à distance.", link: { label: "Formation", href: "/services/formation" }, prices: { ids: ["formation"], group: "developper" } },
  project("blocktask", /block ?task/),
  project("neuralis-mobility", /mobility/),
  project("wassa-sugu", /wassa ?sugu/),
  { id: "campus", strong: /\bcampus\b|universit|scolarite/, weak: /\bfac\b|etudiant|institut/, about: `${campus.name} réunit la scolarité, la caisse, les notes et les cours en ligne d’une université.`, link: { label: campus.name, href: campus.path } },
  { id: "chatbot", strong: /chat ?bot|\bbot\b|(whatsapp|reponses?|messages?).{0,12}automati|assistant (ia|whatsapp)/, about: "Nous créons des chatbots pour votre site ou pour WhatsApp. Votre équipe garde la main sur les demandes complexes.", link: { label: "Chatbots IA", href: "/chatbot-ia-mali" }, prices: { ids: ["chatbot"], group: "organiser" } },
  { id: "agent-ia", strong: /\bagents? ia\b|intelligence artificielle|automatis|\bia\b/, about: "Nous créons des agents IA pour les tâches répétitives, avec une validation humaine.", link: { label: "Intelligence artificielle", href: "/services/ia" }, prices: { ids: ["agent-ia"], group: "organiser" } },
  { id: "tableau-de-bord", strong: /tableaux? de bord|dashboard|power ?bi/, weak: /statistique|\bdata\b|analyse/, about: "Nous créons des tableaux de bord à partir de vos fichiers ou de vos logiciels.", link: { label: "Tableaux de bord", href: "/dashboard-data-mali" }, prices: { ids: ["tableau-de-bord"], group: "organiser" } },
  { id: "logo", strong: /\blogos?\b|identite visuelle|charte graphique/, about: "Nous créons des logos et des identités visuelles complètes.", link: { label: "Communication digitale", href: "/services/communication" }, prices: { ids: ["logo"], group: "creer" } },
  { id: "video", strong: /(?<!jeux? )\bvideos?\b|montage|spot publicitaire/, about: "Nous créons des vidéos pour vos réseaux sociaux, vos publicités et la présentation de votre activité.", link: { label: "Communication digitale", href: "/services/communication#reseaux-sociaux" }, quote: "Le prix d’une vidéo est établi sur devis, selon la durée et le tournage. Le devis est gratuit." },
  { id: "supports", strong: /cartes? de visite|flyers?\b|prospectus|depliant/, about: "Nous créons vos cartes de visite, vos flyers et vos autres supports de communication.", link: { label: "Communication digitale", href: "/services/communication#identite-visuelle" }, quote: "Le prix des cartes de visite et des flyers est établi sur devis, selon le format et la quantité. Le devis est gratuit." },
  { id: "reseaux", strong: /reseaux? socia|facebook|instagram|tiktok|community|marketing|communication (digitale|visuelle)/, about: "Nous préparons les publications et animons vos comptes, dont vous gardez la propriété.", link: { label: "Communication digitale", href: "/services/communication" }, prices: { ids: ["reseaux"], group: "creer" } },
  { id: "boutique", strong: /boutiques? en ligne|e ?commerce|(vendre|vente).{0,25}(en ligne|sur internet)|site.{0,12}(de vente|boutique)|marketplace/, about: "Nous créons des boutiques en ligne avec catalogue, stock et parcours de commande.", link: { label: "Site e-commerce", href: "/services/sites-web#e-commerce" }, prices: { ids: ["boutique"], group: "creer" } },
  { id: "lms", strong: /\blms\b|e ?learning|cours en ligne/, weak: /\becoles?\b|lycee|college|eleve|scolaire/, about: "Pour une école, un LMS réunit les cours, les inscriptions et le suivi des élèves.", link: { label: "LMS pour écoles", href: "/services/plateformes#lms-ecoles" }, prices: { ids: ["lms"], group: "organiser" } },
  { id: "erp", strong: /\berp\b|logiciels? (de|pour) (la )?(gestion|gerer|caisse|stock|facturation|vente|commerce)|gestion (de|du) (mon |ma |mes )?stock/, weak: /\bstock|\bcaisse\b|factur|inventaire|quincaillerie/, about: "Neuralis ERP suit les ventes, le stock et le crédit des clients. Nous créons aussi des ERP sur mesure.", link: { label: "Neuralis ERP", href: "/projets/neuralis-erp" }, prices: { ids: ["erp"], group: "organiser", before: erpPrice } },
  { id: "application-mobile", strong: /\bapp(li\w*)?s?\b.{0,25}(mobile|android|iphone|\bios\b|telephone)|play ?store|app ?store/, about: "Nous développons des applications mobiles sur mesure, pour Android et iOS.", link: { label: "Applications", href: "/services/applications" }, prices: { ids: ["application-mobile"], group: "creer" } },
  { id: "application", strong: /\bapp(li\w*)?s?\b|\bapl?lication|logiciels? sur mesure/, weak: /\blogiciels?\b/, about: "Nous développons des applications web et mobiles sur mesure.", link: { label: "Applications", href: "/services/applications" }, prices: { ids: ["application-web", "application-mobile"], group: "creer" } },
  { id: "site", strong: /\bsites?\b|siteweb|pages? web|website/, about: "Nous créons des sites professionnels et des boutiques en ligne, adaptés au téléphone.", link: { label: "Sites web", href: "/services/sites-web" }, prices: { ids: ["site", "boutique"], group: "creer" } },
  { id: "audit", strong: /\baudit|\bconseils?\b|diagnostic|cahier des? charges/, about: "Nous réalisons des audits, des diagnostics et des cahiers des charges.", link: { label: "Conseil et audit", href: "/services/consulting" }, prices: { ids: ["conseil"], group: "developper" } },
];

/** Minuscules, sans accent ni ponctuation. */
export const flatten = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9€$.,]+/g, " ").replace(/[.,](?!\d)/g, " ").replace(/\s+/g, " ").trim();

export function findSubject(query: string): Subject | undefined {
  // « Une application comme Facebook » parle d’une application, « je n’ai pas de logo » ne demande pas un logo.
  const text = flatten(query).replace(/\bcomme (un |une |le |la )?\w+|\bpas (de |d |encore de )\w+/g, " ");
  return subjects.find(({ strong }) => strong.test(text)) ?? subjects.find(({ weak }) => weak?.test(text));
}

const NUMBERS: Record<string, number> = { un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, quinze: 15, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100, cents: 100 };
/** Ce qui se compte sans être de l’argent. */
const COUNTED = /^(visit|utilis|produit|article|eleve|etudiant|client|page|abonn|person|employ|jour|mois|semaine|heure|an|annee|ligne|contact|sms|message|photo|fois|tranche|participant|boutique|magasin|vue|membre)/;

export type Budget = { amount: number; foreign: boolean };

/** Montant proposé par le visiteur : 20000, 20 000, 25 mille, 100k, 1,5 million, cinquante mille. */
export function findBudget(query: string): Budget | undefined {
  const text = flatten(query).replace(/\b((?:(?:un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quinze|vingt|trente|quarante|cinquante|soixante|cents?) )+)(?=mille|million)/g, (match) => {
    let total = 0;
    for (const word of match.trim().split(" ")) total = /^cents?$/.test(word) ? Math.max(total, 1) * 100 : total + NUMBERS[word];
    return `${total} `;
  });
  for (const match of text.matchAll(/(\d{1,3}(?:[ .]\d{3})+(?!\d)|\d+(?:[.,]\d+)?) ?(k\b|mille\b|millions?\b|m\b)? ?(?:de |d )?(f ?cfa\b|cfa\b|francs?\b|f\b|euros?\b|eur\b|€|dollars?\b|usd\b|\$)? ?(?:de |d |des )?([a-z]*)/g)) {
    const [, digits, unit = "", currency = "", next] = match;
    const value = /^\d{1,3}([ .]\d{3})+$/.test(digits) ? Number(digits.replace(/[ .]/g, "")) : Number(digits.replace(",", "."));
    const amount = value * (/^m/.test(unit) ? (unit === "mille" ? 1_000 : 1_000_000) : unit ? 1_000 : 1);
    if (currency) return { amount, foreign: !/cfa|^f/.test(currency) };
    if (COUNTED.test(next)) continue;
    if (unit || (amount >= 1_000 && !(amount >= 1_900 && amount <= 2_100) && digits.replace(/\D/g, "").length < 8)) return { amount, foreign: false };
  }
  return undefined;
}

export type Direct = { answer: string; link?: Link; found: boolean };

const pricing: Link = { label: "Tarifs", href: "/tarifs" };
const team = "contactez notre équipe sur WhatsApp ou par e-mail";
const priceLink = (subject?: Subject): Link => (subject?.prices ? { label: "Tarifs", href: `/tarifs#${subject.prices.group}` } : pricing);

/** Prix de départ d’un sujet, tels qu’affichés sur la page Tarifs. */
export function priceOf(subject: Subject): string | undefined {
  if (subject.id === "campus") return "NEURALIS Campus est établi sur devis, selon la taille de l’université et les modules choisis. Un essai gratuit de 30 jours est possible après étude de la demande.";
  if (subject.quote) return subject.quote;
  return subject.prices && (subject.prices.before ?? "") + priceSentence(subject.prices.ids);
}

const priced = priceGroups.flatMap((group) => group.items).filter((item) => item.amount !== undefined);

function budgetReply({ amount, foreign }: Budget, subject?: Subject): Direct {
  const price = subject && priceOf(subject);
  if (foreign) return { answer: `Nos prix sont en FCFA. ${price ?? "Chaque solution a son prix de départ sur la page Tarifs."}`, link: priceLink(subject), found: true };
  if (subject && !price) return { answer: `Je n’ai pas de prix à vous donner pour ${subject.link.label}. Pour en parler, ${team}.`, link: subject.link, found: false };
  const open = offerIsOpen();
  const current = (value: number) => (open ? offerPrice(value) : value);
  if (subject?.prices) {
    const normal = Math.min(...priced.filter((item) => subject.prices!.ids.includes(item.id)).map((item) => item.amount!));
    const start = amount < current(normal)
      ? (subject.prices.before ? "" : `Non : ${formatFcfa(amount)}, c’est en dessous de notre prix de départ.`)
      : amount < normal ? `Avec ${formatFcfa(amount)}, c’est possible pour une version simple, pendant la formule Nouvel An.` : `Avec ${formatFcfa(amount)}, une version simple est possible.`;
    return { answer: `${start} ${price}`.trim(), link: priceLink(subject), found: true };
  }
  if (subject) return { answer: price!, link: subject.link, found: true };
  const affordable = priced.filter((item) => current(item.amount!) <= amount).sort((left, right) => right.amount! - left.amount!).slice(0, 3);
  const answer = affordable.length
    ? `Avec ${formatFcfa(amount)}, voici ce qui peut commencer${open ? " pendant la formule Nouvel An" : ""} : ${affordable.map((item) => `${item.name.toLowerCase().replace(/\bia\b/, "IA").replace(/\blms\b/, "LMS").replace(/\berp\b/, "ERP")} dès ${formatFcfa(current(item.amount!))}${(item.offerNote && open ? ` ${item.offerNote}` : item.note ? ` ${item.note}` : "")}`).join(", ")}. Le devis gratuit fixe le montant exact.`
    : `${formatFcfa(amount)}, c’est en dessous de nos prix de départ pour un projet. Neuralis ERP, notre logiciel de caisse et de stock, commence à ${erpMonthlyPrice} par mois.`;
  return { answer, link: pricing, found: true };
}

const offerSentence = () => (offerIsOpen() ? ` La formule Nouvel An réduit nos prix de ${newYearOffer.rate} % pour un devis signé ${newYearOffer.period}.` : "");

/** Répond quand l’intention est claire. Sinon, laisse la recherche par mots continuer. */
export function directReply(query: string, subject?: Subject): Direct | undefined {
  const text = flatten(query);
  const has = (pattern: RegExp) => pattern.test(text);
  const sorry = (about: string): Direct => ({ answer: `${about} Pour plus de précisions, ${team} : votre question est déjà écrite dans le message.`, found: false });

  if (has(/\bpirat(er|age)|\bhack|\bespion|fausse? (diplome|carte|facture|document)/)) return { answer: "Non, nous ne faisons pas cela.", found: true };
  if (has(/\b(i want|i need|how much|do you|can you|what is|hello|please|the)\b/)) return { answer: "I can only answer in French here. Please write to our team on WhatsApp or by e-mail.", found: false };
  if (has(/\b(es tu|etes vous|tu es|vous etes|c est|parle a|suis je avec) (un |une |a un |a une |avec un |avec une )?(vraie? )?(robot|humain|personne|ia|bot|machine|chatgpt|intelligence)\b|^(chatgpt|robot|humain)$/)) return { answer: "Je suis un assistant automatique : mes réponses ont été préparées par l’équipe NEURALIS. Pour parler à une personne, écrivez-nous sur WhatsApp ou par e-mail.", found: false };
  if (has(/\b(recrut|embauch|emplois?\b|stage\b|stagiaire|candidat|\bcv\b|travailler (chez|avec|pour) (vous|neuralis)|partenaire|partenariat)/)) return sorry("Je n’ai pas d’information sur les emplois, les stages ou les partenariats.");
  if (has(/\b(pdg|dg|directeur|directrice|fondat|patron|gerant|proprietaire de neuralis|dirige|responsable|ceo|combien d employe|combien de (client|personne|salarie|developpeur)|depuis quand|annee de creation|chiffre d affaire)/)) return sorry("Je n’ai pas cette information sur l’entreprise.");
  if (has(/(quel|qui|quelle|combien).{0,20}(utilis|achete).{0,25}|avis (de |des )?(vos )?clients?/)) return sorry("Je n’ai pas cette information.");
  if (has(/horaire|\bouverts?\b|\bfermes?\b|samedi|dimanche|quelle heure/)) return sorry("Je n’ai pas nos horaires.");
  if (has(/ne (marche|fonctionne|s ouvre|repond) (plus|pas)|en panne|\bbugs?\b|\bprobleme|mot de passe|\bbloque|ete pirate|\bnuls?\b|mauvais|pas content|mecontent|plainte|reclam|annuler|rembours/)) return { answer: "Notre équipe doit regarder votre situation. Écrivez-lui directement sur WhatsApp ou par e-mail : votre message est déjà préparé, ajoutez-y les détails utiles.", found: false };
  if (has(/(repar|depann|install|vend(ez|s|re)?\b.{0,8}).{0,20}(ordinateur|telephone|imprimante|camera|voiture|moto|materiel|television|climatis)|cablage|imprimante|videosurveillance/) && !has(/sur internet|en ligne|site|appli/)) return { answer: "Ce service n’est pas dans la liste de nos activités. Nous créons des sites, des applications et des logiciels, et nous proposons la communication, l’IA, la formation et le conseil. En cas de doute, demandez à notre équipe sur WhatsApp ou par e-mail.", link: { label: "Nos expertises", href: "/services" }, found: false };

  if (has(/^(qui etes vous|vous etes qui|c est quoi neuralis|neuralis c est quoi)$/)) return { answer: "NEURALIS est une entreprise tech basée à Bamako. Nous concevons des outils numériques pour les entreprises, les écoles et les organisations au Mali.", link: { label: "À propos", href: "/a-propos" }, found: true };
  if (has(/^((vous|tu) (faites|fais|proposez|vendez) quoi|que (faites|proposez) vous|qu est ce que vous (faites|proposez|vendez))( exactement| chez neuralis)?$/)) return { answer: "Nous créons des sites web, des applications et des plateformes de gestion. Nous proposons aussi la communication digitale, la data, l’IA, la formation et le conseil.", link: { label: "Nos expertises", href: "/services" }, found: true };
  if (has(/avez vous (un |une )?(page|compte)|vous suivre|vos reseaux/)) return { answer: `Vous pouvez nous suivre sur ${businessInfo.socials.map((social) => social.label).join(", ")}. Les liens sont en bas de chaque page du site.`, found: true };
  if (has(/moi meme|nous memes?|tout seul|sans vous/) && subject) return sorry("Cela dépend de la solution choisie. La prise en main et les accès sont préparés selon le projet.");
  if (has(/combien de pages/)) return sorry("Le nombre de pages est fixé avec vous dans le devis, qui est gratuit.");
  if (has(/\bexemples?\b|portfolio|vos (realisations|references|travaux)|deja (fait|realise|cree)/)) return { answer: "Vous pouvez découvrir nos logiciels et un projet client, avec des démonstrations à essayer.", link: { label: "Réalisations", href: "/projets" }, found: true };
  if (has(/hebergement|nom de domaine|maintenance/) && has(/gratuit|compris|inclu|livre avec|fourni|\bcomprend/)) return { answer: "Non, le nom de domaine, l’hébergement et la maintenance sont comptés à part, chaque année. Leur coût est indiqué dans le devis.", link: { label: "Tarifs", href: "/tarifs#compris" }, found: true };

  if (has(/\bessai|essayer|\btester|\bdemo/)) {
    if (subject?.id === "campus") return { answer: "Un essai gratuit de NEURALIS Campus, pendant 30 jours, est possible après étude de votre demande.", link: subject.link, found: true };
    if (!subject || subject.id === "erp") return { answer: `Neuralis ERP s’essaie pendant 30 jours, puis l’abonnement commence à ${erpMonthlyPrice} par mois. Pour NEURALIS Campus, un essai de 30 jours est possible après étude de la demande.`, link: { label: "Réalisations", href: "/projets" }, found: true };
  }
  if (has(/devis/) && has(/gratuit|payant|payer|coute|prix|combien/)) return { answer: "Le devis est gratuit. Nous l’établissons après un premier échange, et vous n’êtes engagé qu’après l’avoir accepté.", link: { label: "Tarifs", href: "/tarifs#questions" }, found: true };

  if (has(/\bdevis\b/) && !has(/\bapres|tranche|signe|\baccept/)) return { answer: "Décrivez votre besoin en quelques lignes, par WhatsApp, par e-mail ou depuis la page Contact. Le devis est gratuit, et un cahier des charges n’est pas nécessaire.", link: { label: "Contact", href: "/contact" }, found: true };

  const budget = findBudget(query);
  if (has(/gratuit|gratos|gratis|sans (payer|argent|budget)|pas d argent|offrez|\boffert|zero franc|benevol/) || budget?.amount === 0) {
    const price = subject && priceOf(subject);
    if (subject?.id === "campus") return { answer: price!, link: subject.link, found: true };
    if (subject && !price) return sorry(`Je n’ai pas cette information pour ${subject.link.label}.`);
    if (price) return { answer: `Non, ce service est payant. ${price}`, link: priceLink(subject), found: true };
    return { answer: `Nos services sont payants, mais le devis est gratuit. Pour un petit budget, une première version limitée à l’essentiel coûte moins cher.${offerSentence()}`, link: pricing, found: true };
  }
  const asksPrice = has(/\b(prix|tarifs?|coute?s?|couts?|couter|combien|budget|montant|payant)\b/) && !has(/combien (de|d) /);
  const monthly = /(payer|regler|verser|paiement).{0,20}(par|en \d+|chaque|tous les) mois/;
  if (budget && !has(monthly)) return budgetReply(budget, subject);

  if (has(monthly) || has(/(\d+|deux|quatre|cinq|six|dix|douze|plusieurs|trois) (fois|tranches?|versements?|mensualites?)|echelonn|acompte|a credit|facilite de paiement|payer.{0,15}(apres|avant|a la fin|a la livraison)/)) {
    const other = !has(/\b(3|trois|plusieurs) (fois|tranche|versement)/);
    return { answer: `${other ? "Le" : "Oui : le"} projet se règle en trois tranches. Leurs montants et leurs dates sont écrits dans le devis.`, link: { label: "Tarifs", href: "/tarifs#questions" }, found: true };
  }
  const onlinePayment = has(/\b(site|application|appli|boutique|clients?|integrer|en ligne)\b/);
  if (!(asksPrice && subject) && onlinePayment && has(/orange money|moov|\bwave\b|mobile money|paiement mobile/)) return { answer: "Sur votre site ou votre application, le paiement mobile peut être intégré lorsque l’opérateur donne accès à son service. Nous étudions avec vous les conditions et les frais.", link: { label: "Sites web", href: "/services/sites-web#questions" }, found: true };
  if (!(asksPrice && subject) && has(/orange money|moov|\bwave\b|mobile money|paiement mobile|cheque|virement|especes|\bcash\b|carte (bancaire|visa)|paypal|dollars|moyens? de paiement|comment (vous )?(payer|regler)/)) {
    const accepted = `Vous pouvez régler par ${paymentMethods}. Le projet se règle en trois tranches.`;
    const other = has(/\bwave\b|cheque|carte (bancaire|visa)|paypal|dollars/);
    return { answer: other ? `${accepted} Pour un autre moyen de paiement, ${team}.` : accepted, link: { label: "Tarifs", href: "/tarifs#questions" }, found: !other };
  }
  if (offerIsOpen() && has(/(offre|promo|reduction|formule|nouvel an).{0,30}(fini|termin|dure|quand|jusqu)|(quand|jusqu|combien de temps|dure).{0,30}(offre|promo|reduction|formule|nouvel an)/)) return { answer: `La formule Nouvel An vaut pour un devis signé ${newYearOffer.period}. Ensuite, les prix normaux s’appliquent.`, link: { label: "Tarifs", href: "/tarifs#questions" }, found: true };
  if (has(/reduction|remise|promo|rabais|moins cher|trop cher|(?<!plus )\bcher\b|baisser|negoci|discount|moitie prix|nouvel an|\boffre (finit|se termine|dure)|petit budget|peu de moyens/)) {
    if (offerIsOpen() && !has(/cher|baisser|negoci|petit budget|moyens/)) return { answer: `Oui : la formule Nouvel An. ${offerQuestion.answer}`, link: { label: "Tarifs", href: "/tarifs#questions" }, found: true };
    return { answer: `Une première version limitée à l’essentiel coûte moins cher, puis évolue selon vos retours. Le projet se règle en trois tranches.${offerSentence()}`, link: pricing, found: true };
  }

  if (asksPrice && has(/maintenance|hebergement|nom de domaine/)) return { answer: "Le nom de domaine, l’hébergement et la maintenance sont comptés à part, chaque année. Leur coût est indiqué dans le devis, qui est gratuit.", link: { label: "Tarifs", href: "/tarifs#compris" }, found: true };
  if (asksPrice && subject && !has(/definis|petit budget|depart/)) {
    const price = priceOf(subject);
    return price ? { answer: price, link: subject.prices ? priceLink(subject) : subject.link, found: true } : sorry(`Je n’ai pas de prix à vous donner pour ${subject.link.label}.`);
  }

  if (has(/\ben \d+ ?h\b|\ben (\d+|un|une|deux|trois|quatre|cinq|six|sept|dix|quinze) (jour|semaine|heure|mois)|\bpour demain|urgen|aujourd hui|tout de suite|au plus vite/)) return { answer: `Je ne peux pas vous promettre ce délai : il dépend du besoin et des contenus déjà prêts. Pour une demande urgente, ${team}.`, found: false };
  if (has(/combien de temps|\bdure|\bdelai|pret quand|quand.{0,20}pret/)) {
    if (subject?.id === "formation") return sorry("La durée d’une formation dépend du programme et du niveau du groupe.");
    if (subject?.id === "site") return { answer: "Le calendrier dépend du nombre de pages, des contenus disponibles et des fonctions retenues. Les étapes et les validations sont précisées dans la proposition.", link: { label: "Sites web", href: "/services/sites-web#questions" }, found: true };
    if (subject && !["erp", "audit"].includes(subject.id)) return { answer: "Cela dépend de votre besoin et des contenus déjà prêts. Le calendrier et les étapes sont fixés avec vous dans la proposition.", link: { label: "Notre méthode", href: "/a-propos#methode" }, found: true };
  }
  if (has(/hors (connexion|ligne|reseau)|sans (internet|connexion|reseau)|offline|coupure/)) return { answer: "Neuralis ERP garde les ventes sur l’appareil quand le réseau coupe, puis les envoie au retour de la connexion. Pour une application sur mesure, ce besoin se prévoit dès le départ.", link: { label: "Neuralis ERP", href: "/projets/neuralis-erp" }, found: true };
  if (has(/\bparler (a|avec)\b|quelqu un|\bconseiller\b|\bjoindre\b|\bappeler\b/)) return { answer: `Notre équipe répond par WhatsApp ou téléphone au ${businessInfo.phoneDisplay}, et par e-mail à ${businessInfo.email}.`, link: { label: "Contact", href: "/contact" }, found: false };
  if (has(/adresse exacte|votre adresse$|rendez vous|passer (vous )?voir|venir (vous )?voir|visiter|\bbureaux?\b|sikasso|segou|kayes|mopti|koulikoro|gao|tombouctou|kidal|dakar|abidjan|senegal|cote d ivoire|burkina|guinee|niger|mauritanie|togo|benin|france|etranger|autre (ville|pays)/)) {
    const place = "Nous sommes à Bamako, au Mali.";
    return subject
      ? { answer: `${subject.about} ${place} Pour un projet dans une autre ville ou un autre pays, ${team}.`, link: subject.link, found: false }
      : { answer: `${place} Écrivez-nous avant de vous déplacer, ou pour un projet dans une autre ville ou un autre pays.`, link: { label: "Contact", href: "/contact" }, found: true };
  }
  if (has(/proprietaire|appartien|code source/)) return { answer: `Votre site vous appartient. Pour le code source, le nom de domaine et les accès, ${team} : tout doit être écrit avant de commencer.`, found: false };
  if (has(/donnees?/) && has(/client|proteg|securi|confidenti|personnel|\bmes\b|\bvoir\b/) && !has(/excel|papier|\bia\b/)) return { answer: "Vos questions posées ici restent dans votre navigateur. Si vous nous écrivez, vos coordonnées servent à vous répondre et ne sont pas vendues. Dans un projet, vous décidez qui peut consulter vos données.", link: { label: "Confidentialité", href: "/confidentialite" }, found: true };
  if (has(/\bgoogle\b|referenc|\bseo\b/) && !has(/formation|publicite|\bads\b/)) return { answer: "Nous préparons des pages claires et rapides, que Google peut lire. Personne ne peut garantir la première place : vos contenus et les avis de vos clients comptent aussi.", link: { label: "Sites web", href: "/services/sites-web" }, found: true };
  if (has(/refaire|refonte|\bchanger|deja un site|modifier|ameliorer|existant|mettre a jour/) && subject?.id === "site") return { answer: "Nous pouvons faire évoluer un site existant. Nous examinons d’abord sa structure, sa technologie et ses contenus.", link: { label: "Sites web", href: "/services/sites-web#questions" }, found: true };
  return undefined;
}
