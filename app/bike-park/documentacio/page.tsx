import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentació",
  description:
    "Documentació necessària per accedir a La Sorrera Bike Park: autorització de menors i document de responsabilitat.",
};

const DOCS = [
  {
    title: "Autorització a menors",
    desc: "Si ets menor d'edat, has de portar aquesta autorització signada pel teu pare, mare o tutor/a el mateix dia de la visita.",
    href: SITE.files.minorAuth,
    cta: "Descarrega el PDF",
  },
  {
    title: "Document de responsabilitat",
    desc: "Document de responsabilitat per a l'accés i l'ús de les instal·lacions del bike park.",
    href: SITE.files.liability,
    cta: "Descarrega el PDF",
  },
];

export default function DocumentacioPage() {
  return (
    <>
      <PageHero
        eyebrow="Abans de venir"
        title="Documentació"
        subtitle="Descarrega i porta signada la documentació necessària per accedir al bike park."
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {DOCS.map((d) => (
            <a
              key={d.title}
              href={d.href}
              target="_blank"
              rel="noopener"
              className="group flex flex-col rounded-2xl border border-white/10 bg-zinc-900 p-8 transition-all hover:-translate-y-1 hover:border-amber-400/50"
            >
              <span aria-hidden className="mb-4 text-4xl">📄</span>
              <h2 className="display text-2xl text-white group-hover:text-amber-400">
                {d.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{d.desc}</p>
              <span className="mt-5 text-sm font-bold uppercase tracking-wide text-amber-400">
                {d.cta} ↓
              </span>
            </a>
          ))}
        </div>

        <p className="mt-10 text-sm text-zinc-400">
          Consulta també l&apos;
          <Link href="/avis-legal" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
            avís legal
          </Link>{" "}
          i les{" "}
          <Link href="/bike-park/normes" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
            normes del bike park
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
