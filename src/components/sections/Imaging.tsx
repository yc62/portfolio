import { ImagingFilm } from "@/components/imaging/ImagingFilm";
import { Row, Section } from "@/components/ui/Section";
import { imaging, imagingFilm } from "@/content/projects";
import { CaseStudy } from "./CaseStudy";
import { CaseStudyPanel } from "./CaseStudyPanel";
import { CaseStudyToggle } from "./CaseStudyToggle";

/** Day-to-day IT work, shown as the procedure itself. */
export function Imaging() {
  return (
    <Section title={imaging.title}>
      <p className="mt-4 max-w-[48ch] text-pretty text-slate">{imaging.summary}</p>
      <ImagingFilm steps={imaging.flow} {...imagingFilm} />
      <Row className="mt-10" side={<CaseStudyToggle slug={imaging.slug} title={imaging.title} />}>
        <div className="grid gap-8 sm:grid-cols-2">
          {imaging.procedures.map(({ name, steps }) => (
            <div key={name}>
              <h3 className="heading text-2xl">{name}</h3>
              <ol className="mt-4 border-b border-rule">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-4 border-t border-rule py-3 leading-snug">
                    <span aria-hidden className="heading w-5 shrink-0 text-2xl tabular-nums">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Row>
      <CaseStudyPanel slug={imaging.slug} title={imaging.title}>
        <CaseStudy project={imaging} />
      </CaseStudyPanel>
    </Section>
  );
}
