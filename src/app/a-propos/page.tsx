import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata("NEURALIS, votre entreprise tech à Bamako", "Découvrez NEURALIS, entreprise numérique à Bamako : création de sites web, outils métiers, data, IA et accompagnement des organisations au Mali.", "/a-propos");

const steps = [
  { title: "Comprendre", text: "Nous échangeons sur votre activité, vos utilisateurs et vos difficultés, avec les outils et la connexion que vous avez déjà.", result: "Le besoin et les priorités sont partagés." },
  { title: "Concevoir", text: "Nous précisons les fonctions essentielles, les livrables et le rôle de chacun. Des maquettes permettent d’en discuter avant de construire.", result: "Le périmètre et la proposition sont convenus." },
  { title: "Construire et vérifier", text: "La réalisation suit les priorités validées. Vous testez et donnez vos retours à des moments fixés ensemble.", result: "Une version est prête à être testée." },
  { title: "Transmettre", text: "Nous préparons la mise en service, la prise en main, les accès et la documentation.", result: "Vos équipes savent utiliser l’outil, et la suite est claire." },
];

const principles = [
  { title: "L’utilité avant tout", text: "Partir d’un problème réel et éviter les fonctions qui ne servent pas." },
  { title: "La clarté dans les échanges", text: "Nommer les livrables, les limites et les décisions à prendre, sans jargon." },
  { title: "L’autonomie des équipes", text: "Prévoir la prise en main et le transfert des accès dès le début du projet." },
  { title: "La responsabilité numérique", text: "Limiter les données collectées et garder un contrôle humain sur l’IA." },
];

export default function AboutPage() {
  return <>
    <PageHero eyebrow="À propos" title="Une technologie utile. Une relation de proximité." description="Basée à Bamako, NEURALIS accompagne les entreprises, les écoles et les organisations qui veulent transformer une idée ou une difficulté quotidienne en solution digitale concrète." primaryLabel={null} />

    <section id="mission" className="studio-section expertise-section scroll-mt-20"><div className="studio-container sector-grid !items-center">
      <div>
        <h2 className="studio-heading">Rapprocher vos ambitions des bons outils.</h2>
        <p className="studio-copy mt-5">Le numérique est un moyen, pas une fin. Notre rôle est de vous aider à choisir, concevoir et prendre en main une solution adaptée.</p>
        <p className="studio-copy mt-4">Nous privilégions une première étape utile, puis des évolutions guidées par l’usage.</p>
      </div>
      <Image src="/images/services/formation-africa.webp" alt="Des collègues travaillent ensemble devant leurs ordinateurs" width={1200} height={800} sizes="(min-width: 900px) 50vw, 100vw" className="aspect-[3/2] w-full rounded-3xl object-cover" />
    </div></section>

    <section id="methode" className="studio-section studio-section-tint expertise-section scroll-mt-20"><div className="studio-container sector-grid">
      <div className="method-intro">
        <h2 className="studio-heading">Du premier échange à la prise en main.</h2>
        <p className="studio-copy mt-5">Quatre étapes. À la fin de chacune, vous savez ce qui est acquis et ce qui reste à décider.</p>
      </div>
      <ol className="method-steps">{steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p><p className="method-result">{step.result}</p></li>)}</ol>
    </div></section>

    <section id="principes" className="studio-section expertise-section scroll-mt-20"><div className="studio-container">
      <h2 className="studio-heading">Nos principes.</h2>
      <div className="principle-grid">{principles.map((principle) => <div key={principle.title}><h3>{principle.title}</h3><p>{principle.text}</p></div>)}</div>
    </div></section>
  </>;
}
