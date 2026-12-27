import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCards({ projects }: { projects: Project[] }) {
  return <ul className="project-cards">
    {projects.map((project) => <li key={project.id} className="project-card">
      <Image src={project.image} alt={project.alt} width={720} height={480} sizes="(max-width: 767px) 92vw, 600px" />
      <div className="project-card-body">
        <span className={`project-state ${project.live ? "project-state-live" : ""}`}>{project.state}</span>
        <h3><Link href={project.path}>{project.name}</Link></h3>
        <p>{project.summary}</p>
        <span className="project-card-more" aria-hidden="true">Voir et essayer <ArrowRight /></span>
      </div>
    </li>)}
  </ul>;
}
