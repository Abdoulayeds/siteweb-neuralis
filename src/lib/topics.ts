import type { ExpertiseContent } from "./expertises.ts";
import { erpMonthlyPrice } from "./projects.ts";

/**
 * Pages de sujet : l’unique page complète d’un sujet recherché sur Google.
 * La page Expertise n’en donne qu’un résumé et un lien. Ne pas changer une adresse, un titre
 * ou un h1 sans vérifier sa position dans Search Console : ces pages sont déjà bien classées.
 */
export type Topic = ExpertiseContent & {
  /** Expertise dont ce sujet fait partie, pour le fil d’Ariane. */
  expertiseId: string;
  budgetTitle: string;
};

export const topics: Topic[] = [
  {
    id: "erp-pme-mali",
    expertiseId: "plateformes",
    label: "ERP pour PME",
    h1: "ERP et outils de gestion pour PME au Mali",
    intro:
      "NEURALIS aide les PME à centraliser les informations aujourd’hui réparties dans plusieurs fichiers. Clients, stocks, factures et ventes peuvent être regroupés dans une plateforme métier dont les modules suivent vos priorités.",
    metaTitle: "ERP et outils de gestion pour PME au Mali",
    metaDescription: "NEURALIS conçoit des ERP ciblés et des outils de gestion pour PME au Mali : clients, stocks, facturation, ventes et tableaux de bord.",
    keywords: ["ERP Mali", "ERP PME Mali", "logiciel gestion Mali", "gestion stock Bamako", "mini ERP Bamako"],
    visualAlt: "Exemple de facture dans un ERP : trois articles, le total en FCFA et le stock mis à jour",
    sections: [
      {
        id: "gestion",
        title: "Un seul outil pour gérer votre PME",
        navLabel: "Gestion de la PME",
        text: "Chaque information est saisie une fois, puis sert à toute l’équipe : une vente met à jour le stock, le compte du client et le chiffre du jour.",
        points: [
          "Clients, ventes et facturation",
          "Stock et approvisionnement",
          "Accès différents selon les responsabilités",
          "Tableau de bord de direction",
          "Export de rapports",
        ],
        advice: {
          title: "Excel ou ERP : quand changer ?",
          text: "Un tableur suffit tant qu’une seule personne le met à jour. Dès que plusieurs collègues modifient les stocks, les factures ou les clients, les versions se croisent et les chiffres divergent : c’est le bon moment.",
        },
      },
      {
        id: "premier-module",
        title: "Par quel module commencer ?",
        navLabel: "Premier module",
        text: "Par celui qui vous fait perdre le plus d’argent ou de temps aujourd’hui. Un premier module bien adopté prépare le terrain pour les suivants, et la formation des équipes reste légère.",
        points: [
          "Commerce : le stock, pour savoir quoi commander",
          "Distributeur : les livraisons et les crédits des clients",
          "Société de services : la facturation et les relances",
        ],
        advice: {
          title: "Un logiciel déjà prêt pour les commerces",
          text: "Neuralis ERP réunit la caisse, le stock et le crédit client. Vous pouvez l’essayer avant de décider d’un développement sur mesure.",
        },
        link: { label: "Essayer Neuralis ERP", href: "/projets/neuralis-erp" },
      },
      {
        id: "bien-choisir",
        title: "Les questions à poser avant de choisir",
        navLabel: "Bien choisir",
        text: "Un ERP doit convenir aux conditions réelles de votre activité au Mali. Posez ces questions à chaque prestataire, nous compris.",
        points: [
          "Que se passe-t-il quand le réseau ou le courant coupe ?",
          "L’outil s’ouvre-t-il sur les téléphones que vos équipes ont déjà ?",
          "Comment noter un paiement en espèces ou par Orange Money ?",
          "Pouvez-vous récupérer vos données si vous changez de logiciel ?",
          "Qui vous répond en cas de panne, et sous quel délai ?",
        ],
      },
    ],
    budgetTitle: "Combien coûte un ERP au Mali ?",
    budget: [
      { title: "Un logiciel prêt à l’emploi", text: `Neuralis ERP, notre logiciel pour les commerces, s’utilise par abonnement, à partir de ${erpMonthlyPrice} par mois.` },
      { title: "Un outil sur mesure", text: "Le prix dépend des modules, du nombre d’utilisateurs et des fichiers à reprendre. Le devis sépare la création et les frais annuels." },
    ],
    faq: [
      { question: "Faut-il un ERP complet pour commencer ?", answer: "Non. Une PME peut commencer par un ou deux modules. Le périmètre de départ et les évolutions possibles sont définis avant la réalisation." },
      { question: "Peut-on adapter l’outil aux pratiques locales ?", answer: "Oui. Les habitudes des équipes, les équipements et les contraintes du terrain sont examinés au cadrage. Ils orientent les écrans, les règles de gestion et les choix techniques." },
      { question: "Peut-on ajouter des tableaux de bord plus tard ?", answer: "Oui, selon les possibilités de la solution retenue. Il faut d’abord des données bien structurées et des règles de calcul claires." },
      { question: "Combien de temps faut-il pour mettre en place un ERP ?", answer: "Cela dépend des modules et de l’état de vos fichiers. Le calendrier est fixé avec vous après l’étude du besoin, module par module." },
    ],
  },
  {
    id: "dashboard-data-mali",
    expertiseId: "data",
    label: "Tableaux de bord",
    h1: "Tableaux de bord et Business Intelligence au Mali",
    intro:
      "NEURALIS organise vos données pour construire des tableaux de bord utiles aux dirigeants, aux écoles et aux organisations. Les indicateurs, leurs sources et leur fréquence de mise à jour sont définis avec les équipes qui les utiliseront.",
    metaTitle: "Tableaux de bord, data et Business Intelligence au Mali",
    metaDescription: "NEURALIS crée des tableaux de bord et des rapports au Mali pour suivre ventes, inscriptions, opérations et projets à partir de vos données.",
    keywords: ["dashboard Mali", "tableau de bord entreprise Mali", "Business Intelligence Mali", "KPI Bamako", "reporting Mali"],
    visualAlt: "Exemple de tableau de bord : ventes du mois par boutique en barres, Hamdallaye en tête, et objectif du mois atteint à 82 %",
    sections: [
      {
        id: "vos-chiffres",
        title: "Vos chiffres essentiels d’un coup d’œil",
        navLabel: "Vos chiffres",
        text: "Pour les directions, les équipes commerciales et les équipes projet qui ne veulent plus refaire un fichier à chaque bilan.",
        points: [
          "Indicateurs choisis avec les personnes qui les utilisent",
          "Vues par période, activité ou catégorie",
          "Rapports réguliers et exports",
          "Accès selon la sensibilité des données",
          "Prise en main par vos équipes",
        ],
        advice: {
          title: "Un bon tableau de bord répond à une question",
          text: "Combien avons-nous vendu cette semaine ? Qui n’a pas encore payé ? Quel produit s’essouffle ? Nous partons de vos trois ou quatre questions les plus fréquentes, puis nous cherchons les données qui y répondent.",
        },
      },
      {
        id: "exemples",
        title: "Que suivre selon votre activité ?",
        navLabel: "Exemples",
        text: "Quelques indicateurs suffisent pour décider. Voici des points de départ, à adapter avec vos équipes.",
        points: [
          "Commerce : ventes du jour, ruptures de stock, crédits des clients",
          "École : inscriptions, paiements reçus, absences",
          "ONG : activités réalisées, personnes touchées, budget consommé",
          "Services : devis envoyés, factures à relancer, charge de l’équipe",
        ],
        advice: {
          title: "Commencez petit",
          text: "Cinq indicateurs regardés chaque lundi sont plus utiles que trente que personne n’ouvre.",
        },
      },
      {
        id: "chiffres-fiables",
        title: "Des chiffres auxquels on peut se fier",
        navLabel: "Chiffres fiables",
        text: "Avant de tracer un graphique, il faut s’entendre sur les définitions : une vente compte-t-elle à la commande ou au paiement ?",
        points: [
          "Règles de calcul écrites et affichées avec le tableau de bord",
          "Date de la dernière mise à jour toujours visible",
          "Calculs vérifiés avec vous sur des cas réels",
          "Données manquantes signalées, jamais devinées",
        ],
        advice: {
          title: "Vos fichiers sont en désordre ?",
          text: "Leur remise en ordre se fait avant le tableau de bord. C’est une étape à part entière.",
        },
        link: { label: "Rendre vos données fiables", href: "/services/data#donnees-fiables" },
      },
    ],
    budgetTitle: "Combien coûte un tableau de bord ?",
    budget: [
      { title: "Un premier tableau", text: "Un seul fichier source et quelques indicateurs : c’est la formule la plus simple pour commencer." },
      { title: "Un suivi complet", text: "Relier plusieurs sources, ouvrir des accès par équipe et automatiser la mise à jour demande plus de travail, puis un hébergement et un suivi." },
    ],
    faq: [
      { question: "Faut-il déjà avoir beaucoup de données ?", answer: "Non. Nous examinons les données disponibles et les questions auxquelles elles peuvent répondre. La régularité de la collecte compte autant que le volume." },
      { question: "Les rapports peuvent-ils être automatisés ?", answer: "Oui, lorsque vos outils donnent accès à leurs données. Sinon, un import régulier est prévu et documenté, avec les vérifications à faire." },
      { question: "Peut-on consulter le tableau de bord sur téléphone ?", answer: "Oui. Les chiffres les plus importants sont placés en premier, pour se lire facilement sur un petit écran." },
      { question: "Faut-il changer de logiciel de gestion ?", answer: "Non, si vos outils actuels permettent d’exporter ou de partager leurs données. Nous le vérifions avant le devis." },
    ],
  },
  {
    id: "chatbot-ia-mali",
    expertiseId: "ia",
    label: "Chatbots IA",
    h1: "Chatbots IA et automatisation pour entreprises au Mali",
    intro:
      "NEURALIS aide les organisations à utiliser l’intelligence artificielle pour préparer des réponses, orienter les demandes et analyser des documents. Chaque cas d’usage est testé avec des limites d’accès, des règles de confidentialité et une validation humaine adaptée au risque.",
    metaTitle: "Chatbots IA et automatisation pour entreprises au Mali",
    metaDescription: "NEURALIS accompagne les entreprises au Mali avec des chatbots, assistants IA et automatisations ciblées, testés sur leurs usages et leurs données.",
    keywords: ["chatbot IA Mali", "chatbot entreprise Mali", "chatbot WhatsApp Mali", "assistant IA Bamako", "automatisation Mali"],
    visualAlt: "Exemple de chatbot : un client demande les pièces à fournir pour une inscription, reçoit la liste et peut parler à une personne",
    sections: [
      {
        id: "repondre",
        title: "Un assistant qui répond à vos clients",
        navLabel: "L’assistant",
        text: "Il répond aux questions courantes à partir de vos informations validées, à toute heure, et passe le relais à une personne quand il le faut.",
        points: [
          "Base de réponses issue de vos documents",
          "Intégration à votre site ou à votre outil interne",
          "Relais vers une personne pour les demandes sensibles",
          "Tests sur des questions réelles",
          "Formation à l’outil et à ses limites",
        ],
        advice: {
          title: "Sur le site ou sur WhatsApp ?",
          text: "Sur votre site, le chatbot aide les visiteurs qui comparent. Sur WhatsApp, il répond là où vos clients écrivent déjà, mais il dépend des conditions du service et demande un numéro dédié.",
        },
      },
      {
        id: "usages",
        title: "Quel rôle lui confier ?",
        navLabel: "Usages",
        text: "Un seul pour commencer, sur les demandes qui reviennent chaque jour. Vous élargissez ensuite selon les résultats.",
        points: [
          "Commerce : horaires, prix et zones de livraison",
          "École : dates d’inscription, frais et pièces à fournir",
          "Services : premières questions, puis orientation vers la bonne personne",
          "En interne : retrouver une procédure ou un document",
        ],
        advice: {
          title: "Répondre ne suffit pas ?",
          text: "Trier des demandes, remplir un document ou préparer un rapport relève plutôt d’un agent IA.",
        },
        link: { label: "Comprendre les agents IA", href: "/services/ia#agents-ia" },
      },
      {
        id: "preparer",
        title: "Préparez les réponses avant la technologie",
        navLabel: "Se préparer",
        text: "Vos réponses officielles font la qualité du chatbot, plus que le modèle d’IA utilisé.",
        points: [
          "Rassemblez les vingt questions que l’on vous pose le plus",
          "Écrivez une réponse validée pour chacune",
          "Listez les sujets à réserver à une personne, comme les réclamations",
          "Désignez qui mettra les réponses à jour",
        ],
        advice: {
          title: "En français ou en bambara ?",
          text: "Les modèles d’IA maîtrisent bien le français. En bambara, la qualité varie : elle se teste sur vos propres questions avant toute mise en service.",
        },
      },
    ],
    budgetTitle: "Combien coûte un chatbot ?",
    budget: [
      { title: "À la création", text: "Tout dépend du nombre de sujets couverts, de l’état de vos documents et de l’endroit où il répond : site, WhatsApp ou outil interne." },
      { title: "Chaque mois", text: "L’utilisation de l’IA et certains messages WhatsApp sont facturés par leurs fournisseurs. Le devis présente ces frais à part." },
    ],
    faq: [
      { question: "Un chatbot IA peut-il remplacer le service client ?", answer: "Non. Il traite les questions courantes et oriente les demandes, mais il peut donner une réponse inexacte. Votre équipe garde les situations complexes ou sensibles." },
      { question: "Que fait-il quand il ne connaît pas la réponse ?", answer: "Il doit le dire et proposer de transmettre la demande à votre équipe. Ce cas fait partie des tests avant la mise en service." },
      { question: "Faut-il déjà avoir beaucoup de documents ?", answer: "Non. Une liste de questions fréquentes et vos offres à jour peuvent suffire pour un premier usage." },
      { question: "Un assistant IA peut-il être intégré à notre site actuel ?", answer: "C’est possible selon la technologie du site et les accès disponibles. Nous le vérifions avant de vous proposer une solution." },
    ],
  },
];

export const topicPath = (topic: Topic) => `/${topic.id}`;

export function getTopic(id: string) {
  return topics.find((topic) => topic.id === id);
}
