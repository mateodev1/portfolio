import Link from "next/link";
import { mailtoHref } from "@/lib/mailto";

const links = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#planes", label: "Planes" },
  { href: "/#casos", label: "Casos" },
  { href: "/sobre-mi/", label: "Sobre mí" },
];

export const Header = () => (
  <header className="sticky top-0 z-20 w-full border-b border-gray-300 bg-gray-200/90 backdrop-blur">
    <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
      <Link href="/" className="font-Inconsolata text-xl text-gray-600">
        mat<span className="text-red">dev</span>
      </Link>
      <div className="flex items-center gap-4 md:gap-8">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`text_sm text-gray-500 hover:text-gray-600 ${href.startsWith("/#") ? "hidden md:inline" : ""}`}
          >
            {label}
          </Link>
        ))}
        <a
          href={mailtoHref("Quiero un proyecto")}
          className="btn-press rounded-full bg-red px-4 py-2 text_sm font-semibold text-gray-100 hover:opacity-90"
        >
          Escribime
        </a>
      </div>
    </nav>
  </header>
);
