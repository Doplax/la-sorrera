import Link from "next/link";

export function PageHero({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-surface pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {eyebrow && (
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-brand">
            {eyebrow}
          </p>
        )}
        <h1 className="display text-4xl text-white sm:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function Section({
  title,
  children,
  tinted = false,
}: {
  title?: string;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section className={tinted ? "bg-surface/60" : undefined}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {title && <h2 className="display mb-8 text-3xl text-white sm:text-4xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function CtaButton({
  href,
  external,
  variant = "primary",
  children,
}: {
  href: string;
  external?: boolean;
  variant?: "primary" | "outline";
  children: React.ReactNode;
}) {
  const cls =
    variant === "primary"
      ? "inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold uppercase tracking-wide text-base transition-colors hover:bg-brand-hover"
      : "inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-brand hover:text-brand";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function InfoCard({
  title,
  href,
  external,
  children,
}: {
  title: string;
  href?: string;
  external?: boolean;
  children?: React.ReactNode;
}) {
  const body = (
    <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/5">
      <h3 className="display text-2xl text-white transition-colors group-hover:text-brand">
        {title}
      </h3>
      {children && <div className="mt-3 text-sm leading-relaxed text-muted">{children}</div>}
      {href && (
        <span className="mt-auto pt-4 text-sm font-bold uppercase tracking-wide text-brand">
          {external ? "Reservar ↗" : "Més informació →"}
        </span>
      )}
    </div>
  );

  if (!href) return body;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className="block h-full">
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className="block h-full">
      {body}
    </Link>
  );
}
