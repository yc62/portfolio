import Image from "next/image";
import { about, experience, tools, type Experience } from "@/content/about";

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
      className="gutter relative bg-obsidian pt-20 pb-14 sm:pt-28 sm:pb-20"
    >
      <h2 id="about-title" className="display overflow-clip pb-[0.15em] text-4xl leading-tight sm:text-6xl">
        <span data-reveal className="block">
          About
        </span>
      </h2>

      <div className="mt-8 grid gap-x-8 gap-y-10 sm:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Image
            src={about.portrait.image}
            alt={about.portrait.alt}
            sizes="(min-width: 64rem) 40vw, (min-width: 40rem) 18rem, 12rem"
            className="h-auto w-48 rounded-3xl sm:w-72 lg:sticky lg:top-24 lg:w-full"
          />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="max-w-[34ch] text-2xl leading-snug text-pretty sm:text-3xl sm:leading-snug">{about.lead}</p>
          <div className="mt-8 flex max-w-[58ch] flex-col gap-4">
            {about.details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>

          <h3 className="mt-12 text-2xl font-medium [font-stretch:112%] sm:mt-16">Experience</h3>
          <ul className="mt-6 border-b border-seam">
            {experience.map((item) => (
              <ExperienceRow key={item.title} item={item} />
            ))}
          </ul>

          <h3 className="mt-12 text-2xl font-medium [font-stretch:112%] sm:mt-16">Tools I’ve used</h3>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {tools.map(({ area, names }) => (
              <div key={area}>
                <dt className="font-medium">{area}</dt>
                <dd className="mt-1 text-ash">{names.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
