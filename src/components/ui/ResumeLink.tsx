"use client";

import type { MouseEvent } from "react";
import { resumes } from "@/content/resumes";

export const RESUME_DIALOG_ID = "resume";

export function ResumeLink() {
  const open = (event: MouseEvent) => {
    // Without JavaScript, or in a new tab, this stays a plain link to the PDF.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    const dialog = document.getElementById(RESUME_DIALOG_ID);
    if (!(dialog instanceof HTMLDialogElement)) return;
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTo(0, 0);
  };

  return (
    <a
      href={resumes[0].pdf}
      aria-haspopup="dialog"
      onClick={open}
      className="inline-flex min-h-12 items-center rounded-full border border-bone/25 px-7 font-medium transition-colors duration-300 hover:border-sheen"
    >
      View resume
    </a>
  );
}
