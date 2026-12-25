import { createPageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CampusShowcase } from "@/components/campus-showcase";
import { PageHero } from "@/components/page-hero";
import { ProjectTeasers } from "@/components/project-teasers";
import { businessInfo } from "@/lib/business-info";
import { campus } from "@/lib/campus";

export const metadata = createPageMetadata("Nos projets : Campus, ERP et Mobility", "Neuralis Campus est disponible pour les universités. Neuralis ERP et Neuralis Mobility se préparent à Bamako. Découvrez les logiciels NEURALIS.", "/projets");

export default function ProjectsPage() {
  return <>
    <PageHero eyebrow="Les projets NEURALIS" title="Trois projets. Une nouvelle étape." description="Neuralis Campus est en ligne et disponible pour les universités. Neuralis ERP et Neuralis Mobility se préparent : suivez les prochaines annonces." primaryLabel="Voir les projets" primaryHref="#projets" secondaryLabel="Contacter NEURALIS" secondaryHref="/contact" />
    <section id="projets" className="studio-section scroll-mt-36"><div className="studio-container">
      <div className="section-intro"><div><p className="studio-kicker">Nos logiciels</p><h2 className="studio-heading mt-3">La suite commence ici.</h2></div><p className="studio-copy max-w-md">Le premier est disponible, les deux autres sont en préparation. Nous partagerons leurs nouveautés et leur disponibilité au fil des annonces.</p></div>
      <ProjectTeasers />
      <div className="project-announcements"><p>Pour découvrir les prochaines annonces</p><Link href={businessInfo.socials[0].href} target="_blank" rel="noopener noreferrer">Suivre NEURALIS sur Instagram <ArrowUpRight className="h-4 w-4" aria-hidden /></Link></div>
    </div></section>
    <section className="studio-section studio-section-tint"><div className="studio-container">
      <div className="section-intro"><div><p className="studio-kicker">Disponible maintenant</p><h2 className="studio-heading mt-3">NEURALIS Campus, écran par écran.</h2></div><Link href={campus.path} className="studio-link">Découvrir NEURALIS Campus <ArrowUpRight className="h-4 w-4" aria-hidden /></Link></div>
      <CampusShowcase />
    </div></section>
  </>;
}
