import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Soci La Sorrera — Club BTT La Garriga",
  description:
    "Fes-te soci del Club BTT La Garriga: entrenaments, tecnificació, equip de competició de DH i tramitació de la llicència FCC-UCI.",
};

const JUNTA = [
  { role: "President", name: "Marc Guasch" },
  { role: "Vicepresident", name: "Litus Oriol" },
  { role: "Secretària", name: "Helena Guasch" },
  { role: "Tresorer", name: "Lluis Guasch" },
  { role: "Vocal", name: "Helena Font" },
];

export default function SociPage() {
  return (
    <>
      <PageHero
        eyebrow="Soci La Sorrera"
        title="Club BTT La Garriga"
        subtitle="Som un club esportiu sense ànim de lucre amb una iniciativa molt clara: promoure l'esport de muntanya i el ciclisme de muntanya."
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-2xl text-white">Qui som</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Actualment tenim diferents grups, cadascun amb nivells concrets, de{" "}
              <strong className="text-zinc-200">BTT, enduro i DH</strong>. A més,
              formem part d&apos;un gran equip de competició de DH, promocionat
              per La Sorrera Bike Park, format per nens d&apos;11 a 17 anys.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-2xl text-white">Filosofia</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              El Club BTT La Garriga neix per donar suport, tecnificació,
              experiència i vivències a tots els amants del ciclisme i de la
              muntanya, amb una atenció especial al món del descens i
              l&apos;enduro gràcies al patrocinador La Sorrera Bike Park i altres
              marques com FOX o GALFER.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-2xl text-white">Valors</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Promoure l&apos;esport de muntanya i el ciclisme, sobretot en les
              modalitats menys abundants com el descens i l&apos;enduro.
              Juntament amb La Sorrera Bike Park gaudim d&apos;un espai i una
              sinergia que ofereix una gran experiència als nostres socis i a
              socis d&apos;altres clubs ciclistes.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-2xl text-white">Activitats</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Els socis del club poden gaudir d&apos;entrenaments, cursets,
              tecnificació amb professionals, stages amb personalitats
              internacionals i molt més. Sempre enfocats al món de la bicicleta
              de muntanya, amb trobades i formacions conjuntes amb altres clubs
              ciclistes dels voltants i internacionals.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Tramitació llicència FCC-UCI" tinted>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="leading-relaxed text-zinc-300">
              Vols competir a les carreres de la FCC i els seus clubs associats?
              Nosaltres et gestionem la llicència sense cap mena de problema i de
              forma ràpida:{" "}
              <strong className="text-white">
                preus marcats per la federació, més un càrrec de 10 € per la
                gestió
              </strong>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <CtaButton href={`mailto:${SITE.contact.email}`} external>
                Vull més informació
              </CtaButton>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h3 className="display text-xl text-white">Junta directiva</h3>
            <ul className="mt-4 space-y-2.5">
              {JUNTA.map((m) => (
                <li key={m.role} className="flex justify-between gap-4 text-sm">
                  <span className="text-zinc-400">{m.role}</span>
                  <span className="font-semibold text-zinc-200">{m.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
