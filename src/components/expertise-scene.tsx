import Image from "next/image";
import { BellRing, Camera, Check, FileText, MessageCircle, Package, ReceiptText, ShieldCheck, Smartphone, Target, UserRound, Users } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./expertise-scene.module.css";

type Scene = { bar?: string; photo?: string; window?: ReactNode; float: ReactNode };

/** Petite carte posée sur la fenêtre : un titre, une information. */
function Note({ icon, title, children }: { icon?: ReactNode; title: string; children: ReactNode }) {
  return <>{icon ? <span className={styles.icon}>{icon}</span> : null}<div><strong>{title}</strong>{children}</div></>;
}

const week = [["Lun.", 52], ["Mar.", 64], ["Mer.", 48], ["Jeu.", 71], ["Ven.", 88], ["Sam.", 100]] as const;

/** Ventes fictives par boutique, en millions de FCFA. */
const shops = [["Hamdallaye", "4,2", 100], ["Badalabougou", "3,1", 74], ["Kalaban Coura", "2,3", 55]] as const;

/** Une scène par expertise et par sujet. Exemples fictifs : ni client, ni résultat annoncé. */
const scenes: Record<string, Scene> = {
  "sites-web": {
    bar: "votre-entreprise.ml",
    window: <div className={styles.site}>
      <div><small>Votre marque</small><b>Votre activité, claire dès la première visite.</b><span className={styles.button}>Nous contacter</span></div>
      <Image src="/images/services/ia-africa.webp" alt="" width={1200} height={800} sizes="(min-width: 900px) 280px, 45vw" />
    </div>,
    float: <Note icon={<MessageCircle />} title="Nouvelle demande"><p>Bonjour, êtes-vous ouvert samedi&nbsp;?</p></Note>,
  },
  applications: {
    bar: "Interventions du jour",
    window: <ul className={styles.rows}>
      <li><div><b>Fuite d’eau</b><small>Badalabougou, 9 h 30</small></div><span className={styles.pill} data-tone="progress">En cours</span></li>
      <li><div><b>Installation réseau</b><small>ACI 2000, 11 h</small></div><span className={styles.pill}>À planifier</span></li>
      <li><div><b>Maintenance</b><small>Hippodrome, 14 h</small></div><span className={styles.pill} data-tone="done">Terminé</span></li>
    </ul>,
    float: <Note icon={<Smartphone />} title="Depuis le terrain"><p><Camera />Photo du travail envoyée</p></Note>,
  },
  communication: {
    photo: "/images/services/communication-africa.webp",
    float: <div className={styles.brand}><b>Aa</b><div><strong>Votre identité</strong><span className={styles.swatches}><i /><i /><i /><i /></span></div></div>,
  },
  plateformes: {
    bar: "Votre gestion",
    window: <ul className={styles.tiles}>
      <li><Users /><b>Clients</b><small>Fiches et historique</small></li>
      <li><ReceiptText /><b>Ventes</b><small>Devis et factures</small></li>
      <li><Package /><b>Stock</b><small>Entrées et sorties</small></li>
      <li><ShieldCheck /><b>Équipe</b><small>Accès selon le rôle</small></li>
    </ul>,
    float: <Note icon={<BellRing />} title="Stock à renouveler"><p>Ciment 50 kg : il reste 12 sacs</p></Note>,
  },
  data: {
    bar: "Ventes de la semaine",
    window: <div className={styles.chart}>
      <p><b>1&nbsp;240&nbsp;000 FCFA</b><small>de lundi à samedi</small></p>
      <ol>{week.map(([day, height]) => <li key={day}><i style={{ height: `${height}%` }} /><small>{day}</small></li>)}</ol>
    </div>,
    float: <Note icon={<ReceiptText />} title="Qui n’a pas encore payé ?"><p>3 factures à relancer</p></Note>,
  },
  ia: {
    bar: "Votre assistant",
    window: <div className={styles.chat}>
      <p>Livrez-vous à Kalaban Coura&nbsp;?</p>
      <div><p>Oui, du lundi au samedi. La livraison est à 1&nbsp;500 FCFA.</p><small><FileText />Source : grille de livraison</small></div>
    </div>,
    float: <Note icon={<UserRound />} title="Demande sensible"><p>Transmise à un membre de l’équipe</p></Note>,
  },
  formation: {
    photo: "/images/services/applications-africa.webp",
    float: <div className={styles.code}><strong>Premier exercice</strong><code>&lt;h1&gt;Bonjour Bamako&lt;/h1&gt;</code></div>,
  },
  consulting: {
    photo: "/images/services/consulting.webp",
    float: <div className={styles.roadmap}><strong>Votre feuille de route</strong><ol><li><Check />Diagnostic</li><li><Check />Priorités</li><li>Cahier des charges</li></ol></div>,
  },
  "erp-pme-mali": {
    bar: "Facture client",
    window: <div className={styles.invoice}>
      <ul>
        <li><div><b>Ciment 50 kg</b><small>20 sacs</small></div><span>120&nbsp;000</span></li>
        <li><div><b>Fer à béton</b><small>15 barres</small></div><span>67&nbsp;500</span></li>
        <li><div><b>Peinture 20 L</b><small>2 seaux</small></div><span>50&nbsp;000</span></li>
      </ul>
      <p>Total <b>237&nbsp;500 FCFA</b></p>
    </div>,
    float: <Note icon={<Package />} title="Stock mis à jour"><p>Ciment&nbsp;: 140 sacs restants</p></Note>,
  },
  "dashboard-data-mali": {
    bar: "Ventes du mois",
    window: <div className={styles.shops}>
      <p><b>9,6 millions</b><small>de FCFA, trois boutiques</small></p>
      <ol>{shops.map(([shop, value, width]) => <li key={shop}><span>{shop}<b>{value}&nbsp;M</b></span><i style={{ width: `${width}%` }} /></li>)}</ol>
    </div>,
    float: <Note icon={<Target />} title="Objectif du mois"><p>Atteint à 82&nbsp;%</p></Note>,
  },
  "chatbot-ia-mali": {
    bar: "Assistant de l’école",
    window: <div className={styles.chat}>
      <p>Quels documents pour inscrire ma fille&nbsp;?</p>
      <div><p>Trois pièces&nbsp;: l’acte de naissance, le dernier bulletin et deux photos d’identité.</p></div>
      <ul className={styles.choices}><li>Voir les frais</li><li>Parler à une personne</li></ul>
    </div>,
    float: <Note icon={<UserRound />} title="Relais humain"><p>Le secrétariat prend la suite</p></Note>,
  },
};

export function ExpertiseScene({ id, alt }: { id: string; alt: string }) {
  const scene = scenes[id];
  return (
    <figure className={styles.scene}>
      <div role="img" aria-label={alt}>
        <div className={styles.window}>
          {scene.bar ? <div className={styles.bar}><i /><i /><i /><span>{scene.bar}</span><small>Exemple fictif</small></div> : null}
          {scene.photo ? <Image src={scene.photo} alt="" width={1200} height={800} sizes="(min-width: 900px) 600px, 92vw" className={styles.photo} /> : <div className={styles.body}>{scene.window}</div>}
        </div>
        <div className={styles.float}>{scene.float}</div>
      </div>
    </figure>
  );
}
