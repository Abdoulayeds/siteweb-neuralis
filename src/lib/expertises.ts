/**
 * Contenu des pages Expertises : une page par expertise, une section par spécialité.
 * Règle : une information n'est écrite qu'une fois. La méthode de travail reste dans À propos.
 */
export type ExpertiseSection = {
  /** Ancre de la section, utilisée par le menu et le moteur de recherche. */
  id: string;
  title: string;
  /** Libellé court du sommaire de la page. */
  navLabel: string;
  text: string;
  points: string[];
  advice?: { title: string; text: string };
  link?: { label: string; href: string };
};

export type Expertise = {
  id: string;
  group: "creer" | "organiser" | "developper";
  label: string;
  /** Phrase unique de la page d'ensemble. */
  teaser: string;
  h1: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Photo affichée en tête de page, quand la scène en contient une. */
  photo?: string;
  /** Description de la scène illustrée (expertise-scene.tsx). */
  visualAlt: string;
  sections: ExpertiseSection[];
  budget: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
};

export const expertiseGroups = [
  { id: "creer", title: "Créer" },
  { id: "organiser", title: "Organiser" },
  { id: "developper", title: "Développer" },
] as const;

export const expertises: Expertise[] = [
  {
    id: "sites-web",
    group: "creer",
    label: "Sites web",
    teaser: "Présenter votre activité et faciliter la prise de contact.",
    h1: "Création de sites web à Bamako et au Mali",
    intro: "Présentez votre activité avec un site clair, soigné et pensé pour faciliter la prise de contact.",
    metaTitle: "Création de sites web et e-commerce à Bamako, Mali",
    metaDescription:
      "NEURALIS crée votre site professionnel ou votre boutique en ligne à Bamako : pages adaptées au téléphone, WhatsApp, référencement Google et devis détaillé.",
    keywords: ["création site web Bamako", "création site web Mali", "agence web Bamako", "site vitrine Mali", "site e-commerce Mali", "boutique en ligne Mali"],
    visualAlt: "Exemple de site professionnel : présentation de l’activité, bouton de contact et nouvelle demande reçue",
    sections: [
      {
        id: "site-professionnel",
        title: "Site professionnel",
        navLabel: "Site professionnel",
        text: "Pour les entreprises, écoles, ONG et cabinets qui veulent une présence fiable en ligne. Vos visiteurs comprennent ce que vous faites et savent comment vous joindre.",
        points: [
          "Maquettes adaptées à votre identité",
          "Pages conçues pour ordinateur, tablette et téléphone",
          "Formulaire de contact ou lien WhatsApp",
          "Bases du référencement Google",
          "Mise en ligne et prise en main",
        ],
        advice: {
          title: "Être trouvé sur Google à Bamako",
          text: "Un site n’apparaît pas en tête le jour de sa mise en ligne. Il lui faut une page claire par service, un chargement rapide sur téléphone, une fiche d’établissement Google complète et des avis de vrais clients.",
        },
      },
      {
        id: "e-commerce",
        title: "Site e-commerce",
        navLabel: "Site e-commerce",
        text: "Une boutique pensée pour la façon dont on achète ici : sur téléphone, avec une question sur WhatsApp et un paiement mobile ou à la livraison.",
        points: [
          "Catalogue avec photos, prix et stock",
          "Panier ou commande par WhatsApp",
          "Suivi des commandes et de leur statut",
          "Zones et frais de livraison",
          "Ajout de vos produits par vous-même",
        ],
        advice: {
          title: "Par quoi commencer ?",
          text: "Un catalogue avec commande par WhatsApp suffit pour tester la demande. Le panier devient utile quand les commandes se multiplient. Une place de marché, qui réunit plusieurs vendeurs, demande en plus des règles de commission, de litige et de reversement.",
        },
      },
    ],
    budget: [
      { title: "À la création", text: "Le nombre de pages, les langues, les textes et photos à produire, et les fonctions demandées : catalogue, paiement, espace client." },
      { title: "Chaque année", text: "Le nom de domaine, l’hébergement et la maintenance éventuelle, indiqués à part dans le devis." },
    ],
    faq: [
      { question: "Combien de temps faut-il pour créer un site ?", answer: "Le calendrier dépend du nombre de pages, des contenus disponibles et des fonctions retenues. Les étapes et les validations sont précisées dans la proposition." },
      { question: "Puis-je faire évoluer un site existant ?", answer: "Oui. Nous examinons sa structure, sa technologie et ses contenus avant de proposer une amélioration ciblée ou une refonte." },
      { question: "Dois-je fournir les textes et les photos ?", answer: "Nous partons de ce que vous avez déjà. La rédaction et la création de visuels peuvent être prévues au devis ; vous validez tous les contenus." },
      { question: "Peut-on payer par mobile money ?", answer: "Oui, lorsque l’opérateur ou l’agrégateur choisi donne accès à son service. Nous étudions les conditions, les frais et la sécurité avant l’intégration, et prévoyons un autre mode de paiement si nécessaire." },
      { question: "Un site remplace-t-il ma page Facebook ?", answer: "Non, les deux se complètent. Les réseaux sociaux vous font connaître ; le site vous appartient et répond aux personnes qui vous cherchent sur Google." },
    ],
  },
  {
    id: "applications",
    group: "creer",
    label: "Applications",
    teaser: "Transformer un besoin métier en outil simple à utiliser.",
    h1: "Développement d’applications web et mobiles au Mali",
    intro: "Transformez un besoin métier en une application utile, avec des parcours simples et des fonctions ciblées.",
    metaTitle: "Applications web et mobiles Android et iOS au Mali",
    metaDescription:
      "NEURALIS développe à Bamako des applications web et mobiles, Android et iPhone : demandes, réservations, suivi d’équipe et espace client. Devis détaillé.",
    keywords: ["application mobile Mali", "création application mobile Bamako", "développement application Mali", "application web Bamako", "logiciel sur mesure Mali"],
    visualAlt: "Exemple d’application : trois interventions avec leur état, et une photo envoyée depuis le terrain",
    sections: [
      {
        id: "application-web",
        title: "Application web",
        navLabel: "Application web",
        text: "Un outil de travail qui s’ouvre dans le navigateur, sur ordinateur comme sur téléphone. Vos demandes, vos plannings et vos suivis sont réunis au même endroit.",
        points: [
          "Écrans construits autour de vos tâches",
          "Comptes et droits d’accès selon les rôles",
          "Formulaires, notifications et suivi des statuts",
          "Espace d’administration",
          "Connexion à vos outils quand ils le permettent",
        ],
        advice: {
          title: "Sur mesure ou logiciel prêt à l’emploi ?",
          text: "Un logiciel existant convient lorsque votre besoin est courant. Le sur-mesure se justifie quand vos règles sont particulières ou quand plusieurs outils mal reliés vous font perdre du temps.",
        },
      },
      {
        id: "application-mobile",
        title: "Application mobile",
        navLabel: "Application mobile",
        text: "Une application Android, iPhone ou les deux, pour que vos clients ou vos équipes de terrain commandent, réservent ou déclarent en quelques gestes.",
        points: [
          "Maquettes à essayer avant le développement",
          "Images légères et reprise après une coupure de réseau",
          "Notifications et connexion sécurisée selon le besoin",
          "Tests sur plusieurs téléphones",
          "Préparation de la publication sur Google Play et l’App Store",
        ],
        advice: {
          title: "Android, iPhone ou les deux ?",
          text: "Une application multiplateforme partage l’essentiel de son code entre les deux : c’est souvent le meilleur équilibre entre budget et confort. Le développement natif se justifie quand l’application dépend fortement du matériel du téléphone.",
        },
      },
    ],
    budget: [
      { title: "Au développement", text: "Le nombre d’écrans et de profils, le fonctionnement hors connexion, le paiement mobile et les liens avec d’autres logiciels pèsent davantage que le design seul." },
      { title: "Dans la durée", text: "Les comptes de publication, l’hébergement et la maintenance. Commencer par un seul parcours utile réduit le budget de départ." },
    ],
    faq: [
      { question: "Faut-il une application mobile ou une application web ?", answer: "Une application web adaptée au téléphone peut suffire si le service se consulte surtout en ligne. Une application mobile est préférable pour un usage fréquent, des notifications ou un travail hors connexion." },
      { question: "Quelle différence avec un site web ?", answer: "Un site présente votre activité. Une application permet d’effectuer des tâches : se connecter, saisir des données, suivre une demande. Certains projets réunissent les deux." },
      { question: "Peut-on commencer avec peu de fonctions ?", answer: "Oui, c’est ce que nous recommandons. La première version couvre le parcours qui vous coûte le plus de temps ; les retours du terrain décident ensuite de la suite." },
      { question: "Faut-il publier l’application sur les magasins ?", answer: "Pas toujours. Une application interne peut être distribuée autrement, et une application web s’ouvre par un simple lien. La publication demande un compte développeur au nom de votre organisation." },
    ],
  },
  {
    id: "communication",
    group: "creer",
    label: "Communication digitale",
    teaser: "Une identité et des contenus cohérents sur les bons canaux.",
    h1: "Communication digitale et branding à Bamako",
    intro: "Donnez de la cohérence à votre identité, à vos contenus et à vos prises de parole, sur les canaux qui comptent pour vos clients.",
    metaTitle: "Agence de communication digitale et branding à Bamako",
    metaDescription:
      "Logo, identité visuelle, réseaux sociaux et calendrier de publication : NEURALIS accompagne la communication digitale des entreprises à Bamako et au Mali.",
    keywords: ["agence communication Bamako", "communication digitale Mali", "community manager Bamako", "branding Mali", "création logo Bamako"],
    photo: "/images/services/communication-africa.webp",
    visualAlt: "Trois professionnelles échangent leurs idées autour d’un ordinateur et de documents",
    sections: [
      {
        id: "identite-visuelle",
        title: "Identité visuelle",
        navLabel: "Identité visuelle",
        text: "Pour une entreprise qui se lance ou dont les supports ne se ressemblent plus. Nous créons une identité complète ou nous harmonisons l’existant.",
        points: [
          "Messages clés et ton de votre marque",
          "Logo, couleurs et typographies",
          "Règles d’utilisation simples",
          "Modèles de publications réutilisables",
          "Supports professionnels",
        ],
      },
      {
        id: "reseaux-sociaux",
        title: "Réseaux sociaux et contenus",
        navLabel: "Réseaux sociaux",
        text: "Pour tenir une présence régulière sans y passer vos journées. Les publications répondent aux questions de vos clients et montrent votre offre concrètement.",
        points: [
          "Diagnostic de votre présence actuelle",
          "Profils complets et à jour",
          "Calendrier de publication réaliste",
          "Création des contenus et animation des comptes retenus",
          "Bilan périodique avec des indicateurs simples",
        ],
        advice: {
          title: "Publier moins, mais utile",
          text: "Deux publications préparées par semaine valent mieux que dix improvisées puis un mois de silence. Montrez vos produits, expliquez vos prix et vos délais : ce sont ces contenus qui déclenchent des messages.",
        },
      },
    ],
    budget: [
      { title: "Pour la création", text: "L’étendue de l’identité à créer, le nombre de supports et le volume de contenus à produire." },
      { title: "Pour l’animation", text: "Le nombre de comptes, le rythme de publication et la réponse aux messages. Le budget publicitaire est toujours à part et validé par vous avant toute dépense." },
    ],
    faq: [
      { question: "Pouvez-vous gérer nos réseaux sociaux ?", answer: "Oui. La proposition précise les comptes, le nombre de publications, les formats, la réponse aux messages et le circuit de validation. Vous gardez la propriété de vos comptes." },
      { question: "Pouvez-vous garder notre logo actuel ?", answer: "Oui. Nous pouvons harmoniser vos supports à partir de votre logo et de vos couleurs, ou proposer une évolution ciblée." },
      { question: "Réseaux sociaux ou site web : où investir d’abord ?", answer: "Pour une jeune entreprise, une page sociale soignée, une fiche Google complète et un site simple forment un bon trio. Les réseaux donnent de la visibilité rapidement ; le site reste votre point de référence." },
      { question: "Comment évaluer les résultats ?", answer: "Nous suivons des indicateurs liés à votre objectif : demandes reçues, interactions utiles, visites ou portée. Nous ne promettons pas un nombre fixe de ventes ou d’abonnés." },
    ],
  },
  {
    id: "plateformes",
    group: "organiser",
    label: "Plateformes métiers",
    teaser: "Réunir vos équipes, vos données et vos règles de gestion.",
    h1: "ERP, LMS et plateformes métiers au Mali",
    intro: "Centralisez vos activités dans une plateforme adaptée à vos équipes, à vos processus et à vos règles de gestion.",
    metaTitle: "ERP pour PME, LMS pour écoles et plateformes au Mali",
    metaDescription:
      "NEURALIS met en place des ERP pour PME et des LMS pour écoles au Mali : clients, stocks, facturation, cours et inscriptions dans un même outil, à Bamako.",
    keywords: ["ERP Mali", "ERP PME Mali", "logiciel gestion Mali", "gestion stock Bamako", "LMS Mali", "gestion scolaire Mali"],
    visualAlt: "Exemple de plateforme de gestion : clients, ventes, stock, équipe et alerte de stock",
    sections: [
      {
        id: "erp-pme",
        title: "ERP pour PME",
        navLabel: "ERP pour PME",
        text: "Pour les commerces, distributeurs et sociétés de services dont les informations sont réparties dans plusieurs fichiers. Vous choisissez les modules utiles, dans l’ordre de vos priorités.",
        points: [
          "Clients, ventes et facturation",
          "Stock et approvisionnement",
          "Accès différents selon les responsabilités",
          "Vue d’ensemble pour la direction",
          "Reprise de vos fichiers et formation des équipes",
        ],
        advice: {
          title: "Excel ou ERP : quand changer ?",
          text: "Un tableur suffit tant qu’une seule personne le met à jour. Dès que plusieurs collègues modifient les stocks, les factures ou les clients, les versions se croisent et les chiffres divergent : c’est le bon moment.",
        },
      },
      {
        id: "lms-ecoles",
        title: "LMS pour écoles",
        navLabel: "LMS pour écoles",
        text: "Pour les écoles, instituts et centres de formation qui veulent réunir les cours, les inscriptions et le suivi des apprenants. Le LMS complète les cours en présence, sans les remplacer.",
        points: [
          "Espace apprenant et espace enseignant",
          "Cours, devoirs et questionnaires en ligne",
          "Inscriptions et suivi administratif",
          "Rapports pour la direction",
          "Formation des enseignants et des référents",
        ],
        advice: {
          title: "Vous dirigez une université ?",
          text: "Pour l’enseignement supérieur, nous avons développé notre propre logiciel, NEURALIS Campus.",
        },
        link: { label: "Découvrir NEURALIS Campus", href: "/neuralis-campus" },
      },
    ],
    budget: [
      { title: "À la mise en place", text: "Le nombre de modules et de profils, la reprise de vos données, les logiciels à connecter et la formation des équipes." },
      { title: "Chaque année", text: "L’hébergement, les licences éventuelles et la maintenance. Commencer par un module bien adopté limite l’investissement de départ." },
    ],
    faq: [
      { question: "Quelle différence entre un LMS et un ERP ?", answer: "Un LMS organise des cours et des parcours de formation. Un ERP réunit des fonctions de gestion comme les stocks, les ventes ou la facturation. Une même plateforme peut combiner les deux selon la solution retenue." },
      { question: "Faut-il un ERP complet pour commencer ?", answer: "Non. Pour un commerce, le premier module est souvent le stock ; pour une société de services, la facturation et les relances. Les suivants s’ajoutent ensuite." },
      { question: "Faut-il remplacer tous nos logiciels ?", answer: "Pas nécessairement. Nous distinguons ce qui fonctionne, ce qui peut être connecté et ce qui mérite d’être remplacé." },
      { question: "Pouvez-vous reprendre nos fichiers actuels ?", answer: "Oui, après examen de leur format, de leur qualité et de leur volume. Un échantillon est validé avec vous avant toute reprise plus large." },
    ],
  },
  {
    id: "data",
    group: "organiser",
    label: "Data",
    teaser: "Transformer vos fichiers en indicateurs utiles.",
    h1: "Data et tableaux de bord au Mali",
    intro: "Transformez vos fichiers et vos données d’activité en indicateurs compréhensibles et en rapports utiles.",
    metaTitle: "Data, tableaux de bord et Business Intelligence au Mali",
    metaDescription:
      "NEURALIS crée à Bamako des tableaux de bord et des rapports pour suivre ventes, stocks, inscriptions et projets à partir de vos fichiers et de vos données.",
    keywords: ["dashboard Mali", "data Mali", "Business Intelligence Mali", "tableau de bord Bamako", "reporting Mali"],
    visualAlt: "Exemple de tableau de bord : ventes de lundi à samedi en barres, les plus hautes le samedi, et factures à relancer",
    sections: [
      {
        id: "tableaux-de-bord",
        title: "Tableaux de bord",
        navLabel: "Tableaux de bord",
        text: "Pour les directions, les équipes commerciales et les équipes projet qui veulent voir leurs chiffres essentiels d’un coup d’œil, sans refaire un fichier à chaque bilan.",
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
        id: "donnees-fiables",
        title: "Des données fiables",
        navLabel: "Données fiables",
        text: "Un graphique ne vaut que par les chiffres qui l’alimentent. Avant de dessiner, nous remettons vos sources en ordre.",
        points: [
          "Inventaire des fichiers et des outils existants",
          "Contrôle des doublons, des oublis et des formats",
          "Regroupement des sources retenues",
          "Actualisation automatique ou import régulier",
        ],
        advice: {
          title: "S’accorder sur les définitions",
          text: "Une vente compte-t-elle à la commande ou au paiement ? Ces règles sont écrites et affichées avec le tableau de bord, pour que chacun lise la même chose.",
        },
      },
    ],
    budget: [
      { title: "À la création", text: "La qualité et le volume des données, le nombre de sources à réunir et d’indicateurs à construire." },
      { title: "Dans la durée", text: "La fréquence de mise à jour, l’hébergement et les abonnements éventuels aux outils choisis." },
    ],
    faq: [
      { question: "Nos données sont dans Excel : est-ce suffisant ?", answer: "Oui, c’est un bon point de départ. Nous vérifions la structure et la cohérence des fichiers avant de construire les indicateurs." },
      { question: "Faut-il déjà avoir beaucoup de données ?", answer: "Non. La qualité et la régularité de la collecte comptent autant que le volume." },
      { question: "Les chiffres seront-ils mis à jour automatiquement ?", answer: "Cela dépend de l’accès aux sources. Lorsque l’automatisation n’est pas possible, un import régulier est prévu et documenté." },
      { question: "Qui pourra consulter les tableaux de bord ?", answer: "Vous le décidez. Les droits de consultation et de modification sont définis avec vous, personne par personne ou par équipe." },
    ],
  },
  {
    id: "ia",
    group: "organiser",
    label: "Intelligence artificielle",
    teaser: "Simplifier les tâches répétitives, sous votre contrôle.",
    h1: "Chatbots, agents IA et automatisation au Mali",
    intro: "Simplifiez les tâches répétitives avec une intelligence artificielle limitée à un usage précis et contrôlée par vos équipes.",
    metaTitle: "Agents IA, chatbots et automatisation au Mali",
    metaDescription:
      "NEURALIS conçoit à Bamako des chatbots, des agents IA et des automatisations : réponses aux clients, tri des demandes, documents, avec validation humaine.",
    keywords: ["agent IA Mali", "chatbot IA Mali", "intelligence artificielle Mali", "automatisation Mali", "chatbot WhatsApp Mali"],
    visualAlt: "Exemple d’assistant : une question de client, une réponse avec sa source et une demande transmise à l’équipe",
    sections: [
      {
        id: "chatbots",
        title: "Chatbots",
        navLabel: "Chatbots",
        text: "Un assistant qui répond aux questions courantes de vos clients ou de vos équipes, à partir de vos informations validées, et passe le relais à une personne quand il le faut.",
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
        id: "agents-ia",
        title: "Agents IA",
        navLabel: "Agents IA",
        text: "Un agent IA ne se contente pas de répondre : il enchaîne des étapes pour accomplir une tâche, comme trier des demandes, extraire les informations d’un document ou préparer un rapport.",
        points: [
          "Une tâche précise, avec ses règles et ses exceptions",
          "Accès limités aux seules données utiles",
          "Validation humaine avant les actions sensibles",
          "Historique des actions et des erreurs",
          "Mise en service progressive",
        ],
        advice: {
          title: "Faut-il toujours de l’IA ?",
          text: "Non. Une automatisation simple suit toujours la même règle et suffit souvent pour transférer des données ou envoyer une notification. Elle est plus fiable et moins coûteuse. Nous vous le disons quand c’est le cas.",
        },
      },
    ],
    budget: [
      { title: "À la mise en place", text: "La tâche à couvrir, la préparation des documents, les outils à connecter et le nombre de situations à tester." },
      { title: "À l’usage", text: "Les services d’IA sont facturés selon la consommation. S’y ajoutent l’hébergement et le suivi." },
    ],
    faq: [
      { question: "L’IA peut-elle se tromper ?", answer: "Oui. C’est pourquoi son périmètre est limité, ses résultats sont testés et les décisions importantes restent validées par une personne." },
      { question: "Comment sont traitées les données confidentielles ?", answer: "Avant tout développement, nous listons avec vous les données concernées, celles à exclure ou à anonymiser, et les services d’IA envisagés." },
      { question: "Faut-il changer nos logiciels ?", answer: "Pas nécessairement. L’IA peut s’appuyer sur vos fichiers, votre messagerie ou vos outils actuels lorsque leurs accès le permettent." },
      { question: "Que faut-il préparer ?", answer: "Rassemblez les vingt questions que l’on vous pose le plus et vos réponses officielles. Ce document fait la qualité du résultat, plus que le modèle d’IA utilisé." },
    ],
  },
  {
    id: "formation",
    group: "developper",
    label: "Formation",
    teaser: "Apprendre par la pratique, à partir de votre quotidien.",
    h1: "Formation au numérique à Bamako",
    intro: "Développement, IA, data, bureautique, communication digitale : vos équipes apprennent avec des exercices proches de leur quotidien.",
    metaTitle: "Formation IA, développement web, data et Excel à Bamako",
    metaDescription:
      "Formations pratiques à Bamako avec NEURALIS : développement web et mobile, intelligence artificielle, data et Excel, adaptées au niveau de chaque groupe.",
    keywords: ["formation IA Bamako", "formation développement web Bamako", "formation Excel Bamako", "formation data Mali", "formation informatique Mali"],
    photo: "/images/services/applications-africa.webp",
    visualAlt: "Une femme explique du code à un collègue devant deux ordinateurs",
    sections: [
      {
        id: "web-et-mobile",
        title: "Développement web et mobile",
        navLabel: "Web et mobile",
        text: "Pour les étudiants, les débutants motivés et les équipes techniques. On apprend en construisant un vrai projet, que l’on peut montrer ensuite.",
        points: [
          "Bases du web : HTML, CSS et JavaScript",
          "Interfaces pour ordinateur et téléphone",
          "Serveur, base de données et API",
          "Introduction aux applications mobiles",
          "Projet final commenté",
        ],
        advice: {
          title: "Jamais codé ?",
          text: "Commencez par le web : un ordinateur modeste suffit et le résultat se voit tout de suite. Pratiquer un peu chaque jour compte plus que le langage choisi.",
        },
      },
      {
        id: "intelligence-artificielle",
        title: "Intelligence artificielle",
        navLabel: "IA",
        text: "Pour les professionnels et les équipes qui veulent gagner du temps avec l’IA sans exposer leurs données ni croire tout ce qu’elle écrit.",
        points: [
          "Formuler une demande claire",
          "Vérifier une réponse, une source, un chiffre",
          "Courriels, comptes rendus, synthèses et tableaux",
          "Règles de confidentialité pour l’équipe",
          "Découverte des chatbots et des agents IA",
        ],
        advice: {
          title: "Les erreurs à éviter dès le départ",
          text: "Copier un contrat ou une liste de clients dans un outil public, publier un texte sans le relire : ces erreurs sont fréquentes et faciles à prévenir. La formation y consacre un temps spécifique.",
        },
      },
      {
        id: "data-et-bureautique",
        title: "Data et bureautique",
        navLabel: "Data et bureautique",
        text: "Pour les gestionnaires, comptables et équipes projet qui passent des heures à remettre leurs chiffres en forme.",
        points: [
          "Organiser et nettoyer un fichier",
          "Formules utiles au quotidien",
          "Tableaux croisés dynamiques",
          "Graphiques lisibles",
          "Construction d’un tableau de bord simple",
        ],
        advice: {
          title: "Travailler sur vos vrais tableaux",
          text: "Avec votre accord, les exercices reprennent la structure de vos fichiers, sans les informations sensibles. Le tableau construit pendant la formation peut servir de base à votre prochain rapport.",
        },
      },
    ],
    budget: [
      { title: "Le programme", text: "Le thème, le niveau de départ, la durée et les exercices à préparer spécialement pour vous." },
      { title: "L’organisation", text: "Le nombre de participants, le lieu ou la distance, le matériel et le suivi après la session." },
    ],
    faq: [
      { question: "Faut-il déjà avoir des bases ?", answer: "Non pour les initiations : être à l’aise avec un ordinateur suffit. Le niveau est vérifié avant de proposer un programme, et des groupes par niveau sont possibles." },
      { question: "Peut-on former toute une équipe ?", answer: "Oui. Les horaires, le rythme et les exercices sont adaptés à votre organisation, entreprise ou établissement." },
      { question: "La formation a-t-elle lieu sur place ou à distance ?", answer: "Les deux sont possibles, selon le groupe, la connexion et le matériel. Un ordinateur par participant est recommandé." },
      { question: "Reçoit-on un certificat ?", answer: "Une attestation de participation peut être prévue. Elle n’équivaut pas à un diplôme ni à une certification reconnue par l’État." },
    ],
  },
  {
    id: "consulting",
    group: "developper",
    label: "Conseil et audit",
    teaser: "Comparer vos options et fixer vos priorités.",
    h1: "Conseil et audit digital au Mali",
    intro: "Clarifiez vos besoins, comparez vos options et préparez votre projet avant d’investir.",
    metaTitle: "Conseil et audit digital, entreprise informatique au Mali",
    metaDescription:
      "Audit de vos outils, cahier des charges, choix d’un logiciel ou d’un prestataire informatique au Mali : NEURALIS vous conseille à Bamako avant d’investir.",
    keywords: ["conseil digital Mali", "audit informatique Bamako", "transformation digitale Mali", "cahier des charges Mali", "entreprise informatique Mali", "meilleure entreprise informatique Mali"],
    photo: "/images/services/consulting.webp",
    visualAlt: "Une équipe échange autour d’une table de réunion",
    sections: [
      {
        id: "diagnostic",
        title: "Diagnostic et cahier des charges",
        navLabel: "Diagnostic",
        text: "Pour savoir ce qui bloque vraiment avant d’acheter un logiciel ou de lancer un développement. Vous recevez des documents que vous pouvez utiliser avec nous ou avec un autre prestataire.",
        points: [
          "Entretiens avec les équipes concernées",
          "État des lieux de vos outils et de vos processus",
          "Comparaison des solutions possibles",
          "Cahier des charges en langage clair",
          "Feuille de route par étapes",
        ],
        advice: {
          title: "Quand faire un audit ?",
          text: "Quand la même information est saisie plusieurs fois, quand personne ne sait quel fichier est à jour, quand un logiciel payé n’est pas utilisé, ou avant tout investissement important.",
        },
      },
      {
        id: "choisir-un-prestataire",
        title: "Bien choisir son entreprise informatique",
        navLabel: "Choisir un prestataire",
        text: "Il n’existe pas de classement officiel des entreprises informatiques au Mali. La meilleure pour vous est celle dont vous pouvez vérifier le travail et qui s’engage par écrit. Demandez :",
        points: [
          "À voir un site ou un logiciel qui fonctionne",
          "Une proposition avec livrables, calendrier, budget et exclusions",
          "À qui appartiendront le nom de domaine, les accès et les données",
          "Comment vos équipes seront formées",
          "Ce qui se passe en cas de panne après la livraison",
        ],
        advice: {
          title: "Les signaux qui doivent vous alerter",
          text: "Un prix annoncé sans question sur votre activité, une promesse de résultat garanti, un devis d’une seule ligne ou des accès que l’on refuse de vous remettre.",
        },
      },
    ],
    budget: [
      { title: "L’étendue de la mission", text: "Le nombre d’équipes à rencontrer, d’outils à examiner et de sites à visiter." },
      { title: "Les documents attendus", text: "Un avis rapide, un rapport d’audit complet ou un cahier des charges prêt à envoyer à plusieurs prestataires." },
    ],
    faq: [
      { question: "Faut-il un cahier des charges pour vous contacter ?", answer: "Non. Une difficulté concrète ou une idée encore ouverte suffit pour un premier échange." },
      { question: "Combien de temps dure un audit ?", answer: "Cela dépend du nombre d’équipes et d’outils à étudier. La durée, la liste des entretiens et la date de restitution sont fixées avant le démarrage." },
      { question: "L’audit nous oblige-t-il à travailler ensuite avec NEURALIS ?", answer: "Non. L’audit est une mission à part. Les documents vous appartiennent et vous choisissez librement la suite." },
      { question: "Pouvez-vous recommander un logiciel existant ?", answer: "Oui. Il peut être un meilleur choix qu’un développement. Nous comparons le coût total, la prise en main, la dépendance au fournisseur et la reprise de vos données." },
    ],
  },
];

export function getExpertise(id: string): Expertise | undefined {
  return expertises.find((expertise) => expertise.id === id);
}
