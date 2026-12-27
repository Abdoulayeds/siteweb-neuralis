import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BlockTaskDemo } from "@/components/demos/blocktask-demo";
import { ErpDemo } from "@/components/demos/erp-demo";
import { MobilityDemo } from "@/components/demos/mobility-demo";
import { WassaSuguDemo } from "@/components/demos/wassa-sugu-demo";
import { PageHero } from "@/components/page-hero";
import { createPageMetadata } from "@/lib/page-metadata";
import { getProjectPage, projectPages } from "@/lib/projects";

type PageProps = { params: Promise<{ project: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projectPages.map((project) => ({ project: project.id })); }

const demos: Record<string, ComponentType> = {
  "neuralis-erp": ErpDemo,
  blocktask: BlockTaskDemo,
  "neuralis-mobility": MobilityDemo,
  "wassa-sugu": WassaSuguDemo,
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectPage((await params).project);
  if (!project) return {};
  return createPageMetadata(project.detail.metaTitle, project.detail.metaDescription, project.path, { keywords: project.detail.keywords });
}

export default async function ProjectPage({ params }: PageProps) {
  const project = getProjectPage((await params).project);
  if (!project) notFound();
  const { detail } = project;
  const Demo = demos[project.id];
  const next = projectPages[(projectPages.indexOf(project) + 1) % projectPages.length];

  return <>
    <PageHero eyebrow={project.state} title={detail.h1} description={detail.intro} primaryLabel={detail.primary.label} primaryHref={detail.primary.href} secondaryLabel={detail.secondary?.label} secondaryHref={detail.secondary?.href} breadcrumbs={<Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Réalisations", path: "/projets" }, { name: project.name, path: project.path }]} />} />

    <section id="demonstration" className="studio-section expertise-section scroll-mt-20"><div className="studio-container">
      <h2 className="studio-heading max-w-3xl">{detail.demoTitle}</h2>
      <div className="mt-11"><Demo /></div>
    </div></section>

    <section id="fonctions" className="studio-section studio-section-alt expertise-section scroll-mt-20"><div className="studio-container">
      <h2 className="studio-heading">Ce que l’application prend en charge.</h2>
      <div className="campus-modules mt-11">{detail.modules.map((module) => <div key={module.title}><h3>{module.title}</h3><ul>{module.items.map((item) => <li key={item}><Check aria-hidden />{item}</li>)}</ul></div>)}</div>
    </div></section>

    <section id="avancement" className="studio-section expertise-section scroll-mt-20"><div className="studio-container">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"><h2 className="studio-heading">Où en est le projet.</h2><div className="grid content-start gap-4">{detail.status.map((text) => <p key={text} className="studio-copy">{text}</p>)}</div></div>
      <nav aria-label="Autres réalisations" className="project-next"><Link href="/projets" className="studio-link">Toutes les réalisations <ArrowUpRight className="h-4 w-4" aria-hidden /></Link><Link href={next.path} className="studio-link">Projet suivant : {next.name} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link></nav>
    </div></section>
  </>;
}
