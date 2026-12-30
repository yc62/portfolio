import type { ReactNode } from "react";

type LinkProps = { href: string; children: ReactNode };

export const button = "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xs border px-5 whitespace-nowrap sm:px-6 font-medium transition-colors";
export const solid = "border-ink bg-ink text-paper hover:border-signal hover:bg-signal";
export const outline = "border-ink text-ink hover:border-signal hover:text-signal";

export function ButtonLink({ href, children }: LinkProps) {
  return (
    <a href={href} className={`${button} ${solid}`}>
      {children}
    </a>
  );
}

/** A link in running interface text. */
export function TextLink({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center underline decoration-slate decoration-1 underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
    >
      {children}
    </a>
  );
}
