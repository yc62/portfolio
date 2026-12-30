import { TextLink } from "@/components/ui/Links";
import { Row, Section } from "@/components/ui/Section";
import { moreProjects, softwareProjects, type SoftwareProject } from "@/content/projects";
import { CaseStudy } from "./CaseStudy";
import { CaseStudyPanel } from "./CaseStudyPanel";
import { CaseStudyToggle } from "./CaseStudyToggle";
import { ProjectFigure } from "./ProjectFigure";

function Actions({ project }: { project: SoftwareProject }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
      <CaseStudyToggle slug={project.slug} title={project.title} />
      {project.live && <TextLink href={project.live.href}>{project.live.label}</TextLink>}
      <TextLink href={project.repo}>GitHub</TextLink>
    </div>
  );
}

/** Tall pictures sit beside their text. Wide ones take the full page, where they can be read. */
function Entry({ project }: { project: SoftwareProject }) {
  const title = <h3 className="heading text-3xl">{project.title}</h3>;

  if (project.staging === "photo" || project.staging === "phones") {
    return (
      <Row
        side={
          <div className="lg:sticky lg:top-24">
            {title}
            <p className="mt-3 max-w-[36ch] text-pretty text-slate">{project.summary}</p>
            <Actions project={project} />
          </div>
        }
      >
        <ProjectFigure project={project} />
      </Row>
    );
  }

  return (
    <>
      <Row side={title} className="mb-6 max-lg:gap-y-3 lg:mb-10">
        <p className="max-w-[44ch] text-pretty text-slate lg:text-xl lg:leading-snug">{project.summary}</p>
        <Actions project={project} />
      </Row>
      <ProjectFigure project={project} />
    </>
  );
}

export function Work() {
  return (
    <Section id="work" title="Work">
      {softwareProjects.map((project) => (
        <article key={project.slug} className="border-t border-rule py-8 first-of-type:border-t-0 lg:py-12">
          <Entry project={project} />
          <CaseStudyPanel slug={project.slug} title={project.title}>
            <CaseStudy project={project} />
          </CaseStudyPanel>
        </article>
      ))}

      <Row className="border-t border-rule pt-8 lg:pt-12" side={<h3 className="heading text-3xl">More projects</h3>}>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          {moreProjects.map((project) => (
            <li key={project.title}>
              <h4 className="font-semibold">
                <TextLink href={project.repo}>{project.title}</TextLink>
              </h4>
              <p className="max-w-[60ch] text-pretty">{project.summary}</p>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  );
}
