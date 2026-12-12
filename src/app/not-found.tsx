import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center">
      <p className="subtitle text-red">Error 404</p>
      <h1 className="title_md text-gray-600">No encontramos esta página</h1>
      <Link href="/" className="text_md text-blue hover:underline">
        Volver al inicio
      </Link>
    </section>
  );
}
