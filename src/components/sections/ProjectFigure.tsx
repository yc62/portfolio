import Image from "next/image";
import type { SoftwareProject } from "@/content/projects";

type PairProps = { shots: SoftwareProject["shots"]; className: string; sizes: string };

function Pair({ shots, className, sizes }: PairProps) {
  return shots.map((shot) => (
    <Image key={shot.alt} src={shot.image} alt={shot.alt} sizes={sizes} className={`h-auto w-full ${className}`} />
  ));
}

/** The project's pictures, always with the note that says what they show. */
export function ProjectFigure({ project }: { project: SoftwareProject }) {
  const { staging, shots, shotNote } = project;
  const half = "(min-width: 64rem) 32vw, 46vw";
  return (
    <figure>
      {staging === "photo" && (
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <Pair shots={shots} sizes={half} className="aspect-[3/4] object-cover object-top" />
        </div>
      )}
      {staging === "phones" && (
        <div className="grid grid-cols-2 gap-3 bg-sheet px-4 pt-6 sm:gap-5 sm:px-14 sm:pt-12">
          <Pair shots={shots} sizes={half} className="aspect-[3/4] border-x border-t border-rule object-cover object-top" />
        </div>
      )}
      {staging === "sequence" && (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
          <Pair shots={shots} sizes="(min-width: 40rem) 46vw, 92vw" className="" />
        </div>
      )}
      {staging === "screen" && (
        // Phones show the top left of the screen, large enough to read.
        <div className="overflow-hidden border border-rule">
          <Image
            src={shots[0].image}
            alt={shots[0].alt}
            sizes="(min-width: 40rem) 92vw, 180vw"
            className="h-auto w-[190%] max-w-none sm:w-full lg:aspect-[2/1] lg:object-cover lg:object-top"
          />
        </div>
      )}
      <figcaption className="mt-3 max-w-[70ch] text-base leading-snug text-slate">{shotNote}</figcaption>
    </figure>
  );
}
