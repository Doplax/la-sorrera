import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Avís legal",
  description: "Avís legal del lloc web de La Sorrera Bike Park.",
};

export default function AvisLegalPage() {
  return (
    <>
      <PageHero title="Avís legal" />

      <Section>
        <div className="prose-invert mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-zinc-400">
          <div>
            <h2 className="display text-xl text-white">Titularitat</h2>
            <p className="mt-3">
              www.lasorrerabikepark.com és un domini d&apos;Internet titularitat
              de La Sorrera Bike Park SL, amb NIF B66791229 i domicili al carrer
              Maduixers, s/n, 08530 La Garriga (Barcelona). Telèfon: +34 93 871
              51 83.
            </p>
          </div>

          <div>
            <h2 className="display text-xl text-white">
              Copyright i drets de propietat intel·lectual
            </h2>
            <p className="mt-3">
              Tots els continguts, marques de serveis i logotips inclosos en
              aquesta web són propietat exclusiva de La Sorrera Bike Park SL. En
              queda prohibida la utilització sense permís previ, així com la
              reproducció, duplicació, còpia, venda, revenda o aprofitament amb
              finalitat comercial. Es prohibeix la modificació, còpia,
              reproducció, descàrrega, transmissió, distribució o transformació
              dels continguts sense l&apos;autorització del titular.
            </p>
          </div>

          <div>
            <h2 className="display text-xl text-white">Confidencialitat</h2>
            <p className="mt-3">
              La Sorrera Bike Park SL es compromet a mantenir les dades que
              se&apos;ns facilitin sota la màxima confidencialitat i a no
              cedir-les a tercers, d&apos;acord amb la normativa vigent en matèria
              de protecció de dades de caràcter personal.
            </p>
          </div>

          <div>
            <h2 className="display text-xl text-white">Continguts</h2>
            <p className="mt-3">
              La Sorrera Bike Park SL vetlla per evitar errors en els continguts
              que es publiquen en aquesta web. Queda prohibida la publicació de
              continguts amenaçadors, obscens, difamatoris, pornogràfics,
              xenòfobs o atemptatoris contra els drets de tercers.
            </p>
          </div>

          <div>
            <h2 className="display text-xl text-white">Cookies</h2>
            <p className="mt-3">
              Aquesta web no utilitza cookies ni altres mitjans tècnics que
              permetin identificar usuaris concrets.
            </p>
          </div>

          <div>
            <h2 className="display text-xl text-white">Responsabilitat</h2>
            <p className="mt-3">
              La Sorrera Bike Park SL no garanteix l&apos;absència de virus o
              altres elements que puguin causar danys en els sistemes
              informàtics dels usuaris.
            </p>
            <p className="mt-3">
              <strong className="text-zinc-200">Condicions bike park:</strong> La
              Sorrera Bike Park no es fa responsable de qualsevol accident que
              sigui derivat d&apos;un ús inadequat, una acció temerària o de
              trobar-se sota els efectes de l&apos;alcohol o de substàncies
              estupefaents.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
