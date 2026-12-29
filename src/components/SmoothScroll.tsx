"use client";

import "lenis/dist/lenis.css";
import { useEffect } from "react";

const WANTED = "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Smooth scrolling for people using a mouse. Everyone else gets the browser's own, and never downloads it. */
export function SmoothScroll() {
  useEffect(() => {
    const query = matchMedia(WANTED);
    let stop: (() => void) | undefined;
    let current = 0;

    const update = async () => {
      const turn = ++current;
      stop?.();
      stop = undefined;
      if (!query.matches) return;
      const { default: Lenis } = await import("lenis");
      // The setting may have changed, or the page closed, while this loaded.
      if (turn !== current) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      stop = () => lenis.destroy();
    };

    void update();
    query.addEventListener("change", update);
    return () => {
      current++;
      query.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return null;
}
