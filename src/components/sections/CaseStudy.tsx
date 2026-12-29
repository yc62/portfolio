import Image from "next/image";
import type { Project, ShotProject } from "@/content/projects";

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-ash">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

function Flow({ steps }: { steps: Project["flow"] }) {
  return (
    <ol className="mt-6 border-b border-seam">
      {steps.map((step) => (
        <li key={step.name} className="grid gap-x-8 border-t border-seam py-3 sm:grid-cols-3">
          <span className="font-medium">{step.name}</span>
          <span className="text-ash sm:col-span-2">{step.detail}</span>
        </li>
      ))}
    </ol>
  );
}

function Shots({ project }: { project: ShotProject }) {
  const portrait = project.staging !== "screen";
  return (
    <figure>
      <div className={portrait ? "grid grid-cols-2 items-start gap-4" : "flex flex-col gap-4"}>
        {project.shots.map((shot) => (
          <Image
            key={shot.alt}
            src={shot.image}
            alt={shot.alt}
            sizes={portrait ? "(min-width: 48rem) 22rem, 45vw" : "(min-width: 48rem) 44rem, 92vw"}
            className="h-auto w-full rounded-xl"
          />
        ))}
      </div>
      <figcaption className="mt-3 text-base text-ash">{project.shotNote}</figcaption>
    </figure>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <dl className="flex flex-col gap-6 self-start lg:sticky lg:top-24 lg:col-span-3">
        <Fact term="Context">{project.context}</Fact>
        <Fact term={project.staging === "steps" ? "Tools" : "Built with"}>{project.stack.join(", ")}</Fact>
      </dl>

      <div className="flex max-w-[44rem] flex-col gap-12 lg:col-span-8 lg:col-start-5">
        <div>
          <h4 className="case-heading">The problem</h4>
          <p>{project.problem}</p>
        </div>
        <div>
          <h4 className="case-heading">How it works</h4>
          <p>{project.architecture}</p>
          <Flow steps={project.flow} />
        </div>
        {project.myPart && (
          <div>
            <h4 className="case-heading">My part</h4>
            <p>{project.myPart}</p>
          </div>
        )}
        <div>
          <h4 className="case-heading">How it turned out</h4>
          <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-ash">
            {project.results.map((result) => (
              <li key={result} className="pl-1">
                {result}
              </li>
            ))}
          </ul>
        </div>
        {project.staging !== "steps" && <Shots project={project} />}
      </div>
    </div>
  );
}
