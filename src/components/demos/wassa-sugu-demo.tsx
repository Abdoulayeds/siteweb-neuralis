"use client";

import { ShoppingBag, Smartphone, Sofa, Wheat, type LucideIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Chips, DemoShell } from "./demo-shell";
import { amountOf, fcfa, plural } from "./format";
import styles from "./demo.module.css";

const icons: Record<string, LucideIcon> = { Mode: ShoppingBag, "Téléphones": Smartphone, Maison: Sofa, Alimentation: Wheat };
const categories = Object.keys(icons);
const shops: Record<string, string> = { "Tech Avenue": "Grand marché", "Belle Allure": "Hippodrome", "Maison Kéita": "Médina Coura", "Sneakers City": "Badalabougou" };
const ALL = "Tout";
const EVERYWHERE = "Tous les quartiers";
const SELLER = "Maison Kéita";

type Product = { id: number; name: string; category: string; shop: string; price: number; old?: number };

const initial = {
  products: [
    { id: 1, name: "Smartphone 128 Go", category: "Téléphones", shop: "Tech Avenue", price: 65_250, old: 72_500 },
    { id: 2, name: "Sac cuir femme", category: "Mode", shop: "Belle Allure", price: 22_750, old: 35_000 },
    { id: 3, name: "Canapé 3 places", category: "Maison", shop: SELLER, price: 76_000, old: 95_000 },
    { id: 4, name: "Chargeur rapide 33 W", category: "Téléphones", shop: "Tech Avenue", price: 4_875, old: 6_500 },
    { id: 5, name: "Baskets cuir blanc", category: "Mode", shop: "Sneakers City", price: 19_250, old: 27_500 },
    { id: 6, name: "Riz parfumé 25 kg", category: "Alimentation", shop: SELLER, price: 19_950, old: 21_000 },
  ] as Product[],
  category: ALL,
  area: EVERYWHERE,
  selected: 1,
  shop: "Tech Avenue",
  sent: false,
  form: { name: "Ventilateur sur pied", price: "18 500", category: "Maison" },
  published: "",
  error: "",
};

function Picture({ category }: { category: string }) {
  const Icon = icons[category];
  return <span className={styles.picture}><Icon aria-hidden /></span>;
}

function Price({ product }: { product: Product }) {
  return <><span className={styles.price}>{fcfa(product.price)}</span>{product.old ? <span className={styles.old}><span className="sr-only">Ancien prix : </span>{fcfa(product.old)}</span> : null}</>;
}

