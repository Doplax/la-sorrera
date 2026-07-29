import type { Metadata } from "next";
import Image from "next/image";
import { InfoCard, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Escola MTB La Sorrera",
  description:
    "Escola MTB La Sorrera: extraescolars per a nens de 5 a 18 anys i activitats per a adults. Pump track, enduro i descens a La Garriga.",
};

const GALLERY = [
  "https://site-824874.mozfiles.com/files/824874/gallery2/80532124/600/CDA7210A-7809-48A0-BD54-3CD4C1F39FBF-6b2b07ea.webp",
  "https://site-824874.mozfiles.com/files/824874/gallery2/80532124/600/PHOTO-2023-06-17-10-45-35-e9aa9670.webp",
  "https://site-824874.mozfiles.com/files/824874/gallery2/80532124/600/90195FC0-4849-4EF8-8BEC-2F2DA4D21613-2598fe22.webp",
  "https://site-824874.mozfiles.com/files/824874/gallery2/80532124/600/PHOTO-2023-06-17-13-39-55-f8650857.webp",
];

export default function EscolaPage() {
  return (
    <>
      <PageHero
        eyebrow="Descobreix el teu màxim potencial!"
        title="Escola MTB La Sorrera"
        subtitle="Oferim extraescolars per a nens i activitats per a adults amb totes les disciplines que et poden fer vibrar: pump track, enduro i descens."
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          <InfoCard title="Escola 5–18 anys" href="/escola/infants-i-joves">
            Aprenentatge segur i divertit, desenvolupament de tècnica, equilibri
            i control. Grups reduïts i instructors certificats.
          </InfoCard>
          <InfoCard title="Escola adults" href="/escola/adults">
            A partir de 16 anys. Classes adaptades a tots els nivells, amb
            millora de tècnica i confiança en circuits i trails.
          </InfoCard>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-2xl text-white">El nostre estil</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Tracte familiar i de confiança, no només una relació de servei.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-2xl text-white">Per què triar La Sorrera?</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Descobreixes el teu màxim potencial sobre la bici, amb activitats
              pensades per gaudir i aprendre alhora. No esperis més! Vine a
              provar una classe i comprova que no t&apos;ho voldràs perdre!
            </p>
          </div>
        </div>
      </Section>

      <Section title="Zona de tecnificació i pumptrack" tinted>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {GALLERY.map((src, i) => (
            <div
              key={src}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
            >
              <Image
                src={src}
                alt={`Zona de tecnificació i pumptrack de La Sorrera, imatge ${i + 1}`}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
