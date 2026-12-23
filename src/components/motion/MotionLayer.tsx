"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MAGNET_REACH_PX = 8;

function startSmoothScroll(): () => void {
  const lenis = new Lenis({ autoRaf: false, anchors: true });
  const onTick = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(onTick);
    lenis.destroy();
  };
}

function magnetize(element: HTMLElement): () => void {
  const moveX = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3.out" });
  const moveY = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3.out" });

  const onMove = (event: PointerEvent) => {
    // Subtract the current pull, so the button does not chase its own movement.
    const box = element.getBoundingClientRect();
    const pulledX = Number(gsap.getProperty(element, "x"));
    const pulledY = Number(gsap.getProperty(element, "y"));
    const offsetX = (event.clientX - (box.left - pulledX + box.width / 2)) / (box.width / 2);
    const offsetY = (event.clientY - (box.top - pulledY + box.height / 2)) / (box.height / 2);
    moveX(gsap.utils.clamp(-1, 1, offsetX) * MAGNET_REACH_PX);
    moveY(gsap.utils.clamp(-1, 1, offsetY) * MAGNET_REACH_PX);
  };
  const onLeave = () => {
    moveX(0);
    moveY(0);
  };

  element.addEventListener("pointermove", onMove);
  element.addEventListener("pointerleave", onLeave);
  return () => {
    element.removeEventListener("pointermove", onMove);
    element.removeEventListener("pointerleave", onLeave);
  };
}

/**
 * All scripted motion, bound to markup by data attributes so sections stay
 * Server Components: data-magnetic, data-hero-content, data-reveal.
 */
export default function MotionLayer() {
  useGSAP(() => {
    const cleanups = [startSmoothScroll()];

    gsap.utils
      .toArray<HTMLElement>("[data-magnetic]")
      .forEach((element) => cleanups.push(magnetize(element)));

    gsap.to("[data-hero-content]", {
      yPercent: -12,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "80% top", scrub: true },
    });

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
      // Never hide something the visitor is already looking at.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      gsap.from(element, {
        yPercent: 110,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: element.parentElement, start: "top 85%", once: true },
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  });

  return null;
}
