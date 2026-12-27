import { ExpertiseRows } from "@/components/expertise-rows";
import { PageHero } from "@/components/page-hero";
import { expertiseGroups } from "@/lib/expertises";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata("Agence digitale à Bamako, Mali : nos expertises", "NEURALIS, agence digitale à Bamako : sites web, applications, plateformes métiers, communication, data, IA, formation et conseil pour les organisations au Mali.", "/services");

export default function ExpertisesPage() {
  return <>
    <PageHero eyebrow="Expertises" title="Votre besoin. Notre expertise." description="Huit expertises, une page pour chacune. Choisissez le résultat que vous cherchez." />
    {expertiseGroups.map((group, index) => (
      <section id={group.id} key={group.id} className={`studio-section expertise-group scroll-mt-20 ${index % 2 === 1 ? "studio-section-tint" : ""}`}>
        <div className="studio-container expertise-group-grid">
          <h2 className="studio-heading">{group.title}</h2>
          <ExpertiseRows group={group.id} />
        </div>
      </section>
    ))}
  </>;
}
