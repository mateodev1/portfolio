import Image from "next/image";
import { cases } from "@/content";
import { ExternalLink } from "../ExternalLink";
import { Reveal } from "../Reveal";
import { SectionHeading } from "./SectionHeading";

export const Cases = () => (
  <section id="casos" className="w-full px-5 py-20">
    <Reveal className="mx-auto flex max-w-5xl flex-col gap-12">
      <SectionHeading
        eyebrow="Casos reales"
        title="Proyectos que hoy están funcionando"
      />
      <div className="flex flex-col gap-8">
        {cases.map(({ id, name, problem, solution, outcome, url, image }) => (
          <article
            key={id}
            className="card-lift grid grid-cols-1 gap-6 overflow-hidden rounded-xl border border-gray-300 bg-gray-100 md:grid-cols-5"
          >
            {image && (
              <div className="md:col-span-2">
                <Image
                  src={image}
                  alt={`Captura de ${name}`}
                  width={1280}
                  height={800}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <div className={`flex flex-col gap-4 p-6 ${image ? "md:col-span-3" : "md:col-span-5"}`}>
              <h3 className="title_md text-gray-600">{name}</h3>
              <dl className="flex flex-col gap-3 text_sm">
                <div>
                  <dt className="font-semibold text-red">El problema</dt>
                  <dd className="text-gray-400">{problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue">Qué hice</dt>
                  <dd className="text-gray-400">{solution}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-green">Resultado</dt>
                  <dd className="text-gray-400">{outcome}</dd>
                </div>
              </dl>
              {url && (
                <ExternalLink href={url} className="text_sm self-start text-blue hover:underline">
                  Ver sitio →
                </ExternalLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  </section>
);
