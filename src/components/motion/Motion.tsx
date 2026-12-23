"use client";

import dynamic from "next/dynamic";
import { useRenderTier } from "@/lib/use-render-tier";

const MotionLayer = dynamic(() => import("./MotionLayer"), { ssr: false });

/**
 * GSAP and Lenis load only for visitors who will see them. Render this beside the
 * sections it animates: from the layout, it could change them before they hydrate.
 */
export function Motion() {
  return useRenderTier() === "full" ? <MotionLayer /> : null;
}
