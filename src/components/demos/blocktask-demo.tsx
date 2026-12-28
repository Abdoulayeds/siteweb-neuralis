"use client";

import { useState, type FormEvent } from "react";
import { Chips, DemoShell } from "./demo-shell";
import { amountOf, fcfa } from "./format";
import styles from "./demo.module.css";

const examples = {
  Livraison: "Colis de 5 kg, ACI 2000 vers Hamdallaye",
  "Réparation": "Fuite d’eau dans la cuisine, Badalabougou",
  "Ménage": "Nettoyage d’un appartement, Hippodrome",
  "Déménagement": "Deux pièces, Lafiabougou vers Kalaban Coura",
};
type Category = keyof typeof examples;
const categories = Object.keys(examples) as Category[];
const providers = [
  { name: "Mariam O.", rating: "4,9", missions: 48, arrival: "12 min" },
  { name: "Seydou K.", rating: "4,7", missions: 31, arrival: "20 min" },
  { name: "Awa D.", rating: "4,6", missions: 17, arrival: "25 min" },
];
const stages = ["Mission acceptée", "En route", "Travail en cours", "Preuves déposées"];
const positions = [[60, 120], [175, 92], [300, 52], [300, 52]];
const payments = ["Espèces", "Orange Money", "Moov Money"] as const;

const fresh = { provider: null as number | null, stage: 0, paid: "", received: false, rating: 0 };
const initial = {
  ...fresh,
  form: { category: "Livraison" as Category, text: examples.Livraison, budget: "5 000" },
  mission: { category: "Livraison" as Category, text: examples.Livraison, budget: 5_000 },
  published: false,
  error: "",
};

