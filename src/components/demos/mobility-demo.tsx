"use client";

import { useState } from "react";
import { Chips, DemoShell } from "./demo-shell";
import { fcfa } from "./format";
import styles from "./demo.module.css";

const fields = ["Informatique", "Gestion", "Santé"] as const;
type Field = (typeof fields)[number];
const budgets = [1_200_000, 1_500_000, 2_000_000];
const programs: { name: string; place: string; field: Field; cost: number }[] = [
  { name: "Licence en informatique", place: "Rabat, Maroc", field: "Informatique", cost: 1_400_000 },
  { name: "Licence en génie logiciel", place: "Tunis, Tunisie", field: "Informatique", cost: 1_900_000 },
  { name: "Licence en réseaux", place: "Dakar, Sénégal", field: "Informatique", cost: 1_100_000 },
  { name: "Licence en gestion", place: "Casablanca, Maroc", field: "Gestion", cost: 1_300_000 },
  { name: "Licence en finance", place: "Dakar, Sénégal", field: "Gestion", cost: 1_700_000 },
  { name: "Sciences infirmières", place: "Tunis, Tunisie", field: "Santé", cost: 1_450_000 },
  { name: "Santé publique", place: "Dakar, Sénégal", field: "Santé", cost: 1_800_000 },
];
const documents = ["Passeport", "Relevés de notes", "Diplôme du bac", "Photo d’identité", "Lettre de motivation"];
const phases = ["Dossier en préparation", "Candidature envoyée", "Admission obtenue", "Visa en cours"];

type Student = { name: string; field: Field; received: string[]; phase: number; program: string };
const initialStudents: Student[] = [
  { name: "Aminata Traoré", field: "Informatique", received: ["Passeport", "Relevés de notes", "Photo d’identité"], phase: 0, program: "" },
  { name: "Moussa Coulibaly", field: "Gestion", received: documents, phase: 2, program: "Licence en gestion" },
  { name: "Kadiatou Sidibé", field: "Santé", received: ["Passeport"], phase: 0, program: "Sciences infirmières" },
];
const isComplete = (student: Student) => student.received.length === documents.length;
const missing = (student: Student) => documents.filter((item) => !student.received.includes(item)).join(", ").toLowerCase();

