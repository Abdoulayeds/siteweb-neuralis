"use client";

import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "./logo";
import styles from "./header.module.css";
import { NavGroups } from "./nav-groups";
import { menuForPath, navBar, navMenus } from "@/lib/navigation";

/** Horizontal inset (px) of the active underline inside its nav link. */
const INDICATOR_INSET = 12;
/** Base width (px) of the indicator element, scaled with scaleX. Keep in sync with header.module.css. */
const INDICATOR_BASE = 100;

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const menuId = useId();
  // Desktop panel. Tied to the page it was opened on, so a navigation always closes it.
  const [panel, setPanel] = useState<{ id: string; path: string } | null>(null);
  const openPanel = panel?.path === pathname ? panel.id : null;
  // Mobile accordion: undefined = not touched yet, so the current section shows first.
  const [section, setSection] = useState<string | null | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileTabsRef = useRef<HTMLElement>(null);
  const currentPath = pathname.replace(/\/$/, "") || "/";
  const activeMenu = menuForPath(currentPath)?.id ?? navBar.find((item) => item.href === currentPath)?.id;
  const openSection = section === undefined ? activeMenu ?? null : section;

  // Denser glass once the page scrolls. Written to a data attribute: no re-render, no layout change.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      header.dataset.scrolled = window.scrollY > 8 ? "true" : "false";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Slide the glowing node/underline under the active desktop menu (transform only).
  useEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav) return;
    let cancelled = false;
    const place = () => {
      if (cancelled) return;
      const active = nav.querySelector<HTMLElement>('[data-active="true"]');
      if (!active || active.offsetWidth === 0) {
        nav.dataset.indicator = "off";
        return;
      }
      const width = Math.max(active.offsetWidth - INDICATOR_INSET * 2, 0);
      nav.style.setProperty("--ind-x", `${active.offsetLeft + INDICATOR_INSET}px`);
      nav.style.setProperty("--ind-scale", String(width / INDICATOR_BASE));
      nav.style.setProperty("--ind-center", `${active.offsetLeft + active.offsetWidth / 2}px`);
      nav.dataset.indicator = "on";
    };
    place();
    // Enable transitions only after the first placement so the indicator never slides in from 0.
    const frame = requestAnimationFrame(() => {
      if (!cancelled) nav.dataset.ready = "true";
    });
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    document.fonts?.ready.then(place).catch(() => undefined);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [currentPath]);

  useEffect(() => {
    const tabs = mobileTabsRef.current;
    const active = tabs?.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
    if (!tabs || !active) return;
    tabs.scrollTo({ left: active.offsetLeft - tabs.clientWidth / 2 + active.offsetWidth / 2, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    if (!openPanel) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setPanel(null);
      document.getElementById(`${menuId}-${openPanel}-button`)?.focus({ preventScroll: true });
    };
    const handleOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    const mobile = window.matchMedia("(max-width: 1279.98px)");
    const handleMobile = () => setPanel(null);
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutside);
    mobile.addEventListener("change", handleMobile);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutside);
      mobile.removeEventListener("change", handleMobile);
    };
  }, [openPanel, menuId]);

  function closePanel(id: string) {
    setPanel(null);
    document.getElementById(`${menuId}-${id}-button`)?.focus({ preventScroll: true });
  }

  function closeAll() {
    setPanel(null);
    setOpenForPath(null);
    setSection(undefined);
  }

  function closeMenu() {
    setOpenForPath(null);
    toggleRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    mobileNavRef.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenForPath(null);
        toggleRef.current?.focus({ preventScroll: true });
      }
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      const focusInMenu = mobileNavRef.current?.contains(document.activeElement);
      setOpenForPath(null);
      if (focusInMenu) {
        desktopNavRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", handleDesktop);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", handleDesktop);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      onBlur={(event) => {
        // No relatedTarget: the click landed on plain text or the window lost focus.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeAll();
      }}
    >
      <div className={`studio-container ${styles.bar}`}>
        <div className={styles.brand}><Logo /></div>
        <nav ref={desktopNavRef} className={`hidden xl:flex ${styles.nav}`} aria-label="Navigation principale">
          {navBar.map((menu) => !("groups" in menu) ? (
            <Link key={menu.id} href={menu.href} onClick={closeAll} className={styles.link} data-active={activeMenu === menu.id} aria-current={activeMenu === menu.id ? "page" : undefined}>{menu.label}</Link>
          ) : (
            <button
              key={menu.id}
              id={`${menuId}-${menu.id}-button`}
              type="button"
              className={styles.link}
              data-active={activeMenu === menu.id}
              aria-expanded={openPanel === menu.id}
              aria-controls={`${menuId}-${menu.id}`}
              onClick={() => setPanel(openPanel === menu.id ? null : { id: menu.id, path: pathname })}
            >
              {menu.label}
              <ChevronDown className={styles.chevron} aria-hidden="true" />
            </button>
          ))}
          <span className={styles.indicator} aria-hidden="true" />
          <span className={styles.node} aria-hidden="true" />
        </nav>
        <div className={styles.actions}>
          <Link
            href="/contact"
            onClick={closeAll}
            className={`hidden sm:inline-flex ${styles.cta}`}
          >
            Parler à un expert
            <ArrowUpRight className={styles.ctaIcon} aria-hidden="true" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={`inline-flex xl:hidden ${styles.toggle}`}
            onClick={() => open ? closeMenu() : setOpenForPath(pathname)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls={menuId}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav ref={mobileTabsRef} aria-label="Accès rapides mobile" className={`mobile-page-tabs xl:hidden ${styles.tabs}`}>
        {navBar.map(menu => <Link key={menu.id} href={menu.href} aria-current={activeMenu === menu.id ? "page" : undefined} onClick={closeAll}>{menu.label}</Link>)}
      </nav>
      <span className={styles.signal} aria-hidden="true" />
      {navMenus.map((menu) => (
        <div key={menu.id} id={`${menuId}-${menu.id}`} hidden={openPanel !== menu.id} className={styles.mega} role="group" aria-label={menu.label}>
          <div className={`studio-container ${styles.megaInner}`}>
            <div className={styles.megaHead}>
              <Link href={menu.href} onClick={closeAll} className={styles.megaTitle}>
                {menu.overviewLabel}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <span className={styles.megaRule} aria-hidden="true" />
              <button type="button" className={styles.megaClose} onClick={() => closePanel(menu.id)}>
                Fermer
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <NavGroups menu={menu} currentPath={currentPath} onNavigate={closeAll} />
          </div>
        </div>
      ))}
      <div id={menuId} hidden={!open} className={`xl:hidden ${styles.panel}`}>
        <nav ref={mobileNavRef} className="studio-container grid gap-1 py-5" aria-label="Navigation mobile">
          {navBar.map((menu) => !("groups" in menu) ? (
            <div key={menu.id} className={styles.section}>
              <Link href={menu.href} onClick={closeAll} className={styles.panelLink} data-active={activeMenu === menu.id} aria-current={activeMenu === menu.id ? "page" : undefined}>{menu.label}</Link>
            </div>
          ) : (
            <div key={menu.id} className={styles.section}>
              <button
                type="button"
                className={styles.panelLink}
                data-active={activeMenu === menu.id}
                aria-expanded={openSection === menu.id}
                aria-controls={`${menuId}-m-${menu.id}`}
                onClick={() => setSection(openSection === menu.id ? null : menu.id)}
              >
                {menu.label}
                <ChevronDown className={styles.chevron} aria-hidden="true" />
              </button>
              <div id={`${menuId}-m-${menu.id}`} hidden={openSection !== menu.id} className={styles.sectionBody}>
                <Link href={menu.href} onClick={closeAll} className={styles.sectionOverview}>
                  {menu.overviewLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <NavGroups menu={menu} currentPath={currentPath} onNavigate={closeAll} />
              </div>
            </div>
          ))}
          <Link
            href="/contact"
            onClick={closeAll}
            className={styles.panelCta}
          >
            Parler à un expert
            <ArrowUpRight className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
