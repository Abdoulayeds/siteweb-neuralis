import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DuringOffer } from "@/components/during-offer";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionSpy } from "@/components/section-spy";
import { createPageMetadata } from "@/lib/page-metadata";
import { formatFcfa, newYearOffer, offerIsOpen, offerPrice, offerQuestion, priceGroups, pricingFaq, type PriceItem } from "@/lib/pricing";
import { faqSchema } from "@/lib/structured-data";
import styles from "./tarifs.module.css";

export const metadata = createPageMetadata("Tarifs au Mali : site web, application, logo et ERP", "Prix de départ en FCFA pour un site web, une boutique en ligne, une application, un logo, un ERP ou une formation à Bamako. Devis gratuit.", "/tarifs", { keywords: ["prix site web Mali", "tarif création site internet Bamako", "prix application mobile Mali", "prix logo Bamako"] });

const openAtBuild = offerIsOpen();

const included = [
  { title: "Dans le devis", items: ["L’échange de cadrage", "La maquette validée avec vous", "La réalisation et les tests", "La mise en ligne et la prise en main"] },
  { title: "Compté à part, chaque année", items: ["Le nom de domaine et l’hébergement", "La maintenance, si vous la souhaitez", "Les abonnements à d’autres services"] },
  { title: "Ce qui fait monter le prix", items: ["Les textes et photos à créer", "Le paiement mobile", "Le travail hors connexion", "Les logiciels à relier"] },
];

const summary = [...priceGroups.map((group) => ({ id: group.id as string, label: group.navLabel })), { id: "compris", label: "Ce qui est compris" }, { id: "questions", label: "Questions" }];

function Price({ item }: { item: PriceItem }) {
  if (item.amount === undefined) return <div className={styles.price}>
    {/\d/.test(item.fixed!) ? <small>À partir de</small> : null}<b>{item.fixed}</b><span>{item.note}</span>
  </div>;
  const normal = <><small>À partir de</small><b>{formatFcfa(item.amount)}</b>{item.note ? <span>{item.note}</span> : null}</>;
  const note = item.offerNote ?? item.note;
  return <div className={styles.price}><DuringOffer openAtBuild={openAtBuild} otherwise={normal}>
    <small>À partir de</small>
    <p><span className="sr-only">Prix normal : </span><s>{formatFcfa(item.amount)}</s> <i>-{newYearOffer.rate} %</i></p>
    <b><span className="sr-only">Prix Nouvel An : </span>{formatFcfa(offerPrice(item.amount))}</b>
    {note ? <span>{note}</span> : null}
  </DuringOffer></div>;
}

export default function PricingPage() {
  return <>
    <JsonLd data={faqSchema(pricingFaq)} />
    <PageHero title="Nos tarifs au Mali, en FCFA" description="Un prix de départ pour chaque solution. Le montant exact figure dans un devis gratuit, et le projet se règle en trois tranches." primaryLabel="Demander un devis gratuit" breadcrumbs={<Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Tarifs", path: "/tarifs" }]} />}>
      <DuringOffer openAtBuild={openAtBuild}><div className={styles.offer} data-testid="offre-nouvel-an">
        <strong>-{newYearOffer.rate} %</strong>
        <div><h2>Formule Nouvel An</h2><p>Lancez votre présence en ligne ou digitalisez votre gestion à moitié prix, pour tout devis signé {newYearOffer.period}. <a href="#questions">Voir les conditions</a></p></div>
      </div></DuringOffer>
    </PageHero>

    <nav id="sommaire" className="section-nav" aria-label="Sommaire de la page"><SectionSpy navId="sommaire" ids={summary.map((item) => item.id)} /><div className="studio-container flex flex-wrap items-center gap-3">{summary.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</div></nav>

    {priceGroups.map((group, index) => <section id={group.id} key={group.id} className={`studio-section expertise-section scroll-mt-20 ${index % 2 === 1 ? "studio-section-tint" : ""}`}><div className={`studio-container ${styles.group}`}>
      <h2 className="studio-heading">{group.title}</h2>
      <ul className={styles.rows}>{group.items.map((item) => <li key={item.id}>
        <div><h3><Link href={item.href}>{item.name}</Link></h3><p>{item.text}</p></div>
        <Price item={item} />
      </li>)}</ul>
    </div></section>)}

    <section id="compris" className="studio-section expertise-section ribbon-section ribbon-title-top scroll-mt-20"><div className="studio-container">
      <h2 className="studio-heading">Ce que le prix comprend</h2>
      <div className={styles.cards}>{included.map((card) => <div key={card.title} className="price-card"><h3>{card.title}</h3><ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div>
    </div></section>

    <section id="questions" className="studio-section expertise-section studio-section-tint scroll-mt-20"><div className="studio-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <h2 className="studio-heading">Questions sur les prix</h2>
      <div className="grid content-start gap-3">
        <DuringOffer openAtBuild={openAtBuild}><details className="studio-faq" open><summary>{offerQuestion.question}</summary><p>{offerQuestion.answer}</p></details></DuringOffer>
        {pricingFaq.map((item) => <details key={item.question} className="studio-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}
      </div>
    </div></section>
  </>;
}
