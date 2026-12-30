import { LaptopDrawing } from "@/components/LaptopDrawing";
import { ButtonLink, TextLink } from "@/components/ui/Links";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { drawing, profile } from "@/content/profile";

export function Hero() {
  return (
    <section className="grid border-b border-rule lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr]">
      <div className="gutter py-10 sm:py-14 lg:row-start-2 lg:pr-10 lg:pb-12">
        <h1 className="heading text-[clamp(3.5rem,min(9vw,17svh),10rem)] leading-[0.92]">
          {/* The given name is two words, so it never splits across lines. */}
          <span className="whitespace-nowrap">{profile.givenName}</span> {profile.familyName}
        </h1>
        <p className="mt-6 max-w-[30ch] text-xl leading-snug text-pretty sm:text-2xl sm:leading-snug 2xl:text-3xl 2xl:leading-snug">{profile.role}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <div className="flex gap-3">
            <ButtonLink href="#work">View work</ButtonLink>
            <ResumeLink />
          </div>
          <div className="flex gap-7">
            <TextLink href={profile.links.linkedin}>LinkedIn</TextLink>
            <TextLink href={profile.links.github}>GitHub</TextLink>
          </div>
        </div>
      </div>

      <figure className="flex flex-col items-center justify-center bg-sheet px-5 py-10 sm:px-10 lg:col-start-2 lg:row-span-4 lg:row-start-1">
        <div className="w-full max-w-[min(38rem,72svh)] max-lg:max-w-[34rem]">
          <LaptopDrawing label={drawing.label} />
          <figcaption className="mt-6 max-w-[44ch] text-base leading-snug text-pretty">{drawing.caption}</figcaption>
        </div>
      </figure>

      <div className="gutter py-8 sm:py-10 lg:row-start-3 lg:pt-0 lg:pr-10 lg:pb-14">
        <dl className="border-b border-rule">
          {profile.facts.map(({ term, detail }) => (
            <div key={term} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-t border-rule py-3 leading-snug">
              <dt className="text-slate">{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
