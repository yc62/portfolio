"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/profile";

/** The hero already carries the name, so the bar shows it only once the hero has gone. */
function usePastHero(): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      rootMargin: "-25% 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return past;
}

export function Nav() {
  const pastHero = usePastHero();
  return (
    <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-end py-4 sm:justify-between">
      {/* Shade behind the bar, so passing content never tangles with the name. */}
      <div
        aria-hidden
        className={`absolute inset-x-0 top-0 -z-10 h-28 bg-linear-to-b from-obsidian from-45% to-transparent transition-opacity duration-300 ${pastHero ? "opacity-100" : "opacity-0"}`}
      />
      <a
        href="#main"
        inert={!pastHero}
        className={`pointer-events-auto hidden min-h-11 items-center font-medium transition-opacity sm:inline-flex duration-300 ${pastHero ? "opacity-100" : "opacity-0"}`}
      >
        {profile.name}
      </a>
      <nav
        aria-label="Main"
        className="pointer-events-auto rounded-full border border-bone/10 bg-charcoal/50 px-1 sm:px-2 backdrop-blur-md"
      >
        <ul className="flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-full px-2.5 text-bone/80 min-[23rem]:px-3 sm:px-4 transition-colors duration-300 hover:text-bone"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
