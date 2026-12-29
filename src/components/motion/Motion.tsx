"use client";

import dynamic from "next/dynamic";
import { useRenderTier } from "@/lib/use-render-tier";

const MotionLayer = dynamic(() => import("./MotionLayer"), { ssr: false });

/**
 * Smooth scrolling loads only for visitors who will see it.
 */
export function Motion() {
  return useRenderTier() === "full" ? <MotionLayer /> : null;
}
