import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { ImageCredits, ProductCard, type Product } from "@/components/ProductCard";
import { getCredits, getMedia, type ProductSlot } from "@/lib/media";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cursos",
  description:
    "Classes individuals, col·lectives, grupals i packs de tècnica MTB a La Sorrera Bike Park: descens, enduro, e-bike, XC i pumptrack.",
};

const DISCIPLINES = ["Descens", "Enduro", "E-Bike", "XC", "Pumptrack"];

const COURSES: Array<Product & { slot: ProductSlot }> = [
  {
    slot: "cursBici",
    badge: "Curs",
    title: "Cursos de bicicleta",
    desc: "Classes de tècnica de DH, enduro, XC i ciclocròs-gravel. Consulta les tarifes 2026 i els packs de classes.",
    meta: "Individual, en grup o per packs",
    href: "/cursos/bicicleta",
    cta: "Veure tarifes →",
  },
  {
    slot: "cursEbike",
    badge: "Curs",
    title: "Cursos d'e-bike",
    desc: "Treu el màxim partit de la teva e-bike amb seguretat. Tarifes 2026 i packs específics per a bicicleta elèctrica.",
    meta: "Específic per a bici elèctrica",
    href: "/cursos/e-bike",
    cta: "Veure tarifes →",
  },
];

export default async function CursosPage() {
  const media = await Promise.all(COURSES.map((c) => getMedia(c.slot)));
  const credits = await getCredits(COURSES.map((c) => c.slot));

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
                    className="rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-brand"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Cada sessió està pensada perquè notis millores des del primer
                dia.
              </p>
            </div>

            <div>
              <h2 className="display text-2xl text-white">Instructors certificats</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Formació personalitzada amb monitors titulats, en grups reduïts i
                adaptats al teu nivell.
              </p>
            </div>

            <div>
              <h2 className="display text-2xl text-white">Horaris i funcionament</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Les classes es realitzen de dilluns a diumenge, entre les 9.00 i
                les 17.00 h.
              </p>
            </div>

            <div>
              <h2 className="display text-2xl text-white">Un entorn ideal per progressar</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                La Sorrera Bike Park, situada a La Garriga (Vallès Oriental),
                ofereix circuits per a tots els nivells.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {COURSES.map((c, i) => (
              <ProductCard key={c.title} product={c} media={media[i]} priority={i === 0} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <CtaButton href={`mailto:${SITE.contact.email}?subject=Reserva curs`} external>
            Reserva el teu curs
          </CtaButton>
          <p className="text-sm text-muted">
            Per a més informació o consultes:{" "}
            <a
              href={`tel:${SITE.contact.phoneSchool.replace(/\s/g, "")}`}
              className="font-semibold text-brand hover:underline"
            >
              {SITE.contact.phoneSchool}
            </a>
          </p>
        </div>

        <ImageCredits media={credits} />
      </Section>
    </>
  );
}
