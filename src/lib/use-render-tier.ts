"use client";

import { useSyncExternalStore } from "react";
import { pickTier, type RenderTier } from "./render-tier";

const QUERIES = {
  reducedMotion: "(prefers-reduced-motion: reduce)",
  finePointer: "(hover: hover) and (pointer: fine)",
  wideViewport: "(min-width: 1024px)",
} as const;

/** These draw on the CPU, far too slowly for a full-screen shader. */
const SOFTWARE_RENDERERS = /swiftshader|llvmpipe|basic render/i;

const listeners = new Set<() => void>();
let webgl2: boolean | undefined;

function detectWebgl2(): boolean {
  if (webgl2 === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl?.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    webgl2 = gl !== null && !SOFTWARE_RENDERERS.test(renderer);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl2;
}

function saveData(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return connection?.saveData ?? false;
}

function getSnapshot(): RenderTier {
  const reducedMotion = matchMedia(QUERIES.reducedMotion).matches;
  const finePointer = matchMedia(QUERIES.finePointer).matches;
  const wideViewport = matchMedia(QUERIES.wideViewport).matches;
  return pickTier({
    reducedMotion,
    finePointer,
    wideViewport,
    saveData: saveData(),
    // Creating a context is not free, so skip it when the answer can't matter.
    webgl2: !reducedMotion && finePointer && wideViewport && detectWebgl2(),
  });
}

function subscribe(onChange: () => void): () => void {
  const queries = Object.values(QUERIES).map((query) => matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", onChange));
  listeners.add(onChange);
  return () => {
    queries.forEach((query) => query.removeEventListener("change", onChange));
    listeners.delete(onChange);
  };
}

/** Drop to the still image for the rest of the visit: context loss, shader failure or slow frames. */
export function abandonWebgl(): void {
  webgl2 = false;
  listeners.forEach((notify) => notify());
}

export function useRenderTier(): RenderTier {
  return useSyncExternalStore(subscribe, getSnapshot, () => "static");
}
