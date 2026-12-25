import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { campus } from "@/lib/campus";
import { seoLandingPages } from "@/lib/seo-landing-pages";

const groups = [
  { title: "Créer et vendre", slugs: ["creation-site-web-bamako", "site-e-commerce-mali", "developpement-application-mali", "application-mobile-mali", "communication-digitale-bamako"] },
  { title: "Gérer et automatiser", slugs: ["lms-erp-ecoles-mali", "erp-pme-mali", "dashboard-data-mali", "chatbot-ia-mali", "agent-ia-mali"] },
  { title: "Choisir et se former", slugs: ["formation-developpement-web-mobile-bamako", "formation-intelligence-artificielle-bamako", "formation-data-bureautique-bamako", "conseil-audit-digital-mali", "entreprise-informatique-mali", "agence-digitale-mali"] },
];

/** Accès direct à toutes les pages locales, pour les visiteurs comme pour les moteurs de recherche. */
export function ExpertiseDirectory() {
  return (
    <div className="expertise-directory">
      {groups.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {seoLandingPages.filter((page) => group.slugs.includes(page.slug)).map((page) => (
              <li key={page.slug}><Link href={`/${page.slug}`}>{page.title}<ArrowRight aria-hidden /></Link></li>
            ))}
            {group.slugs.includes("lms-erp-ecoles-mali") ? <li><Link href={campus.path}>{campus.name}, pour les universités<ArrowRight aria-hidden /></Link></li> : null}
          </ul>
        </div>
      ))}
    </div>
  );
}
