"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { resumes } from "@/content/resumes";

const pill = "inline-flex min-h-11 cursor-pointer items-center rounded-full px-5 font-medium transition-colors duration-300";

/**
 * Shows a picture of the page, because phone browsers can't display a PDF inside
 * a site. The PDF itself is one tap away, and is the version with real text.
 */
export function ResumeViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(resumes[0]);

  const open = (event: MouseEvent) => {
    // Without JavaScript, or in a new tab, this stays a plain link to the PDF.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <a
        href={resumes[0].pdf}
        aria-haspopup="dialog"
        onClick={open}
        className="inline-flex min-h-12 items-center rounded-full border border-bone/25 px-7 font-medium transition-colors duration-300 hover:border-sheen"
      >
        View resume
      </a>

      <dialog
        ref={dialog}
        aria-labelledby="resume-title"
        data-lenis-prevent
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="resume-viewer gutter m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-obsidian pb-10 text-bone backdrop:bg-transparent"
      >
        <div className="sticky top-3 z-10 mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 rounded-3xl border border-bone/10 bg-charcoal/80 p-2 backdrop-blur-md">
          <h2 id="resume-title" className="sr-only">
            Resume
          </h2>
          <fieldset className="flex">
            <legend className="sr-only">Resume version</legend>
            {resumes.map((resume) => (
              <label
                key={resume.slug}
                className={`${pill} text-bone/80 hover:text-bone has-checked:bg-bone/10 has-checked:text-bone has-focus-visible:outline-2 has-focus-visible:outline-sheen max-sm:px-4`}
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
              className={`${pill} bg-bone text-obsidian hover:bg-sheen max-sm:grow max-sm:justify-center`}
            >
              Download PDF
            </a>
            <button type="button" onClick={close} className={`${pill} hover:text-sheen`}>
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
            className="h-auto w-full rounded-lg"
          />
        </a>
      </dialog>
    </>
  );
}
