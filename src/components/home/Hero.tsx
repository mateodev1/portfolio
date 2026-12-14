import type { CSSProperties } from "react";
import { mailtoHref } from "@/lib/mailto";
import { CodeLinesBackground } from "../CodeLinesBackground";

const enter = (index: number) => ({ "--enter-index": index }) as CSSProperties;

export const Hero = () => (
  <section
    id="inicio"
    className="relative w-full overflow-hidden px-5 py-24 md:py-36"
  >
    <CodeLinesBackground seed={7} rows={14} />
    <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
      <p className="hero-enter subtitle text-red" style={enter(0)}>Mateo Pedehontaa · Software Developer</p>
      <h1
        className="hero-enter font-[Asap] text-[36px] font-bold leading-[120%] text-gray-600 md:text-[56px]"
        style={enter(1)}
      >
        Desarrollo de software a medida
      </h1>
      <p className="hero-enter text_md max-w-2xl text-gray-400 md:text-lg" style={enter(2)}>
        Apps, sistemas internos, webs y automatizaciones.
      </p>
      <div className="hero-enter flex flex-col items-center gap-3 sm:flex-row" style={enter(3)}>
        <a
          href={mailtoHref("Quiero un proyecto")}
          className="btn-press rounded-full bg-red px-6 py-3 text_md font-semibold text-gray-100 hover:opacity-90"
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
