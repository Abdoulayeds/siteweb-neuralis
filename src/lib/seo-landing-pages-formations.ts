import type { SeoLandingPage } from "./seo-landing-pages.ts";

/** Pages consacrées aux formations. Aucune certification reconnue n'est annoncée. */
export const trainingLandingPages: SeoLandingPage[] = [
  {
    slug: "formation-developpement-web-mobile-bamako",
    serviceId: "formation",
    related: ["formation-intelligence-artificielle-bamako", "formation-data-bureautique-bamako", "application-mobile-mali"],
    title: "Formation développement web et mobile à Bamako",
    metaTitle: "Formation développement web et mobile à Bamako",
    metaDescription:
      "Apprenez à créer des sites et des applications mobiles à Bamako : formations NEURALIS pratiques, adaptées au niveau des étudiants et des équipes.",
    eyebrow: "Formation au développement",
    h1: "Formation en développement web et mobile à Bamako.",
    intro:
      "NEURALIS conçoit et développe des applications au quotidien. Nos formations transmettent cette pratique : comprendre comment un site ou une application fonctionne, écrire du code propre et construire un projet que l’on peut montrer.",
    searchIntent: "Acquérir des bases solides en développement web ou mobile en construisant un vrai projet.",
    audience: ["Étudiants", "Débutants motivés", "Professionnels en reconversion", "Équipes techniques", "Écoles et centres"],
    outcomes: [
      "Comprendre le rôle de chaque partie d’une application",
      "Écrire et corriger son propre code",
      "Construire un projet complet, pas seulement des exercices",
      "Savoir comment continuer à apprendre seul",
    ],
    deliverables: [
      "Bases du web : HTML, CSS et JavaScript",
      "Création d’interfaces pour ordinateur et téléphone",
      "Notions de serveur, de base de données et d’API",
      "Introduction au développement d’applications mobiles",
      "Travail en équipe et suivi des versions du code",
      "Projet final commenté",
    ],
    process: ["Évaluation du niveau", "Programme adapté", "Séances pratiques", "Projet accompagné", "Bilan et conseils"],
    guide: [
      {
        title: "Par où commencer quand on n’a jamais codé ?",
        paragraphs: [
          "Commencez par le web. Un navigateur et un ordinateur modeste suffisent, et l’on voit immédiatement le résultat de son travail. Les bases acquises servent ensuite pour le mobile, car les logiques sont proches.",
          "Le plus important n’est pas le langage choisi mais la régularité : pratiquer un peu chaque jour et terminer de petits projets.",
        ],
      },
      {
        title: "Une formation pour les écoles et les entreprises",
        paragraphs: [
          "Un établissement peut organiser un module pour une classe ou un atelier intensif. Une entreprise peut former une équipe sur les technologies qu’elle utilise déjà. Le programme, le rythme et le matériel nécessaire sont définis avant la première séance.",
        ],
      },
    ],
    faq: [
      {
        question: "Faut-il savoir programmer avant de s’inscrire ?",
        answer:
          "Non, si vous choisissez un programme d’initiation. Il faut être à l’aise avec un ordinateur et disposer de temps pour pratiquer entre les séances. Le niveau est vérifié avant de proposer un parcours.",
      },
      {
        question: "La formation a-t-elle lieu en présentiel ou à distance ?",
        answer:
          "Les deux formats sont envisageables à Bamako, selon le groupe, la connexion et le matériel disponible. Le format retenu est précisé dans la proposition.",
      },
      {
        question: "Reçoit-on un certificat à la fin ?",
        answer:
          "Une attestation de participation peut être prévue. Elle n’équivaut pas à un diplôme ni à une certification reconnue par l’État. Le projet réalisé reste votre meilleure preuve de compétence.",
      },
    ],
    keywords: ["formation développement web Bamako", "formation application mobile Mali", "formation développement mobile Bamako", "apprendre à coder Mali", "entreprise formation informatique Mali", "formation programmation Bamako"],
  },
  {
    slug: "formation-intelligence-artificielle-bamako",
    serviceId: "formation",
    related: ["agent-ia-mali", "formation-data-bureautique-bamako", "chatbot-ia-mali"],
    title: "Formation en intelligence artificielle à Bamako",
    metaTitle: "Formation intelligence artificielle (IA) à Bamako, Mali",
    metaDescription:
      "Formation IA à Bamako pour professionnels et équipes : bien formuler une demande, vérifier les réponses, protéger ses données et gagner du temps.",
    eyebrow: "Formation IA",
    h1: "Formation en intelligence artificielle à Bamako.",
    intro:
      "Les outils d’IA sont faciles à ouvrir, moins faciles à bien utiliser. NEURALIS forme les professionnels et les équipes à obtenir des résultats utiles, à repérer les erreurs et à protéger les informations de leur organisation.",
    searchIntent: "Utiliser l’IA au travail avec méthode, sans exposer ses données ni croire tout ce qu’elle écrit.",
    audience: ["Équipes administratives", "Dirigeants", "Enseignants", "Étudiants", "Communicants", "Entrepreneurs"],
    outcomes: [
      "Rédiger des demandes claires et précises",
      "Vérifier une réponse avant de l’utiliser",
      "Savoir quelles informations ne jamais transmettre",
      "Appliquer l’IA à ses propres tâches dès la séance",
    ],
    deliverables: [
      "Comprendre ce que l’IA sait et ne sait pas faire",
      "Méthode pour formuler une demande",
      "Exercices : courriels, comptes rendus, synthèses, tableaux",
      "Vérification des sources et des chiffres",
      "Règles de confidentialité pour l’équipe",
      "Introduction aux chatbots et aux agents IA",
    ],
    process: ["Recueil de vos tâches réelles", "Préparation des exercices", "Atelier pratique", "Règles d’usage de l’équipe", "Point de suivi si souhaité"],
    guide: [
      {
        title: "Une formation construite sur votre travail",
        paragraphs: [
          "Un comptable, une enseignante et un chargé de communication n’utilisent pas l’IA de la même manière. Avant l’atelier, nous recueillons quelques tâches courantes de chaque participant et préparons des exercices avec des données fictives.",
          "À la fin de la séance, chacun repart avec des exemples de demandes qu’il peut réutiliser le lendemain.",
        ],
      },
      {
        title: "Les erreurs à éviter dès le départ",
        paragraphs: [
          "Copier un contrat ou une liste de clients dans un outil public, publier un texte sans le relire, faire confiance à un chiffre sans source : ces erreurs sont fréquentes et faciles à prévenir. La formation y consacre un temps spécifique.",
        ],
      },
    ],
    faq: [
      {
        question: "Quelle entreprise propose une formation en IA à Bamako ?",
        answer:
          "NEURALIS propose des formations pratiques en IA à Bamako pour les professionnels, les équipes et les établissements. Le programme est adapté aux métiers et au niveau des participants.",
      },
      {
        question: "Faut-il un niveau technique pour suivre la formation ?",
        answer:
          "Non pour l’initiation : savoir utiliser un navigateur et un traitement de texte suffit. Un programme plus avancé peut être préparé pour les équipes techniques qui veulent créer des assistants ou des agents.",
      },
      {
        question: "Quel matériel faut-il prévoir ?",
        answer:
          "Un ordinateur par participant et une connexion internet sont recommandés. Si la connexion est limitée, une partie des exercices peut être préparée autrement ; ce point est vérifié avant la séance.",
      },
    ],
    keywords: ["formation IA Bamako", "formation intelligence artificielle Mali", "formation IA entreprise Mali", "formation ChatGPT Bamako", "entreprise formation IA Mali"],
  },
  {
    slug: "formation-data-bureautique-bamako",
    serviceId: "formation",
    related: ["dashboard-data-mali", "formation-intelligence-artificielle-bamako", "formation-developpement-web-mobile-bamako"],
    title: "Formation data et bureautique à Bamako",
    metaTitle: "Formation data, Excel et tableaux de bord à Bamako",
    metaDescription:
      "Formation data et bureautique à Bamako : tableurs, analyse de données, tableaux de bord et rapports. Exercices tirés de votre activité, par NEURALIS.",
    eyebrow: "Formation data et bureautique",
    h1: "Formation data, Excel et tableaux de bord à Bamako.",
    intro:
      "Beaucoup d’organisations ont les chiffres, mais perdent des heures à les remettre en forme. NEURALIS forme vos équipes à structurer leurs fichiers, à analyser leurs données et à présenter des tableaux de bord compréhensibles.",
    searchIntent: "Passer de fichiers dispersés à des rapports fiables, avec les outils que vous utilisez déjà.",
    audience: ["Assistants et gestionnaires", "Comptables", "Équipes projet", "Responsables commerciaux", "ONG", "Étudiants"],
    outcomes: [
      "Des fichiers propres, faciles à mettre à jour",
      "Des calculs justes et vérifiables",
      "Des graphiques qui répondent à une question",
      "Un rapport mensuel préparé plus vite",
    ],
    deliverables: [
      "Organiser et nettoyer un fichier de données",
      "Formules et fonctions utiles au quotidien",
      "Tableaux croisés dynamiques",
      "Choix et mise en forme des graphiques",
      "Construction d’un tableau de bord simple",
      "Notions d’analyse et d’interprétation",
    ],
    process: ["Test de niveau", "Choix des cas pratiques", "Séances guidées", "Tableau de bord final", "Bilan des acquis"],
    guide: [
      {
        title: "Bureautique, analyse de données, Business Intelligence : quel niveau viser ?",
        paragraphs: [
          "Si vos fichiers contiennent des erreurs ou des doublons, commencez par la bureautique. Si les données sont propres mais peu exploitées, l’analyse et les tableaux croisés apportent un gain rapide. La Business Intelligence devient utile quand plusieurs sources doivent être réunies et actualisées régulièrement.",
        ],
      },
      {
        title: "Travailler sur vos vrais tableaux",
        paragraphs: [
          "Avec votre accord, les exercices s’appuient sur la structure de vos fichiers, après suppression des informations sensibles. Le tableau de bord construit pendant la formation peut ainsi servir de base à votre prochain rapport.",
        ],
      },
    ],
    faq: [
      {
        question: "La formation convient-elle aux débutants sur Excel ?",
        answer:
          "Oui. Un court test permet de former des groupes homogènes. Les débutants commencent par la structure d’un tableau et les formules essentielles avant d’aborder les tableaux croisés.",
      },
      {
        question: "Peut-on former toute une équipe ?",
        answer:
          "Oui. Nous adaptons le nombre de séances, les horaires et les exercices à votre organisation. Des groupes par niveau sont préférables lorsque les participants ont des bases très différentes.",
      },
      {
        question: "Faut-il acheter un logiciel particulier ?",
        answer:
          "Pas forcément. La formation part des outils dont vous disposez. Si un autre logiciel est plus adapté à votre besoin, son coût et ses alternatives sont présentés avant de commencer.",
      },
    ],
    keywords: ["formation Excel Bamako", "formation data Mali", "formation bureautique Bamako", "formation analyse de données Mali", "formation tableau de bord Bamako"],
  },
];
