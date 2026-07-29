import type { Metadata } from "next";
import { CtaButton, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Protocol d'evacuació en cas d'accident",
  description:
    "Protocol d'actuació davant d'una urgència mèdica al recinte de La Sorrera Bike Park: quan trucar al 112, al 061 o al Camp Base.",
};

const NIVELLS = [
  {
    level: "Risc alt",
    color: "border-red-500/40 bg-red-500/5",
    accent: "text-red-400",
    items: [
      "Pèrdues de coneixement",
      "Trastorn sobtat del comportament (agressivitat, alteració psicomotriu, atacs d'epilèpsia, convulsions…)",
      "Dificultat respiratòria i/o desmai",
      "Traumatismes cranials amb signes de gravetat (alteració de la consciència, nàusees, vòmits…)",
    ],
    action:
      "Truca primer al 112 i seguidament al Camp Base del bike park per informar del ciclista afectat i col·laborar amb l'evacuació més ràpida. El 112 mobilitza bombers, policia local, ambulància i, si escau, helicòpter: valora amb consciència i serenitat l'estat del ciclista abans de trucar. En cas de dubte, truca primer sempre al Camp Base.",
  },
  {
    level: "Risc mitjà",
    color: "border-amber-400/40 bg-amber-400/5",
    accent: "text-amber-400",
    items: [
      "Traumatismes greus i/o fractures – luxacions (dolor intens, deformitat evident)",
      "Lesions severes dels teixits tous (grans talls, cremades importants…)",
    ],
    action:
      "Avisa primer el Camp Base i seguidament es trucarà al 061 per activar una ambulància, si la situació ho requereix. Els remuntadors del bike park extrauran el ciclista, sempre que pugui aixecar-se, i el portaran al Camp Base, des d'on s'evacuarà amb transport privat, pel propi bike park o amb ambulància.",
  },
  {
    level: "Risc baix",
    color: "border-emerald-500/40 bg-emerald-500/5",
    accent: "text-emerald-400",
    items: [
      "Febre, dolor abdominal o mal de cap, diarrees i/o vòmits",
      "Traumatismes lleus (cops) i lesions lleus dels teixits tous (ferides, picades, talls…)",
    ],
    action:
      "S'apliquen els primers auxilis segons la patologia al Camp Base, s'alerta el 061 si cal i es comunica a la família. Si hi ha una ferida que requereixi sutura o valoració mèdica, un familiar o acompanyant acostarà el ciclista al centre mèdic pertinent.",
  },
];

export default function ProtocolPage() {
  return (
    <>
      <PageHero
        eyebrow="Seguretat"
        title="Protocol d'evacuació"
        subtitle="Com actuar davant d'una urgència mèdica dins del recinte del bike park."
      />

      <Section>
        {/* Telèfons d'emergència */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-red-500/40 bg-red-500/5 p-8 text-center">
            <p className="display text-6xl text-red-400">112</p>
            <p className="mt-2 font-bold uppercase tracking-wide text-white">
              Emergència mèdica
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              La vida del ciclista està en perill
            </p>
          </div>
          <div className="rounded-2xl border border-amber-400/40 bg-amber-400/5 p-8 text-center">
            <p className="display text-6xl text-amber-400">061</p>
            <p className="mt-2 font-bold uppercase tracking-wide text-white">
              Urgència mèdica
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              No necessita assistència immediata
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {NIVELLS.map((n) => (
            <div key={n.level} className={`rounded-2xl border p-8 ${n.color}`}>
              <h2 className={`display text-2xl ${n.accent}`}>{n.level}</h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                {n.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden className={`mt-1 ${n.accent}`}>•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-zinc-300">
                <strong className="text-white">Com actuar:</strong> {n.action}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Punts de referència" tinted>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="display text-xl text-white">Camp Base</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Zona de recollida dels forfaits — C/ Maduixers s/n, 08530 La
              Garriga.
            </p>
            <a
              href={`tel:${SITE.contact.phoneBikePark.replace(/\s/g, "")}`}
              className="mt-3 inline-block font-bold text-amber-400 hover:underline"
            >
              {SITE.contact.phoneBikePark}
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="display text-xl text-white">Centre mèdic més pròxim</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Hospital de Granollers — C/ Francesc Ribas s/n, 08402 Granollers.
            </p>
            <a href="tel:+34938425000" className="mt-3 inline-block font-bold text-amber-400 hover:underline">
              +34 938 42 50 00
            </a>
          </div>
        </div>

        <div className="mt-8">
          <CtaButton href={SITE.files.protocol} external variant="outline">
            Descarrega el protocol complet (PDF)
          </CtaButton>
        </div>
      </Section>
    </>
  );
}
