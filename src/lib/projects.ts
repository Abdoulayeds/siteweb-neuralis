import { campus } from "./campus.ts";

/** Prix d’appel de l’abonnement Neuralis ERP, écrit ici une seule fois. */
export const erpMonthlyPrice = "2 500 FCFA";

export type ProjectDetail = {
  h1: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  demoTitle: string;
  modules: { title: string; items: string[] }[];
  status: string[];
};

export type Project = {
  id: string;
  name: string;
  path: string;
  group: "logiciels" | "clients";
  /** Une ligne, affichée sur les cartes. */
  summary: string;
  /** Phrase de l’accueil : ce que l’on peut essayer. */
  pitch: string;
  /** Étiquette d’état : elle doit rester vraie, à relire à chaque mise à jour. */
  state: string;
  live: boolean;
  image: string;
  alt: string;
  /** Absent pour Campus, qui a sa propre page. */
  detail?: ProjectDetail;
};

export const projectGroups = [
  { id: "logiciels", title: "Nos logiciels" },
  { id: "clients", title: "Projets clients" },
] as const;

/** Réalisations NEURALIS. N’écrire ici que des faits confirmés : ni chiffre ni client supposé. */
export const projects: Project[] = [
  {
    id: "neuralis-campus",
    name: campus.name,
    path: campus.path,
    group: "logiciels",
    summary: "Gestion des universités",
    pitch: "Toute l’université travaille sur les mêmes chiffres : scolarité, caisse, notes et cours en ligne.",
    state: "Disponible",
    live: true,
    image: "/images/realisations/neuralis-campus.webp",
    alt: "Tableau de bord de NEURALIS Campus : étudiants actifs et encaissements",
  },
  {
    id: "neuralis-erp",
    name: "Neuralis ERP",
    path: "/projets/neuralis-erp",
    group: "logiciels",
    summary: "Caisse, stock et crédit client pour les commerces",
    pitch: "Faites une vente : le stock, le crédit client et le chiffre du jour se mettent à jour.",
    state: "En ligne",
    live: true,
    image: "/images/realisations/neuralis-erp.webp",
    alt: "Comptoir de Neuralis ERP : articles, panier et total à encaisser",
    detail: {
      h1: "Neuralis ERP, la caisse et le stock de votre commerce.",
      intro: "Les ventes, le stock et les dettes des clients se suivent au même endroit, depuis un téléphone ou un ordinateur. Même quand le réseau coupe.",
      metaTitle: "Neuralis ERP : caisse et stock pour commerces",
      metaDescription: "Essayez Neuralis ERP en ligne : caisse, stock, crédit client et pilotage pour les commerces au Mali. Faites une vente dans la démonstration interactive.",
      keywords: ["logiciel de caisse Mali", "logiciel gestion de stock Bamako", "crédit client boutique", "ERP commerce Mali", "Neuralis ERP"],
      primary: { label: "Essayer 30 jours gratuitement", href: "https://neuraliserp.vercel.app/essai-gratuit" },
      secondary: { label: "Visiter le site de l’ERP", href: "https://neuraliserp.vercel.app" },
      demoTitle: "Faites une vente. Le stock et les comptes suivent.",
      modules: [
        { title: "Vendre", items: ["Ventes au comptoir et retours", "Ouverture et clôture de caisse", "Dépenses de caisse"] },
        { title: "Clients", items: ["Compte et plafond de crédit", "Échéances et relances", "Relevé de compte en PDF"] },
        { title: "Stock", items: ["Réceptions des fournisseurs", "Inventaires", "Transferts entre boutiques"] },
        { title: "Catalogue", items: ["Articles, tarifs et catégories", "Import depuis Excel", "Étiquettes et codes-barres"] },
        { title: "Gérer", items: ["Tableau de pilotage", "Approbations à distance", "Journal des actions"] },
        { title: "Sans réseau", items: ["Ventes gardées sur l’appareil", "Envoi au retour de la connexion"] },
      ],
      status: ["Le logiciel est en ligne, avec de premiers utilisateurs.", `L’essai dure 30 jours, puis l’abonnement commence à ${erpMonthlyPrice} par mois.`],
    },
  },
  {
    id: "blocktask",
    name: "BlockTask",
    path: "/projets/blocktask",
    group: "logiciels",
    summary: "Missions confiées à des prestataires vérifiés",
    pitch: "Publiez une mission, choisissez un prestataire vérifié et suivez son travail.",
    state: "En phase de test",
    live: false,
    image: "/images/realisations/blocktask.webp",
    alt: "Suivi d’une mission dans BlockTask : trajet du prestataire et étapes de la mission",
    detail: {
      h1: "BlockTask, le bon prestataire pour chaque mission.",
      intro: "Livraison, réparation, ménage ou déménagement : publiez votre besoin, choisissez un prestataire à l’identité vérifiée et suivez son travail.",
      metaTitle: "BlockTask : trouver un prestataire vérifié au Mali",
      metaDescription: "BlockTask met en relation clients et prestataires vérifiés au Mali. Essayez la démonstration : publiez une mission, choisissez un profil et suivez le travail.",
      keywords: ["trouver un prestataire Bamako", "livraison Bamako", "réparation à domicile Mali", "plateforme de services Mali", "BlockTask"],
      primary: { label: "Parler de ce projet", href: "/contact" },
      demoTitle: "Suivez une mission, de l’annonce à l’avis.",
      modules: [
        { title: "Client", items: ["Publication d’une mission", "Choix parmi les candidatures", "Suivi et messagerie"] },
        { title: "Prestataire", items: ["Identité contrôlée", "Candidature aux missions", "Preuves du travail réalisé"] },
        { title: "Entreprise", items: ["Employés et équipes", "Affectation aux missions", "Planning"] },
      ],
      status: ["BlockTask est en phase de test. L’application mobile vise d’abord Android."],
    },
  },
  {
    id: "neuralis-mobility",
    name: "Neuralis Mobility",
    path: "/projets/neuralis-mobility",
    group: "logiciels",
    summary: "Pour les agences de placement universitaire",
    pitch: "Complétez le dossier d’un étudiant et faites avancer sa candidature.",
    state: "En phase de test",
    live: false,
    image: "/images/realisations/neuralis-mobility.webp",
    alt: "Candidatures dans Neuralis Mobility : trois étudiants et leur prochaine étape",
    detail: {
      h1: "Neuralis Mobility, le suivi des étudiants jusqu’à l’admission.",
      intro: "Une plateforme pour les agences de placement universitaire : le projet de l’étudiant, les pièces du dossier et les candidatures se suivent au même endroit.",
      metaTitle: "Neuralis Mobility : placement universitaire",
      metaDescription: "Neuralis Mobility aide les agences de placement universitaire à suivre chaque étudiant : orientation, pièces du dossier et candidatures. Essayez la démonstration.",
      keywords: ["logiciel agence placement universitaire", "études à l’étranger Mali", "suivi candidatures étudiants", "Neuralis Mobility"],
      primary: { label: "Être informé de l’ouverture", href: "/contact" },
      demoTitle: "Suivez un étudiant, du projet à l’admission.",
      modules: [
        { title: "Étudiant", items: ["Projet d’études et budget", "Pièces du dossier", "Suivi de ses candidatures"] },
        { title: "Conseiller", items: ["Programmes adaptés au profil", "Relance des pièces manquantes", "Étapes de chaque candidature"] },
        { title: "Direction", items: ["Dossiers en cours", "Admissions obtenues", "Dossiers incomplets"] },
      ],
      status: ["Neuralis Mobility est en phase de test et n’est pas encore accessible en ligne."],
    },
  },
  {
    id: "wassa-sugu",
    name: "Wassa Sugu",
    path: "/projets/wassa-sugu",
    group: "clients",
    summary: "Place de marché web, iOS et Android",
    pitch: "Trouvez un produit près de chez vous et écrivez à la boutique.",
    state: "En développement",
    live: false,
    image: "/images/realisations/wassa-sugu.webp",
    alt: "Accueil de Wassa Sugu : recherche, catégories et promotions des boutiques",
    detail: {
      h1: "Wassa Sugu, les boutiques du Mali à portée de recherche.",
      intro: "Une place de marché qui met en relation acheteurs et commerçants vérifiés. Notre client nous a confié l’application web et les applications iOS et Android.",
      metaTitle: "Wassa Sugu : place de marché web et mobile au Mali",
      metaDescription: "Wassa Sugu relie acheteurs et boutiques vérifiées au Mali. Découvrez ce projet client de NEURALIS et essayez la recherche, le contact et la vente.",
      keywords: ["place de marché Mali", "marketplace Bamako", "création application e-commerce Mali", "Wassa Sugu"],
      primary: { label: "Parler d’un projet similaire", href: "/contact" },
      demoTitle: "Trouvez un produit, puis écrivez à la boutique.",
      modules: [
        { title: "Acheteur", items: ["Recherche par catégorie et quartier", "Promotions du moment", "Produits favoris"] },
        { title: "Boutique", items: ["Page publique de la boutique", "Publication des produits", "Abonnement"] },
        { title: "Confiance", items: ["Commerçants vérifiés", "Contact direct sur WhatsApp", "Paiement sur place"] },
      ],
      status: ["La version web fonctionne en démonstration.", "Les applications iOS et Android sont en développement."],
    },
  },
];

export const projectPages = projects.filter((project): project is Project & { detail: ProjectDetail } => Boolean(project.detail));

export function getProjectPage(id: string) {
  return projectPages.find((project) => project.id === id);
}
