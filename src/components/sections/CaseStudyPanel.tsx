"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { setOpenStudy, useIsStudyOpen } from "@/lib/use-open-study";

type CaseStudyPanelProps = { slug: string; title: string; children: ReactNode };

export function CaseStudyPanel({ slug, title, children }: CaseStudyPanelProps) {
  const open = useIsStudyOpen(slug);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }, [open]);

  const close = () => {
    setOpenStudy(null);
    // The panel is about to vanish, so hand focus back to the tile that opened it.
    document.getElementById(`${slug}-toggle`)?.focus();
  };

  return (
    <section
      ref={panel}
      id={slug}
      hidden={!open}
      aria-label={`${title} case study`}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
      className="case-study col-span-full scroll-mt-20 py-8 lg:py-14"
    >
      {children}
      <button
        type="button"
        onClick={close}
        className="mt-10 inline-flex min-h-12 cursor-pointer items-center rounded-full border border-seam px-7 font-medium transition-colors duration-300 hover:border-sheen"
      >
        Close case study
      </button>
    </section>
  );
}