export function MobilityDemo() {
  const [tab, setTab] = useState(0);
  const [students, setStudents] = useState(initialStudents);
  const [current, setCurrent] = useState(0);
  const [budget, setBudget] = useState(1_500_000);
  const student = students[current];
  // Une fois la candidature envoyée, le projet et les pièces ne changent plus.
  const sent = student.phase > 0;
  const matches = programs.filter((program) => program.field === student.field && program.cost <= budget);
  const update = (index: number, patch: Partial<Student>) => setStudents((list) => list.map((item, position) => position === index ? { ...item, ...patch } : item));
  const openDocuments = (index: number) => { setCurrent(index); setTab(1); };

  const picker = <Chips options={students.map((item) => item.name)} value={student.name} onSelect={(name) => setCurrent(students.findIndex((item) => item.name === name))} />;

  const guidance = <>
    {picker}
    <div className={styles.tiles}>
      <label className={styles.field}>Domaine d’études<select value={student.field} disabled={sent} onChange={(event) => update(current, { field: event.target.value as Field, program: "" })}>{fields.map((name) => <option key={name}>{name}</option>)}</select></label>
      <label className={styles.field}>Budget annuel maximum<select value={budget} onChange={(event) => setBudget(Number(event.target.value))}>{budgets.map((amount) => <option key={amount} value={amount}>{fcfa(amount)}</option>)}</select></label>
    </div>
    {student.program ? <div className={styles.ok} role="status"><strong>Programme retenu pour {student.name} : {student.program}.</strong><button type="button" className={styles.secondary} onClick={() => setTab(sent ? 2 : 1)}>{sent ? "Suivre la candidature" : "Préparer les pièces"}</button></div> : null}
    <div className={styles.box}>{matches.length ? matches.map((program) => <div key={program.name} className={styles.row}><div><h4>{program.name}</h4><span className={styles.small}>{program.place}, {fcfa(program.cost)} par an</span></div>{program.name === student.program ? <span className={styles.tag}>Retenu</span> : sent ? null : <button type="button" className={styles.primary} aria-label={`Retenir : ${program.name}`} onClick={() => update(current, { program: program.name })}>Retenir</button>}</div>) : <p>Aucun programme à ce budget. Augmentez le montant.</p>}</div>
  </>;

  const file = <>
    {picker}
    <fieldset className={styles.box}>
      <legend className="sr-only">Pièces reçues pour {student.name}</legend>
      <h3 role="status">{student.received.length} pièces reçues sur {documents.length}</h3>
      <div className={styles.meter} aria-hidden="true"><i style={{ width: `${(student.received.length / documents.length) * 100}%` }} /></div>
      {documents.map((item) => <label key={item} className={styles.check}><input type="checkbox" checked={student.received.includes(item)} disabled={sent} onChange={(event) => update(current, { received: documents.filter((name) => name === item ? event.target.checked : student.received.includes(name)) })} />{item}</label>)}
    </fieldset>
    {isComplete(student) ? <div className={`${styles.ok} mt-4`} role="status"><strong>Dossier complet.</strong><button type="button" className={styles.secondary} onClick={() => setTab(2)}>Suivre la candidature</button></div> : null}
  </>;

  const applications = <div className={styles.box}>{students.map((item, index) => <div key={item.name} className={styles.row}><div><h4>{item.name}</h4><span className={styles.small}>{item.program || item.field}. {phases[item.phase]}</span></div>
    {item.phase === phases.length - 1 ? <span className={styles.tag}>Dernière étape</span>
      : !isComplete(item) ? <button type="button" className={styles.secondary} aria-label={`Pièces manquantes : ${item.name}`} onClick={() => openDocuments(index)}>Pièces manquantes</button>
      : !item.program ? <button type="button" className={styles.secondary} aria-label={`Choisir un programme : ${item.name}`} onClick={() => { setCurrent(index); setTab(0); }}>Choisir un programme</button>
      : <button type="button" className={styles.primary} aria-label={`Étape suivante : ${item.name}`} onClick={() => update(index, { phase: item.phase + 1 })}>Étape suivante</button>}
  </div>)}</div>;

  const incomplete = students.filter((item) => !isComplete(item));
  const management = <>
    <div className={styles.figures}><div><span className={styles.small}>Étudiants suivis</span> <b>{students.length}</b></div><div><span className={styles.small}>Admissions obtenues</span> <b>{students.filter((item) => item.phase > 1).length}</b></div><div><span className={styles.small}>Dossiers incomplets</span> <b>{incomplete.length}</b></div></div>
    <div className={styles.box}><h3>À relancer</h3>{incomplete.length ? incomplete.map((item) => <div key={item.name} className={styles.row}><div><h4>{item.name}</h4><span className={styles.small}>Manque : {missing(item)}</span></div><button type="button" className={styles.secondary} aria-label={`Ouvrir le dossier : ${item.name}`} onClick={() => openDocuments(students.indexOf(item))}>Ouvrir</button></div>) : <p>Tous les dossiers sont complets.</p>}</div>
  </>;

  return <DemoShell name="Neuralis Mobility" color="#5b3cc4" active={tab} onChange={setTab} onReset={() => { setStudents(initialStudents); setCurrent(0); setBudget(1_500_000); setTab(0); }} screens={[
    { label: "Orientation", title: "Des programmes qui correspondent au projet", text: "Le conseiller indique le domaine et le budget annuel de l’étudiant. La liste se met à jour.", content: guidance },
    { label: "Pièces du dossier", title: "Rien ne manque avant l’envoi", text: "Cochez les pièces reçues. La candidature ne part que lorsque le dossier est complet.", content: file },
    { label: "Candidatures", title: "Chaque dossier a une prochaine étape", text: "Faites avancer un étudiant dont le dossier est complet. Les autres renvoient aux pièces manquantes.", content: applications },
    { label: "Direction", title: "L’agence voit où agir", text: "Les chiffres tiennent compte de ce que vous venez de modifier dans les autres écrans.", content: management },
  ]} />;
}
