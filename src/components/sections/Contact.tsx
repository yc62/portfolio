import { CopyButton } from "@/components/ui/CopyButton";
import { TextLink } from "@/components/ui/Links";
import { profile } from "@/content/profile";
import { ResumeViewer } from "./ResumeViewer";

export function Contact() {
  const { email, links } = profile;
  return (
    <section
      id="contact"
      data-stage
      aria-labelledby="contact-title"
      className="gutter -scroll-mt-20 flex min-h-svh flex-col justify-end pt-32 pb-10 sm:pb-14"
    >
      <h2 id="contact-title" className="display overflow-clip pb-[0.15em] text-4xl leading-tight sm:text-6xl">
        <span data-reveal className="block">
          Contact
        </span>
      </h2>
      <p className="mt-4 max-w-[40ch] text-xl leading-snug text-pretty sm:text-2xl">{profile.invitation}</p>

      <a
        href={`mailto:${email}`}
        className="display mt-16 -ml-[0.03em] inline-flex min-h-11 items-center self-start text-[clamp(1.125rem,5.4vw,5.5rem)] leading-tight transition-colors duration-300 hover:text-sheen sm:mt-24"
      >
        {email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
        <CopyButton text={email}>Copy email</CopyButton>
        <ResumeViewer />
        <TextLink href={links.linkedin}>LinkedIn</TextLink>
        <TextLink href={links.github}>GitHub</TextLink>
      </div>
    </section>
  );
}
