"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { campusScreens } from "@/lib/campus";
import styles from "./campus-showcase.module.css";

const SCREEN_DURATION = 6000;

/** Présente les vrais écrans de NEURALIS Campus. Le défilement s'arrête dès que le visiteur choisit. */
export function CampusShowcase() {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const running = playing && visible && !held;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting && !started && !reduced) {
        started = true;
        setPlaying(true);
      }
    }, { threshold: 0.35 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % campusScreens.length), SCREEN_DURATION);
    return () => window.clearTimeout(timer);
  }, [running, active]);

  function choose(index: number, focus = false) {
    setPlaying(false);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    const last = campusScreens.length - 1;
    const target = { ArrowRight: active === last ? 0 : active + 1, ArrowDown: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    choose(target, true);
  }

  return (
    <div ref={rootRef} className={styles.showcase} data-running={running} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div className={styles.side}>
        <div role="tablist" aria-label="Écrans de NEURALIS Campus" className={styles.tabs} onKeyDown={onKeyDown}>
          {campusScreens.map((screen, index) => (
            <button
              key={screen.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${screen.id}`}
              aria-controls={`${baseId}-panel-${screen.id}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => choose(index)}
              className={styles.tab}
            >
              <span className={styles.tabLabel}>{screen.label}</span>
              <span className={styles.progress} aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className={styles.toggle} onClick={() => setPlaying((value) => !value)}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          {playing ? "Arrêter le défilement" : "Faire défiler les écrans"}
        </button>
      </div>
      <div className={styles.stage}>
        {campusScreens.map((screen, index) => (
          <div
            key={screen.id}
            role="tabpanel"
            id={`${baseId}-panel-${screen.id}`}
            aria-labelledby={`${baseId}-tab-${screen.id}`}
            hidden={index !== active}
            className={styles.panel}
          >
            <div className={styles.browser}>
              <div className={styles.browserBar} aria-hidden="true"><i /><i /><i /><span>votre-universite.campus.neuralis-mali.com</span></div>
              <Image src={screen.image} alt={screen.alt} width={1600} height={1000} />
            </div>
            <p className={styles.caption}><strong>{screen.title}</strong>{screen.text}</p>
          </div>
        ))}
        <div className={styles.phone}>
          <Image src="/images/campus/etudiant.webp" alt="Espace étudiant de NEURALIS Campus sur téléphone : emploi du temps, résultats, paiements et cours" width={600} height={1298} />
        </div>
      </div>
      <p className={styles.note}>Écrans réels du logiciel. Les noms et les montants sont fictifs.</p>
    </div>
  );
}
