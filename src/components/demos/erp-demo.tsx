"use client";

import { useState } from "react";
import { Chips, DemoShell } from "./demo-shell";
import { fcfa, plural } from "./format";
import styles from "./demo.module.css";

const LIMIT = 2_000_000;
const PAYMENTS = ["Espèces", "Orange Money", "À crédit"] as const;
const DEPOSITS = [50_000, 100_000, 200_000] as const;
const RECEIVED = 20;

type Article = { name: string; price: number; stock: number; threshold: number };
type State = {
  articles: Article[];
  cart: number[];
  payment: (typeof PAYMENTS)[number];
  online: boolean;
  waiting: { count: number; amount: number };
  last: { amount: number; payment: string; offline: boolean } | null;
  revenue: number;
  sales: number;
  debt: number;
  deposit: (typeof DEPOSITS)[number];
  deposits: { date: string; amount: number }[];
};

const initial: State = {
  articles: [
    { name: "Ciment 50 kg", price: 4_200, stock: 317, threshold: 50 },
    { name: "Fer à béton 12 mm", price: 5_800, stock: 162, threshold: 40 },
    { name: "Tube PVC 63 mm", price: 8_500, stock: 16, threshold: 15 },
    { name: "Brouette 100 L", price: 28_500, stock: 2, threshold: 5 },
  ],
  cart: [0, 0, 0, 0],
  payment: "Espèces",
  online: true,
  waiting: { count: 0, amount: 0 },
  last: null,
  revenue: 186_500,
  sales: 9,
  debt: 798_500,
  deposit: 100_000,
  deposits: [{ date: "12 déc.", amount: 150_000 }],
};

