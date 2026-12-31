"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Film } from "./scene";
import type { ScreenCopy } from "./textures";
import { stepAt, stepProgress } from "./timeline";

type Still = { image: StaticImageData; alt: string };
type ImagingFilmProps = { steps: readonly { name: string; detail: string }[]; screens: ScreenCopy; first: Still; apart: Still };

const CALM = "(prefers-reduced-motion: reduce)";
/** Matches the header, which covers the top of the window. */
const HEADER = 64;

/**
 * A 3D laptop that goes through imaging as the visitor scrolls past it.
 * Without motion, scripts or 3D support, it is one still picture beside the same steps.
 */
export function ImagingFilm({ steps, screens, first, apart }: ImagingFilmProps) {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"waiting" | "playing" | "still">("waiting");

  useEffect(() => {
    const area = track.current;
    const surface = canvas.current;
    if (!area || !surface) return;

    const calm = matchMedia(CALM);
    let film: Film | undefined;
    let asked = false;
    let gone = false;
    let near = false;
    let frame = 0;
    let shown = -1;
    let last = 0;

    const target = () => {
      const box = area.getBoundingClientRect();
      return Math.min(1, Math.max(0, (HEADER - box.top) / (box.height - (innerHeight - HEADER))));
    };

    const draw = (now: number) => {
      frame = 0;
      const goal = target();
      // Follows the scroll with a little weight, at the same pace on any display.
      const pace = 1 - Math.exp(-Math.min(now - last, 50) / 110);
      last = now;
      shown = shown < 0 || Math.abs(goal - shown) < 0.0002 ? goal : shown + (goal - shown) * pace;
      film?.render(shown);
      setStep(stepAt(shown));
      bars.current.forEach((bar, index) => {
        if (bar) bar.style.transform = `scaleX(${stepProgress(shown, index)})`;
      });
      if (shown !== goal) frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (frame || !near || calm.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const load = async () => {
      if (asked || !near || calm.matches) return;
      asked = true;
      try {
        const { createFilm } = await import("./scene");
        const made = await createFilm(surface, screens);
        if (gone) return made.dispose();
        film = made;
        film.resize(surface.clientWidth, surface.clientHeight);
        film.render(target());
        setStatus("playing");
        wake();
      } catch {
        // No 3D on this device: the still picture stays.
        if (!gone) setStatus("still");
      }
    };

    const onScroll = () => {
      void load();
      wake();
    };
    const sight = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        // Nobody downloads the 3D until they start scrolling.
        if (scrollY > 0) onScroll();
      },
      { rootMargin: "75% 0px" },
    );
    const size = new ResizeObserver(() => {
      if (!film || !surface.clientWidth) return;
      film.resize(surface.clientWidth, surface.clientHeight);
      film.render(Math.max(shown, 0));
    });
    const onLost = () => setStatus("still");

    sight.observe(area);
    size.observe(surface);
    addEventListener("scroll", onScroll, { passive: true });
    calm.addEventListener("change", onScroll);
    surface.addEventListener("webglcontextlost", onLost);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sight.disconnect();
      size.disconnect();
      removeEventListener("scroll", onScroll);
      calm.removeEventListener("change", onScroll);
      surface.removeEventListener("webglcontextlost", onLost);
      film?.dispose();
    };
  }, [screens]);

  return (
    <div ref={track} data-status={status} className="film mt-8 lg:mt-10">
      <div className="film-stage grid gap-x-8 gap-y-5 max-sm:grid-rows-[minmax(0,1fr)_auto] sm:grid-cols-12">
        <ol className="self-center max-sm:order-2 sm:col-span-4">
          {steps.map(({ name, detail }, index) => (
            <li key={name} aria-current={status === "playing" && step === index ? "step" : undefined} className="film-step relative flex items-baseline gap-4 py-2 leading-snug sm:py-4">
              <span aria-hidden className="heading w-5 shrink-0 text-2xl tabular-nums sm:text-3xl">{index + 1}</span>
              <span className="flex flex-wrap items-baseline gap-x-3 sm:block">
                <span className="heading block text-2xl sm:text-3xl">{name}</span>
                <span className="block sm:mt-1">{detail}</span>
              </span>
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-rule" />
              <span
                aria-hidden
                ref={(bar) => {
                  bars.current[index] = bar;
                }}
                style={{ transform: "scaleX(0)" }}
                className="film-bar absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink"
              />
            </li>
          ))}
        </ol>
        <div className="film-picture relative min-h-0 bg-sheet sm:col-span-8">
          <Image src={first.image} alt={first.alt} sizes="(min-width: 40rem) 60vw, 92vw" className="film-first absolute inset-0 size-full object-contain" />
          <Image src={apart.image} alt={apart.alt} sizes="(min-width: 40rem) 60vw, 92vw" className="film-apart mx-auto hidden h-auto w-full max-w-2xl" />
          <canvas ref={canvas} aria-hidden className="film-canvas absolute inset-0 size-full opacity-0" />
        </div>
      </div>
    </div>
  );
}
