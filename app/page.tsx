import Image from "next/image";
import { CtaButton, InfoCard, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

const HERO_IMG =
  "https://site-824874.mozfiles.com/files/824874/inlinepictures/medium/62798646-8213cf3c70e331b5f8b2b34bacbe7df7.png";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <Image
          src={HERO_IMG}
          alt="Rider baixant una pista de La Sorrera Bike Park"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/30" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
          <p className="display text-2xl text-amber-400 sm:text-3xl">
            {SITE.season.label}
          </p>
          <h1 className="display mt-2 text-7xl leading-[0.9] text-white sm:text-9xl">
            Obert
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-300 sm:text-xl">
            Del <strong className="text-white">{SITE.season.open}</strong> al{" "}
            <strong className="text-white">{SITE.season.close}</strong>. Circuits
            de descens per a tots els nivells a La Garriga.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CtaButton href={SITE.booking.forfaitCatalog} external>
              Reserva el teu forfait
            </CtaButton>
            <CtaButton href="/bike-park" variant="outline">
              Coneix el bike park
            </CtaButton>
          </div>
        </div>
      </section>

      {/* Accessos ràpids */}
      <Section title="Què vols fer?">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard title="Forfait Weekend" href={SITE.booking.forfaitWeekend} external>
            Forfait de cap de setmana per gaudir de totes les pistes del bike park.
          </InfoCard>
          <InfoCard title="Forfait Week" href={SITE.booking.forfaitWeek} external>
            Forfait entre setmana: pistes més tranquil·les i el mateix desnivell.
          </InfoCard>
          <InfoCard title="Cursos" href="/cursos">
            Cursos de tècnica de bicicleta i e-bike per millorar el teu nivell.
          </InfoCard>
          <InfoCard title="Escola La Sorrera" href="/escola">
            Escola de BTT per a infants, joves i adults durant tota la temporada.
          </InfoCard>
        </div>
      </Section>

      {/* Presentació */}
      <Section tinted>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="display text-3xl text-white sm:text-4xl">
              L&apos;espai que estaves esperant
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              La Sorrera Bike Park neix el 2016 per convertir-se en una àrea de
              referència en les modalitats de downhill i enduro. Situat a La
              Garriga (Vallès Oriental), a només 30 minuts de Barcelona i a 1 km
              de l&apos;estació de tren R3, t&apos;oferim més de 27 km de pistes
              amb servei de remuntador, peralts de fusta, passarel·les i salts
              per a tots els nivells.
            </p>
            <div className="mt-6">
              <CtaButton href="/bike-park" variant="outline">
                Descobreix el bike park
              </CtaButton>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "+27 km", label: "de pistes" },
              { value: "25 €", label: "forfait cap de setmana" },
              { value: "30 €", label: "forfait entre setmana" },
              { value: "9–15 h", label: "de dimarts a diumenge" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center"
              >
                <p className="display text-4xl text-amber-400">{s.value}</p>
                <p className="mt-1 text-sm uppercase tracking-wide text-zinc-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Lloguer + soci */}
      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-3xl text-white">Lloguer de material</h2>
            <p className="mt-3 leading-relaxed text-zinc-400">
              No tens bici de descens o et falta protecció? Lloga el material
              directament al bike park i vine només amb ganes de baixar.
            </p>
            <div className="mt-6">
              <CtaButton href={SITE.booking.rental} external>
                Llogar material
              </CtaButton>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
            <h2 className="display text-3xl text-white">Fes-te soci</h2>
            <p className="mt-3 leading-relaxed text-zinc-400">
              Fes-te soci de La Sorrera a través del {SITE.contact.club} i gaudeix
              d&apos;avantatges al bike park durant tota la temporada.
            </p>
            <div className="mt-6">
              <CtaButton href="/bike-park/soci" variant="outline">
                Més informació
              </CtaButton>
            </div>
          </div>
        </div>
      </Section>

      {/* Xarxes socials */}
      <Section title="Xarxes socials">
        <p className="-mt-4 mb-8 max-w-2xl text-zinc-400">
          Segueix-nos per estar al dia de novetats, esdeveniments i l&apos;estat de
          les pistes.
        </p>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { label: "Instagram", handle: "@lasorrera_bikepark", href: SITE.social.instagram },
            { label: "Facebook", handle: "La Sorrera Bike Park", href: SITE.social.facebook },
            { label: "YouTube", handle: "La Sorrera Bike Park", href: SITE.social.youtube },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener"
              className="group rounded-2xl border border-white/10 bg-zinc-900 p-6 transition-all hover:-translate-y-1 hover:border-amber-400/50"
            >
              <p className="display text-2xl text-white group-hover:text-amber-400">
                {s.label}
              </p>
              <p className="mt-1 text-sm text-zinc-400">{s.handle}</p>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