export function ErpDemo() {
  const [tab, setTab] = useState(0);
  const [state, setState] = useState(initial);
  const { articles, cart, payment, online, waiting, last, debt } = state;
  const total = articles.reduce((sum, article, index) => sum + article.price * cart[index], 0);
  const low = articles.filter((article) => article.stock < article.threshold);
  const overLimit = payment === "À crédit" && debt + total > LIMIT;
  const change = (patch: Partial<State>) => setState((current) => ({ ...current, ...patch }));

  const setQuantity = (index: number, step: number) => change({ last: null, cart: cart.map((quantity, position) => position === index ? Math.min(articles[index].stock, Math.max(0, quantity + step)) : quantity) });

  function sell() {
    change({
      articles: articles.map((article, index) => ({ ...article, stock: article.stock - cart[index] })),
      cart: cart.map(() => 0),
      last: { amount: total, payment, offline: !online },
      debt: payment === "À crédit" ? debt + total : debt,
      ...(online
        ? { revenue: state.revenue + total, sales: state.sales + 1 }
        : { waiting: { count: waiting.count + 1, amount: waiting.amount + total } }),
    });
  }

  function toggleNetwork() {
    if (online) change({ online: false, last: null });
    else change({ online: true, last: null, revenue: state.revenue + waiting.amount, sales: state.sales + waiting.count, waiting: initial.waiting });
  }

  function recordDeposit() {
    const amount = Math.min(state.deposit, debt);
    change({ debt: debt - amount, deposits: [{ date: "Aujourd’hui", amount }, ...state.deposits] });
  }

  const counter = <>
    {online ? null : <div className={styles.warn}><strong>Mode hors ligne.</strong> {waiting.count ? `${plural(waiting.count, "vente")} à envoyer.` : "Vous pouvez continuer à vendre."}<button type="button" className={styles.secondary} onClick={toggleNetwork}>Rétablir le réseau</button></div>}
    {last ? <div className={styles.ok} role="status"><strong>Vente enregistrée : {fcfa(last.amount)}, {last.payment.toLowerCase()}.</strong> {last.offline ? "Elle partira au retour du réseau." : "Le reçu peut partir sur WhatsApp ou s’imprimer."} Le stock a baissé.<button type="button" className={styles.secondary} onClick={() => setTab(1)}>Voir le stock</button></div> : null}
    <div className={styles.split}>
      <div>
        <h3>Articles</h3>
        <div className={styles.tiles}>{articles.map((article, index) => <button key={article.name} type="button" className={styles.tile} disabled={cart[index] >= article.stock} onClick={() => setQuantity(index, 1)}><strong>{article.name}</strong><span className={styles.price}>{fcfa(article.price)}</span><span className={styles.small}>{article.stock - cart[index]} en stock</span></button>)}</div>
        {online ? <button type="button" className={`${styles.secondary} ${styles.wide}`} onClick={toggleNetwork}>Couper le réseau</button> : null}
      </div>
      <div className={styles.box}>
        <h3>Panier</h3>
        {total ? articles.map((article, index) => cart[index] ? <div key={article.name} className={styles.row}><div><h4>{article.name}</h4><span className={styles.small}>{fcfa(article.price * cart[index])}</span></div><div className={styles.quantity}><button type="button" aria-label={`Retirer : ${article.name}`} onClick={() => setQuantity(index, -1)}>−</button><b>{cart[index]}</b><button type="button" aria-label={`Ajouter : ${article.name}`} disabled={cart[index] >= article.stock} onClick={() => setQuantity(index, 1)}>+</button></div></div> : null) : <p className={styles.small}>Touchez un article pour l’ajouter.</p>}
        <div className={styles.total}><span>Net à payer</span><b>{fcfa(total)}</b></div>
        <Chips options={PAYMENTS} value={payment} onSelect={(value) => change({ payment: value })} />
        {payment === "À crédit" ? <p className={styles.small}>Client : Entreprise BTP Sahel</p> : null}
        {overLimit ? <p className={styles.error} role="alert">Le plafond de crédit du client serait dépassé.</p> : null}
        <button type="button" className={`${styles.primary} ${styles.wide}`} disabled={!total || overLimit} onClick={sell}>Encaisser la vente</button>
      </div>
    </div>
  </>;

  const stock = <>
    <h3>État du stock</h3>
    <div role="status">{low.length ? <p className={styles.warn}><strong>{plural(low.length, "article")} sous le seuil d’alerte</strong></p> : <p className={styles.ok}>Aucun article sous le seuil.</p>}</div>
    <div className={styles.box}>{articles.map((article, index) => <div key={article.name} className={styles.row}><div><h4>{article.name}</h4><span className={styles.small}>{article.stock} en stock, seuil {article.threshold}</span></div>{article.stock < article.threshold ? <button type="button" className={styles.primary} aria-label={`Recevoir ${RECEIVED} : ${article.name}`} onClick={() => change({ last: null, articles: articles.map((item, position) => position === index ? { ...item, stock: item.stock + RECEIVED } : item) })}>Recevoir {RECEIVED}</button> : <span className={styles.tag}>En stock</span>}</div>)}</div>
  </>;

  const credit = <>
    <h3>Entreprise BTP Sahel</h3>
    <div className={styles.figures} role="status"><div><span className={styles.small}>Solde dû</span> <b>{fcfa(debt)}</b></div><div><span className={styles.small}>Plafond</span> <b>{fcfa(LIMIT)}</b></div><div><span className={styles.small}>Crédit disponible</span> <b>{fcfa(LIMIT - debt)}</b></div></div>
    <div className={styles.split}>
      <div className={styles.box}><h3>Nouveau versement</h3><Chips options={DEPOSITS} value={state.deposit} format={fcfa} onSelect={(value) => change({ deposit: value })} /><button type="button" className={`${styles.primary} ${styles.wide}`} disabled={!debt} onClick={recordDeposit}>Enregistrer le versement</button></div>
      <div className={styles.box}><h3>Derniers versements</h3>{state.deposits.slice(0, 4).map((deposit, index) => <div key={state.deposits.length - index} className={styles.row}><span>{deposit.date}</span><b>{fcfa(deposit.amount)}</b></div>)}</div>
    </div>
  </>;

  const dashboard = <>
    <h3>Aujourd’hui</h3>
    <div className={styles.figures}><div><span className={styles.small}>Chiffre d’affaires</span> <b>{fcfa(state.revenue)}</b></div><div><span className={styles.small}>Ventes</span> <b>{state.sales}</b></div><div><span className={styles.small}>Créances en cours</span> <b>{fcfa(debt)}</b></div></div>
    <div className={styles.box}><h3>Stock en alerte</h3>{low.length ? low.map((article) => <div key={article.name} className={styles.row}><span>{article.name}</span><span className={`${styles.tag} ${styles.tagAlert}`}>{article.stock} sur {article.threshold}</span></div>) : <p>Tout est au-dessus du seuil.</p>}</div>
    {waiting.count ? <p className={`${styles.small} mt-3`}>Hors ligne, pas encore compté : {plural(waiting.count, "vente")}.</p> : null}
  </>;

  return <DemoShell name="Neuralis ERP" color="#0a6c4b" active={tab} onChange={setTab} onReset={() => { setState(initial); setTab(0); }} screens={[
    { label: "Comptoir", title: "Une vente en quelques gestes", text: "Touchez les articles, choisissez le paiement, encaissez. Coupez aussi le réseau : la vente est gardée, puis envoyée.", content: counter },
    { label: "Stock", title: "Le stock baisse à chaque vente", text: "Les articles sous le seuil sont signalés. Enregistrez une réception pour les remettre à niveau.", content: stock },
    { label: "Crédit client", title: "Fini le cahier de crédit", text: "Chaque client a un plafond et un solde. Enregistrez un versement : le crédit disponible remonte.", content: credit },
    { label: "Pilotage", title: "La journée en un coup d’œil", text: "Le gérant suit sa boutique à distance. Les ventes et les versements que vous venez de faire sont pris en compte.", content: dashboard },
  ]} />;
}
