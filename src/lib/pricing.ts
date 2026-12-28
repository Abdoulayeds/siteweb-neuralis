import { erpMonthlyPrice } from "./projects.ts";

/** Formule Nouvel An. Après `end`, le site revient seul aux prix normaux. Bamako est à l’heure UTC. */
export const newYearOffer = { rate: 50, end: "2027-02-01T00:00:00Z", period: "du 1er au 31 janvier 2027" };
export const offerIsOpen = (now = Date.now()) => now < Date.parse(newYearOffer.end);

/** Moyens de paiement confirmés par NEURALIS. N’en ajouter aucun sans confirmation. */
export const paymentMethods = "Orange Money, Moov Money, virement ou espèces";

export type PriceItem = {
  id: string;
  name: string;
  text: string;
  href: string;
  /** Prix de départ normal, en FCFA. Il doit être appliqué hors promotion. */
  amount?: number;
  /** Prix hors formule Nouvel An : abonnement ou devis. */
  fixed?: string;
  note?: string;
  /** Précision affichée avec le prix réduit, si elle change. */
  offerNote?: string;
  /** Sujet de la phrase « … commence à … » de l’assistant. */
  subject?: string;
};

export type PriceGroup = { id: "creer" | "organiser" | "developper"; title: string; navLabel: string; items: PriceItem[] };

export const priceGroups: PriceGroup[] = [
  {
    id: "creer", title: "Créer", navLabel: "Sites, applications, image",
    items: [
      { id: "site", name: "Site professionnel", text: "Quelques pages, adaptées au téléphone, avec contact WhatsApp.", href: "/services/sites-web#site-professionnel", amount: 200_000, subject: "un site professionnel" },
      { id: "boutique", name: "Boutique en ligne", text: "Catalogue, commande et paiement mobile selon l’opérateur.", href: "/services/sites-web#e-commerce", amount: 600_000, subject: "une boutique en ligne" },
      { id: "application-web", name: "Application web", text: "Un outil de travail accessible depuis un navigateur.", href: "/services/applications#application-web", amount: 1_000_000, subject: "une application web" },
      { id: "application-mobile", name: "Application mobile", text: "Android et iOS, avec une première version ciblée.", href: "/services/applications#application-mobile", amount: 1_600_000, subject: "une application mobile" },
      { id: "logo", name: "Logo et identité visuelle", text: "Du logo seul à la charte graphique complète.", href: "/services/communication#identite-visuelle", amount: 60_000, subject: "un logo" },
      { id: "reseaux", name: "Réseaux sociaux", text: "Publications préparées et animation des comptes, hors publicité.", href: "/services/communication#reseaux-sociaux", amount: 60_000, note: "par mois", offerNote: "le premier mois", subject: "l’animation de vos réseaux sociaux" },
    ],
  },
  {
    id: "organiser", title: "Organiser", navLabel: "Gestion, data, IA",
    items: [
      { id: "neuralis-erp", name: "Neuralis ERP", text: "Caisse, stock et crédit client, prêt à l’emploi.", href: "/projets/neuralis-erp", fixed: erpMonthlyPrice, note: "par mois, après 30 jours d’essai" },
      { id: "erp", name: "ERP sur mesure", text: "Un ou plusieurs modules adaptés à votre activité.", href: "/erp-pme-mali", amount: 1_200_000, subject: "un ERP sur mesure" },
      { id: "lms", name: "LMS pour écoles", text: "Cours en ligne, inscriptions et suivi des apprenants.", href: "/services/plateformes#lms-ecoles", amount: 700_000, subject: "un LMS" },
      { id: "campus", name: "NEURALIS Campus", text: "Gestion complète d’une université.", href: "/neuralis-campus", fixed: "Sur devis", note: "essai de 30 jours après étude" },
      { id: "tableau-de-bord", name: "Tableau de bord", text: "De quelques indicateurs à un suivi relié à vos outils.", href: "/dashboard-data-mali", amount: 200_000, subject: "un tableau de bord" },
      { id: "chatbot", name: "Chatbot", text: "Réponses à vos clients sur votre site ou sur WhatsApp.", href: "/chatbot-ia-mali", amount: 250_000, note: "plus l’usage mensuel", subject: "un chatbot" },
      { id: "agent-ia", name: "Agent IA", text: "Une tâche répétitive automatisée, sous votre contrôle.", href: "/services/ia#agents-ia", amount: 500_000, note: "plus l’usage mensuel", subject: "un agent IA" },
    ],
  },
  {
    id: "developper", title: "Développer", navLabel: "Formation, conseil",
    items: [
      { id: "formation", name: "Formation", text: "Web, IA, data ou bureautique, sur place ou à distance.", href: "/services/formation", amount: 60_000, note: "par participant", subject: "une formation" },
      { id: "conseil", name: "Conseil et audit", text: "D’un avis rapide à un cahier des charges complet.", href: "/services/consulting", amount: 120_000, subject: "un audit" },
    ],
  },
];

export const pricingFaq = [
  { question: "Le devis est-il gratuit ?", answer: "Oui. Nous l’établissons après un premier échange, et vous n’êtes engagé qu’après l’avoir accepté." },
  { question: "Peut-on payer en plusieurs fois ?", answer: "Oui, en trois tranches. Leurs montants et leurs dates sont écrits dans le devis." },
  { question: "Quels moyens de paiement acceptez-vous ?", answer: `Vous pouvez régler par ${paymentMethods}.` },
  { question: "Pourquoi un prix « à partir de » ?", answer: "Il correspond à une version simple de chaque solution. Des textes à écrire, un paiement mobile ou un logiciel à relier demandent plus de travail. Le montant est fixé avant de commencer." },
  { question: "Peut-on commencer avec un petit budget ?", answer: "Oui. Une première version limitée à l’essentiel coûte moins cher, puis évolue selon vos retours." },
];

/** Question affichée seulement pendant l’offre. */
export const offerQuestion = {
  question: "Comment profiter de la formule Nouvel An ?",
  answer: `Demandez votre devis et signez-le ${newYearOffer.period}. La réduction de ${newYearOffer.rate} % porte sur notre travail de réalisation. Le nom de domaine, l’hébergement, la publicité et les abonnements restent au prix normal, comme Neuralis ERP et NEURALIS Campus.`,
};

export const formatFcfa = (amount: number) => `${String(amount).replace(/\B(?=(\d{3})+$)/g, " ")} FCFA`;
export const offerPrice = (amount: number) => (amount * (100 - newYearOffer.rate)) / 100;

const allItems = priceGroups.flatMap((group) => group.items);

/** Les prix de départ en une phrase, pour l’assistant. */
export function priceSentence(ids: string[], open = offerIsOpen()): string {
  const items = ids.map((id) => allItems.find((item) => item.id === id)!);
  const list = (price: (item: PriceItem) => string) => items.map(price).join(" et ");
  const withNote = (amount: number, note?: string) => `${formatFcfa(amount)}${note ? ` ${note}` : ""}`;
  const normal = items.map((item, position) => `${item.subject} ${position ? "" : "commence "}à ${withNote(item.amount!, item.note)}`).join(" et ");
  const reduced = open ? ` Avec la formule Nouvel An : ${list((item) => withNote(offerPrice(item.amount!), item.offerNote ?? item.note))}, pour un devis signé ${newYearOffer.period}.` : "";
  return `${normal.charAt(0).toUpperCase()}${normal.slice(1)}.${reduced} Le devis est gratuit.`;
}
