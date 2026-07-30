/**
 * Imatges de producte servides per l'API pública de Wikimedia Commons.
 *
 * Les fotos es resolen en temps de BUILD: `next build` consulta l'API, incrusta
 * les URL a l'HTML i el lloc exportat no depèn de Commons en temps d'execució.
 *
 * Cada slot apunta a un fitxer concret escollit a mà (no una cerca), perquè el
 * resultat sigui estable entre builds: una cerca podria retornar una foto
 * diferent —o inadequada— en qualsevol moment. De l'API n'obtenim la URL de la
 * miniatura, les dimensions i, sobretot, l'autoria i la llicència, que les
 * llicències CC BY i CC BY-SA obliguen a mostrar.
 *
 * PROVISIONAL: són imatges de banc per donar sensació de catàleg real. Quan hi
 * hagi fotos pròpies del club, substitueix els fitxers d'aquest mapa.
 */

export type ProductSlot =
  | "forfaitWeekend"
  | "forfaitWeek"
  | "lloguer"
  | "cursBici"
  | "cursEbike"
  | "escolaInfants"
  | "escolaAdults";

/** Títol del fitxer a Commons, sense el prefix "File:". */
const COMMONS_FILE: Record<ProductSlot, string> = {
  forfaitWeekend: "Downhill cycling Jasna.jpg",
  forfaitWeek: "Les Valls del Foix - 116.jpg",
  lloguer: "DownhillMountainBike 2010 Commencal Supreme DH v2.jpg",
  cursBici: "2017AllJapanMTBChampionshipsKushimaYuki.jpg",
  // TODO: no hi ha cap foto decent d'e-MTB a Commons; de moment, una de trail.
  cursEbike: "Capçaleres del Foix - 113.jpg",
  escolaInfants:
    "Mountain biking kids in Whistler's Canada Day parade (29787832258).jpg",
  escolaAdults: "Sandy Ridge Celebration - Summer 2014 (14429774627).jpg",
};

export type Media = {
  src: string;
  width: number;
  height: number;
  /** Autor tal com el declara Commons; cal per a les llicències CC BY / BY-SA. */
  author: string;
  license: string;
  /** Pàgina del fitxer a Commons, per enllaçar-hi el crèdit. */
  sourceUrl: string;
};

const API = "https://commons.wikimedia.org/w/api.php";
const THUMB_WIDTH = 1600;

/** Neteja l'HTML que Commons retorna al camp d'autoria. */
function plainText(html: string | undefined): string {
  if (!html) return "Autor desconegut";
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchFromCommons(file: string): Promise<Media | null> {
  const url =
    `${API}?action=query&format=json&origin=*` +
    `&titles=${encodeURIComponent(`File:${file}`)}` +
    `&prop=imageinfo&iiprop=url%7Csize%7Cextmetadata&iiurlwidth=${THUMB_WIDTH}`;

  const res = await fetch(url, {
    headers: { "User-Agent": "lasorrerabikepark.com (web del Club BTT La Garriga)" },
  });
  if (!res.ok) throw new Error(`Commons ha respost ${res.status}`);

  const data = await res.json();
  const pages = data?.query?.pages ?? {};
  const page = Object.values(pages)[0] as
    | { imageinfo?: Array<Record<string, unknown>> }
    | undefined;
  const info = page?.imageinfo?.[0];
  if (!info?.thumburl) throw new Error(`Sense imatge per a "${file}"`);

  const meta = (info.extmetadata ?? {}) as Record<string, { value?: string }>;
  return {
    src: info.thumburl as string,
    width: (info.thumbwidth as number) ?? THUMB_WIDTH,
    height: (info.thumbheight as number) ?? Math.round(THUMB_WIDTH * 0.66),
    author: plainText(meta.Artist?.value),
    license: plainText(meta.LicenseShortName?.value) || "Vegeu Commons",
    sourceUrl:
      (info.descriptionurl as string) ??
      `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
  };
}

// Una sola petició per fitxer encara que diverses pàgines demanin el mateix slot.
const cache = new Map<ProductSlot, Promise<Media | null>>();

/**
 * Retorna la imatge del slot, o `null` si Commons no respon.
 *
 * No llança mai: si l'API falla, el build ha de continuar i la targeta es
 * dibuixa sense foto. Un desplegament no pot dependre d'un servei de tercers.
 */
export function getMedia(slot: ProductSlot): Promise<Media | null> {
  const hit = cache.get(slot);
  if (hit) return hit;

  const pending = fetchFromCommons(COMMONS_FILE[slot]).catch((err) => {
    console.warn(`[media] slot "${slot}" sense imatge: ${err.message}`);
    return null;
  });
  cache.set(slot, pending);
  return pending;
}

/** Crèdits dels slots indicats, deduplicats, per al peu de la pàgina. */
export async function getCredits(slots: ProductSlot[]) {
  const media = await Promise.all(slots.map(getMedia));
  const seen = new Set<string>();
  return media.filter((m): m is Media => {
    if (!m || seen.has(m.sourceUrl)) return false;
    seen.add(m.sourceUrl);
    return true;
  });
}