export function BlockTaskDemo() {
  const [tab, setTab] = useState(0);
  const [state, setState] = useState(initial);
  const { form, mission, stage } = state;
  const provider = state.provider === null ? null : providers[state.provider];
  const change = (patch: Partial<typeof initial>) => setState((current) => ({ ...current, ...patch }));

  function publish(event: FormEvent) {
    event.preventDefault();
    const text = form.text.trim();
    const budget = amountOf(form.budget);
    if (!text || !budget) { change({ error: "Indiquez une description et un budget.", published: false }); return; }
    change({ ...fresh, mission: { category: form.category, text, budget }, published: true, error: "" });
  }

  const waiting = (text: string, label: string, target: number) => <div className={styles.box}><h3>{text}</h3><button type="button" className={styles.secondary} onClick={() => setTab(target)}>{label}</button></div>;

  const post = <>
    {state.published ? <div className={styles.ok} role="status"><strong>Mission publiée.</strong> Trois prestataires ont répondu.<button type="button" className={styles.secondary} onClick={() => setTab(1)}>Voir les candidatures</button></div> : null}
    <form className={`${styles.box} ${styles.narrow}`} onSubmit={publish} noValidate>
      <h3>Nouvelle mission</h3>
      <Chips options={categories} value={form.category} onSelect={(category) => change({ form: { ...form, category, text: examples[category] } })} />
      <label className={styles.field}>Description<input value={form.text} maxLength={80} autoComplete="off" onChange={(event) => change({ form: { ...form, text: event.target.value } })} /></label>
      <label className={styles.field}>Budget indicatif en FCFA<input value={form.budget} inputMode="numeric" maxLength={12} autoComplete="off" onChange={(event) => change({ form: { ...form, budget: event.target.value } })} /></label>
      {state.error ? <p className={styles.error} role="alert">{state.error}</p> : null}
      <button type="submit" className={`${styles.primary} ${styles.wide}`}>Publier la mission</button>
    </form>
  </>;

  const choose = <div className={styles.stack}>
    <h3 className="!mb-0">{mission.category} : {mission.text}</h3>
    <div className={styles.box}>{providers.map((item, index) => <div key={item.name} className={styles.row}><div><h4>{item.name}</h4><span className={styles.small}>Note {item.rating} sur 5, {item.missions} missions. Identité vérifiée.</span></div>{state.provider === index ? <span className={styles.tag}>Retenu</span> : <button type="button" className={styles.primary} aria-label={`Choisir ${item.name}`} onClick={() => change({ ...fresh, provider: index })}>Choisir</button>}</div>)}</div>
    {provider ? <div className={styles.ok} role="status"><strong>{provider.name} a accepté la mission.</strong><button type="button" className={styles.secondary} onClick={() => setTab(2)}>Suivre la mission</button></div> : null}
  </div>;

  const follow = provider ? <div className={styles.split}>
    <div className={styles.box}>
      <svg className={styles.map} viewBox="0 0 360 170" role="img" aria-label={`Plan du trajet : ${stages[stage].toLowerCase()}`}>
        <rect width="360" height="170" fill="#e8eef8" />
        <path d="M0 40H360M0 130H360M90 0V170M230 0V170M0 95L360 70" stroke="#ffffff" strokeWidth="12" />
        <path d="M60 120L175 92L300 52" fill="none" stroke="#1f56d8" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
        <circle cx="300" cy="52" r="13" fill="none" stroke="#0b1b3f" strokeWidth="3" />
        <circle cx={positions[stage][0]} cy={positions[stage][1]} r="9" fill="#1f56d8" stroke="#ffffff" strokeWidth="3" />
      </svg>
      <h4>{provider.name}</h4>
      <p className={styles.small}>{stage < 2 ? `Arrivée estimée : ${provider.arrival}` : stage === 2 ? "Arrivée sur place" : "Photo et signature reçues"}</p>
    </div>
    <div className={styles.box}>
      <h3>Avancement</h3>
      <ol className={styles.steps}>{stages.map((label, index) => <li key={label} className={index <= stage ? styles.done : undefined} aria-current={index === stage ? "step" : undefined}>{label}</li>)}</ol>
      {stage < stages.length - 1 ? <button type="button" className={`${styles.primary} ${styles.wide}`} onClick={() => change({ stage: stage + 1 })}>Étape suivante</button> : <button type="button" className={`${styles.secondary} ${styles.wide}`} onClick={() => setTab(3)}>Valider le travail</button>}
    </div>
  </div> : waiting("Aucun prestataire choisi pour cette mission.", "Choisir un prestataire", 1);

  const pay = provider && stage === stages.length - 1 ? <div className={styles.split}>
    <div className={styles.box}>
      <h3>Paiement à {provider.name}</h3>
      <div className={styles.total}><span>Prix convenu</span><b>{fcfa(mission.budget)}</b></div>
      {state.paid ? <>
        <div className={styles.row}><span>Le client a déclaré avoir payé</span><span className={styles.tag}>{state.paid}</span></div>
        {state.received ? <div className={styles.row}><span>Le prestataire a confirmé</span><span className={styles.tag}>Reçu</span></div> : <><p className={styles.small}>Côté prestataire :</p><button type="button" className={`${styles.primary} ${styles.wide}`} onClick={() => change({ received: true })}>Paiement reçu</button></>}
      </> : <><p className={`${styles.small} mb-2`}>Côté client, j’ai payé par :</p><Chips options={payments} value={null} onSelect={(paid) => change({ paid })} /></>}
    </div>
    <div className={styles.box}>
      <h3>Votre avis</h3>
      {state.received ? <div className={styles.stars}>{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" aria-label={`${value} sur 5`} aria-pressed={value === state.rating} className={value <= state.rating ? styles.lit : undefined} onClick={() => change({ rating: value })}>★</button>)}</div> : <p className={styles.small}>L’avis s’ouvre quand le paiement est confirmé des deux côtés.</p>}
      {state.rating ? <div className={`${styles.ok} mt-3`} role="status"><strong>Merci. Mission terminée.</strong><button type="button" className={styles.secondary} onClick={() => { change({ ...fresh, published: false }); setTab(0); }}>Publier une autre mission</button></div> : null}
    </div>
  </div> : waiting("Le travail n’est pas encore terminé.", "Suivre la mission", 2);

  return <DemoShell name="BlockTask" color="#1f56d8" active={tab} onChange={setTab} onReset={() => { setState(initial); setTab(0); }} screens={[
    { label: "Publier", title: "Un besoin décrit en une minute", text: "Choisissez la catégorie, décrivez la mission et indiquez votre budget. Les prestataires vérifiés peuvent alors répondre.", content: post },
    { label: "Choisir", title: "Des profils que l’on peut comparer", text: "Note, missions terminées et identité vérifiée : le client retient la candidature qui lui convient.", content: choose },
    { label: "Suivre", title: "Chaque étape est visible", text: "Le client suit l’avancement et reçoit les preuves du travail. Faites avancer la mission.", content: follow },
    { label: "Payer et noter", title: "Le client paie directement le prestataire", text: "BlockTask ne garde pas l’argent. Les deux parties confirment le paiement, puis le client laisse un avis.", content: pay },
  ]} />;
}
