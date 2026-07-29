import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Preguntes freqüents sobre La Sorrera Bike Park: reserves, forfaits, documentació, proteccions, lloguer de material i horaris.",
};

const FAQS = [
  {
    q: "S'ha de reservar per venir al bike park?",
    a: "Sí, per venir al bike park és obligatori fer la teva reserva. Només has d'entrar a «Comprar forfait».",
  },
  {
    q: "Com sé si he reservat correctament?",
    a: "En el moment de fer la compra rebràs un e-mail nostre de confirmació de la teva reserva.",
  },
  {
    q: "He de descarregar-me alguna documentació?",
    a: "Només en el cas que siguis menor d'edat.",
  },
  {
    q: "Soc menor. He de portar alguna autorització?",
    a: "Has de portar l'autorització signada pel teu pare/mare o tutor/a el mateix dia.",
  },
  {
    q: "Puc fer remuntes de forma particular?",
    a: "No. Queda totalment prohibit fer remuntes de forma particular dins les nostres instal·lacions.",
  },
  {
    q: "Es pot entrar al recinte del bike park sense reserva?",
    a: "No. Per entrar dins del recinte de La Sorrera és necessari efectuar la teva reserva prèviament.",
  },
  {
    q: "He de portar proteccions per entrar al bike park?",
    a: "Sí. T'aconsellem que portis les proteccions i l'equipació pertinents: casc integral, genolleres, colzeres i peto.",
  },
  {
    q: "Hi ha material per llogar?",
    a: "Sí. Disposem de bicicletes de descens i proteccions: casc integral, genolleres, colzeres i peto.",
  },
  {
    q: "Quin és el preu del forfait?",
    a: "El forfait de cap de setmana són 25 euros (dia/persona) i entre setmana, 30 euros.",
  },
  {
    q: "Quin és l'horari del bike park?",
    a: "L'horari del bike park és de 9.00 a 15.00 h. Els remuntadors s'inicien a les 9.00 h i fan l'última remuntada a les 14.30 h.",
  },
  {
    q: "Feu cursets?",
    a: "Sí. Realitzem cursets adaptats per a tots els nivells, tant de BTT com d'enduro-DH i per a e-bikes.",
  },
  {
    q: "Hi ha bar per dinar o esmorzar al bike park?",
    a: "Disposem de servei de bar per esmorzar o dinar durant el dia. Tenim entrepans, rebosteria i begudes.",
  },
  {
    q: "Com puc reservar un forfait entre setmana?",
    a: "Pots enviar-nos un e-mail o bé sol·licitar-ho a través del web.",
  },
  {
    q: "Quan puc comprar el meu forfait?",
    a: "Cada dimarts a les 9.30 h obrim places per al cap de setmana en curs.",
  },
  {
    q: "Què passa si no puc venir i tinc el forfait comprat?",
    a: "Sempre que el bike park no tanqui per decisions internes o per factors climatològics, el forfait no és retornable.",
  },
  {
    q: "Puc venir amb una e-bike?",
    a: "Sí. Pots accedir al bike park amb una e-bike. A més, tens un forfait especial.",
  },
];

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="T'ajudem"
        title="Preguntes freqüents"
        subtitle="Tot el que necessites saber abans de venir a La Sorrera Bike Park."
      />

      <Section>
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-white/10 bg-zinc-900 open:border-amber-400/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-zinc-100 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="text-amber-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </details>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-sm text-zinc-400">
          No trobes la resposta? Consulta la{" "}
          <Link href="/bike-park/normes" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
            normativa
          </Link>
          , la{" "}
          <Link href="/bike-park/documentacio" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
            documentació
          </Link>{" "}
          o{" "}
          <Link href="/contacte" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
            contacta amb nosaltres
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
