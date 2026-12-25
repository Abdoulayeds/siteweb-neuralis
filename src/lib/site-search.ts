import { campus } from "./campus.ts";
import { seoLandingPages } from "./seo-landing-pages.ts";

export type SearchEntry = { href: string; title: string; hint: string; terms: string };

/** Mots présents dans presque toutes les demandes : ils n'aident pas à choisir une page. */
const COMMON_WORDS = new Set(
  "a au aux avec bamako besoin cherche chercher creation creer d de des du en entreprise entreprises est et faire fait il je l la le les ma mali malienne me meilleur meilleure meilleures meilleurs mes mon nous on ou par pour qui quelle quel recherche service services societe agence prestataire solution sur top trouver un une veux votre vos y".split(" "),
);

const SYNONYMS: Record<string, string> = {
  "creation-site-web-bamako": "site internet vitrine institutionnel web webmaster page refonte hebergement domaine",
  "developpement-application-mali": "application web logiciel sur mesure developpement developpeur plateforme saas appli app portail",
  "lms-erp-ecoles-mali": "ecole lms erp elearning cours en ligne scolaire college lycee",
  "erp-pme-mali": "erp gestion stock facturation facture caisse pme crm logiciel",
  "dashboard-data-mali": "dashboard tableau bord data donnee analyse bi business intelligence power bi kpi rapport reporting statistique",
  "chatbot-ia-mali": "chatbot ia intelligence artificielle whatsapp bot assistant automatisation",
  "agence-digitale-mali": "digital digitale numerique transformation web agence partenaire",
  "entreprise-informatique-mali": "informatique technologie tech prestataire comparer choisir devis",
  "application-mobile-mali": "application mobile telephone android iphone ios appli app smartphone developpement",
  "agent-ia-mali": "agent ia intelligence artificielle automatisation assistant autonome",
  "site-e-commerce-mali": "ecommerce e-commerce boutique vendre vente magasin marketplace produit paiement",
  "communication-digitale-bamako": "communication marketing reseaux sociaux facebook logo branding design community manager publicite",
  "conseil-audit-digital-mali": "conseil audit consultant consulting cahier charge accompagnement strategie",
  "formation-developpement-web-mobile-bamako": "formation apprendre cours coder programmation developpement web mobile application developpeur stage",
  "formation-intelligence-artificielle-bamako": "formation apprendre cours ia intelligence artificielle chatgpt atelier",
  "formation-data-bureautique-bamako": "formation apprendre cours data donnee excel bureautique dashboard tableau bord word",
};

const DEFAULT_SLUGS = ["entreprise-informatique-mali", "creation-site-web-bamako", "application-mobile-mali", "dashboard-data-mali", "agent-ia-mali"];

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
  ...seoLandingPages.map((page) => ({
    href: `/${page.slug}`,
    title: page.title,
    hint: page.searchIntent,
    terms: [page.keywords.join(" "), SYNONYMS[page.slug] ?? ""].join(" "),
  })),
  {
    href: campus.path,
    title: `${campus.name} : ${campus.title.toLowerCase()}`,
    hint: "Scolarité, caisse, notes et cours en ligne dans un seul logiciel.",
    terms: "campus universite logiciel gestion universitaire institut scolarite etudiant note bulletin moodle saas ecole superieur",
  },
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
    return DEFAULT_SLUGS.flatMap((slug) => entries.filter((entry) => entry.href === `/${slug}`)).slice(0, limit);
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
