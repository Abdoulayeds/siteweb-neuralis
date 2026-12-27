import { PageHero } from "@/components/page-hero";
import { ProjectCards } from "@/components/project-cards";
import { createPageMetadata } from "@/lib/page-metadata";
import { projectGroups, projects } from "@/lib/projects";

export const metadata = createPageMetadata("Nos réalisations : logiciels et projets clients", "Essayez les réalisations de NEURALIS à Bamako : Campus, ERP, BlockTask, Mobility et Wassa Sugu. Une page et une démonstration interactive par projet.", "/projets");

export default function ProjectsPage() {
  return <>
    <PageHero eyebrow="Réalisations" title="Nos réalisations, à essayer." description="Des logiciels conçus à Bamako et un projet mené pour un client. Ouvrez une page et testez les fonctions pour voir si elles répondent à votre besoin." />
    {projectGroups.map((group, index) => <section id={group.id} key={group.id} className={`studio-section expertise-section ribbon-section ribbon-title-top scroll-mt-20 ${index < projectGroups.length - 1 ? "ribbon-fade-end" : ""}`}><div className="studio-container">
      <h2 className="studio-heading mb-9">{group.title}</h2>
      <ProjectCards projects={projects.filter((project) => project.group === group.id)} />
    </div></section>)}
  </>;
}
