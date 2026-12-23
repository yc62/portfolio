"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useRenderTier } from "@/lib/use-render-tier";

const ObsidianCanvas = dynamic(() => import("./ObsidianCanvas"), { ssr: false });

/** The fixed background. The still image is always there; the live shader fades in over it. */
export function ShaderStage({ children }: { children: ReactNode }) {
  const tier = useRenderTier();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {children}
      {tier === "full" && <ObsidianCanvas />}
    </div>
  );
}
