"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "@/lib/projects";
import { ButtonLink } from "./button-link";
import tabStyles from "./demos/demo.module.css";
import styles from "./project-showcase.module.css";

/** Accueil : un bouton par projet, comme sur la page Campus. */
export function ProjectShowcase() {
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  function onKeyDown(event: KeyboardEvent) {
    const last = projects.length - 1;
    const next = active === last ? 0 : active + 1;
    const previous = active === 0 ? last : active - 1;
    const target = { ArrowRight: next, ArrowDown: next, ArrowLeft: previous, ArrowUp: previous, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    tabRefs.current[target]?.focus();
  }

  return (
    <div className={tabStyles.show}>
      <div role="tablist" aria-label="Nos réalisations" className={`${tabStyles.tabs} ${styles.tabs}`} onKeyDown={onKeyDown}>
        {projects.map((project, index) => (
          <button key={project.id} ref={(element) => { tabRefs.current[index] = element; }} type="button" role="tab" id={`${baseId}-tab-${project.id}`} aria-controls={`${baseId}-panel-${project.id}`} aria-selected={index === active} tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} className={tabStyles.tab}>{project.name}</button>
        ))}
      </div>
      <div>
        {projects.map((project, index) => (
          <div key={project.id} role="tabpanel" id={`${baseId}-panel-${project.id}`} aria-labelledby={`${baseId}-tab-${project.id}`} hidden={index !== active} className={styles.panel}>
            <Image src={project.image} alt={project.alt} width={720} height={480} sizes="(max-width: 767px) 92vw, 560px" />
            <div>
              <span className={`project-state ${project.live ? "project-state-live" : ""}`}>{project.state}</span>
              <p>{project.pitch}</p>
              <ButtonLink href={project.path}>{project.detail ? "Essayer" : "Découvrir"} {project.name}</ButtonLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
