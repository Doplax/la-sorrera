import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Normes",
  description:
    "Normativa d'ús de La Sorrera Bike Park: equipament obligatori, velocitat, comportament a pista i conservació de l'entorn.",
};

const NORMES = [
  {
    title: "En marxa",
    text: "És obligatori sempre l'ús del casc i d'un equip apropiat de protecció dins de la instal·lació.",
  },
  {
    title: "Equip apropiat",
    text: "Algunes bicicletes són millors que altres segons el terreny. Només perquè puguis veure la pista no significa que puguis anar-hi amb la teva bici.",
  },
  {
    title: "Les teves possibilitats",
    text: "No utilitzis les pistes on no et sentis prou segur, i no deixis que ningú t'aconselli el contrari. Utilitza totes les proteccions.",
  },
  {
    title: "Velocitat",
    text: "Tingues sempre una velocitat que et permeti reaccionar davant d'un obstacle o de canvis en les condicions de la pista.",
  },
  {
    title: "Coneix la pista",
    text: "Mai et posis al límit en pistes amb què no estàs familiaritzat. Reconeix l'itinerari que fas per primera vegada a una velocitat més baixa.",
  },
  {
    title: "Baixa la velocitat",
    text: "Mai saps què o qui hi ha després de la corba o del canvi de rasant. Baixa la velocitat quan no puguis veure més enllà.",
  },
  {
    title: "Atenció pluja",
    text: "Incrementa la teva atenció i baixa la velocitat els dies de pluja: les passarel·les de fusta, en estar molles, poden relliscar.",
  },
  {
    title: "Observa",
    text: "Para i observa totes les parts de la pista que apareixen col·locades com a desafiament, abans de començar.",
  },
  {
    title: "Preparat",
    text: "Treballa bé els obstacles i els trucs. Troba maneres de practicar els moviments amb menys dificultat, o fes-ho més lentament, abans d'encarar un tram tècnic.",
  },
  {
    title: "Riders",
    text: "Estigues atent als altres riders de la pista. Si algú et saluda darrere teu, vol dir que vol avançar-te: posa't a un costat segur de la pista i deixa'l passar.",
  },
  {
    title: "Neteja",
    text: "No deixis rastre de brutícia ni marques excessives amb derrapades o trucs innecessaris. Segueix els itineraris marcats i no en formis de nous.",
  },
];

const ENTORN = [
  "Prohibit malmetre l'entorn.",
  "Cedir el pas a tota persona vulnerable (senderistes).",
  "Respectar la flora i la fauna de l'entorn.",
  "Respectar el medi evitant qualsevol acció perjudicial.",
  "Prohibit abocar deixalles a l'entorn: qualsevol deixalla que generis durant la baixada, guarda-la fins arribar al punt de trobada (Bar Zone).",
  "Contenidor de separació de residus al punt de trobada (Bar Zone).",
  "Conservació de la flora: respecta-la.",
];

export default function NormesPage() {
  return (
    <>
      <PageHero
        eyebrow="Seguretat"
        title="Normativa"
        subtitle="Les normes del bike park existeixen per garantir la teva seguretat i la de la resta de riders. Llegeix-les abans de la primera baixada."
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NORMES.map((n, i) => (
            <div key={n.title} className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <p className="display text-sm text-amber-400">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="display mt-1 text-xl text-white">{n.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{n.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Conservació de l'entorn i bones pràctiques" tinted>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ENTORN.map((e) => (
            <li key={e} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
              <span aria-hidden className="mt-0.5 text-amber-400">✔</span>
              {e}
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-sm leading-relaxed text-zinc-300">
          <p>
            <strong className="text-red-400">Atenció:</strong> la infracció
            d&apos;alguna de les normes de conducta i comportament del bike park
            suposa la pèrdua del forfait, l&apos;expulsió de les instal·lacions de
            La Sorrera i la interposició de les pertinents accions legals que se&apos;n
            puguin derivar.
          </p>
        </div>
      </Section>
    </>
  );
}
