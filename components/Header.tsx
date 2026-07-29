"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";

function NavLink({
  href,
  external,
  className,
  children,
  onClick,
}: {
  href: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logotip */}
        <Link href="/" className="flex items-baseline gap-1.5" onClick={close}>
          <span className="display text-2xl leading-none text-white">La Sorrera</span>
          <span className="display text-2xl leading-none text-amber-400">Bike Park</span>
        </Link>

        {/* Navegació d'escriptori */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Menú principal">
          {NAV.map((item) => (
            <div key={item.label} className="group relative">
              <NavLink
                href={item.href}
                external={item.external}
                className={`rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-colors hover:text-amber-400 ${
                  isActive(item.href) ? "text-amber-400" : "text-zinc-200"
                }`}
              >
                {item.label}
              </NavLink>

              {item.children && (
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="min-w-56 overflow-hidden rounded-xl border border-white/10 bg-zinc-900 py-2 shadow-2xl shadow-black/50">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        href={child.href}
                        external={child.external}
                        className="block px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-amber-400"
                      >
                        {child.label}
                        {child.external && <span aria-hidden className="ml-1 text-zinc-500">↗</span>}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <a
            href={SITE.booking.forfaitCatalog}
            target="_blank"
            rel="noopener"
            className="ml-3 rounded-full bg-amber-400 px-5 py-2 text-sm font-bold uppercase tracking-wide text-zinc-950 transition-colors hover:bg-amber-300"
          >
            Reserva ara
          </a>
        </nav>

        {/* Botó de menú mòbil */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-zinc-200 hover:text-amber-400 lg:hidden"
          aria-label={open ? "Tanca el menú" : "Obre el menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menú mòbil */}
      {open && (
        <nav
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-zinc-950 lg:hidden"
          aria-label="Menú principal mòbil"
        >
          <div className="space-y-1 px-4 py-4">
            {NAV.map((item) => (
              <div key={item.label}>
                <NavLink
                  href={item.href}
                  external={item.external}
                  onClick={close}
                  className={`block rounded-md px-3 py-2.5 text-base font-semibold uppercase tracking-wide ${
                    isActive(item.href) ? "text-amber-400" : "text-zinc-100"
                  }`}
                >
                  {item.label}
                </NavLink>
                {item.children && (
                  <div className="mb-2 ml-3 border-l border-white/10 pl-3">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        href={child.href}
                        external={child.external}
                        onClick={close}
                        className="block rounded-md px-3 py-2 text-sm text-zinc-400 hover:text-amber-400"
                      >
                        {child.label}
                        {child.external && <span aria-hidden className="ml-1 text-zinc-600">↗</span>}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <a
              href={SITE.booking.forfaitCatalog}
              target="_blank"
              rel="noopener"
              onClick={close}
              className="mt-3 block rounded-full bg-amber-400 px-5 py-3 text-center text-base font-bold uppercase tracking-wide text-zinc-950"
            >
              Reserva ara
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
