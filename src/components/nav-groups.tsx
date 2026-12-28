import Link from "next/link";
import type { NavMenu } from "@/lib/navigation";
import styles from "./header.module.css";

/** Framed groups of links, shared by the desktop panels and the mobile menu. */
export function NavGroups({ menu, currentPath, onNavigate }: { menu: NavMenu; currentPath: string; onNavigate: () => void }) {
  const current = (href: string) => (href === currentPath ? "page" : undefined);

  return (
    <div className={styles.groups} data-columns={menu.groups.length}>
      {menu.groups.map((group) => (
        <section key={group.label} className={styles.group} aria-label={group.label}>
          <p className={styles.groupLabel} aria-hidden="true">{group.label}</p>
          <ul className={styles.entries} data-count={group.entries.length}>
            {group.entries.map((entry) => (
              <li key={entry.label}>
                {entry.href ? (
                  <Link href={entry.href} aria-current={current(entry.href)} onClick={onNavigate} className={styles.entry}>{entry.label}</Link>
                ) : (
                  <span className={styles.entry}>{entry.label}</span>
                )}
                {entry.note && <p className={styles.note}>{entry.note}</p>}
                {entry.links && (
                  <ul className={styles.leaves}>
                    {entry.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} aria-current={current(link.href)} onClick={onNavigate} className={styles.leaf}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
