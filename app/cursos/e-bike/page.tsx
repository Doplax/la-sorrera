import type { Metadata } from "next";
import { BookingConditions, PriceTable } from "@/components/CoursePricing";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cursos d'e-bike",
  description:
    "Tarifes 2026 dels cursos d'e-bike a La Sorrera Bike Park: classes individuals, parelles, col·lectives, grupals i packs.",
};

const CONDICIONS = [
  "Els packs no són vàlids el cap de setmana.",
  "Cal fer paga i senyal per Bizum (si sou més d'un, Bizum conjunt).",
  "Les reserves són individuals; en cas de no assistir, es perd.",
  "Cancel·lació 24 h prèvies al curs: no es retorna l'import, es canvia la data.",
  "Cancel·lació prèvia de 72 h: es retorna l'import.",
  "IVA inclòs al preu.",
];

export default function CursosEbikePage() {
  return (
    <>
      <PageHero
        eyebrow="Tarifes 2026"
        title="Cursos d'e-bike"
        subtitle="Classes específiques per a bicicleta elèctrica de muntanya. Els preus són per persona, amb IVA, monitor i àrea de tecnificació inclosos."
      />

      <Section>
        <div className="space-y-8">
          <PriceTable
            title="Classes soltes"
            columns={["2 hores", "3 hores", "4 hores"]}
            rows={[
              { label: "Individual (1 pax)", values: ["80 €", "110 €", null] },
              { label: "Parelles (2 pax)", values: ["60 €", "90 €", null] },
              { label: "Col·lectiva (3–5 pax)", values: ["50 €", "80 €", null] },
              { label: "Grupal (6–10 pax)", values: ["40 €", "70 €", "80 €"] },
            ]}
            footnotes={[
              "Sessió de 2 hores: forfait per 15 €. Sessions de 3 i 4 hores: forfait e-bike inclòs (remuntador no inclòs).",
              "El forfait és vàlid únicament durant la durada de la sessió.",
            ]}
          />

          <PriceTable
            title="Packs de classes e-bike (bono)"
            columns={["6 hores", "9 hores", "12 hores"]}
            rows={[
              { label: "Individual (1 pax)", values: ["200 €", "290 €", null] },
              { label: "Parelles (2 pax)", values: ["145 €", "240 €", null] },
              { label: "Col·lectiva (3–5 pax)", values: ["110 €", "200 €", null] },
              { label: "Grupal (6–10 pax)", values: ["75 €", "160 €", "200 €"] },
            ]}
            footnotes={[
              "Els packs caduquen als 2 mesos: aprofita'ls abans no s'acabi el temps!",
              "Per considerar un pack col·lectiu, els integrants han d'estar junts durant el total de sessions.",
              "Condicions de lloguer de material a consultar.",
            ]}
          />

          <PriceTable
            title="Vols afegir…? Lloguer de material"
            columns={["Sessió 2 h", "Sessió 3 h", "Sessió 4 h"]}
            rows={[
              { label: "Proteccions", values: ["10 €", "20 €", "30 €"] },
              { label: "Bicicleta", values: ["30 €", "40 €", "50 €"] },
              { label: "Pack lloguer", values: ["30 €", "50 €", "70 €"] },
            ]}
          />

          <BookingConditions items={CONDICIONS} />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <CtaButton
            href={`mailto:${SITE.contact.email}?subject=Reserva curs e-bike`}
            external
          >
            Reserva el teu curs
          </CtaButton>
          <p className="text-sm text-zinc-400">
            Indica&apos;ns nom, edat, nivell, tipus de bicicleta i horari
            preferent. Consultes:{" "}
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
