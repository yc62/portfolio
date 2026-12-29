import type { ReactNode } from "react";

type RowProps = { side: ReactNode; children?: ReactNode; className?: string };

/** The page's one grid: headings in the left column, the content they name on the right. */
export function Row({ side, children, className = "" }: RowProps) {
  return (
    <div className={`grid gap-x-8 gap-y-6 lg:grid-cols-12 ${className}`}>
      <div className="lg:col-span-4">{side}</div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  );
}

type SectionProps = { id?: string; title: string; children: ReactNode; className?: string };

/** A chapter: a heavy rule, then its title. */
export function Section({ id, title, children, className = "" }: SectionProps) {
  const titleId = `${title.toLowerCase().replaceAll(" ", "-")}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={`gutter pt-16 lg:pt-24 ${className}`}>
      <div className="border-t-2 border-ink pt-5">
        <h2 id={titleId} className="heading text-4xl sm:text-5xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
