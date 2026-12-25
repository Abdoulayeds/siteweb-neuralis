type Project = { name: string; image: string; alt: string; tone: string; available: boolean; href?: string; status: string };

export const upcomingProjects: Project[] = [
  { name: "Neuralis Campus", image: "/images/services/fixes/campus-technical.svg", alt: "Illustration conceptuelle d’un espace de formation numérique avec ressources et progression", tone: "cyan", available: true, href: "/neuralis-campus", status: "Le logiciel de gestion des universités" },
  { name: "Neuralis ERP", image: "/images/services/fixes/plateformes-technical.svg", alt: "Illustration conceptuelle d’une plateforme métier avec modules de gestion et documents", tone: "indigo", available: false, status: "En préparation" },
  { name: "Neuralis Mobility", image: "/images/services/fixes/mobility-technical.svg", alt: "Illustration conceptuelle d’interfaces mobiles connectées à des services web", tone: "mint", available: false, status: "En préparation" },
];
