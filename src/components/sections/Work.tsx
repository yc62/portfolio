import { TextLink } from "@/components/ui/Links";
import { Row, Section } from "@/components/ui/Section";
import { moreProjects, softwareProjects } from "@/content/projects";
import { CaseStudy } from "./CaseStudy";
import { CaseStudyPanel } from "./CaseStudyPanel";
import { CaseStudyToggle } from "./CaseStudyToggle";
import { ProjectFigure } from "./ProjectFigure";

export function Work() {
  return (
    <Section id="work" title="Work">
      {softwareProjects.map((project) => (
        <article key={project.slug} className="border-t border-rule py-8 first-of-type:mt-6 lg:py-12">
          <Row
            side={
              <div className="lg:sticky lg:top-24">
                <h3 className="heading text-3xl">{project.title}</h3>
                <p className="mt-3 max-w-[36ch] text-pretty text-slate">{project.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <CaseStudyToggle slug={project.slug} title={project.title} />
                  {project.live && <TextLink href={project.live.href}>{project.live.label}</TextLink>}
                  <TextLink href={project.repo}>GitHub</TextLink>
                </div>
              </div>
            }
          >
            <ProjectFigure project={project} />
          </Row>
          <CaseStudyPanel slug={project.slug} title={project.title}>
            <CaseStudy project={project} />
          </CaseStudyPanel>
        </article>
      ))}

      <Row className="border-t border-rule pt-8 lg:pt-12" side={<h3 className="heading text-3xl">More projects</h3>}>
        <ul className="border-b border-rule">
          {moreProjects.map((project) => (
            <li key={project.title} className="grid gap-x-8 gap-y-1 border-t border-rule py-4 sm:grid-cols-8">
              <h4 className="font-semibold sm:col-span-2">{project.title}</h4>
              <p className="max-w-[60ch] text-pretty sm:col-span-5">{project.summary}</p>
              <div className="-my-2 sm:text-right">
                <TextLink href={project.repo}>GitHub</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  );
}
