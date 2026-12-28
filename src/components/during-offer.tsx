"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { offerIsOpen } from "@/lib/pricing";

const subscribe = () => () => {};

/**
 * Le site est fait de pages fixes : la date est donc relue dans le navigateur.
 * L’offre disparaît à son échéance, même sans nouvelle mise en ligne.
 */
export function DuringOffer({ openAtBuild, otherwise = null, children }: { openAtBuild: boolean; otherwise?: ReactNode; children: ReactNode }) {
  const open = useSyncExternalStore(subscribe, () => offerIsOpen(), () => openAtBuild);
  return open ? children : otherwise;
}
