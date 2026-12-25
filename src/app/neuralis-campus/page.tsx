import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/button-link";
import { CampusShowcase } from "@/components/campus-showcase";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { businessInfo } from "@/lib/business-info";
import { campus, campusFaq, campusModules } from "@/lib/campus";
import { createPageMetadata } from "@/lib/page-metadata";
import { faqSchema, ORGANIZATION_ID } from "@/lib/structured-data";

export const metadata = createPageMetadata(campus.metaTitle, campus.metaDescription, campus.path, {
  keywords: ["logiciel gestion université Mali", "NEURALIS Campus", "logiciel scolarité Bamako", "ERP université Mali", "gestion des notes LMD", "Moodle Mali"],
  image: { url: "/images/campus/partage.png", width: 1200, height: 630, alt: "NEURALIS Campus, le logiciel qui réunit toute votre université", type: "image/png" },
});

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${businessInfo.siteUrl}${campus.path}#software`,
  name: campus.name,
  description: campus.metaDescription,
  url: campus.url,
  image: `${businessInfo.siteUrl}/images/campus/direction.webp`,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Navigateur web",
  inLanguage: "fr",
  publisher: { "@id": ORGANIZATION_ID },
  creator: { "@id": ORGANIZATION_ID },
  audience: { "@type": "EducationalAudience", educationalRole: "administrator" },
  featureList: campusModules.flatMap(module => module.items),
};

const guarantees = [
  { title: "Une base par université", text: "Les données d’un établissement ne sont jamais mélangées à celles d’un autre." },
  { title: "Des documents vérifiables", text: "Reçus, attestations, bulletins et diplômes portent un QR code qui renvoie à l’université." },
  { title: "Chaque action laisse une trace", text: "Un paiement ou un résultat publié ne se supprime pas : toute correction garde son auteur et son motif." },
  { title: "Une sauvegarde chaque nuit", text: "Chaque espace est sauvegardé automatiquement, toutes les nuits." },
];

export default function CampusPage() {
  return <>
    <JsonLd data={[softwareSchema, faqSchema(campusFaq)]} />
    <PageHero eyebrow={campus.title} title={campus.h1} description={campus.intro} primaryLabel="Demander une démonstration" primaryHref="/contact" secondaryLabel="Visiter le site de Campus" secondaryHref={campus.url} breadcrumbs={<Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Projets", path: "/projets" }, { name: campus.name, path: campus.path }]} />} />

    <section id="ecrans" className="studio-section scroll-mt-28"><div className="studio-container">
      <h2 className="studio-heading max-w-3xl">Chaque service fait son travail une fois. Les autres en profitent aussitôt.</h2>
      <div className="mt-12"><CampusShowcase /></div>
    </div></section>

    <section className="studio-section studio-section-alt"><div className="studio-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
      <div><h2 className="studio-heading">Tous les services de l’université.</h2><p className="studio-copy mt-5">Commencez par l’essentiel. Ouvrez la suite quand vos équipes sont prêtes.</p></div>
      <div className="campus-modules">{campusModules.map(module => <div key={module.title}><h3>{module.title}</h3><ul>{module.items.map(item => <li key={item}><Check aria-hidden />{item}</li>)}</ul></div>)}</div>
    </div></section>

    <section className="studio-section"><div className="studio-container">
      <h2 className="studio-heading max-w-3xl">L’argent et les notes sont protégés.</h2>
      <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">{guarantees.map(item => <div key={item.title} className="guide-item"><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
    </div></section>

    <section className="studio-section studio-section-tint"><div className="studio-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div><h2 className="studio-heading">Vos questions sur Campus.</h2><Link href={campus.url} className="studio-link mt-6">Voir les offres sur campus.neuralis-mali.com <ArrowUpRight className="h-4 w-4" aria-hidden /></Link></div>
      <div className="grid content-start gap-3">{campusFaq.map(item => <details key={item.question} className="studio-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </div></section>

    <section className="studio-section"><div className="studio-container"><div className="studio-cta"><div><h2 className="studio-heading">Voyez NEURALIS Campus avec votre université.</h2><p className="studio-copy mt-4">Une démonstration se fait à Bamako ou à distance, avec la direction, la scolarité et la caisse.</p></div><ButtonLink href="/contact">Demander une démonstration</ButtonLink></div></div></section>
  </>;
}
