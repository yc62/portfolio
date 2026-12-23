import { Fragment } from "react";
import { TextLink } from "@/components/ui/Links";
import { featuredProjects, moreProjects } from "@/content/projects";
import { CaseStudy } from "./CaseStudy";
import { CaseStudyPanel } from "./CaseStudyPanel";
import { ProjectTile } from "./ProjectTile";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="gutter relative bg-obsidian py-28 sm:py-40">
      <h2 id="work-title" className="display overflow-clip pb-[0.15em] text-4xl leading-tight sm:text-6xl">
        <span data-reveal className="block">
          Selected work
        </span>
      </h2>

      {/* Dense flow lets each case study follow its own tile in the markup, yet open below the whole row. */}
      <div className="mt-12 grid grid-flow-dense gap-4 sm:mt-16 lg:grid-cols-12 lg:gap-5">
        {featuredProjects.map((project) => (
          <Fragment key={project.slug}>
            <ProjectTile project={project} />
            <CaseStudyPanel slug={project.slug} title={project.title}>
              <CaseStudy project={project} />
            </CaseStudyPanel>
          </Fragment>
        ))}
      </div>

      <h3 className="mt-24 text-2xl font-medium [font-stretch:112%] sm:mt-32">More projects</h3>
      <ul className="mt-6 border-t border-seam">
        {moreProjects.map((project) => (
          <li
            key={project.title}
            className="grid gap-x-8 gap-y-1 border-b border-seam py-6 lg:grid-cols-12 lg:items-baseline"
          >
            <h4 className="font-medium lg:col-span-3">{project.title}</h4>
            <p className="max-w-[60ch] text-ash lg:col-span-7">{project.summary}</p>
            <div className="lg:col-span-2 lg:text-right">
              <TextLink href={project.repo}>GitHub</TextLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
