"use client";

import { useSyncExternalStore } from "react";

/**
 * The open case study lives in the address bar (#calvin-ratings), so one can be
 * linked to directly and there is no second copy of the state to keep in step.
 */
const listeners = new Set<() => void>();

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export function useIsStudyOpen(slug: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash === `#${slug}`,
    () => false,
  );
}

export function setOpenStudy(slug: string | null): void {
  const { pathname, search } = window.location;
  // Replace, not push: browsing case studies shouldn't fill up the Back button.
  window.history.replaceState(window.history.state, "", slug ? `#${slug}` : `${pathname}${search}`);
  listeners.forEach((notify) => notify());
}
