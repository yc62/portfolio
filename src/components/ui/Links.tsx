import type { ReactNode } from "react";

type LinkProps = { href: string; children: ReactNode };

export function ButtonLink({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      data-magnetic
      className="inline-flex min-h-12 items-center rounded-full bg-bone px-7 font-medium text-obsidian transition-colors duration-300 hover:bg-sheen"
    >
      {children}
    </a>
  );
}

/** A link in running interface text. The underline draws in from the left on hover. */
export function TextLink({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center bg-[linear-gradient(var(--color-sheen),var(--color-sheen)),linear-gradient(var(--color-seam),var(--color-seam))] bg-[length:0%_1px,100%_1px] bg-[position:0_80%,0_80%] bg-no-repeat transition-[background-size] duration-500 ease-settle hover:bg-[length:100%_1px,100%_1px]"
    >
      {children}
    </a>
  );
}
