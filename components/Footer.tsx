import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

const SOCIAL = [
  {
    label: "Instagram",
    href: SITE.social.instagram,
    icon: (
      <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1Zm0 1.8c-3.1 0-3.5 0-4.8.1-1.1.1-1.5.2-1.9.3-.5.2-.8.4-1.1.7-.3.3-.6.7-.7 1.1-.1.4-.3.9-.3 1.9-.1 1.2-.1 1.6-.1 4.8s0 3.5.1 4.8c.1 1.1.2 1.5.3 1.9.2.5.4.8.7 1.1.3.3.7.6 1.1.7.4.1.9.3 1.9.3 1.2.1 1.6.1 4.8.1s3.5 0 4.8-.1c1.1-.1 1.5-.2 1.9-.3.5-.2.8-.4 1.1-.7.3-.3.6-.7.7-1.1.1-.4.3-.9.3-1.9.1-1.2.1-1.6.1-4.8s0-3.5-.1-4.8c-.1-1.1-.2-1.5-.3-1.9-.2-.5-.4-.8-.7-1.1-.3-.3-.7-.6-1.1-.7-.4-.1-.9-.3-1.9-.3-1.2-.1-1.6-.1-4.8-.1Zm0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.2-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
    ),
  },
  {
    label: "Facebook",
    href: SITE.social.facebook,
    icon: (
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.9V11H8v3h2.5v7h3Z" />
    ),
  },
  {
    label: "YouTube",
    href: SITE.social.youtube,
    icon: (
      <path d="M21.6 7.2s-.2-1.4-.8-2c-.7-.8-1.6-.8-2-.9C16 4.1 12 4.1 12 4.1s-4 0-6.8.2c-.4.1-1.3.1-2 .9-.6.6-.8 2-.8 2S2.2 8.9 2.2 10.5v1.5c0 1.7.2 3.3.2 3.3s.2 1.4.8 2c.7.8 1.7.8 2.1.9 1.6.2 6.7.2 6.7.2s4 0 6.8-.2c.4-.1 1.3-.1 2-.9.6-.6.8-2 .8-2s.2-1.7.2-3.3v-1.5c0-1.7-.2-3.3-.2-3.3ZM10 14.6V8.9l5.2 2.9L10 14.6Z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Marca */}
          <div>
            <p className="display text-3xl text-white">
              La Sorrera <span className="text-amber-400">Bike Park</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              {SITE.tagline}. Circuits de descens, cursos i escola de BTT per a
              totes les edats a La Garriga.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-amber-400 hover:text-amber-400"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Contacte */}
          <div>
            <h2 className="display text-lg text-white">Contacte</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li className="font-semibold text-zinc-300">{SITE.contact.club}</li>
              <li>{SITE.contact.address}</li>
              <li>
                <a href={`tel:${SITE.contact.phoneBikePark.replace(/\s/g, "")}`} className="hover:text-amber-400">
                  {SITE.contact.phoneBikePark}
                </a>{" "}
                (bike park)
              </li>
              <li>
                <a href={`tel:${SITE.contact.phoneSchool.replace(/\s/g, "")}`} className="hover:text-amber-400">
                  {SITE.contact.phoneSchool}
                </a>{" "}
                (escola i cursos)
              </li>
              <li>
                <a href={`mailto:${SITE.contact.email}`} className="break-all hover:text-amber-400">
                  {SITE.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Enllaços */}
          <div>
            <h2 className="display text-lg text-white">Enllaços</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-zinc-400">
              {NAV.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-amber-400">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/avis-legal" className="hover:text-amber-400">
                  Avís legal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.contact.club} — {SITE.name}
          </p>
          <p>
            {SITE.season.label}: obert del {SITE.season.open} al {SITE.season.close}
          </p>
        </div>
      </div>
    </footer>
  );
}
