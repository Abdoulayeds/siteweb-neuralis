/** Main menu. One subject = one entry: never list the same page twice. */
export type NavLeaf = { label: string; href: string };

export type NavEntry = {
  label: string;
  /** Omitted while the matching page does not exist yet: the entry is then plain text. */
  href?: string;
  note?: string;
  links?: NavLeaf[];
};

export type NavMenu = {
  id: string;
  label: string;
  /** Overview page of the menu. */
  href: string;
  overviewLabel: string;
  groups: { label: string; entries: NavEntry[] }[];
  /** Pages that belong to this menu without being listed in it. */
  alsoActiveOn?: string[];
};

export const navMenus: NavMenu[] = [
  {
    id: "expertises",
    label: "Expertises",
    href: "/services",
    overviewLabel: "Toutes nos expertises",
    groups: [
      {
        label: "Créer",
        entries: [
          {
            label: "Sites web",
            href: "/services/sites-web",
            links: [
              { label: "Site professionnel", href: "/services/sites-web#site-professionnel" },
              { label: "Site e-commerce", href: "/services/sites-web#e-commerce" },
            ],
          },
          {
            label: "Applications",
            href: "/services/applications",
            links: [
              { label: "Application web", href: "/services/applications#application-web" },
              { label: "Application mobile", href: "/services/applications#application-mobile" },
            ],
          },
          {
            label: "Communication digitale",
            href: "/services/communication",
            links: [{ label: "Identité visuelle et réseaux sociaux", href: "/services/communication#identite-visuelle" }],
          },
        ],
      },
      {
        label: "Organiser",
        entries: [
          {
            label: "Plateformes métiers",
            href: "/services/plateformes",
            links: [
              { label: "ERP pour PME", href: "/erp-pme-mali" },
              { label: "LMS pour écoles", href: "/services/plateformes#lms-ecoles" },
            ],
          },
          {
            label: "Data",
            href: "/services/data",
            links: [{ label: "Tableaux de bord", href: "/dashboard-data-mali" }],
          },
          {
            label: "Intelligence artificielle",
            href: "/services/ia",
            links: [
              { label: "Chatbots", href: "/chatbot-ia-mali" },
              { label: "Agents IA", href: "/services/ia#agents-ia" },
            ],
          },
        ],
      },
      {
        label: "Développer",
        entries: [
          {
            label: "Formation",
            href: "/services/formation",
            links: [
              { label: "Web et mobile", href: "/services/formation#web-et-mobile" },
              { label: "Intelligence artificielle", href: "/services/formation#intelligence-artificielle" },
              { label: "Data et bureautique", href: "/services/formation#data-et-bureautique" },
            ],
          },
          {
            label: "Conseil et audit",
            href: "/services/consulting",
            links: [{ label: "Diagnostic et cahier des charges", href: "/services/consulting#diagnostic" }],
          },
        ],
      },
    ],
  },
  {
    id: "secteurs",
    label: "Secteurs",
    href: "/solutions",
    overviewLabel: "Tous les secteurs",
    groups: [
      {
        label: "Entreprises",
        entries: [
          { label: "PME", href: "/solutions#pme", note: "Équipes opérationnelles" },
          { label: "Commerces et marques", href: "/solutions#commerces", note: "Vente et visibilité" },
          { label: "Startups", href: "/solutions#startups", note: "Porteurs de projet" },
        ],
      },
      {
        label: "Organisations",
        entries: [
          { label: "Écoles et universités", href: "/solutions#ecoles", note: "Organismes de formation" },
          { label: "ONG et associations", href: "/solutions#ong", note: "Suivi des programmes" },
          { label: "Cabinets et institutions", href: "/solutions#institutions", note: "Documents et rendez-vous" },
        ],
      },
    ],
  },
  {
    id: "realisations",
    label: "Réalisations",
    href: "/projets",
    overviewLabel: "Toutes les réalisations",
    groups: [
      {
        label: "Nos logiciels",
        entries: [
          { label: "NEURALIS Campus", href: "/neuralis-campus", note: "Gestion des universités" },
          { label: "Neuralis ERP", href: "/projets/neuralis-erp", note: "Caisse, stock et crédit client" },
          { label: "BlockTask", href: "/projets/blocktask", note: "Missions et prestataires vérifiés" },
          { label: "Neuralis Mobility", href: "/projets/neuralis-mobility", note: "Agences de placement universitaire" },
        ],
      },
      {
        label: "Projets clients",
        entries: [{ label: "Wassa Sugu", href: "/projets/wassa-sugu", note: "Place de marché web et mobile" }],
      },
    ],
  },
  {
    id: "a-propos",
    label: "À propos",
    href: "/a-propos",
    overviewLabel: "À propos de NEURALIS",
    groups: [
      {
        label: "NEURALIS",
        entries: [
          { label: "Notre mission", href: "/a-propos#mission", note: "Pourquoi nous existons" },
          { label: "Nos principes", href: "/a-propos#principes", note: "Nos engagements au quotidien" },
        ],
      },
      {
        label: "Travailler ensemble",
        entries: [{ label: "Notre méthode", href: "/a-propos#methode", note: "Du premier échange à la prise en main" }],
      },
    ],
  },
];

/** Page du menu principal sans panneau. */
export type NavPage = { id: string; label: string; href: string };
export const pricingPage: NavPage = { id: "tarifs", label: "Tarifs", href: "/tarifs" };

/** Barre principale, dans l’ordre d’affichage. */
export const navBar: (NavMenu | NavPage)[] = navMenus.flatMap((menu) => (menu.id === "a-propos" ? [pricingPage, menu] : [menu]));

/** Every link of a menu, overview page included. */
export function menuLinks(menu: NavMenu): string[] {
  return [
    menu.href,
    ...menu.groups.flatMap((group) =>
      group.entries.flatMap((entry) => [...(entry.href ? [entry.href] : []), ...(entry.links ?? []).map((link) => link.href)]),
    ),
  ];
}

/** Menu the given page belongs to, if any. */
export function menuForPath(path: string): NavMenu | undefined {
  return navMenus.find((menu) =>
    [...menuLinks(menu), ...(menu.alsoActiveOn ?? [])].some((href) => href.split("#")[0] === path),
  );
}
