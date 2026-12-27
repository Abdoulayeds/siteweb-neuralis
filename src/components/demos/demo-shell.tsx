"use client";

import { useEffect, useId, useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import styles from "./demo.module.css";

export type DemoScreen = { label: string; title: string; text: string; content: ReactNode };

type DemoShellProps = {
  name: string;
  color: string;
  screens: DemoScreen[];
  active: number;
  onChange: (index: number) => void;
  onReset: () => void;
};

/** Même présentation que les écrans de Campus : les boutons à gauche, l'application à droite. */
export function DemoShell({ name, color, screens, active, onChange, onReset }: DemoShellProps) {
  const baseId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const usedPanel = useRef(false);
  const shown = useRef(active);
  const screen = screens[active];

  // Un bouton de l'écran peut disparaître après un clic : le clavier garde alors sa place dans la démonstration.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !usedPanel.current) return;
    usedPanel.current = false;
    if (shown.current !== active) {
      tabRefs.current[active]?.focus({ preventScroll: true });
      if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
    } else if (!document.activeElement || document.activeElement === document.body) {
      panel.focus({ preventScroll: true });
    }
  });
  useEffect(() => { shown.current = active; }, [active]);

  function onKeyDown(event: KeyboardEvent) {
    const last = screens.length - 1;
    const next = active === last ? 0 : active + 1;
    const previous = active === 0 ? last : active - 1;
    const target = { ArrowRight: next, ArrowDown: next, ArrowLeft: previous, ArrowUp: previous, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onChange(target);
    tabRefs.current[target]?.focus();
  }

  return (
    <div className={styles.show} style={{ "--b": color } as CSSProperties}>
      <div>
        <div role="tablist" aria-label={`Écrans de ${name}`} className={styles.tabs} onKeyDown={onKeyDown}>
          {screens.map((item, index) => (
            <button
              key={item.label}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-controls={`${baseId}-panel`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => onChange(index)}
              className={styles.tab}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button type="button" className={styles.reset} onClick={onReset}>Recommencer la démonstration</button>
      </div>
      <div>
        <div ref={panelRef} role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${active}`} tabIndex={-1} className={styles.frame} onClickCapture={() => { usedPanel.current = true; }}>
          <div className={styles.bar} aria-hidden="true">{name}<span>{screen.label}</span></div>
          <div className={styles.screen}>{screen.content}</div>
        </div>
        <p className={styles.caption}><strong>{screen.title}</strong>{screen.text}</p>
        <p className={styles.note}>Démonstration simplifiée. Les noms et les montants sont fictifs.</p>
      </div>
    </div>
  );
}

/** Choix unique sous forme de boutons. */
export function Chips<T extends string | number>({ options, value, onSelect, format = String }: { options: readonly T[]; value: T | null; onSelect: (option: T) => void; format?: (option: T) => string }) {
  return <div className={styles.chips}>{options.map((option) => <button key={option} type="button" className={styles.chip} aria-pressed={option === value} onClick={() => onSelect(option)}>{format(option)}</button>)}</div>;
}
