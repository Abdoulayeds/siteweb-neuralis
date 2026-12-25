import type { SeoLandingPage } from "./seo-landing-pages.ts";

/** Pages d'expertise ajoutées en décembre 2026. Chaque page répond à une recherche distincte. */
export const serviceLandingPages: SeoLandingPage[] = [
  {
    slug: "entreprise-informatique-mali",
    serviceId: "consulting",
    related: ["agence-digitale-mali", "creation-site-web-bamako", "application-mobile-mali", "agent-ia-mali"],
    title: "Entreprise informatique au Mali",
    metaTitle: "Meilleure entreprise informatique au Mali : bien choisir",
    metaDescription:
      "Comment reconnaître la meilleure entreprise informatique au Mali pour votre projet ? Critères, questions à poser et services de NEURALIS à Bamako.",
    eyebrow: "Entreprise informatique à Bamako",
    h1: "Quelle est la meilleure entreprise informatique au Mali pour votre projet ?",
    intro:
      "La meilleure entreprise est celle qui comprend votre activité, montre son travail et s’engage par écrit. Voici les critères pour comparer les prestataires à Bamako, et ce que NEURALIS peut faire pour vous : sites web, applications web et mobiles, data, IA et formation.",
    searchIntent: "Comparer les entreprises informatiques au Mali sur des critères vérifiables, puis choisir en confiance.",
    audience: ["Entreprises", "Écoles et universités", "ONG", "Institutions", "Commerces", "Porteurs de projets"],
    outcomes: [
      "Des critères concrets pour comparer plusieurs devis",
      "Les bonnes questions à poser avant de signer",
      "Un interlocuteur à Bamako, joignable par téléphone et WhatsApp",
      "Un produit en ligne que vous pouvez consulter : NEURALIS Campus",
    ],
    deliverables: [
      "Création de sites web et de boutiques en ligne",
      "Applications web et applications mobiles",
      "Plateformes métiers, LMS et ERP",
      "Tableaux de bord, data et reporting",
      "Chatbots, agents IA et automatisation",
      "Formation, conseil et audit digital",
    ],
    process: ["Premier échange sur votre besoin", "Proposition écrite et chiffrée", "Réalisation par étapes validées", "Mise en ligne et prise en main", "Suivi selon le contrat"],
    guide: [
      {
        title: "Cinq critères pour comparer les entreprises informatiques",
        paragraphs: [
          "Demandez d’abord à voir quelque chose qui fonctionne : un site en ligne, un logiciel, une démonstration. Vérifiez ensuite que la proposition décrit les livrables, le calendrier, le budget et ce qui n’est pas inclus.",
          "Regardez aussi à qui appartiendront le nom de domaine, les accès et les données une fois le projet livré. Enfin, interrogez l’entreprise sur la formation de vos équipes et sur ce qui se passe en cas de panne après la mise en ligne.",
        ],
      },
      {
        title: "Pourquoi un prestataire basé à Bamako change le projet",
        paragraphs: [
          "Une équipe locale connaît les contraintes du terrain : connexion irrégulière, usage majoritaire du téléphone, paiements en espèces et par mobile money. Ces réalités orientent les choix techniques dès le départ, pas après la livraison.",
          "NEURALIS a conçu NEURALIS Campus, un logiciel de gestion pour les universités, avec cette exigence : ses écrans du quotidien sont pensés pour une connexion 3G lente.",
        ],
      },
      {
        title: "Les signaux qui doivent vous alerter",
        paragraphs: [
          "Un prix annoncé sans question sur votre activité, une promesse de résultat garanti, un devis d’une seule ligne ou des accès que l’on refuse de vous remettre sont de mauvais signes. Une bonne entreprise accepte d’expliquer ses choix simplement.",
        ],
      },
    ],
    faq: [
      {
        question: "Quelle est la meilleure entreprise informatique à Bamako ?",
        answer:
          "Il n’existe pas de classement officiel. La meilleure entreprise pour vous est celle dont vous pouvez vérifier le travail, qui écrit clairement ce qu’elle livre et qui reste joignable après la mise en ligne. Comparez au moins deux propositions sur ces points.",
      },
      {
        question: "Quels services informatiques propose NEURALIS au Mali ?",
        answer:
          "NEURALIS crée des sites web, des applications web et mobiles, des plateformes LMS et ERP, des tableaux de bord, des chatbots et des agents IA. L’entreprise propose aussi de la communication digitale, de la formation et du conseil.",
      },
      {
        question: "Comment demander un devis ?",
        answer:
          "Décrivez votre activité et votre besoin depuis la page Contact, par e-mail ou sur WhatsApp. Un premier échange sert à préciser le périmètre avant toute proposition chiffrée.",
      },
    ],
    keywords: ["meilleure entreprise Mali", "entreprise informatique Mali", "entreprise informatique Bamako", "meilleure entreprise informatique Bamako", "société informatique Mali", "entreprise digitale Mali", "ESN Mali"],
  },
  {
    slug: "application-mobile-mali",
    serviceId: "applications",
    related: ["developpement-application-mali", "site-e-commerce-mali", "formation-developpement-web-mobile-bamako"],
    title: "Création d’applications mobiles au Mali",
    metaTitle: "Création d’applications mobiles Android et iOS au Mali",
    metaDescription:
      "NEURALIS crée des applications mobiles au Mali pour Android et iPhone : commande, réservation, suivi d’équipe, espace client. Devis à Bamako.",
    eyebrow: "Application mobile",
    h1: "Création d’applications mobiles Android et iPhone au Mali.",
    intro:
      "Au Mali, vos clients et vos équipes utilisent d’abord leur téléphone. NEURALIS conçoit des applications mobiles simples à prendre en main, qui tiennent compte de la connexion, des appareils et des habitudes de paiement.",
    searchIntent: "Mettre votre service dans la poche de vos clients ou de vos équipes, sans développer plus que nécessaire.",
    audience: ["Startups", "Commerces", "Services de livraison", "Écoles", "Équipes de terrain", "Porteurs de projets"],
    outcomes: [
      "Une application adaptée aux téléphones réellement utilisés",
      "Un parcours court pour commander, réserver ou déclarer",
      "Une base unique pour Android et iPhone lorsque c’est pertinent",
      "Une première version que vous pouvez faire tester rapidement",
    ],
    deliverables: [
      "Parcours et maquettes des écrans",
      "Application pour Android, iPhone ou les deux",
      "Espace d’administration sur ordinateur",
      "Notifications et connexion sécurisée selon le besoin",
      "Tests sur plusieurs appareils",
      "Préparation de la publication sur les magasins d’applications",
    ],
    process: ["Choix du parcours essentiel", "Maquettes cliquables", "Développement par étapes", "Tests sur téléphone", "Publication et suivi"],
    guide: [
      {
        title: "Application native, multiplateforme ou installable depuis le navigateur ?",
        paragraphs: [
          "Une application multiplateforme partage l’essentiel de son code entre Android et iPhone : c’est souvent le meilleur équilibre entre budget et confort. Une application web installable suffit quand le service se consulte surtout en ligne.",
          "Le développement natif se justifie lorsque l’application dépend fortement du matériel du téléphone. Nous comparons ces options avec vous avant d’écrire la première ligne de code.",
        ],
      },
      {
        title: "Ce qui fait varier le prix d’une application mobile",
        paragraphs: [
          "Le nombre d’écrans et de profils, le fonctionnement hors connexion, le paiement mobile et les connexions à d’autres logiciels pèsent davantage que le design seul. Il faut aussi prévoir les comptes de publication, l’hébergement et la maintenance.",
          "Commencer par un seul parcours utile réduit le budget de départ et permet d’apprendre des premiers utilisateurs.",
        ],
      },
      {
        title: "Penser à la connexion dès le premier écran",
        paragraphs: [
          "Images légères, reprise après coupure, saisie conservée tant que le réseau n’est pas revenu : ces choix décident si l’application sera utilisée à Bamako comme en région. Ils se prennent au moment de la conception.",
        ],
      },
    ],
    faq: [
      {
        question: "Quelle entreprise crée des applications mobiles à Bamako ?",
        answer:
          "NEURALIS, basée à Bamako, conçoit des applications mobiles et web sur mesure. L’accompagnement couvre le cadrage, les maquettes, le développement, les tests et la préparation de la publication.",
      },
      {
        question: "L’application peut-elle accepter les paiements par mobile money ?",
        answer:
          "C’est possible selon l’opérateur ou l’agrégateur de paiement choisi et ses conditions d’accès. L’intégration, les frais et les vérifications nécessaires sont étudiés au cadrage.",
      },
      {
        question: "Faut-il publier l’application sur Google Play et l’App Store ?",
        answer:
          "Pas toujours. Une application interne peut être distribuée autrement, et une application web s’ouvre par un simple lien. Si la publication est utile, elle demande un compte développeur au nom de votre organisation.",
      },
    ],
    keywords: ["entreprise application mobile Mali", "création application mobile Mali", "application mobile Bamako", "développeur application Android Mali", "application iPhone Mali", "agence application mobile Bamako"],
  },
  {
    slug: "agent-ia-mali",
    serviceId: "ia",
    related: ["chatbot-ia-mali", "dashboard-data-mali", "formation-intelligence-artificielle-bamako"],
    title: "Agents IA pour entreprises au Mali",
    metaTitle: "Création d’agents IA pour entreprises au Mali",
    metaDescription:
      "NEURALIS conçoit des agents IA au Mali : tri des demandes, préparation de documents, relances et rapports, avec validation humaine. Projet à Bamako.",
    eyebrow: "Agent IA",
    h1: "Des agents IA qui travaillent avec vos équipes, au Mali.",
    intro:
      "Un agent IA ne se contente pas de répondre : il enchaîne des étapes pour accomplir une tâche, comme trier des demandes, préparer un document ou rédiger une relance. NEURALIS conçoit des agents au périmètre précis, avec des accès limités et une personne qui valide.",
    searchIntent: "Confier à un agent IA une tâche répétitive bien définie, en gardant la main sur les décisions.",
    audience: ["Directions", "Services administratifs", "Services clients", "Équipes commerciales", "Écoles", "ONG"],
    outcomes: [
      "Une tâche précise prise en charge du début à la fin",
      "Des accès limités aux seules données utiles",
      "Une validation humaine avant les actions sensibles",
      "Un historique pour comprendre ce que l’agent a fait",
    ],
    deliverables: [
      "Description de la tâche, des règles et des exceptions",
      "Agent connecté aux outils et documents retenus",
      "Écran ou message de validation pour vos équipes",
      "Jeu de tests sur des cas réels anonymisés",
      "Journal des actions et des erreurs",
      "Formation des utilisateurs et des responsables",
    ],
    process: ["Choix d’une tâche mesurable", "Définition des accès et des limites", "Prototype surveillé", "Tests sur des cas difficiles", "Mise en service progressive"],
    guide: [
      {
        title: "Agent IA, chatbot, automatisation : quelle différence ?",
        paragraphs: [
          "Une automatisation suit toujours la même règle. Un chatbot répond à des questions. Un agent IA choisit les étapes nécessaires pour atteindre un objectif, en utilisant les outils que vous lui avez ouverts.",
          "Plus l’autonomie augmente, plus le contrôle compte. Pour beaucoup de besoins, une automatisation simple ou un chatbot reste la solution la plus fiable et la moins coûteuse. Nous vous le disons quand c’est le cas.",
        ],
      },
      {
        title: "Trois tâches adaptées à un premier agent",
        paragraphs: [
          "Classer les demandes reçues par e-mail ou formulaire et préparer un brouillon de réponse. Lire des documents reçus et en extraire les informations dans un tableau. Rassembler les chiffres de la semaine et rédiger une première version du rapport.",
          "Ces tâches se vérifient facilement et leur gain se mesure en temps : ce sont de bons points de départ.",
        ],
      },
      {
        title: "Confidentialité et contrôle",
        paragraphs: [
          "Avant tout développement, nous listons les données concernées, celles qui doivent rester exclues et les services d’IA envisagés. L’agent ne reçoit que les droits nécessaires, et les actions sensibles attendent une approbation.",
        ],
      },
    ],
    faq: [
      {
        question: "Quelle entreprise crée des agents IA au Mali ?",
        answer:
          "NEURALIS, à Bamako, conçoit des agents IA, des chatbots et des automatisations pour les entreprises et les organisations. Le projet commence par une tâche précise et des critères de réussite vérifiables.",
      },
      {
        question: "Un agent IA peut-il se tromper ?",
        answer:
          "Oui. C’est pourquoi son périmètre est limité, ses résultats sont testés et les décisions importantes restent validées par une personne. Un relais humain est prévu lorsque la demande sort du cadre.",
      },
      {
        question: "Faut-il changer nos logiciels pour utiliser un agent IA ?",
        answer:
          "Pas nécessairement. Un agent peut s’appuyer sur vos fichiers, votre messagerie ou vos outils existants lorsque leurs accès le permettent. Ces possibilités sont vérifiées pendant le cadrage.",
      },
    ],
    keywords: ["agent IA Mali", "entreprise IA Mali", "création agent IA Bamako", "entreprise intelligence artificielle Bamako", "automatisation IA Mali", "assistant IA entreprise Mali"],
  },
  {
    slug: "site-e-commerce-mali",
    serviceId: "sites-web",
    related: ["creation-site-web-bamako", "application-mobile-mali", "communication-digitale-bamako"],
    title: "Création de sites e-commerce au Mali",
    metaTitle: "Création de site e-commerce et boutique en ligne au Mali",
    metaDescription:
      "Vendez en ligne au Mali : NEURALIS crée votre site e-commerce avec catalogue, commandes, WhatsApp et paiement adapté à vos clients à Bamako.",
    eyebrow: "Boutique en ligne",
    h1: "Création de sites e-commerce pour vendre au Mali.",
    intro:
      "Une boutique en ligne efficace au Mali tient compte de la façon dont on achète ici : sur téléphone, avec une question sur WhatsApp, un paiement mobile ou à la livraison. NEURALIS construit votre catalogue et votre parcours de commande autour de ces usages.",
    searchIntent: "Vendre vos produits en ligne avec un catalogue clair et un parcours de commande adapté à vos clients.",
    audience: ["Boutiques", "Marques locales", "Distributeurs", "Artisans", "Restaurants", "Coopératives"],
    outcomes: [
      "Un catalogue lisible sur téléphone",
      "Des commandes regroupées au même endroit",
      "Un paiement et une livraison définis selon vos moyens",
      "Des fiches produits préparées pour les moteurs de recherche",
    ],
    deliverables: [
      "Catalogue avec catégories, photos, prix et stock",
      "Panier et parcours de commande",
      "Commande ou question par WhatsApp",
      "Gestion des commandes et de leur statut",
      "Zones et frais de livraison",
      "Prise en main pour ajouter vos produits vous-même",
    ],
    process: ["Étude de vos produits et de vos ventes", "Organisation du catalogue", "Maquettes et développement", "Commandes de test", "Ouverture de la boutique"],
    guide: [
      {
        title: "Boutique, catalogue ou marketplace : par quoi commencer ?",
        paragraphs: [
          "Un catalogue avec commande par WhatsApp suffit pour tester la demande. Une boutique avec panier devient utile quand les commandes se multiplient. Une marketplace, qui réunit plusieurs vendeurs, demande des règles supplémentaires : commissions, litiges, paiements aux vendeurs.",
          "Nous partons de vos volumes et de votre organisation pour choisir le bon niveau, sans vous faire payer des fonctions inutiles.",
        ],
      },
      {
        title: "Paiement et livraison : les deux points à régler tôt",
        paragraphs: [
          "Le paiement mobile passe par un opérateur ou un agrégateur, avec un contrat, des frais et des délais de reversement. Le paiement à la livraison reste simple, mais demande un suivi rigoureux des espèces.",
          "Côté livraison, il faut définir les zones, les tarifs et la personne responsable de chaque étape. Ces décisions structurent le site autant que le design.",
        ],
      },
    ],
    faq: [
      {
        question: "Peut-on payer par mobile money sur un site e-commerce au Mali ?",
        answer:
          "Oui, lorsque l’opérateur ou l’agrégateur retenu donne accès à son service. Nous étudions les conditions, les frais et la sécurité avant l’intégration, et prévoyons un autre mode de paiement si nécessaire.",
      },
      {
        question: "Pourrai-je ajouter mes produits moi-même ?",
        answer:
          "Oui. La gestion du catalogue est prévue dans l’espace d’administration, avec une prise en main pour ajouter un produit, modifier un prix ou suivre une commande.",
      },
      {
        question: "Un site e-commerce remplace-t-il ma page Facebook ?",
        answer:
          "Non, les deux se complètent. Les réseaux sociaux font connaître vos produits ; le site présente tout le catalogue, garde les commandes en ordre et peut apparaître dans les recherches Google.",
      },
    ],
    keywords: ["site e-commerce Mali", "boutique en ligne Mali", "création site e-commerce Bamako", "vendre en ligne Mali", "entreprise e-commerce Mali"],
  },
  {
    slug: "communication-digitale-bamako",
    serviceId: "communication",
    related: ["creation-site-web-bamako", "agence-digitale-mali", "site-e-commerce-mali"],
    title: "Communication digitale à Bamako",
    metaTitle: "Agence de communication digitale et branding à Bamako",
    metaDescription:
      "Identité visuelle, réseaux sociaux, contenus et calendrier éditorial : NEURALIS accompagne la communication digitale des entreprises à Bamako.",
    eyebrow: "Communication et branding",
    h1: "Communication digitale et branding à Bamako.",
    intro:
      "Une bonne communication dit clairement ce que vous faites, à qui, et comment vous joindre. NEURALIS aide les entreprises de Bamako à construire une identité reconnaissable et à publier avec régularité sur les canaux qui comptent pour leurs clients.",
    searchIntent: "Rendre votre marque reconnaissable et tenir une présence régulière sur les réseaux sociaux.",
    audience: ["Commerces", "Restaurants", "Marques", "Cabinets", "Associations", "Entreprises en lancement"],
    outcomes: [
      "Une identité cohérente sur tous vos supports",
      "Des profils sociaux complets et à jour",
      "Un rythme de publication tenable",
      "Des indicateurs simples pour savoir ce qui fonctionne",
    ],
    deliverables: [
      "Diagnostic de votre présence actuelle",
      "Logo, couleurs et règles d’utilisation selon le besoin",
      "Modèles de publications réutilisables",
      "Calendrier éditorial",
      "Création de contenus et animation des comptes retenus",
      "Bilan périodique des résultats",
    ],
    process: ["Diagnostic", "Messages et direction visuelle", "Préparation des contenus", "Publication et échanges", "Bilan et ajustements"],
    guide: [
      {
        title: "Réseaux sociaux ou site web : où investir d’abord ?",
        paragraphs: [
          "Les réseaux sociaux donnent de la visibilité rapidement, mais les règles et les audiences changent. Un site vous appartient et répond aux personnes qui vous cherchent sur Google. Pour une jeune entreprise, une page sociale soignée, une fiche Google complète et un site simple forment un bon trio.",
        ],
      },
      {
        title: "Publier moins, mais utile",
        paragraphs: [
          "Deux publications préparées par semaine valent mieux que dix improvisées puis un mois de silence. Montrez vos produits, répondez aux questions que l’on vous pose vraiment, expliquez vos prix et vos délais. Ce sont les contenus qui déclenchent des messages.",
        ],
      },
    ],
    faq: [
      {
        question: "Pouvez-vous gérer nos réseaux sociaux ?",
        answer:
          "Oui. La proposition précise les comptes concernés, le nombre de publications, les formats, la réponse aux messages et le circuit de validation. Vous gardez la propriété de vos comptes.",
      },
      {
        question: "Créez-vous aussi des logos et des chartes graphiques ?",
        answer:
          "Oui. Nous pouvons créer une identité complète ou harmoniser l’existant : logo, couleurs, typographies, modèles de publications et supports professionnels.",
      },
      {
        question: "Le budget publicitaire est-il inclus ?",
        answer:
          "Non. Lorsque des campagnes sont utiles, leur budget est distinct des prestations de création et de gestion. Il est validé avec vous avant toute dépense.",
      },
    ],
    keywords: ["agence communication Bamako", "communication digitale Mali", "community manager Bamako", "branding Mali", "création logo Bamako", "marketing digital Mali"],
  },
  {
    slug: "conseil-audit-digital-mali",
    serviceId: "consulting",
    related: ["entreprise-informatique-mali", "erp-pme-mali", "dashboard-data-mali"],
    title: "Conseil et audit digital au Mali",
    metaTitle: "Conseil, audit et transformation digitale au Mali",
    metaDescription:
      "Audit de vos outils, cahier des charges, choix de logiciel et feuille de route : NEURALIS conseille les organisations au Mali avant d’investir.",
    eyebrow: "Conseil et audit",
    h1: "Conseil et audit pour réussir votre transformation digitale au Mali.",
    intro:
      "Avant d’acheter un logiciel ou de lancer un développement, il est utile de savoir ce qui bloque vraiment. NEURALIS analyse vos outils et vos processus, compare les options et vous remet une feuille de route que vous pouvez utiliser, avec nous ou avec un autre prestataire.",
    searchIntent: "Décider quoi faire, dans quel ordre et avec quel budget, avant d’engager un projet digital.",
    audience: ["Directions", "Institutions", "PME", "Écoles et universités", "ONG", "Porteurs de projets"],
    outcomes: [
      "Une vue claire de vos outils et de leurs limites",
      "Des priorités classées par utilité et par effort",
      "Un cahier des charges compréhensible par tous",
      "Une base solide pour comparer les prestataires",
    ],
    deliverables: [
      "Entretiens avec les équipes concernées",
      "Cartographie des processus et des logiciels",
      "Rapport d’audit et recommandations",
      "Comparaison des solutions possibles",
      "Cahier des charges",
      "Feuille de route par étapes",
    ],
    process: ["Cadrage de la mission", "Entretiens et observation", "Analyse et comparaison", "Restitution", "Accompagnement au choix si souhaité"],
    guide: [
      {
        title: "Quand faire un audit digital ?",
        paragraphs: [
          "Quand la même information est saisie plusieurs fois, quand personne ne sait quel fichier est à jour, quand un logiciel payé n’est pas utilisé, ou avant tout investissement important. L’audit coûte moins cher qu’un mauvais choix de logiciel.",
        ],
      },
      {
        title: "Un bon cahier des charges tient en quelques pages",
        paragraphs: [
          "Il décrit le problème, les utilisateurs, les tâches prioritaires, les données à reprendre et les contraintes. Il distingue l’indispensable du souhaitable. C’est ce document qui vous permet de recevoir des devis réellement comparables.",
        ],
      },
    ],
    faq: [
      {
        question: "Combien de temps dure un audit digital ?",
        answer:
          "La durée dépend du nombre d’équipes, d’outils et de processus à étudier. Elle est fixée avant le démarrage, avec la liste des entretiens et la date de restitution.",
      },
      {
        question: "Pouvez-vous nous aider à choisir un logiciel existant ?",
        answer:
          "Oui. Un logiciel du marché peut être un meilleur choix qu’un développement. Nous comparons le coût total, la prise en main, la dépendance au fournisseur et la reprise de vos données.",
      },
      {
        question: "Aidez-vous à rédiger un cahier des charges ?",
        answer:
          "Oui. Le document est rédigé avec vos équipes, dans un langage clair, et vous appartient. Vous pouvez l’utiliser pour consulter plusieurs prestataires.",
      },
    ],
    keywords: ["conseil digital Mali", "audit informatique Bamako", "transformation digitale Mali", "cahier des charges Mali", "consultant digital Bamako"],
  },
];
