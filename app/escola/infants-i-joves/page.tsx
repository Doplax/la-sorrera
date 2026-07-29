import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Escola 5–18 anys",
  description:
    "Programes d'entrenament MTB per a nens i joves de 5 a 18 anys: iniciació, pump track, enduro, descens i tecnificació XC. Temporada setembre – juny.",
};

const PROGRAMES = [
  {
    title: "Iniciació al MTB",
    ages: "5–13 anys",
    schedule: "Dimarts, 17.30–18.30 h",
    price: "45 €/mes",
    desc: "Programa destinat als nens i nenes que s'inicien en el món de la bicicleta de muntanya. A través del pump track i la zona de tecnificació, els riders aprenen les primeres tècniques d'equilibri, posició, girs i control en terrenys irregulars.",
  },
  {
    title: "Sessions de Pump Track",
    ages: "Nivell avançat",
    schedule: "Dilluns, 18.00–18.45 h",
    price: "60 €/mes",
    note: "Lloguer de bici inclòs al preu",
    desc: "Activitat dinàmica, divertida i complementària al descens i a l'enduro. Cada dilluns, els riders aprenen la tècnica del pumping per generar velocitat sense pedalar, millorant l'equilibri, el control i el flow.",
  },
  {
    title: "Entrenaments d'Enduro",
    ages: "5–18 anys",
    schedule: "Dijous, 17.30–19.00 h",
    price: "50 €/mes",
    note: "Lloguer de bici i proteccions disponible",
    desc: "Sessions setmanals dedicades a gaudir de l'activitat per excel·lència del bike park: l'enduro. Una combinació d'habilitats tècniques, control en baixades i resistència en pujades.",
  },
  {
    title: "Entrenaments de Descens",
    ages: "5–18 anys",
    schedule: "1 dissabte + 1 diumenge al mes (9.00–13.00 o 9.30–12.30 h)",
    price: "80 €/mes",
    note: "Lloguer de bici i proteccions disponible",
    desc: "L'activitat reina de La Sorrera Bike Park. Dos dies al mes dedicats a aprendre les tècniques principals del descens, millorant la posició, el control, els salts i les traçades.",
  },
  {
    title: "Tecnificació XC",
    ages: "Nivell avançat",
    schedule: "Dimarts, sessió d'1 h 30 min",
    price: "50 €/mes",
    desc: "Programa destinat a riders amb experiència o que ja competeixen en curses de Cross Country (XC).",
  },
];

export default function EscolaInfantsPage() {
  return (
    <>
      <PageHero
        eyebrow="Escola 5–18 anys"
        title="Programes d'entrenament MTB"
        subtitle="Programes per a totes les edats i nivells: des de la iniciació fins a la competició. Pump track, enduro, descens i tecnificació XC amb grups reduïts. Temporada: setembre – juny."
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          {PROGRAMES.map((p) => (
            <div
              key={p.title}
              className="flex flex-col rounded-2xl border border-white/10 bg-zinc-900 p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="display text-2xl text-white">{p.title}</h2>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                    {p.ages}
                  </p>
                </div>
                <p className="display rounded-full bg-amber-400 px-4 py-1 text-lg text-zinc-950">
                  {p.price}
                </p>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
              <div className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-sm">
                <p className="text-zinc-300">
                  <span className="font-semibold text-white">Horari:</span> {p.schedule}
                </p>
                {p.note && <p className="text-amber-400">{p.note}</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900 p-6 text-sm text-zinc-300">
          <strong className="text-white">Temporada:</strong> setembre – juny ·{" "}
          <strong className="text-white">Grups reduïts</strong> i adaptats per
          nivell
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <CtaButton href={`mailto:${SITE.contact.email}?subject=Inscripció escola 5-18 anys`} external>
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
