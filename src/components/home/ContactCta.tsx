import { EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/content";
import { mailtoHref } from "@/lib/mailto";
import { CodeLinesBackground } from "../CodeLinesBackground";
import { ExternalLink } from "../ExternalLink";
import { Reveal } from "../Reveal";

export const ContactCta = () => (
  <section
    id="contacto"
    className="relative w-full overflow-hidden px-5 py-24"
  >
    <CodeLinesBackground seed={23} rows={10} />
    <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
      <p className="subtitle text-purple">Contacto</p>
      <h2 className="title_md text-gray-600 md:text-[32px]">¿Tenés un proyecto en mente?</h2>
      <p className="text_md text-gray-400">
        Contame qué necesitás y te respondo con una propuesta concreta.
      </p>
      <a
        href={mailtoHref("Quiero un proyecto")}
        className="btn-press flex items-center gap-3 rounded-full bg-red px-6 py-3 text_md font-semibold text-gray-100 hover:opacity-90"
      >
        <EnvelopeSimple size={22} />
        <span className="break-all">{site.email}</span>
      </a>
      <div className="flex gap-6 text-gray-500">
        <ExternalLink href={site.links.linkedin} aria-label="LinkedIn" className="hover:text-gray-600">
          <LinkedinLogo size={28} />
        </ExternalLink>
        <ExternalLink href={site.links.github} aria-label="GitHub" className="hover:text-gray-600">
          <GithubLogo size={28} />
        </ExternalLink>
      </div>
    </Reveal>
  </section>
);
