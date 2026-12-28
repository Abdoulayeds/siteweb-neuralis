import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { NeuralNetworkHero } from "@/components/neural-network-hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { ServiceFinder } from "@/components/service-finder";
import { expertises } from "@/lib/expertises";
import { sectors } from "@/lib/sectors";
import { homeQuestions } from "@/lib/home-questions";

/** Trois objectifs : chacun mène aux expertises de son groupe. */
const goals = [
  { group: "creer", title: "Faire connaître mon activité", text: "Être trouvé, compris et contacté facilement.", image: "/images/services/sites-web.webp", alt: "Deux développeurs travaillent ensemble devant leurs écrans" },
  { group: "organiser", title: "Mieux organiser mes opérations", text: "Moins de ressaisie, des chiffres à jour et des tâches allégées.", image: "/images/services/data-africa.webp", alt: "Trois collègues consultent ensemble un ordinateur portable" },
  { group: "developper", title: "Préparer ma prochaine étape", text: "Faire les bons choix et donner à l’équipe les moyens d’avancer.", image: "/images/services/consulting.webp", alt: "Une équipe échange autour d’une table de réunion" },
];

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeQuestions.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }).replace(/</g, "\\u003c") }} />
    <section className="studio-hero">
      <div className="studio-container">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="hero-copy">
            <p className="hero-location"><span /> Votre partenaire digital · Bamako, Mali</p>
            <h1 className="hero-title">Une présence qui marque.<br /><span>Des outils qui font avancer.</span></h1>
            <p className="studio-copy mt-6 max-w-xl">Sites web, applications, plateformes et solutions data ou IA : nous construisons le digital autour de vos besoins réels, avec vous et pour vos utilisateurs.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/contact">Parlons de votre projet</ButtonLink><ButtonLink href="#expertises" variant="ghost">Voir nos expertises</ButtonLink></div>
            <div className="hero-promises"><span><Check aria-hidden /> Un besoin clarifié avant de construire</span><span><Check aria-hidden /> Des étapes visibles jusqu’à la livraison</span></div>
          </div>
          <NeuralNetworkHero />
        </div>
        <ServiceFinder />
      </div>
    </section>

    <section id="expertises" className="studio-section ribbon-section ribbon-title-top scroll-mt-20"><div className="studio-container">
      <h2 className="studio-heading">Qu’aimeriez-vous faire avancer&nbsp;?</h2>
      <div className="goal-grid">{goals.map((goal) => <div key={goal.group} className="goal-card">
        <Image src={goal.image} alt={goal.alt} width={1200} height={800} sizes="(max-width: 767px) 92vw, 400px" />
        <div><h3>{goal.title}</h3><p>{goal.text}</p></div>
        <ul>{expertises.filter((expertise) => expertise.group === goal.group).map((expertise) => <li key={expertise.id}><Link href={`/services/${expertise.id}`}>{expertise.label} <ArrowRight aria-hidden /></Link></li>)}</ul>
      </div>)}</div>
    </div></section>

    <section id="realisations" className="studio-section studio-section-tint scroll-mt-20"><div className="studio-container">
      <div className="section-intro"><h2 className="studio-heading">Nos réalisations, à essayer.</h2><Link href="/projets" className="studio-link">Toutes les réalisations <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
      <ProjectShowcase />
    </div></section>

    <section id="secteurs" className="studio-section studio-section-alt scroll-mt-20"><div className="studio-container sector-grid">
      <div><h2 className="studio-heading">Trouvez votre secteur.</h2><p className="studio-copy mt-5">Trois situations fréquentes pour chacun, avec la réponse qui convient.</p></div>
      <ul className="sector-links">{sectors.map((sector) => <li key={sector.id}><Link href={`/solutions#${sector.id}`}>{sector.title} <ArrowRight aria-hidden /></Link></li>)}</ul>
    </div></section>

    <section id="questions" className="studio-section ribbon-section ribbon-title-side scroll-mt-20"><div className="studio-container sector-grid">
      <div><h2 className="studio-heading">Avant de commencer.</h2><Link href="/a-propos#methode" className="studio-link mt-6">Voir notre méthode de travail <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
      <div className="grid content-start gap-3">{homeQuestions.map((item) => <details key={item.question} className="studio-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </div></section>
  </>;
}
