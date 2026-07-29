# La Sorrera Bike Park

Web del bike park del Club BTT La Garriga, feta amb Next.js 15 i Tailwind 4.

**Previsualització:** https://doplax.github.io/la-sorrera/

Substitueix el lloc actual a [lasorrerabikepark.com](https://www.lasorrerabikepark.com),
fet amb Mozello. La reserva i el pagament de forfaits segueixen al sistema de
Mozello fins que es migrin.

## Desenvolupament

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Color

Tot el color del lloc surt d'un sol bloc `@theme` a
[`app/globals.css`](app/globals.css). Els components no tenen literals de
color: fan servir tokens semàntics.

| Token | Ús |
| --- | --- |
| `base` | fons de pàgina, text sobre els botons de marca |
| `surface` | targetes, hero, footer |
| `line`, `faint` | vores i text molt tènue |
| `muted`, `body`, `strong`, `bright` | text, de secundari a destacat |
| `brand`, `brand-hover` | acció i accent |
| `danger`, `safe` (+ `-soft`) | només nivells de risc del protocol d'evacuació |

Per recolorir el lloc sencer només cal canviar aquest bloc.

## Desplegament

Cada push a `main` publica a GitHub Pages via
[GitHub Actions](.github/workflows/deploy.yml). El build de CI passa a export
estàtic amb `basePath` `/la-sorrera`; en local el lloc segueix a l'arrel.

> **Pages és només una previsualització.** Els redirects de les URL antigues de
> Mozello (`/reservar-1`, `/la-sorrera-bike-park-2/…`) necessiten servidor i
> **no s'apliquen** a Pages. Es mantenen a [`next.config.ts`](next.config.ts)
> per al hosting definitiu, on cal preservar-les per no perdre el
> posicionament.
