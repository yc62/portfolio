import type { ReactNode } from "react";

type LinkProps = { href: string; children: ReactNode };

export function ButtonLink({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-h-12 items-center rounded-lg bg-bone px-6 font-medium text-obsidian transition-colors hover:bg-sheen"
    >
      {children}
    </a>
  );
}

/** A link in running interface text. */
export function TextLink({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center underline decoration-bone/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-sheen"
    >
      {children}
    </a>
  );
}
