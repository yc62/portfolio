import Image from "next/image";
import type { SoftwareProject } from "@/content/projects";

const caption = "mt-3 max-w-[70ch] text-base leading-snug text-slate";

function Pair({ shots, crop }: { shots: SoftwareProject["shots"]; crop: string }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5">
      {shots.map((shot) => (
        <Image
          key={shot.alt}
          src={shot.image}
          alt={shot.alt}
          sizes="(min-width: 64rem) 32vw, 46vw"
          className={`h-auto w-full ${crop}`}
        />
      ))}
    </div>
  );
}

/** The project's pictures, always with the note that says what they show. */
export function ProjectFigure({ project }: { project: SoftwareProject }) {
  const { staging, shots, shotNote } = project;
  return (
    <figure>
      {staging === "photo" && <Pair shots={shots} crop="aspect-[3/4] object-cover object-top" />}
      {staging === "phones" && (
        <div className="bg-sheet px-4 pt-6 sm:px-14 sm:pt-12">
          <Pair shots={shots} crop="aspect-[3/4] border-x border-t border-rule object-cover object-top" />
        </div>
      )}
      {staging === "screen" && (
        // Phones show the top left of the screen, large enough to read.
        <div className="overflow-hidden border border-rule">
          <Image
            src={shots[0].image}
            alt={shots[0].alt}
            sizes="(min-width: 64rem) 64vw, (min-width: 40rem) 92vw, 180vw"
            className="h-auto w-[190%] max-w-none sm:w-full"
          />
        </div>
      )}
      <figcaption className={caption}>{shotNote}</figcaption>
    </figure>
  );
}
