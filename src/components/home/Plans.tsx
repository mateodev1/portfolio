import { plans } from "@/content";
import { mailtoHref } from "@/lib/mailto";
import { Reveal } from "../Reveal";
import { SectionHeading } from "./SectionHeading";

export const Plans = () => (
  <section id="planes" className="w-full px-5 py-20">
    <Reveal className="mx-auto flex max-w-5xl flex-col gap-12">
      <SectionHeading
        eyebrow="Planes"
        title="Elegí cómo arrancar"
        description="Precios de referencia. Cada proyecto se ajusta a lo que necesitás."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map(({ id, name, price, maintenance, description, cta, recommended }) => (
          <article
            key={id}
            className={`card-lift relative flex flex-col gap-4 rounded-xl border bg-gray-100 p-6 ${
              recommended ? "border-red ring-1 ring-red" : "border-gray-300"
            }`}
          >
            {recommended && (
              <span className="absolute -top-3 left-6 rounded-full bg-red px-3 py-1 text-xs font-semibold text-gray-100">
                Recomendado
              </span>
            )}
            <h3 className="title_sm text-lg text-gray-600">{name}</h3>
            <div className="flex flex-col gap-1">
              <p className="font-[Asap] text-2xl font-bold text-gray-600">{price}</p>
              {maintenance && <p className="text_sm text-gray-500">{maintenance}</p>}
            </div>
            <p className="text_sm flex-1 text-gray-400">{description}</p>
            <a
              href={mailtoHref(`Plan: ${name}`)}
              aria-label={`${cta}: ${name}`}
              className={
                recommended
                  ? "btn-press rounded-full bg-red px-6 py-3 text-center text_md font-semibold text-gray-100 hover:opacity-90"
                  : "btn-press rounded-full border border-gray-300 px-6 py-3 text-center text_md text-gray-500 hover:text-gray-600"
              }
            >
              {cta}
            </a>
          </article>
        ))}
      </div>
    </Reveal>
  </section>
);
