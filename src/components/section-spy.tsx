"use client";

import { useEffect } from "react";

/** Indique dans une navigation de page la section actuellement lue. */
export function SectionSpy({ navId, ids }: { navId: string; ids: string[] }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const link = nav.querySelector(`a[href="#${entry.target.id}"]`);
        if (entry.isIntersecting) link?.setAttribute("aria-current", "true");
        else link?.removeAttribute("aria-current");
      }
    }, { rootMargin: "-45% 0px -54% 0px" });
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [navId, ids]);
  return null;
}
