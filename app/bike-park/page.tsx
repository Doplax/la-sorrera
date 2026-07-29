import type { Metadata } from "next";
import { CtaButton, InfoCard, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "El bike park",
  description:
    "La Sorrera Bike Park, a La Garriga (Vallès Oriental): més de 27 km de pistes de downhill i enduro, remuntador i circuits per a tots els nivells.",
};

const STATS = [
  { value: "+27 km", label: "de pistes" },
  { value: "2016", label: "any de naixement" },
  { value: "30 min", label: "de Barcelona" },
  { value: "1 km", label: "de l'estació de tren R3" },
];

export default function BikeParkPage() {
  return (
    <>
      <PageHero
        eyebrow={SITE.contact.club}
        title="La Sorrera Bike Park"
        subtitle="L'espai que estaves esperant: pistes de descens i enduro per a riders de tots els nivells, a La Garriga."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4 leading-relaxed text-zinc-300">
            <p>
              La Sorrera Bike Park neix el 2016 per convertir-se en una àrea de
              referència en les modalitats de <strong className="text-white">downhill</strong> i{" "}
              <strong className="text-white">enduro</strong>: obrim pistes de descens per a
              riders de tots els nivells.
            </p>
            <p>
              Pistes que complementem amb un recorregut d&apos;enduro, on les
              e-bikes podran fer el seu propi remunte, que captivarà tots els
              practicants de l&apos;especialitat.
            </p>
            <p>
              Situat a La Garriga, comarca del Vallès Oriental, a només 30 minuts
              de Barcelona i amb unes excel·lents vies d&apos;accés, t&apos;oferim
              les millors condicions per practicar el teu esport. A només 1 km de
              l&apos;estació de tren R3.
            </p>
            <p>
              Els peralts de fusta, passarel·les i salts de diferents altures
              estan dissenyats perquè gaudeixis del teu nivell de pilotatge amb un
              risc controlat.
            </p>
            <p>
              Perquè puguis aprofitar al màxim els més de 27 km de pistes,
              disposem de servei de remuntador amb vehicles adaptats que circulen
              per la carretera fins al punt alt del bike park.
            </p>
            <p className="display text-2xl text-amber-400">
              La Sorrera Bike Park, l&apos;espai que estaves esperant!
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <CtaButton href={SITE.booking.forfaitCatalog} external>
                Forfait bike park
              </CtaButton>
              <CtaButton href={SITE.booking.rental} external variant="outline">
                Lloguer de material
              </CtaButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center"
              >
                <p className="display text-4xl text-amber-400">{s.value}</p>
                <p className="mt-1 text-sm uppercase tracking-wide text-zinc-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Informació pràctica" tinted>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard title="Mapa de pistes" href="/bike-park/mapa">
            Consulta el traçat de totes les pistes del bike park.
          </InfoCard>
          <InfoCard title="Documentació" href="/bike-park/documentacio">
            Autorització de menors i document de responsabilitat per accedir al
            park.
          </InfoCard>
          <InfoCard title="Normes" href="/bike-park/normes">
            Les normes d&apos;ús del bike park per garantir la seguretat de
            tothom.
          </InfoCard>
          <InfoCard title="Protocol d'evacuació" href="/bike-park/protocol-evacuacio">
            Com actuar en cas d&apos;accident dins les instal·lacions.
          </InfoCard>
          <InfoCard title="Soci La Sorrera" href="/bike-park/soci">
            Fes-te soci del Club BTT La Garriga i gaudeix d&apos;avantatges tota
            la temporada.
          </InfoCard>
        </div>
      </Section>
    </>
  );
}
