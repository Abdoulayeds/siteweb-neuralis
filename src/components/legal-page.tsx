import type { ReactNode } from "react";
import { legalUpdatedAt } from "@/lib/legal";
import styles from "./legal-page.module.css";

/** Mise en page de lecture des pages légales : une colonne, des titres courts. */
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="studio-section">
      <div className={`studio-container ${styles.page}`}>
        <h1 className="studio-heading">{title}</h1>
        <p className="studio-copy mt-5">{intro}</p>
        <div className={styles.body}>{children}</div>
        <p className={styles.date}>Dernière mise à jour : {legalUpdatedAt}.</p>
      </div>
    </section>
  );
}
