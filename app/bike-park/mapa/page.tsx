import type { Metadata } from "next";
import Image from "next/image";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mapa de pistes",
  description:
    "Mapa de les pistes de descens i enduro de La Sorrera Bike Park, a La Garriga.",
};

export default function MapaPage() {
  return (
    <>
      <PageHero
        eyebrow="Tracks"
        title="Mapa de pistes"
        subtitle="Consulta el traçat de les pistes del bike park abans de la teva primera baixada."
      />

      <Section>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white">
          <Image
            src={SITE.files.trackMap}
            alt="Mapa de les pistes de La Sorrera Bike Park"
            width={1600}
            height={1100}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full"
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <CtaButton href={SITE.files.trackMap} external variant="outline">
            Obre el mapa en gran
          </CtaButton>
          <CtaButton href={SITE.booking.forfaitCatalog} external>
            Reserva el teu forfait
          </CtaButton>
        </div>
      </Section>
    </>
  );
}
