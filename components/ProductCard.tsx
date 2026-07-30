import Image from "next/image";
import Link from "next/link";
import type { Media } from "@/lib/media";

export type Product = {
  title: string;
  desc: string;
  href: string;
  external?: boolean;
  /** Etiqueta de categoria: "Forfait", "Lloguer", "Curs"… */
  badge?: string;
  /** Preu o durada: "des de 25 €", "2 h", "Grups reduïts"… */
  meta?: string;
  cta?: string;
};

export function ProductCard({
  product,
  media,
  priority = false,
}: {
  product: Product;
  media: Media | null;
  priority?: boolean;
}) {
  const { title, desc, href, external, badge, meta, cta } = product;

  const card = (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-base">
        {media ? (
          <Image
            src={media.src}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          // Commons no ha respost durant el build: es manté la forma de la targeta
          <div aria-hidden className="h-full w-full bg-gradient-to-br from-surface to-base" />
        )}
        {/* Degradat perquè el badge es llegeixi sobre qualsevol foto */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-base/80 via-transparent to-transparent"
        />
        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-base/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="display text-2xl text-white transition-colors group-hover:text-brand">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{desc}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="text-sm font-semibold text-strong">{meta}</span>
          <span className="text-sm font-bold uppercase tracking-wide text-brand">
            {cta ?? (external ? "Reservar ↗" : "Veure més →")}
          </span>
        </div>
      </div>
    </article>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className="block h-full">
        {card}
      </a>
    );
  }
  return (
    <Link href={href} className="block h-full">
      {card}
    </Link>
  );
}

/**
 * Crèdits d'autoria. Les llicències CC BY i CC BY-SA de Commons obliguen a
 * citar autor i llicència, així que això no és opcional mentre facem servir
 * imatges de banc.
 */
export function ImageCredits({ media }: { media: Media[] }) {
  if (media.length === 0) return null;
  return (
    <p className="mt-10 text-xs leading-relaxed text-faint">
      Imatges provisionals de{" "}
      <a
        href="https://commons.wikimedia.org"
        target="_blank"
        rel="noopener"
        className="underline underline-offset-2 hover:text-muted"
      >
        Wikimedia Commons
      </a>
      :{" "}
      {media.map((m, i) => (
        <span key={m.sourceUrl}>
          {i > 0 && " · "}
          <a
            href={m.sourceUrl}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 hover:text-muted"
          >
            {m.author}
          </a>{" "}
          ({m.license})
        </span>
      ))}
      .
    </p>
  );
}
