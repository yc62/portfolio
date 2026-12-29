import { CopyButton } from "@/components/ui/CopyButton";
import { TextLink } from "@/components/ui/Links";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { profile } from "@/content/profile";

export function Contact() {
  const { email, links } = profile;
  return (
    <section
      id="contact"
      data-stage
      aria-labelledby="contact-title"
      className="gutter -scroll-mt-20 flex min-h-[72svh] flex-col justify-end bg-linear-to-b from-obsidian to-transparent to-45% pt-28 pb-10 sm:pb-14"
    >
      <h2 id="contact-title" className="display text-4xl leading-tight sm:text-6xl">
        Contact
      </h2>
      <p className="mt-4 max-w-[40ch] text-xl leading-snug text-pretty sm:text-2xl">{profile.invitation}</p>

      <a
        href={`mailto:${email}`}
        className="display mt-10 -ml-[0.03em] inline-flex min-h-11 items-center self-start text-[clamp(1.125rem,5.4vw,5.5rem)] leading-tight transition-colors hover:text-sheen max-sm:tracking-normal sm:mt-14"
      >
        {email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
        {/* Takes its own row while the "could not copy" message shows, so the links do not drift. */}
        <div className="flex flex-wrap gap-3 has-[[role=status]:not(.sr-only)]:basis-full">
          <CopyButton text={email}>Copy email</CopyButton>
          <ResumeLink />
        </div>
        <TextLink href={links.linkedin}>LinkedIn</TextLink>
        <TextLink href={links.github}>GitHub</TextLink>
      </div>
    </section>
  );
}
