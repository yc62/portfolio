import Image from "next/image";
import { Row, Section } from "@/components/ui/Section";
import { about, experience, tools } from "@/content/about";

export function About() {
  return (
    <Section id="about" title="About">
      <Row
        className="mt-8"
        side={
          <Image
            src={about.portrait.image}
            alt={about.portrait.alt}
            sizes="(min-width: 64rem) 30vw, 14rem"
            className="h-auto w-44 sm:w-56 lg:w-full lg:max-w-88"
          />
        }
      >
        <p className="max-w-[34ch] text-2xl leading-snug text-pretty sm:text-3xl sm:leading-snug">{about.lead}</p>
        <div className="mt-6 flex max-w-[62ch] flex-col gap-4">
          {about.details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </div>
        <h3 className="heading mt-10 text-2xl">Tools I’ve used</h3>
        <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {tools.map(({ area, names }) => (
            <div key={area}>
              <dt className="font-semibold">{area}</dt>
              <dd className="text-pretty">{names.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row className="mt-14 lg:mt-20" side={<h3 className="heading text-3xl">Experience</h3>}>
        <ul className="flex flex-col gap-10">
          {experience.map((item) => (
            <li key={item.title} className="grid gap-x-8 gap-y-2 sm:grid-cols-8">
              <div className="sm:col-span-3">
                <h4 className="font-semibold">{item.title}</h4>
                {item.place && <p className="text-slate">{item.place}</p>}
                {item.when && <p className="text-slate">{item.when}</p>}
              </div>
              <p className="max-w-[62ch] sm:col-span-5">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  );
}
