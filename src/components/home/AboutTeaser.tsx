import Image from "next/image";
import Link from "next/link";

export const AboutTeaser = () => (
  <section id="quien-soy" className="w-full bg-gray-100 px-5 py-20">
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
      <Image
        src="/avatar.png"
        alt="Mateo Pedehontaa"
        width={120}
        height={120}
        className="h-[120px] w-[120px] rounded-full object-cover"
      />
      <div className="flex flex-col gap-3">
        <p className="subtitle text-red">Quién soy</p>
        <p className="text_md text-gray-500">
          Soy Mateo Pedehontaa, desarrollador full stack. Llevo productos de un prototipo a
          producción, para empresas como Declix y para proyectos propios como Agro Previsión. Uso
          IA todos los días para construir más rápido, sin descuidar lo que hace que un sistema
          funcione bien.
        </p>
        <Link href="/sobre-mi/" className="text_sm text-blue hover:underline">
          Ver mi experiencia y perfil técnico →
        </Link>
      </div>
    </div>
  </section>
);
