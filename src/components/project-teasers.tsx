import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { upcomingProjects } from "@/lib/projects";

export function ProjectTeasers() {
  return <ul className="project-teaser-grid">
    {upcomingProjects.map((project, index) => <li key={project.name} className="project-teaser-card themed-card" data-tone={project.tone}>
      <div className="project-teaser-photo"><Image src={project.image} alt={project.alt} width={1200} height={800} sizes="(max-width: 767px) 90vw, 33vw" className="h-full w-full object-cover" /><span className={project.available ? "project-soon project-live" : "project-soon"}>{project.available ? "Disponible" : "Bientôt"}</span></div>
      <div className="project-teaser-caption"><span className="project-index">0{index + 1}</span><div><h3>{project.href ? <Link href={project.href} className="project-link">{project.name}</Link> : project.name}</h3><p>{project.status}</p></div>{project.available ? <ArrowRight className="project-arrow" aria-hidden /> : null}</div>
    </li>)}
  </ul>;
}
