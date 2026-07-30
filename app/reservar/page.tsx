import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { ImageCredits, ProductCard, type Product } from "@/components/ProductCard";
import { getCredits, getMedia, type ProductSlot } from "@/lib/media";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reservar forfait",
  description:
    "Reserva el teu forfait de La Sorrera Bike Park: forfait weekend, forfait week i lloguer de material.",
};

const OPTIONS: Array<Product & { slot: ProductSlot }> = [
  {
    slot: "forfaitWeekend",
    badge: "Forfait",
    title: "Forfait Weekend",
    desc: "Accés a totes les pistes del bike park durant el cap de setmana i festius.",
    meta: "Dissabtes, diumenges i festius",
    href: SITE.booking.forfaitWeekend,
    external: true,
  },
  {
    slot: "forfaitWeek",
    badge: "Forfait",
    title: "Forfait Week",
    desc: "Accés al bike park entre setmana, amb les pistes més tranquil·les.",
    meta: "De dimarts a divendres",
    href: SITE.booking.forfaitWeek,
    external: true,
  },
  {
    slot: "lloguer",
    badge: "Lloguer",
    title: "Lloguer de material",
    desc: "Bicicletes de descens, cascs integrals i proteccions per a totes les mides.",
    meta: "Bici, casc i proteccions",
    href: SITE.booking.rental,
    external: true,
  },
];

export default async function ReservarPage() {
  const media = await Promise.all(OPTIONS.map((o) => getMedia(o.slot)));
  const credits = await getCredits(OPTIONS.map((o) => o.slot));

  return (
    <>
      <PageHero
        eyebrow={SITE.season.label}
        title="Reservar forfait"
        subtitle={`El bike park està obert del ${SITE.season.open} al ${SITE.season.close}. Reserva el teu forfait o el lloguer de material en línia.`}
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {OPTIONS.map((o, i) => (
            <ProductCard key={o.title} product={o} media={media[i]} priority={i === 0} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-brand/30 bg-brand/5 p-6 text-sm leading-relaxed text-body">
          <p>
            <strong className="text-brand">Important:</strong> abans de la
            teva primera visita, revisa la{" "}
            <a href="/bike-park/documentacio" className="font-semibold text-brand underline-offset-4 hover:underline">
              documentació necessària
            </a>{" "}
            i les{" "}
            <a href="/bike-park/normes" className="font-semibold text-brand underline-offset-4 hover:underline">
              normes del bike park
            </a>
            . La reserva es tramita a la plataforma de pagament segura del club.
          </p>
        </div>

        <ImageCredits media={credits} />
      </Section>
    </>
  );
}
