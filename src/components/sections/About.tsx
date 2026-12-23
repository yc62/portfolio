import Image from "next/image";
import { about, experience, type Experience } from "@/content/about";

function ExperienceRow({ item }: { item: Experience }) {
  return (
    <li className="grid gap-x-8 gap-y-3 border-t border-seam py-7 sm:grid-cols-7">
      <div className="sm:col-span-3">
        <h4 className="font-medium">{item.title}</h4>
        {item.place && <p className="text-ash">{item.place}</p>}
        {item.when && <p className="text-ash">{item.when}</p>}
      </div>
      <p className="sm:col-span-4">{item.detail}</p>
    </li>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="gutter relative bg-obsidian pt-12 pb-28 sm:pt-16 sm:pb-40"
    >
      <h2 id="about-title" className="display overflow-clip pb-[0.15em] text-4xl leading-tight sm:text-6xl">
        <span data-reveal className="block">
          About
        </span>
      </h2>

      <div className="mt-12 grid gap-x-8 gap-y-12 sm:mt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Image
            src={about.portrait.image}
            alt={about.portrait.alt}
            sizes="(min-width: 64rem) 40vw, (min-width: 40rem) 28rem, 92vw"
            className="h-auto w-full max-w-md rounded-3xl lg:sticky lg:top-24 lg:max-w-none"
          />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="max-w-[34ch] text-2xl leading-snug text-pretty sm:text-3xl sm:leading-snug">{about.lead}</p>
          <div className="mt-8 flex max-w-[58ch] flex-col gap-4">
            {about.details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>

          <h3 className="mt-16 text-2xl font-medium [font-stretch:112%] sm:mt-20">Experience</h3>
          <ul className="mt-6 border-b border-seam">
            {experience.map((item) => (
              <ExperienceRow key={item.title} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
