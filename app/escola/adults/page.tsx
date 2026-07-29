import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Escola adults",
  description:
    "Programa d'entrenament MTB per a adults a partir de 16 anys: enduro, descens, XC i Team Sènior a La Sorrera Bike Park.",
};

const GRUPS = [
  {
    title: "Enduro adults",
    day: "Dimecres",
    price: "125 €/trimestre",
    highlight: null,
    items: [
      "Sessions cada dues setmanes, d'aproximadament 2 hores",
      "Objectiu: recórrer rutes d'enduro de dificultat mitjana-alta i millorar la tècnica de descens",
      "E-bikes benvingudes",
      "Imprescindible estar federat o tenir assegurança d'accidents de MTB",
    ],
  },
  {
    title: "Team Sènior",
    day: "Dijous",
    price: "75 €/trimestre",
    highlight: "La millor opció!",
    items: [
      "Sessions de tecnificació i enduro",
      "Recomanat per a riders amb e-bike",
      "Cada dues setmanes, aproximadament 1 h 30 min",
    ],
  },
  {
    title: "XC adults",
    day: "Dijous",
    price: "75 €/trimestre",
    highlight: "Aquest és el teu grup!",
    items: [
      "Exercicis a la zona de tecnificació + sortida per corriol",
      "Cada dues setmanes, aproximadament 1 h 30 min",
    ],
  },
];

export default function EscolaAdultsPage() {
  return (
    <>
      <PageHero
        eyebrow="A partir de 16 anys"
        title="Programa d'entrenament MTB adults"
        subtitle="A La Sorrera oferim entrenaments per a adults en diferents modalitats: enduro, descens, XC i Team Sènior. Sessions pensades per millorar la tècnica i gaudir de la bicicleta en grup, amb tracte familiar i proper."
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {GRUPS.map((g) => (
            <div
              key={g.title}
              className="flex flex-col rounded-2xl border border-white/10 bg-zinc-900 p-8"
            >
              {g.highlight && (
                <p className="mb-3 self-start rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-400">
                  {g.highlight}
                </p>
              )}
              <h2 className="display text-2xl text-white">{g.title}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                {g.day}
              </p>
              <p className="display mt-4 text-3xl text-amber-400">{g.price}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/10 pt-5 text-sm leading-relaxed text-zinc-400">
                {g.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden className="mt-0.5 text-amber-400">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <CtaButton href={`mailto:${SITE.contact.email}?subject=Inscripció escola adults`} external>
            Inscriu-t&apos;hi
          </CtaButton>
          <p className="text-sm text-zinc-400">
            Consultes:{" "}
            <a
              href={`tel:${SITE.contact.phoneSchool.replace(/\s/g, "")}`}
              className="font-semibold text-amber-400 hover:underline"
            >
              {SITE.contact.phoneSchool}
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
