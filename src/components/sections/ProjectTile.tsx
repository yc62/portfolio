import Image from "next/image";
import { TextLink } from "@/components/ui/Links";
import type { Project } from "@/content/projects";
import { CaseStudyToggle } from "./CaseStudyToggle";

/** Phones: two devices side by side. The second lifts into place on hover. */
function Phones({ shots: [front, back] }: Pick<Project, "shots">) {
  const phone = "absolute w-[46%] max-w-72 rounded-[1.75rem] border-4 border-obsidian shadow-2xl shadow-obsidian";
  return (
    <>
      <Image
        src={back.image}
        alt=""
        sizes="(min-width: 40rem) 18rem, 42vw"
        className={`${phone} top-24 right-[7%] h-auto transition-transform duration-700 ease-settle can-hover:group-hover/tile:-translate-y-12`}
      />
      <Image src={front.image} alt={front.alt} sizes="(min-width: 40rem) 18rem, 42vw" className={`${phone} top-10 left-[7%] h-auto`} />
    </>
  );
}

/** One frame that changes to the second shot on hover. */
function Swap({ shots: [rest, hover], frame, sizes }: Pick<Project, "shots"> & { frame: string; sizes: string }) {
  return (
    <div className={`absolute overflow-hidden ${frame}`}>
      <Image src={rest.image} alt={rest.alt} sizes={sizes} className="h-auto w-full" />
      <Image
        src={hover.image}
        alt=""
        sizes={sizes}
        className="absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-500 can-hover:group-hover/tile:opacity-100"
      />
    </div>
  );
}

function Stage({ project }: { project: Project }) {
  if (project.staging === "phones") return <Phones shots={project.shots} />;
  if (project.staging === "panel") {
    return (
      <Swap
        shots={project.shots}
        frame="top-10 left-1/2 w-[72%] max-w-80 -translate-x-1/2 rounded-t-2xl"
        sizes="20rem"
      />
    );
  }
  // Runs off the right edge, so the interface stays large enough to read.
  const width = project.size === "wide" ? "w-[108%]" : "w-[150%]";
  return (
    <Swap
      shots={project.shots}
      frame={`top-10 left-[7%] ${width} rounded-tl-xl`}
      sizes="(min-width: 64rem) 60vw, 140vw"
    />
  );
}

export function ProjectTile({ project }: { project: Project }) {
  const span = project.size === "wide" ? "lg:col-span-7" : "lg:col-span-5";
  // The dashboard is already dark, so it needs far less shade than the light interfaces.
  const shade = project.staging === "panel" ? "bg-obsidian/10" : "bg-obsidian/20 can-hover:bg-obsidian/45";
  return (
    <article
      data-tile
      className={`group/tile relative isolate flex flex-col overflow-hidden rounded-3xl bg-charcoal ${span}`}
    >
      <div className="relative h-80 overflow-hidden sm:h-[26rem]">
        <Stage project={project} />
        {/* Screens sit in shade until the light reaches them. */}
        <div
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-500 ${shade} can-hover:group-focus-within/tile:opacity-0 can-hover:group-hover/tile:opacity-0`}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-charcoal to-transparent" />
      </div>
      <div className="relative flex grow flex-col px-6 pt-5 pb-5 sm:px-8 sm:pb-7">
        <h3 className="text-2xl font-medium [font-stretch:112%]">{project.title}</h3>
        <p className="mt-2 max-w-[46ch] text-ash">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-7 pt-5">
          <CaseStudyToggle slug={project.slug} title={project.title} />
          <span className="relative z-10 flex gap-x-7">
            {project.live && <TextLink href={project.live.href}>{project.live.label}</TextLink>}
            <TextLink href={project.repo}>GitHub</TextLink>
          </span>
        </div>
      </div>
    </article>
  );
}
