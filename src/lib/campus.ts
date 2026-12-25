/** NEURALIS Campus : faits repris du site officiel du produit (campus.neuralis-mali.com). */
export const campus = {
  name: "NEURALIS Campus",
  path: "/neuralis-campus",
  url: "https://campus.neuralis-mali.com",
  demoRequestUrl: "https://console.neuralis-mali.com/inscription",
  title: "Logiciel de gestion universitaire",
  metaTitle: "Logiciel de gestion d’université au Mali : Campus",
  metaDescription:
    "NEURALIS Campus réunit scolarité, caisse, notes, délibérations et cours en ligne. Le logiciel de gestion des universités conçu à Bamako, au Mali.",
  h1: "NEURALIS Campus, le logiciel de gestion des universités.",
  intro:
    "Scolarité, caisse, notes, délibérations et cours en ligne travaillent sur un seul dossier étudiant. Plus de listes recopiées d’un service à l’autre, plus de moyennes refaites à la main.",
} as const;

export const campusScreens = [
  { id: "direction", label: "Direction", title: "Les chiffres du jour, sur un seul écran", text: "Effectifs, encaissements, impayés et décisions en attente sont réunis dès l’ouverture.", image: "/images/campus/direction.webp", alt: "Écran d’accueil de NEURALIS Campus : étudiants actifs, montants attendus, encaissés et impayés" },
  { id: "caisse", label: "Caisse", title: "Encaisser sans perdre un reçu", text: "Le caissier voit ce qui est dû, enregistre le paiement et remet un reçu numéroté, vérifiable par QR code.", image: "/images/campus/caisse.webp", alt: "Écran de caisse de NEURALIS Campus : montant dû, montant payé et formulaire d’encaissement" },
  { id: "notes", label: "Notes et résultats", title: "Des délibérations déjà calculées", text: "Moyennes, crédits, mentions et décisions suivent les règles de l’université, procès-verbal compris.", image: "/images/campus/resultats.webp", alt: "Écran des résultats de NEURALIS Campus : rang, moyenne, crédits et décision de chaque étudiant" },
  { id: "pilotage", label: "Statistiques", title: "Comparer les filières d’une année à l’autre", text: "Les inscriptions se lisent par filière et s’exportent pour préparer un conseil.", image: "/images/campus/statistiques.webp", alt: "Écran de statistiques de NEURALIS Campus : inscriptions par filière sur deux années" },
] as const;

export const campusModules = [
  { title: "Scolarité", items: ["Admissions et candidatures en ligne", "Dossiers, inscriptions et réinscriptions", "Attestations et cartes d’étudiant"] },
  { title: "Caisse et finances", items: ["Frais, échéanciers et remises", "Reçus numérotés", "Suivi et relance des impayés"] },
  { title: "Notes et résultats", items: ["Moyennes et crédits LMD", "Délibérations et procès-verbaux", "Bulletins et relevés de notes"] },
  { title: "Enseignement", items: ["Cours en ligne avec Moodle intégré", "Emplois du temps et salles", "Appel et absences"] },
  { title: "Vie de l’université", items: ["Annonces ciblées", "Bibliothèque et événements", "Enquêtes et évaluations"] },
  { title: "Direction", items: ["Tableau de bord du jour", "Statistiques annuelles", "Validations et journal des décisions"] },
] as const;

export const campusFaq = [
  { question: "À qui s’adresse NEURALIS Campus ?", answer: "Aux universités, instituts et grandes écoles qui veulent réunir la scolarité, la caisse, les notes et les cours en ligne dans un même logiciel." },
  { question: "Faut-il installer un logiciel ?", answer: "Non. NEURALIS Campus s’utilise dans un navigateur, sur ordinateur et sur téléphone. Chaque université dispose de sa propre adresse et de sa propre base de données." },
  { question: "Le logiciel fonctionne-t-il avec une connexion lente ?", answer: "Les écrans du quotidien sont conçus pour s’ouvrir en quelques secondes sur une connexion 3G lente." },
  { question: "Pouvons-nous reprendre nos fichiers Excel ?", answer: "Oui. Les étudiants, les classes et les soldes déjà payés peuvent être repris depuis vos fichiers, avec un contrôle ligne par ligne." },
  { question: "Combien coûte NEURALIS Campus ?", answer: "Le tarif est établi sur devis selon la taille de l’université et les modules choisis. Un essai gratuit de 30 jours est possible après étude de la demande." },
] as const;
