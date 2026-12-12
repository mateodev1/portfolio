import { mailtoHref } from "@/lib/mailto";

export const Hero = () => (
  <section
    id="inicio"
    className="w-full bg-[url('/bg/Intro.png')] bg-cover bg-no-repeat px-5 py-24 md:py-36"
  >
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
      <p className="subtitle text-red">Software a medida para pymes</p>
      <h1 className="font-[Asap] text-[36px] font-bold leading-[120%] text-gray-600 md:text-[56px]">
        El sistema que tu negocio necesita, en semanas y no en meses
      </h1>
      <p className="text_md max-w-2xl text-gray-400 md:text-lg">
        Con inteligencia artificial, hacer software a medida hoy es mucho más rápido que antes.
        Yo lo diseño, lo construyo y lo dejo funcionando en producción, para que lo uses desde el
        primer día.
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
