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
            className="h-auto w-44 sm:w-56 lg:w-full lg:max-w-80"
          />
        }
      >
        <p className="max-w-[34ch] text-2xl leading-snug text-pretty sm:text-3xl sm:leading-snug">{about.lead}</p>
        <div className="mt-6 flex max-w-[62ch] flex-col gap-4">
          {about.details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </div>
      </Row>

      <Row className="mt-14 lg:mt-20" side={<h3 className="heading text-3xl">Experience</h3>}>
        <ul className="border-b border-rule">
          {experience.map((item) => (
            <li key={item.title} className="grid gap-x-8 gap-y-2 border-t border-rule py-6 sm:grid-cols-8">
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

      <Row className="mt-14 lg:mt-20" side={<h3 className="heading text-3xl">Tools I’ve used</h3>}>
        <dl className="border-b border-rule">
          {tools.map(({ area, names }) => (
            <div key={area} className="grid gap-x-8 border-t border-rule py-4 sm:grid-cols-8">
              <dt className="font-semibold sm:col-span-3">{area}</dt>
              <dd className="sm:col-span-5">{names.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </Section>
  );
}
