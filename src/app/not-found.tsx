import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { ExpertiseDirectory } from "@/components/expertise-directory";

export const metadata: Metadata = { title: "Page introuvable", description: "Cette page n’existe pas ou a changé d’adresse. Retrouvez les services NEURALIS à Bamako.", robots: { index: false, follow: true } };

export default function NotFound() {
  return <section className="studio-section"><div className="studio-container">
    <h1 className="studio-heading">Cette page n’existe pas.</h1>
    <p className="studio-copy mt-5 max-w-2xl">Elle a peut-être changé d’adresse. Voici les pages les plus utiles pour reprendre votre visite.</p>
    <div className="mt-8"><ButtonLink href="/">Retourner à l’accueil</ButtonLink></div>
    <div className="mt-14"><ExpertiseDirectory /></div>
  </div></section>;
}
