import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reservar forfait",
  description:
    "Reserva el teu forfait de La Sorrera Bike Park: forfait weekend, forfait week i lloguer de material.",
};

const OPTIONS = [
  {
    title: "Forfait Weekend",
    desc: "Accés a totes les pistes del bike park durant el cap de setmana i festius.",
    href: SITE.booking.forfaitWeekend,
  },
  {
    title: "Forfait Week",
    desc: "Accés al bike park entre setmana, amb les pistes més tranquil·les.",
    href: SITE.booking.forfaitWeek,
  },
  {
    title: "Lloguer de material",
    desc: "Bicicletes de descens, cascs integrals i proteccions per a totes les mides.",
    href: SITE.booking.rental,
  },
];

export default function ReservarPage() {
  return (
    <>
      <PageHero
        eyebrow={SITE.season.label}
        title="Reservar forfait"
        subtitle={`El bike park està obert del ${SITE.season.open} al ${SITE.season.close}. Reserva el teu forfait o el lloguer de material en línia.`}
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {OPTIONS.map((o) => (
            <div
              key={o.title}
              className="flex flex-col rounded-2xl border border-white/10 bg-zinc-900 p-8"
            >
              <h2 className="display text-3xl text-white">{o.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-zinc-400">{o.desc}</p>
              <div className="mt-6">
                <CtaButton href={o.href} external>
                  Reservar
                </CtaButton>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6 text-sm leading-relaxed text-zinc-300">
          <p>
            <strong className="text-amber-400">Important:</strong> abans de la
            teva primera visita, revisa la{" "}
            <a href="/bike-park/documentacio" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
              documentació necessària
            </a>{" "}
            i les{" "}
            <a href="/bike-park/normes" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
              normes del bike park
            </a>
            . La reserva es tramita a la plataforma de pagament segura del club.
          </p>
        </div>
      </Section>
    </>
  );
}
