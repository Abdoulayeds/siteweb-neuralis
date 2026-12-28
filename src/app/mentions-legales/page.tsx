import { LegalPage } from "@/components/legal-page";
import { businessInfo } from "@/lib/business-info";
import { legal } from "@/lib/legal";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata("Mentions légales", "Éditeur, hébergeur et conditions d’utilisation du site neuralis-mali.com, le site officiel de NEURALIS, entreprise digitale basée à Bamako, au Mali.", "/mentions-legales");

const publisherRows = [
  { label: "Raison sociale", value: legal.companyName || businessInfo.name },
  { label: "Forme juridique et capital", value: legal.legalForm },
  { label: "RCCM", value: legal.registration },
  { label: "NIF", value: legal.taxId },
  { label: "Siège social", value: legal.address || `${businessInfo.city}, ${businessInfo.country}` },
  { label: "Directeur de la publication", value: legal.publisher },
].filter((row) => row.value);

export default function LegalNoticePage() {
  return (
    <LegalPage title="Mentions légales" intro="Qui édite ce site, qui l’héberge et dans quelles conditions l’utiliser.">
      <div>
        <h2>Éditeur du site</h2>
        <dl>
          {publisherRows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
          <div><dt>Téléphone</dt><dd><a href={`tel:${businessInfo.phoneInternational}`}>{businessInfo.phoneDisplay}</a></dd></div>
          <div><dt>E-mail</dt><dd><a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a></dd></div>
        </dl>
      </div>
      <div>
        <h2>Hébergeur</h2>
        <p>Render Services, Inc., 525 Brannan Street, Suite 300, San Francisco, CA 94107, États-Unis. <a href="https://render.com" target="_blank" rel="noopener noreferrer">render.com</a></p>
      </div>
      <div>
        <h2>Contenus et marques</h2>
        <p>Les textes, le logo NEURALIS et les écrans de nos logiciels appartiennent à NEURALIS. Toute reprise demande notre accord écrit.</p>
        <p>Wassa Sugu est présenté avec l’accord de notre client, qui garde ses droits sur sa marque. Les photographies d’illustration proviennent d’Unsplash et ne montrent ni notre équipe ni nos clients.</p>
      </div>
      <div>
        <h2>Informations publiées</h2>
        <p>Les démonstrations contiennent des données fictives. Les descriptions et les prix sont informatifs : seul un devis accepté engage NEURALIS.</p>
        <p>Une erreur sur ce site ? Écrivez-nous à <a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a>, nous la corrigerons.</p>
      </div>
    </LegalPage>
  );
}
