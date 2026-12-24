import type { CSSProperties } from "react";
import { ButtonLink, TextLink } from "@/components/ui/Links";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { profile } from "@/content/profile";

const riseAfter = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const [firstLine, lastLine] = profile.nameLines;

  return (
    <section data-hero data-stage className="flex min-h-svh flex-col justify-end">
      <div data-hero-content className="will-change-[transform,opacity] gutter pt-28 pb-10 sm:pb-14">
        <h1 aria-label={profile.name} className="display hero-name -ml-[0.04em]">
          <span aria-hidden className="rise-mask block">
            <span className="rise">{firstLine}</span>
          </span>
          <span aria-hidden className="rise-mask block">
            <span className="rise" style={riseAfter(90)}>
              {lastLine}
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="max-w-[26ch] text-xl leading-snug text-balance sm:text-2xl">{profile.role}</p>
            <p className="mt-3 text-bone/85">{profile.school}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-6 lg:justify-end">
            <TextLink href={profile.links.github}>GitHub</TextLink>
            <TextLink href={profile.links.linkedin}>LinkedIn</TextLink>
            {/* Kept together, so on phones the two buttons share a row. */}
            <div className="flex gap-3">
              <ResumeLink />
              <ButtonLink href="#work">View work</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
