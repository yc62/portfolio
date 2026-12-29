"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { button, outline } from "@/components/ui/Links";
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
    // The panel is about to vanish, so hand focus back to the button that opened it.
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
      className="case-study mt-8 bg-sheet p-5 sm:p-8 lg:mt-12 lg:p-10"
    >
      {children}
      <button
        type="button"
        onClick={close}
        className={`${button} ${outline} mt-10`}
      >
        Close case study
      </button>
    </section>
  );
}
