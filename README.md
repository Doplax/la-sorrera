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

## Imatges de producte

Les targetes de forfait, lloguer, cursos i escola tenen foto. Les imatges es
resolen contra l'API pública de [Wikimedia Commons](https://commons.wikimedia.org)
**en temps de build**, no en execució: `next build` consulta l'API i incrusta les
URL a l'HTML, així que el lloc exportat no depèn de Commons per funcionar. Si
l'API no respon, el build continua i la targeta es dibuixa sense foto.

Cada slot de [`lib/media.ts`](lib/media.ts) apunta a un **fitxer concret** triat a
mà, no a una cerca: una cerca podria retornar una foto diferent —o inadequada— en
qualsevol build. De l'API n'obtenim URL, dimensions, autoria i llicència; els
crèdits es mostren al peu de cada pàgina perquè les llicències CC BY i CC BY-SA
ho exigeixen.

> **Són imatges de banc, provisionals.** Substitueix els fitxers del mapa
> `COMMONS_FILE` quan hi hagi fotos pròpies del club. Dos slots són fluixos: no
> hi ha cap foto decent d'e-MTB a Commons (`cursEbike` fa servir una de trail) i
> la d'`escolaInfants` és d'una cavalcada al Canadà.

## Desplegament

Cada push a `main` publica a GitHub Pages via
[GitHub Actions](.github/workflows/deploy.yml). El build de CI passa a export
estàtic amb `basePath` `/la-sorrera`; en local el lloc segueix a l'arrel.

> **Pages és només una previsualització.** Els redirects de les URL antigues de
> Mozello (`/reservar-1`, `/la-sorrera-bike-park-2/…`) necessiten servidor i
> **no s'apliquen** a Pages. Es mantenen a [`next.config.ts`](next.config.ts)
> per al hosting definitiu, on cal preservar-les per no perdre el
> posicionament.
