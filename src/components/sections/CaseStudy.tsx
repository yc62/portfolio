import Image from "next/image";
import type { ReactNode } from "react";
import { Row } from "@/components/ui/Section";
import type { Project } from "@/content/projects";

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="heading mb-3 text-2xl">{title}</h4>
      {children}
    </div>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-slate">{term}</dt>
      <dd className="mt-1 max-w-[36ch]">{children}</dd>
    </div>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  return (
    <Row
      side={
        <dl className="flex flex-col gap-5">
          <Fact term="Context">{project.context}</Fact>
          <Fact term={project.staging === "steps" ? "Tools" : "Built with"}>{project.stack.join(", ")}</Fact>
        </dl>
      }
    >
      <div className="flex max-w-[44rem] flex-col gap-10">
        <Part title="The problem">
          <p>{project.problem}</p>
        </Part>
        <Part title="How it works">
          <p>{project.architecture}</p>
          <ol className="mt-6 border-b border-rule">
            {project.flow.map((step) => (
              <li key={step.name} className="grid gap-x-8 border-t border-rule py-3 sm:grid-cols-3">
                <span className="font-semibold">{step.name}</span>
                <span className="sm:col-span-2">{step.detail}</span>
              </li>
            ))}
          </ol>
        </Part>
        {project.myPart && (
          <Part title="My part">
            <p>{project.myPart}</p>
          </Part>
        )}
        <Part title="How it turned out">
          <ul className="flex list-disc flex-col gap-3 pl-5">
            {project.results.map((result) => (
              <li key={result} className="pl-1">
                {result}
              </li>
            ))}
          </ul>
        </Part>
        {/* Every other project already shows both pictures outside the case study. */}
        {project.staging === "screen" && (
          <figure>
            <Image
              src={project.shots[1].image}
              alt={project.shots[1].alt}
              sizes="(min-width: 48rem) 44rem, 92vw"
              className="h-auto w-full border border-rule"
            />
            <figcaption className="mt-3 text-base text-slate">{project.shotNote}</figcaption>
          </figure>
        )}
      </div>
    </Row>
  );
}
