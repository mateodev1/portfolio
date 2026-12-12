import type { Metadata } from "next";
import { EnvelopeSimple, FileText, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { ExternalLink } from "@/components";
import { Experience } from "@/components/about/Experience";
import { Chips, Skills } from "@/components/about/Skills";
import { profile, site } from "@/content";
import { formatPeriod } from "@/lib/dates";
import { mailtoHref } from "@/lib/mailto";

const title = "Sobre mí · Mateo Pedehontaa";
const description =
  "Full Stack Developer especializado en arquitectura de software y DevOps. Experiencia, proyectos y stack técnico.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/sobre-mi/",
    siteName: "matdev",
    locale: "es_AR",
    type: "profile",
  },
};

const linkClass =
  "flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text_sm text-gray-500 hover:border-gray-400 hover:text-gray-600";

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-6">
    <h2 className="subtitle text-red">{title}</h2>
    {children}
  </section>
);

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-5 py-16">
      <header className="flex flex-col gap-4">
        <h1 className="font-[Asap] text-[36px] font-bold leading-[120%] text-gray-600 md:text-[48px]">
          {profile.name}
        </h1>
        <p className="text_md text-gray-500">{profile.headline}</p>
        <p className="text_sm text-gray-400">{profile.location} · Remoto</p>
        <div className="flex flex-wrap gap-3">
          <ExternalLink href={site.links.cv} className={linkClass}>
            <FileText size={18} /> CV
          </ExternalLink>
          <ExternalLink href={site.links.linkedin} className={linkClass}>
            <LinkedinLogo size={18} /> LinkedIn
          </ExternalLink>
          <ExternalLink href={site.links.github} className={linkClass}>
            <GithubLogo size={18} /> GitHub
          </ExternalLink>
          <a href={mailtoHref()} className={linkClass}>
            <EnvelopeSimple size={18} /> {site.email}
          </a>
        </div>
      </header>

      <Block title="Acerca de">
        <div className="flex flex-col gap-4 text_md text-gray-500">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Block>

      <Block title="Experiencia">
        <Experience items={profile.experience} />
      </Block>

      <Block title="Proyectos">
        {profile.projects.map(({ name, url, start, summary, highlights, stack }) => (
          <article key={name} className="flex flex-col gap-3 rounded-xl border border-gray-300 bg-gray-100 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="title_md text-gray-600">{name}</h3>
              <span className="text_sm text-gray-400">{formatPeriod(start, null)}</span>
            </div>
            <ExternalLink href={url} className="text_sm self-start text-blue hover:underline">
              {url.replace("https://", "")}
            </ExternalLink>
            <p className="text_md text-gray-500">{summary}</p>
            <ul className="flex list-disc flex-col gap-1 pl-5 text_sm text-gray-400">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <Chips items={stack} />
          </article>
        ))}
      </Block>

      <Block title="Stack">
        <Skills groups={profile.skills} />
      </Block>
    </div>
  );
}
