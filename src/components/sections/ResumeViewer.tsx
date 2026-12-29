"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { resumes } from "@/content/resumes";
import { RESUME_DIALOG_ID } from "@/components/ui/ResumeLink";

const pill = "inline-flex min-h-11 cursor-pointer items-center rounded-xs px-5 font-medium transition-colors";

/**
 * The page has one of these; every `ResumeLink` opens it. Shows a picture of the page, because phone browsers can't display a PDF inside
 * a site. The PDF itself is one tap away, and is the version with real text.
 */
export function ResumeViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(resumes[0]);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      id={RESUME_DIALOG_ID}
      aria-labelledby="resume-title"
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="resume-viewer gutter m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-sheet pb-10 text-ink backdrop:bg-transparent"
    >
      <div className="sticky top-3 z-10 mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 border border-rule bg-paper p-2">
        <h2 id="resume-title" className="sr-only">
          Resume
        </h2>
        <fieldset className="flex">
          <legend className="sr-only">Resume version</legend>
          {resumes.map((resume) => (
            <label
              key={resume.slug}
              className={`${pill} text-slate hover:text-ink has-checked:bg-sheet has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-signal max-sm:px-4`}
            >
              <input
                type="radio"
                name="resume"
                className="sr-only"
                checked={resume.slug === current.slug}
                onChange={() => setCurrent(resume)}
              />
              {resume.label}
            </label>
          ))}
        </fieldset>
        <div className="flex gap-2 max-sm:w-full">
          <a
            href={current.pdf}
            download
            className={`${pill} bg-ink text-paper hover:bg-signal max-sm:grow max-sm:justify-center`}
          >
            Download PDF
          </a>
          <button type="button" onClick={close} className={`${pill} hover:text-signal`}>
            Close
          </button>
        </div>
      </div>
      <a href={current.pdf} target="_blank" rel="noopener" className="mx-auto mt-8 block max-w-4xl">
        <Image
          key={current.slug}
          src={current.page}
          alt={`Resume, ${current.label} version. Opens the PDF in a new tab.`}
          sizes="(min-width: 56rem) 56rem, 92vw"
          className="h-auto w-full border border-rule"
        />
      </a>
    </dialog>
  );
}
