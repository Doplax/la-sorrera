import type { Metadata } from "next";
import { CtaButton, InfoCard, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cursos",
  description:
    "Classes individuals, col·lectives, grupals i packs de tècnica MTB a La Sorrera Bike Park: descens, enduro, e-bike, XC i pumptrack.",
};

const DISCIPLINES = ["Descens", "Enduro", "E-Bike", "XC", "Pumptrack"];

export default function CursosPage() {
  return (
    <>
      <PageHero
        eyebrow="Classes individuals · Col·lectives · Grupals · Packs"
        title="Cursos"
        subtitle="A La Sorrera Bike Park t'ajudem a millorar la teva tècnica, guanyar confiança i gaudir encara més de la bici. Ja siguis principiant o vulguis perfeccionar el teu estil, les classes s'adapten al teu nivell i als teus objectius."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h2 className="display text-2xl text-white">Disciplines</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {DISCIPLINES.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-amber-400"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Cada sessió està pensada perquè notis millores des del primer
                dia.
              </p>
            </div>

            <div>
              <h2 className="display text-2xl text-white">Instructors certificats</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Formació personalitzada amb monitors titulats, en grups reduïts i
                adaptats al teu nivell.
              </p>
            </div>

            <div>
              <h2 className="display text-2xl text-white">Horaris i funcionament</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Les classes es realitzen de dilluns a diumenge, entre les 9.00 i
                les 17.00 h.
              </p>
            </div>

            <div>
              <h2 className="display text-2xl text-white">Un entorn ideal per progressar</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                La Sorrera Bike Park, situada a La Garriga (Vallès Oriental),
                ofereix circuits per a tots els nivells.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            <InfoCard title="Cursos de bicicleta" href="/cursos/bicicleta">
              Classes de tècnica de DH, enduro, XC i ciclocròs-gravel. Consulta
              les tarifes 2026 i els packs de classes.
            </InfoCard>
            <InfoCard title="Cursos d'e-bike" href="/cursos/e-bike">
              Treu el màxim partit de la teva e-bike amb seguretat. Tarifes 2026
              i packs específics per a bicicleta elèctrica.
            </InfoCard>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <CtaButton href={`mailto:${SITE.contact.email}?subject=Reserva curs`} external>
            Reserva el teu curs
          </CtaButton>
          <p className="text-sm text-zinc-400">
            Per a més informació o consultes:{" "}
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
