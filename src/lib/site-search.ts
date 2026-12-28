import { campus } from "./campus.ts";

export type SearchEntry = { href: string; title: string; hint: string; terms: string };

/** Mots présents dans presque toutes les demandes : ils n'aident pas à choisir une page. */
const COMMON_WORDS = new Set(
  "a au aux avec bamako besoin cherche chercher creation creer d de des du en entreprise entreprises est et faire fait il je l la le les ma mali malienne me meilleur meilleure meilleures meilleurs mes mon nous on ou par pour qui quelle quel recherche service services societe agence prestataire solution sur top trouver un une veux votre vos y".split(" "),
);

const DEFAULT_LINKS = ["/services/consulting#choisir-un-prestataire", "/services/sites-web#site-professionnel", "/services/applications#application-mobile", "/dashboard-data-mali", "/services/ia#agents-ia"];

function normalize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/e-commerce/g, "ecommerce")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((word) => (word.length > 3 ? word.replace(/[sx]$/, "") : word));
}

export const searchEntries: SearchEntry[] = [
  { href: "/services/sites-web#site-professionnel", title: "Création de sites web", hint: "Présenter votre activité en ligne et faciliter les demandes de vos visiteurs.", terms: "site internet vitrine institutionnel web webmaster page refonte hebergement domaine referencement google" },
  { href: "/services/sites-web#e-commerce", title: "Création de sites e-commerce", hint: "Vendre vos produits avec un catalogue clair et un parcours de commande adapté.", terms: "ecommerce e-commerce boutique ligne vendre vente magasin marketplace produit paiement site internet" },
  { href: "/services/applications#application-web", title: "Développement d’applications web", hint: "Transformer un processus manuel en outil adapté à vos équipes.", terms: "application web logiciel sur mesure developpement developpeur plateforme saas appli app portail" },
  { href: "/services/applications#application-mobile", title: "Création d’applications mobiles", hint: "Mettre votre service dans la poche de vos clients ou de vos équipes.", terms: "application mobile telephone android iphone ios appli app smartphone developpement developpeur" },
  { href: "/services/communication#identite-visuelle", title: "Logo et identité visuelle", hint: "Une identité reconnaissable sur tous vos supports.", terms: "communication logo branding charte graphique design marque identite carte visite flyer affiche support" },
  { href: "/services/communication#reseaux-sociaux", title: "Réseaux sociaux et contenus", hint: "Tenir une présence régulière sur les canaux de vos clients.", terms: "communication digitale marketing reseaux sociaux facebook instagram tiktok community manager publicite video" },
  { href: "/erp-pme-mali", title: "ERP pour PME", hint: "Réunir clients, stocks, ventes et factures dans un même outil.", terms: "erp gestion stock facturation facture caisse pme crm logiciel" },
  { href: "/services/plateformes#lms-ecoles", title: "LMS pour écoles", hint: "Réunir les cours, les inscriptions et le suivi des apprenants.", terms: "ecole lms erp elearning cours en ligne scolaire college lycee plateforme gestion" },
  { href: "/dashboard-data-mali", title: "Tableaux de bord et data", hint: "Suivre vos chiffres essentiels et préparer vos rapports.", terms: "dashboard tableau bord data donnee analyse bi business intelligence power bi kpi rapport reporting statistique" },
  { href: "/chatbot-ia-mali", title: "Chatbots IA", hint: "Répondre aux questions courantes, sur votre site ou sur WhatsApp.", terms: "chatbot ia intelligence artificielle whatsapp bot assistant automatisation" },
  { href: "/services/ia#agents-ia", title: "Agents IA et automatisation", hint: "Confier une tâche répétitive à l’IA en gardant la main sur les décisions.", terms: "agent ia intelligence artificielle automatisation automatiser assistant autonome" },
  { href: "/services/formation#web-et-mobile", title: "Formation développement web et mobile", hint: "Apprendre à créer un site ou une application en construisant un vrai projet.", terms: "formation apprendre cours coder programmation developpement web mobile application developpeur stage informatique" },
  { href: "/services/formation#intelligence-artificielle", title: "Formation en intelligence artificielle", hint: "Utiliser l’IA au travail avec méthode, sans exposer ses données.", terms: "formation apprendre cours ia intelligence artificielle chatgpt atelier" },
  { href: "/services/formation#data-et-bureautique", title: "Formation data et bureautique", hint: "Passer de fichiers dispersés à des rapports fiables.", terms: "formation apprendre cours data donnee excel bureautique dashboard tableau bord word" },
  { href: "/services/consulting#diagnostic", title: "Conseil et audit digital", hint: "Décider quoi faire et dans quel ordre, avant d’investir.", terms: "conseil audit consultant consulting cahier charge accompagnement strategie digital transformation" },
  { href: "/services/consulting#choisir-un-prestataire", title: "Bien choisir son entreprise informatique", hint: "Les questions à poser pour comparer les prestataires au Mali.", terms: "informatique technologie tech prestataire comparer choisir devis agence digital digitale numerique" },
  {
    href: campus.path,
    title: `${campus.name} : ${campus.title.toLowerCase()}`,
    hint: "Scolarité, caisse, notes et cours en ligne dans un seul logiciel.",
    terms: "campus universite logiciel gestion universitaire institut scolarite etudiant note bulletin moodle saas ecole superieur",
  },
  { href: "/projets/neuralis-erp", title: "Neuralis ERP", hint: "Essayer la caisse, le stock et le crédit client dans une démonstration.", terms: "logiciel caisse stock vente commerce boutique quincaillerie credit client gestion pme" },
  { href: "/projets/blocktask", title: "BlockTask", hint: "Confier une mission à un prestataire vérifié et suivre son travail.", terms: "mission livraison reparation menage demenagement plateforme" },
  { href: "/projets/neuralis-mobility", title: "Neuralis Mobility", hint: "Suivre les dossiers d’une agence de placement universitaire.", terms: "placement universitaire etude etranger visa admission orientation dossier etudiant" },
  { href: "/projets/wassa-sugu", title: "Wassa Sugu", hint: "Découvrir une place de marché web et mobile créée pour un client.", terms: "place marche marketplace achat boutique quartier realisation projet client" },
  { href: "/tarifs", title: "Tarifs", hint: "Voir le prix de départ de chaque solution, en FCFA.", terms: "prix tarif cout coute combien cher budget devis gratuit fcfa cfa promotion reduction offre nouvel tranche payer" },
  { href: "/projets", title: "Nos réalisations", hint: "Voir et essayer tous nos projets.", terms: "projet portfolio reference exemple realisation demonstration" },
];

function scoreWord(word: string, title: string[], terms: string[]): number {
  const matches = (candidate: string) => candidate === word || (word.length >= 3 && candidate.startsWith(word));
  if (title.some(matches)) return 5;
  return terms.some(matches) ? 3 : 0;
}

/** Classe les pages quel que soit l'ordre des mots. Renvoie [] si aucun mot utile n'est reconnu. */
export function searchSite(query: string, entries: SearchEntry[] = searchEntries, limit = 5): SearchEntry[] {
  const typed = normalize(query);
  const words = [...new Set(typed.filter((word) => !COMMON_WORDS.has(word)))];
  if (words.length === 0) {
    return DEFAULT_LINKS.flatMap((href) => entries.filter((entry) => entry.href === href)).slice(0, limit);
  }
  return entries
    .map((entry) => {
      const title = normalize(entry.title);
      const terms = normalize(entry.terms);
      const scores = words.map((word) => scoreWord(word, title, terms));
      const matched = scores.filter(Boolean).length;
      return { entry, score: scores.reduce((sum, value) => sum + value, 0) * (matched / words.length) };
    })
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