export function WassaSuguDemo() {
  const [tab, setTab] = useState(0);
  const [state, setState] = useState(initial);
  const { products, category, area, shop, form } = state;
  const change = (patch: Partial<typeof initial>) => setState((current) => ({ ...current, ...patch }));
  const selected = products.find((product) => product.id === state.selected)!;
  const found = products.filter((product) => (category === ALL || product.category === category) && (area === EVERYWHERE || shops[product.shop] === area));
  const inShop = products.filter((product) => product.shop === shop);

  const list = (items: Product[]) => <div className={styles.products}>{items.map((product) => <button key={product.id} type="button" className={styles.tile} onClick={() => { change({ selected: product.id, sent: false }); setTab(1); }}><Picture category={product.category} /><strong>{product.name}</strong><Price product={product} /><span className={styles.small}>{product.shop}, {shops[product.shop]}</span></button>)}</div>;

  function publish(event: FormEvent) {
    event.preventDefault();
    const name = form.name.trim();
    const price = amountOf(form.price);
    if (!name || !price) { change({ error: "Indiquez un nom et un prix.", published: "" }); return; }
    change({ products: [{ id: products.length + 1, name, category: form.category, shop: SELLER, price }, ...products], category: ALL, area: EVERYWHERE, published: name, error: "" });
  }

  const search = <>
    <Chips options={[ALL, ...categories]} value={category} onSelect={(value) => change({ category: value })} />
    <label className={styles.field}>Quartier<select value={area} onChange={(event) => change({ area: event.target.value })}>{[EVERYWHERE, ...Object.values(shops)].map((name) => <option key={name}>{name}</option>)}</select></label>
    <p className={`${styles.small} mb-3`} role="status">{plural(found.length, "produit")}</p>
    {found.length ? list(found) : <p className={styles.box}>Aucun produit ici. Choisissez un autre quartier ou une autre catégorie.</p>}
  </>;

  const contact = <div className={styles.split}>
    <div className={styles.box}><Picture category={selected.category} /><h3 className="!mb-0">{selected.name}</h3><p className="grid"><Price product={selected} /></p><div className={styles.row}><div><h4>{selected.shop}</h4><span className={styles.small}>{shops[selected.shop]}</span></div><span className={styles.tag}>Vérifiée</span></div></div>
    <div>
      <h3>Message WhatsApp</h3>
      <p className={styles.message}>Bonjour, je souhaite acheter «&nbsp;{selected.name}&nbsp;» à {fcfa(selected.price)}, vu sur Wassa Sugu. Est-il disponible&nbsp;?</p>
      {state.sent ? <p className={`${styles.ok} mt-4`} role="status"><strong>Dans l’application, WhatsApp s’ouvre ici</strong> avec ce message. Rien n’a été envoyé.</p> : <button type="button" className={`${styles.primary} ${styles.wide}`} onClick={() => change({ sent: true })}>Envoyer sur WhatsApp</button>}
      <button type="button" className={`${styles.secondary} ${styles.wide}`} onClick={() => { change({ shop: selected.shop }); setTab(2); }}>Voir la boutique</button>
    </div>
  </div>;

  const store = <div className={styles.stack}>
    <Chips options={Object.keys(shops)} value={shop} onSelect={(value) => change({ shop: value })} />
    <div className={styles.box}><div className={styles.row}><div><h3 className="!mb-0">{shop}</h3><span className={styles.small}>{shops[shop]}, {plural(inShop.length, "produit")} en ligne</span></div><span className={styles.tag}>Boutique vérifiée</span></div></div>
    {list(inShop)}
  </div>;

  const sell = <>
    {state.published ? <div className={styles.ok} role="status"><strong>«&nbsp;{state.published}&nbsp;» est en ligne.</strong><button type="button" className={styles.secondary} onClick={() => setTab(0)}>Voir dans la recherche</button></div> : null}
    <form className={`${styles.box} ${styles.narrow}`} onSubmit={publish} noValidate>
      <h3>Nouveau produit de {SELLER}</h3>
      <label className={styles.field}>Nom<input value={form.name} maxLength={40} autoComplete="off" onChange={(event) => change({ form: { ...form, name: event.target.value } })} /></label>
      <label className={styles.field}>Prix en FCFA<input value={form.price} inputMode="numeric" maxLength={12} autoComplete="off" onChange={(event) => change({ form: { ...form, price: event.target.value } })} /></label>
      <label className={styles.field}>Catégorie<select value={form.category} onChange={(event) => change({ form: { ...form, category: event.target.value } })}>{categories.map((name) => <option key={name}>{name}</option>)}</select></label>
      {state.error ? <p className={styles.error} role="alert">{state.error}</p> : null}
      <button type="submit" className={`${styles.primary} ${styles.wide}`}>Publier le produit</button>
    </form>
  </>;

  return <DemoShell name="Wassa Sugu" color="#0f6b35" active={tab} onChange={setTab} onReset={() => { setState(initial); setTab(0); }} screens={[
    { label: "Rechercher", title: "Un produit près de chez vous", text: "Filtrez par catégorie et par quartier, puis touchez un produit pour écrire à la boutique.", content: search },
    { label: "Écrire à la boutique", title: "Le contact est direct", text: "Le message est déjà rédigé avec le produit et son prix. L’acheteur voit l’article sur place avant de payer.", content: contact },
    { label: "Boutique vérifiée", title: "Savoir à qui l’on achète", text: "Chaque boutique a sa page : quartier, vérification et produits en ligne.", content: store },
    { label: "Vendre", title: "Publier un produit sans créer de site", text: "Remplissez la fiche et publiez : le produit apparaît aussitôt dans la recherche de la démonstration.", content: sell },
  ]} />;
}
