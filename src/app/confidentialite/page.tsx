import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { businessInfo } from "@/lib/business-info";
import { legal, messageRetention } from "@/lib/legal";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata("Politique de confidentialité", "Quelles données le site NEURALIS reçoit, à quoi elles servent, qui les traite et comment demander leur accès, leur correction ou leur suppression.", "/confidentialite");

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de confidentialité" intro="Ce site n’utilise ni cookie publicitaire ni mesure d’audience. Nous recevons seulement ce que vous choisissez de nous écrire.">
      <div>
        <h2>Qui est responsable</h2>
        <p>{legal.companyName || businessInfo.name}, à Bamako, décide de l’usage de ces données. Nos coordonnées complètes figurent dans les <Link href="/mentions-legales">mentions légales</Link>.</p>
      </div>
      <div>
        <h2>Ce que nous recevons</h2>
        <ul>
          <li>Par le formulaire : votre nom, votre téléphone et votre message. Ces champs sont obligatoires, sans quoi nous ne pouvons pas vous répondre. L’e-mail est facultatif.</li>
          <li>Par e-mail, téléphone ou WhatsApp : vos coordonnées et le contenu de nos échanges.</li>
        </ul>
        <p>N’indiquez pas de mot de passe ni de numéro de carte bancaire.</p>
      </div>
      <div>
        <h2>À quoi cela sert</h2>
        <p>À répondre à votre demande, à préparer une proposition et à suivre notre échange. Nous ne vendons pas ces données et ne les utilisons pas pour de la publicité.</p>
      </div>
      <div>
        <h2>Qui y a accès</h2>
        <ul>
          <li>L’équipe NEURALIS.</li>
          <li>Web3Forms, qui nous transmet les messages du formulaire.</li>
          <li>WhatsApp, si vous nous écrivez par ce canal.</li>
          <li>Render et Cloudflare, qui affichent et protègent le site : ils traitent des données techniques, comme l’adresse IP.</li>
        </ul>
        <p>Ces services peuvent traiter des données en dehors du Mali.</p>
      </div>
      <div>
        <h2>Combien de temps</h2>
        <p>Vos messages sont conservés {messageRetention}, ou pendant la durée de notre collaboration si nous travaillons ensemble.</p>
      </div>
      <div>
        <h2>Vos droits</h2>
        <p>La loi malienne n° 2013-015 du 21 mai 2013 vous permet de consulter vos données, de les faire corriger ou supprimer, et de vous opposer à leur utilisation. Écrivez à <a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a> : nous vous confirmons par écrit la correction ou la suppression sous 30 jours.</p>
        <p>Vous pouvez aussi saisir l’Autorité de protection des données à caractère personnel (APDP) : <a href="https://apdp.ml" target="_blank" rel="noopener noreferrer">apdp.ml</a>.</p>
        {legal.apdpReference ? <p>Déclaration à l’APDP : {legal.apdpReference}.</p> : null}
      </div>
      <div>
        <h2>Nos logiciels</h2>
        <p>Cette page concerne uniquement neuralis-mali.com. Nos applications ont leurs propres conditions.</p>
      </div>
    </LegalPage>
  );
}
