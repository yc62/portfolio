import Image from "next/image";
import { TextLink } from "@/components/ui/Links";
import type { Project } from "@/content/projects";
import { CaseStudyToggle } from "./CaseStudyToggle";

/** Two phone screens on the app's own maroon. The second lifts on hover; small screens show only the first. */
function Phones({ shots: [front, back] }: Pick<Project, "shots">) {
  const phone = "absolute h-auto rounded-t-[1.75rem]";
  return (
    <div className="absolute inset-0 bg-[#6b1a22]">
      <Image
        src={back.image}
        alt=""
        sizes="18rem"
        className={`${phone} top-24 right-[7%] hidden w-[42%] max-w-72 transition-transform duration-700 ease-settle can-hover:group-hover/tile:-translate-y-12 sm:block`}
      />
      <Image
        src={front.image}
        alt={front.alt}
        sizes="(min-width: 40rem) 18rem, 80vw"
        className={`${phone} top-10 left-[7%] w-[86%] sm:w-[42%] sm:max-w-72`}
      />
    </div>
  );
}

/** A screen that fills the tile and changes to the second shot on hover. */
function Screen({ shots: [rest, hover], size }: Pick<Project, "shots" | "size">) {
  // Larger than the tile, so the interface stays readable.
  const frame = size === "wide" ? "top-0 left-0 w-[210%] sm:w-[125%]" : "top-0 left-0 w-[260%] -translate-x-[6.9%] -translate-y-[15.6%] sm:w-[190%]";
  const sizes = size === "wide" ? "(min-width: 64rem) 70vw, (min-width: 40rem) 125vw, 200vw" : "(min-width: 64rem) 75vw, 190vw";
  return (
    <div className={`absolute ${frame}`}>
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
  if (project.staging === "photo") {
    const [photo] = project.shots;
    return (
      <Image src={photo.image} alt={photo.alt} sizes="(min-width: 64rem) 40vw, 92vw" className="absolute inset-0 size-full object-cover object-[50%_14%]" />
    );
  }
  return <Screen shots={project.shots} size={project.size} />;
}

export function ProjectTile({ project }: { project: Project }) {
  const span = project.size === "wide" ? "lg:col-span-7" : "lg:col-span-5";
  return (
    <article
      data-tile
      className={`group/tile relative isolate flex flex-col overflow-hidden rounded-3xl bg-charcoal ${span}`}
    >
      <div className="relative h-80 overflow-hidden md:h-[26rem] lg:h-80 xl:h-[26rem]">
        <Stage project={project} />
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
