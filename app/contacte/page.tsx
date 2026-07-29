import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacte",
  description:
    "Contacta amb La Sorrera Bike Park: horaris del bike park, remuntadors i botiga, telèfons i com arribar a La Garriga (Barcelona).",
};

const HORARIS = [
  { title: "Horari bike park", text: SITE.hours.bikePark },
  { title: "Horari remuntadors", text: SITE.hours.lifts },
  { title: "Horari botiga", text: SITE.hours.shop },
];

const BLOCS = [
  {
    title: "La Sorrera Bike Park",
    phone: SITE.contact.phoneBikePark,
    desc: "Reserves de forfait, lloguer de material i estat de les pistes.",
  },
  {
    title: "Escola MTB La Sorrera",
    phone: SITE.contact.phoneSchool,
    desc: "Escola per a infants i adults, cursos i tecnificació.",
  },
];

export default function ContactePage() {
  return (
    <>
      <PageHero
        eyebrow={SITE.contact.hashtag}
        title="Contacta amb nosaltres"
        subtitle="Si tens algun dubte sobre les reserves al bike park o vols informació sobre els nostres serveis, no dubtis a contactar amb nosaltres. Ens trobaràs de 9.00 a 13.00 h i de 17.00 a 19.00 h."
      />

      <Section title="Horaris">
        <div className="grid gap-5 sm:grid-cols-3">
          {HORARIS.map((h) => (
            <div key={h.title} className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <h3 className="display text-xl text-white">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{h.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-zinc-400">
          Els dies d&apos;entre setmana, per iniciar els remuntadors és necessari
          un grup mínim de 6 riders. Obertura de places per al cap de setmana
          cada dimarts a les 9.30 h.
        </p>
      </Section>

      <Section title="On trobar-nos" tinted>
        <div className="grid gap-5 lg:grid-cols-3">
          {BLOCS.map((b) => (
            <div key={b.title} className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
              <h3 className="display text-2xl text-white">{b.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{b.desc}</p>
              <a
                href={`tel:${b.phone.replace(/\s/g, "")}`}
                className="mt-4 block text-lg font-bold text-amber-400 hover:underline"
              >
                {b.phone}
              </a>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="mt-1 block break-all text-sm text-zinc-300 hover:text-amber-400"
              >
                {SITE.contact.email}
              </a>
              <p className="mt-3 text-sm text-zinc-400">{SITE.contact.address}</p>
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h3 className="display text-2xl text-white">Esdeveniments i empreses</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Si vols realitzar un esdeveniment o ets una empresa i vols llogar
              un espai a La Sorrera Bike Park, envia&apos;ns un e-mail
              indicant-nos: nom i cognom de la persona de contacte, nom de
              l&apos;empresa, telèfon, e-mail i un missatge explicant-nos què
              necessiteu.
            </p>
            <div className="mt-5">
              <CtaButton
                href={`mailto:${SITE.contact.email}?subject=Esdeveniments i empreses`}
                external
                variant="outline"
              >
                Escriu-nos
              </CtaButton>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <CtaButton href={SITE.contact.mapsUrl} external>
            Com arribar
          </CtaButton>
          <CtaButton href={SITE.files.boschCert} external variant="outline">
            Certificat Service Center e-Bosch (PDF)
          </CtaButton>
          <CtaButton href="/faqs" variant="outline">
            Preguntes freqüents
          </CtaButton>
        </div>
      </Section>
    </>
  );
}
