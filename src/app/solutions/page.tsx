import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionSpy } from "@/components/section-spy";
import { createPageMetadata } from "@/lib/page-metadata";
import { projects } from "@/lib/projects";
import { sectors, type Sector } from "@/lib/sectors";

export const metadata = createPageMetadata("Solutions digitales pour entreprises et écoles au Mali", "PME, commerces, startups, écoles, ONG et institutions au Mali : retrouvez votre situation et la solution digitale adaptée, avec NEURALIS à Bamako.", "/solutions");

function SectorDemo({ demo }: { demo: NonNullable<Sector["demo"]> }) {
  const project = projects.find((item) => item.id === demo.project)!;
  return <Link href={project.path} className="sector-demo">
    <Image src={project.image} alt="" width={720} height={480} sizes="150px" />
    <span><small>À essayer</small><strong>{project.name}</strong>{demo.text}</span>
  </Link>;
}

export default function SectorsPage() {
  return <>
    <PageHero eyebrow="Secteurs" title="Votre métier d’abord. La technologie ensuite." description="Six secteurs, trois situations fréquentes pour chacun. Trouvez la vôtre et allez droit à la réponse." />
    <nav id="sommaire" className="section-nav" aria-label="Sommaire de la page"><SectionSpy navId="sommaire" ids={sectors.map((sector) => sector.id)} /><div className="studio-container flex flex-wrap items-center gap-3">{sectors.map((sector) => <a key={sector.id} href={`#${sector.id}`}>{sector.navLabel}</a>)}</div></nav>
    {sectors.map((sector, index) => <section id={sector.id} key={sector.id} className={`studio-section expertise-section scroll-mt-20 ${index % 2 === 1 ? "studio-section-tint" : ""}`}><div className="studio-container sector-grid">
      <div>
        <h2 className="studio-heading">{sector.title}</h2>
        <p className="studio-copy mt-5">{sector.text}</p>
        {sector.demo ? <SectorDemo demo={sector.demo} /> : null}
      </div>
      <ul className="sector-rows">{sector.situations.map((situation) => <li key={situation.href}><Link href={situation.href}>
        <h3>{situation.problem}</h3>
        <p>{situation.answer}</p>
        <span className="sector-row-target">{situation.label} <ArrowRight aria-hidden /></span>
      </Link></li>)}</ul>
    </div></section>)}
  </>;
}
