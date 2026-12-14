import { processSteps } from "@/content";
import { Reveal } from "../Reveal";
import { SectionHeading } from "./SectionHeading";

export const Process = () => (
  <section id="como-trabajo" className="w-full bg-gray-100 px-5 py-20">
    <Reveal className="mx-auto flex max-w-5xl flex-col gap-12">
      <SectionHeading
        eyebrow="Cómo trabajo"
        title="De la idea a algo que funciona, rápido"
        description="Trabajo rápido, sin descuidar que lo que se construye sea sólido."
      />
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {processSteps.map(({ title, description }, index) => (
          <li key={title} className="card-lift flex flex-col gap-3 rounded-xl border border-gray-300 p-6">
            <span className="font-Inconsolata text-3xl text-purple">0{index + 1}</span>
            <h3 className="title_sm text-lg text-gray-600">{title}</h3>
            <p className="text_sm text-gray-400">{description}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  </section>
);
