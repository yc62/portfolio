import { CopyButton } from "@/components/ui/CopyButton";
import { TextLink } from "@/components/ui/Links";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { Row } from "@/components/ui/Section";
import { profile } from "@/content/profile";

/** The back cover: the one dark section. */
export function Contact() {
  const { email, links } = profile;
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="inverse gutter mt-16 bg-paper py-14 text-ink lg:mt-24 lg:py-20"
    >
      <Row
        side={
          <h2 id="contact-title" className="heading text-4xl sm:text-5xl">
            Contact
          </h2>
        }
      >
        <p className="max-w-[40ch] text-xl leading-snug text-pretty sm:text-2xl">{profile.invitation}</p>
        <a
          href={`mailto:${email}`}
          className="heading mt-8 inline-flex min-h-11 items-center text-[clamp(1.5rem,5.2vw,4.25rem)] transition-colors hover:text-signal"
        >
          {email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          {/* Takes its own row while the "could not copy" message shows, so the links do not drift. */}
          <div className="flex flex-wrap gap-3 has-[[role=status]:not(.sr-only)]:basis-full">
            <CopyButton text={email}>Copy email</CopyButton>
            <ResumeLink />
          </div>
          <TextLink href={links.linkedin}>LinkedIn</TextLink>
          <TextLink href={links.github}>GitHub</TextLink>
        </div>
      </Row>
    </section>
  );
}
