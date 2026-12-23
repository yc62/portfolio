"use client";

import { setOpenStudy, useIsStudyOpen } from "@/lib/use-open-study";

type CaseStudyToggleProps = { slug: string; title: string };

/** Stretches over its whole tile, so the screenshots open the case study too. */
export function CaseStudyToggle({ slug, title }: CaseStudyToggleProps) {
  const open = useIsStudyOpen(slug);
  return (
    <button
      type="button"
      id={`${slug}-toggle`}
      aria-expanded={open}
      aria-controls={slug}
      onClick={() => setOpenStudy(open ? null : slug)}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 font-medium after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-sheen"
    >
      <svg aria-hidden viewBox="0 0 12 12" className="size-3 stroke-sheen" strokeWidth="1.5" fill="none">
        <path d="M0 6h12" />
        <path d="M6 0v12" className={`origin-center transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
      </svg>
      {open ? "Close case study" : "Case study"}
      <span className="sr-only">: {title}</span>
    </button>
  );
}
