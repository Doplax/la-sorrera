export type PriceRow = {
  label: string;
  values: (string | null)[];
};

export function PriceTable({
  title,
  columns,
  rows,
  footnotes,
}: {
  title: string;
  columns: string[];
  rows: PriceRow[];
  footnotes?: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6 sm:p-8">
      <h3 className="display text-2xl text-white">{title}</h3>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400">
              <th className="py-3 pr-4 font-semibold">Modalitat</th>
              {columns.map((c) => (
                <th key={c} className="py-3 pr-4 text-right font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-white/5 last:border-0">
                <td className="py-3 pr-4 font-medium text-zinc-200">{r.label}</td>
                {r.values.map((v, i) => (
                  <td key={i} className="py-3 pr-4 text-right">
                    {v ? (
                      <span className="font-bold text-amber-400">{v}</span>
                    ) : (
                      <span className="text-zinc-600">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnotes && footnotes.length > 0 && (
        <ul className="mt-4 space-y-1 text-xs leading-relaxed text-zinc-500">
          {footnotes.map((f) => (
            <li key={f}>· {f}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function BookingConditions({ items }: { items: string[] }) {
  return (
    <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6 sm:p-8">
      <h3 className="display text-xl text-amber-400">Condicions de reserva</h3>
      <ul className="mt-4 grid gap-2.5 text-sm leading-relaxed text-zinc-300 sm:grid-cols-2">
        {items.map((c) => (
          <li key={c} className="flex items-start gap-3">
            <span aria-hidden className="mt-0.5 text-amber-400">•</span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
