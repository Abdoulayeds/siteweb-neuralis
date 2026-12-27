/**
 * Contenu de la page Secteurs : une situation, une réponse, un lien.
 * Règle : chaque lien et chaque projet n'apparaît qu'une fois. Le détail reste dans les pages Expertises.
 */
export type Sector = {
  /** Ancre de la section, utilisée par le menu. */
  id: string;
  navLabel: string;
  title: string;
  text: string;
  situations: { problem: string; answer: string; label: string; href: string }[];
  /** Projet à essayer, seulement quand il correspond vraiment au secteur. */
  demo?: { project: string; text: string };
};

export const sectors: Sector[] = [
  {
    id: "pme",
    navLabel: "PME",
    title: "PME et équipes opérationnelles",
    text: "L’activité grandit plus vite que l’organisation. Commencez par le point qui fait perdre le plus de temps.",
    situations: [
      { problem: "Vos chiffres sont dispersés dans plusieurs fichiers.", answer: "Clients, ventes et factures se retrouvent dans un même outil.", label: "ERP pour PME", href: "/services/plateformes#erp-pme" },
      { problem: "Vos équipes recopient les mêmes informations.", answer: "Une application suit votre façon de travailler, étape par étape.", label: "Application web", href: "/services/applications#application-web" },
      { problem: "Vous découvrez les résultats en fin de mois.", answer: "Vos indicateurs se lisent chaque matin, sur un seul écran.", label: "Tableaux de bord", href: "/services/data#tableaux-de-bord" },
    ],
    demo: { project: "blocktask", text: "Confier une mission et suivre l’intervention" },
  },
  {
    id: "commerces",
    navLabel: "Commerces",
    title: "Commerces et marques",
    text: "Vos clients vous cherchent d’abord sur leur téléphone. Ils doivent trouver le produit, le prix et le moyen de commander.",
    situations: [
      { problem: "Vos clients demandent les prix un par un.", answer: "Votre catalogue est en ligne, avec les prix et la commande.", label: "Site e-commerce", href: "/services/sites-web#e-commerce" },
      { problem: "On ne reconnaît pas votre marque.", answer: "Le logo, les couleurs et les supports racontent la même chose.", label: "Identité visuelle", href: "/services/communication#identite-visuelle" },
      { problem: "Votre page est restée vide depuis des mois.", answer: "Un rythme de publication que vous pouvez tenir.", label: "Réseaux sociaux", href: "/services/communication#reseaux-sociaux" },
    ],
    demo: { project: "neuralis-erp", text: "Encaisser une vente et suivre le stock" },
  },
  {
    id: "startups",
    navLabel: "Startups",
    title: "Startups et porteurs de projet",
    text: "Une bonne idée se teste avec peu de fonctions, mais les bonnes. Le reste vient avec les premiers utilisateurs.",
    situations: [
      { problem: "Vous avez une idée, mais rien d’écrit.", answer: "Un cadrage la transforme en première version réalisable.", label: "Diagnostic et cahier des charges", href: "/services/consulting#diagnostic" },
      { problem: "Vos futurs clients vivent sur leur téléphone.", answer: "Une application mobile met le parcours essentiel entre leurs mains.", label: "Application mobile", href: "/services/applications#application-mobile" },
      { problem: "Les devis reçus sont impossibles à comparer.", answer: "Les bonnes questions à poser avant de signer.", label: "Choisir un prestataire", href: "/services/consulting#choisir-un-prestataire" },
    ],
    demo: { project: "wassa-sugu", text: "L’idée d’un client devenue place de marché" },
  },
  {
    id: "ecoles",
    navLabel: "Écoles",
    title: "Écoles, universités et formation",
    text: "L’administration, les enseignants et les apprenants ont besoin des mêmes informations, au même moment.",
    situations: [
      { problem: "Les cours circulent en photos dans des groupes.", answer: "Les leçons, les devoirs et la progression ont leur espace.", label: "LMS pour écoles", href: "/services/plateformes#lms-ecoles" },
      { problem: "Vos équipes utilisent l’IA sans règle commune.", answer: "Un atelier fixe les bons usages et les limites.", label: "Formation en intelligence artificielle", href: "/services/formation#intelligence-artificielle" },
      { problem: "Vos étudiants manquent de pratique.", answer: "Ils construisent un vrai projet, du premier écran à la mise en ligne.", label: "Formation web et mobile", href: "/services/formation#web-et-mobile" },
    ],
    demo: { project: "neuralis-campus", text: "Gérer toute une université" },
  },
  {
    id: "ong",
    navLabel: "ONG",
    title: "ONG et associations",
    text: "Le terrain, le siège et les partenaires suivent un même programme, souvent avec des moyens limités et un réseau instable.",
    situations: [
      { problem: "Les fiches du terrain arrivent incomplètes.", answer: "Des règles de saisie simples évitent les erreurs dès le départ.", label: "Données fiables", href: "/services/data#donnees-fiables" },
      { problem: "Vos partenaires voient mal ce que vous faites.", answer: "Un site présente vos programmes et leurs avancées.", label: "Site professionnel", href: "/services/sites-web#site-professionnel" },
      { problem: "Chaque rapport demande des jours de préparation.", answer: "Vos équipes apprennent à le produire à partir de données propres.", label: "Formation data et bureautique", href: "/services/formation#data-et-bureautique" },
    ],
  },
  {
    id: "institutions",
    navLabel: "Cabinets",
    title: "Cabinets et institutions",
    text: "Vos publics attendent une réponse claire et un suivi. Vos équipes ont besoin de temps pour les dossiers qui comptent.",
    situations: [
      { problem: "Votre accueil répond toujours aux mêmes questions.", answer: "Un assistant donne la réponse et passe la main si besoin.", label: "Chatbots", href: "/services/ia#chatbots" },
      { problem: "Trier et classer les demandes prend la journée.", answer: "La préparation est automatisée, la décision reste humaine.", label: "Agents IA", href: "/services/ia#agents-ia" },
      { problem: "Personne ne sait où en est un dossier.", answer: "Un portail affiche les pièces reçues et la prochaine étape.", label: "Applications et portails", href: "/services/applications" },
    ],
    demo: { project: "neuralis-mobility", text: "Suivre un dossier jusqu’à la décision" },
  },
];
