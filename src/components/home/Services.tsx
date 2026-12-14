import { Desktop, Robot, RocketLaunch, Storefront } from "@phosphor-icons/react/dist/ssr";
import type { ServiceIcon } from "@/content";
import { services } from "@/content";
import { Reveal } from "../Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<ServiceIcon, typeof Desktop> = {
  system: Desktop,
  store: Storefront,
  rocket: RocketLaunch,
  ai: Robot,
};

export const Services = () => (
  <section id="servicios" className="w-full px-5 py-20">
    <Reveal className="mx-auto flex max-w-5xl flex-col gap-12">
      <SectionHeading
        eyebrow="Qué hago"
        title="Software pensado para cómo trabaja tu negocio"
        description="Nada de plantillas genéricas que hacen la mitad de lo que necesitás."
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {services.map(({ id, title, description, icon }) => {
          const Icon = icons[icon];
          return (
            <article key={id} className="card-lift flex flex-col gap-3 rounded-xl border border-gray-300 bg-gray-100 p-6">
              <Icon size={32} className="text-red" />
              <h3 className="title_sm text-lg text-gray-600">{title}</h3>
              <p className="text_sm text-gray-400">{description}</p>
            </article>
          );
        })}
      </div>
    </Reveal>
  </section>
);
