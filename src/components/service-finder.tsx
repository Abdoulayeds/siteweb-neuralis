"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";
import { searchSite } from "@/lib/site-search";
import styles from "./service-finder.module.css";

const EXAMPLES = ["application mobile", "site web", "agent IA", "formation en data", "logiciel pour université", "tableau de bord"];
const TYPE_DELAY = 70;
const HOLD_DELAY = 1900;
const RESULT_COUNT = 4;

/** Écrit puis efface des exemples de recherche tant que le visiteur n'a pas pris la main. */
function useTypedExample(active: boolean) {
  const [text, setText] = useState(EXAMPLES[0]);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let example = 0;
    let length = EXAMPLES[0].length;
    let erasing = true;
    let timer = 0;
    const step = () => {
      length += erasing ? -1 : 1;
      if (erasing && length <= 0) {
        erasing = false;
        example = (example + 1) % EXAMPLES.length;
      }
      setText(EXAMPLES[example].slice(0, Math.max(length, 0)));
      const complete = !erasing && length >= EXAMPLES[example].length;
      if (complete) erasing = true;
      timer = window.setTimeout(step, complete ? HOLD_DELAY : erasing ? TYPE_DELAY / 2 : TYPE_DELAY);
    };
    timer = window.setTimeout(step, HOLD_DELAY);
    return () => window.clearTimeout(timer);
  }, [active]);

  return text;
}

export function ServiceFinder() {
  const router = useRouter();
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const example = useTypedExample(!focused && query === "");
  const results = searchSite(query, undefined, RESULT_COUNT);

  function submit(event: FormEvent) {
    event.preventDefault();
    router.push(results[0]?.href ?? "/contact");
  }

  return (
    <div className={styles.finder}>
      <form role="search" onSubmit={submit} className={styles.form}>
        <label htmlFor={inputId} className={styles.label}>Que recherchez-vous ?</label>
        <div className={styles.field}>
          <Search aria-hidden className={styles.icon} />
          <input
            id={inputId}
            type="search"
            value={query}
            autoComplete="off"
            enterKeyHint="search"
            placeholder={focused ? "Décrivez votre besoin en quelques mots" : example}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <button type="submit">Trouver</button>
        </div>
      </form>
      <p className="sr-only" role="status">{query ? `${results.length} résultat${results.length > 1 ? "s" : ""}` : ""}</p>
      {results.length > 0 ? (
        <ul className={styles.results}>
          {results.map((entry) => (
            <li key={entry.href}>
              <Link href={entry.href} className={styles.result}>
                <span className={styles.resultTitle}>{entry.title}<ArrowRight aria-hidden /></span>
                <span className={styles.hint}>{entry.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>Aucune page ne correspond encore à cette recherche. <Link href="/contact">Expliquez-nous votre besoin</Link>, nous vous répondrons directement.</p>
      )}
    </div>
  );
}
