"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Film } from "./scene";
import type { ScreenCopy } from "./textures";
import { advance, stepEnd, stepProgress, type Playhead } from "./timeline";

type Still = { image: StaticImageData; alt: string };
type ImagingFilmProps = {
  steps: readonly { name: string; detail: string }[];
  caption: string;
  hint: string;
  screens: ScreenCopy;
  first: Still;
  apart: Still;
  className?: string;
};

/** The first sign that somebody is there. */
const SIGNS = ["pointermove", "pointerdown", "keydown", "scroll"] as const;

/**
 * A 3D laptop that plays a step of imaging when the visitor points at it or taps it.
 * With reduced motion it goes straight to the end of the step. Without 3D, it is one still picture.
 */
export function ImagingFilm({ steps, caption, hint, screens, first, apart, className = "" }: ImagingFilmProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const play = useRef<(step: number) => void>(undefined);
  const [chosen, setChosen] = useState<number>();
  const [status, setStatus] = useState<"waiting" | "ready" | "still">("waiting");

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;

    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let film: Film | undefined;
    let asked = false;
    let gone = false;
    let frame = 0;
    let last = 0;
    let step: number | undefined;
    let head: Playhead = { at: 0, arrived: true };
    let shown = 0;

    const show = () => {
      film?.render(shown);
      bars.current.forEach((bar, index) => {
        if (bar) bar.style.transform = `scaleX(${index === step && head.arrived ? stepProgress(head.at, index) : 0})`;
      });
    };

    const draw = (now: number) => {
      frame = 0;
      if (step === undefined) return;
      const passed = Math.min(now - last, 50);
      last = now;
      head = advance(head, step, passed / 1000);
      // Trails slightly behind, which softens every start, stop and change of direction.
      shown += (head.at - shown) * (1 - Math.exp(-passed / 110));
      const done = head.arrived && head.at === stepEnd(step) && Math.abs(head.at - shown) < 0.0002;
      if (done) shown = head.at;
      show();
      if (!done) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!film || frame || step === undefined) return;
      if (calm.matches) {
        shown = stepEnd(step);
        head = { at: shown, arrived: true };
        show();
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const load = async () => {
      if (asked) return;
      asked = true;
      try {
        const { createFilm } = await import("./scene");
        const made = await createFilm(surface, screens);
        if (gone) return made.dispose();
        film = made;
        film.resize(surface.clientWidth, surface.clientHeight);
        show();
        setStatus("ready");
        start();
      } catch {
        // No 3D on this device: the still picture takes over.
        if (!gone) setStatus("still");
      }
    };

    play.current = (next) => {
      // Pointing again at a step that is still playing changes nothing; once it has finished, it replays.
      if (next === step && (frame || !film)) return;
      step = next;
      head = { at: head.at, arrived: false };
      setChosen(next);
      void load();
      start();
    };

    // The page comes first: the 3D downloads once the visitor does anything at all.
    const onSign = () => void load();
    const size = new ResizeObserver(() => {
      if (!film || !surface.clientWidth) return;
      film.resize(surface.clientWidth, surface.clientHeight);
      show();
    });
    const onLost = () => setStatus("still");

    size.observe(surface);
    for (const sign of SIGNS) addEventListener(sign, onSign, { passive: true, once: true });
    surface.addEventListener("webglcontextlost", onLost);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      for (const sign of SIGNS) removeEventListener(sign, onSign);
      surface.removeEventListener("webglcontextlost", onLost);
      film?.dispose();
    };
  }, [screens]);

  return (
    <figure data-status={status} className={`film flex flex-col bg-sheet px-5 pb-8 sm:px-10 sm:pb-10 ${className}`}>
      <div className="relative -mx-5 sm:-mx-10 max-lg:aspect-square max-lg:max-h-[72svh] sm:max-lg:aspect-[4/3] lg:min-h-80 lg:flex-1">
        <Image src={first.image} alt={first.alt} preload sizes="(min-width: 64rem) 50vw, 100vw" className="film-first absolute inset-0 size-full object-contain" />
        <Image src={apart.image} alt={apart.alt} sizes="(min-width: 64rem) 50vw, 100vw" className="film-apart absolute inset-0 hidden size-full object-contain" />
        <canvas ref={canvas} aria-hidden className="film-canvas absolute inset-0 size-full opacity-0" />
      </div>
      <ol className="grid grid-cols-2 gap-x-5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {steps.map(({ name, detail }, index) => (
          <li key={name} aria-current={chosen === index ? "step" : undefined} className="film-step relative">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-rule" />
            <span
              aria-hidden
              ref={(bar) => {
                bars.current[index] = bar;
              }}
              style={{ transform: "scaleX(0)" }}
              className="film-bar absolute inset-x-0 top-0 h-0.5 origin-left bg-ink"
            />
            <button
              type="button"
              disabled={status === "still"}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") play.current?.(index);
              }}
              onClick={() => play.current?.(index)}
              className="flex h-full min-h-11 w-full cursor-pointer flex-col pt-3 pb-4 text-left leading-snug disabled:cursor-auto"
            >
              <span className="heading text-2xl">
                {index + 1} {name}
              </span>{" "}
              <span className="mt-1 text-base leading-snug">{detail}</span>
            </button>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 max-w-[62ch] text-base leading-snug text-pretty">
        {caption} <span className="film-hint text-slate">{hint}.</span>
      </figcaption>
    </figure>
  );
}
