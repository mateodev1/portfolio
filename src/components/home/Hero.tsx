import { mailtoHref } from "@/lib/mailto";
import { CodeLinesBackground } from "../CodeLinesBackground";

export const Hero = () => (
  <section
    id="inicio"
    className="relative w-full overflow-hidden px-5 py-24 md:py-36"
  >
    <CodeLinesBackground seed={7} rows={14} />
    <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
      <p className="subtitle text-red">Mateo Pedehontaa · Software Developer</p>
      <h1 className="font-[Asap] text-[36px] font-bold leading-[120%] text-gray-600 md:text-[56px]">
        Desarrollo de software a medida
      </h1>
      <p className="text_md max-w-2xl text-gray-400 md:text-lg">
        Apps, sistemas internos, webs y automatizaciones.
      </p>
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <a
          href={mailtoHref("Quiero un proyecto")}
          className="rounded-full bg-red px-6 py-3 text_md font-semibold text-gray-100 hover:opacity-90"
        >
          Contame tu proyecto
        </a>
        <a href="#casos" className="px-6 py-3 text_md text-gray-500 hover:text-gray-600">
          Ver casos reales →
        </a>
      </div>
    </div>
  </section>
);
