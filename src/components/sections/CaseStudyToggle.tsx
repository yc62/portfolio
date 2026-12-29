"use client";

import { button, outline } from "@/components/ui/Links";
import { setOpenStudy, useIsStudyOpen } from "@/lib/use-open-study";

type CaseStudyToggleProps = { slug: string; title: string };

export function CaseStudyToggle({ slug, title }: CaseStudyToggleProps) {
  const open = useIsStudyOpen(slug);
  return (
    <button
      type="button"
      id={`${slug}-toggle`}
      aria-expanded={open}
      aria-controls={slug}
      onClick={() => setOpenStudy(open ? null : slug)}
      className={`${button} ${outline} gap-2.5`}
    >
      <svg aria-hidden viewBox="0 0 12 12" className="size-3 stroke-current" strokeWidth="1.5" fill="none">
        <path d="M0 6h12" />
        <path d="M6 0v12" className={`origin-center transition-transform ${open ? "scale-y-0" : ""}`} />
      </svg>
      {open ? "Close case study" : "Case study"}
      <span className="sr-only">: {title}</span>
    </button>
  );
}
