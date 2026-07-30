import type { NextConfig } from "next";

// GitHub Pages serveix el lloc sota /la-sorrera i només accepta fitxers
// estàtics, així que el build de CI passa a export estàtic. En local
// (`npm run dev`) el lloc segueix a l'arrel i amb totes les funcions de Next.
const isPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isPages ? "/la-sorrera" : "";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    basePath,
    // Les rutes es generen com a carpetes amb index.html perquè Pages les serveixi
    trailingSlash: true,
  }),
  images: {
    // L'optimitzador d'imatges de Next necessita servidor: en export es desactiva
    ...(isPages && { unoptimized: true }),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "site-824874.mozfiles.com",
      },
      {
        // Imatges de producte servides per Wikimedia Commons
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
  // ATENCIÓ: els redirects necessiten servidor i NO s'apliquen a GitHub Pages.
  // Es mantenen per al desplegament definitiu (Vercel, Netlify o el hosting
  // propi) on sí que cal preservar les URL antigues de Mozello.
  ...(!isPages && {
    async redirects() {
      return [
        // Rutes antigues de Mozello -> rutes noves
        { source: "/reservar-1", destination: "/reservar", permanent: true },
        { source: "/reservar-1/:path*", destination: "/reservar", permanent: true },
        { source: "/la-sorrera-bike-park-2", destination: "/bike-park", permanent: true },
        { source: "/la-sorrera-bike-park-2/documentacio", destination: "/bike-park/documentacio", permanent: true },
        { source: "/la-sorrera-bike-park-2/normes", destination: "/bike-park/normes", permanent: true },
        { source: "/la-sorrera-bike-park-2/protocol-devacuacio-en-cas-daccident", destination: "/bike-park/protocol-evacuacio", permanent: true },
        { source: "/la-sorrera-bike-park-2/tracks", destination: "/bike-park/mapa", permanent: true },
        { source: "/la-sorrera-bike-park-2/tracks/link", destination: "/bike-park/mapa", permanent: true },
        { source: "/la-sorrera-bike-park-2/soci-la-sorrera", destination: "/bike-park/soci", permanent: true },
        { source: "/la-sorrera-bike-park-2/soci-la-sorrera/club-btt-la-garriga", destination: "/bike-park/soci", permanent: true },
        { source: "/cursos/cursos-bicicleta", destination: "/cursos/bicicleta", permanent: true },
        { source: "/cursos/cursos-e-bike", destination: "/cursos/e-bike", permanent: true },
        { source: "/escola/escola-5-18-anys", destination: "/escola/infants-i-joves", permanent: true },
        { source: "/escola/escola-adults", destination: "/escola/adults", permanent: true },
        { source: "/contacte/faqs", destination: "/faqs", permanent: true },
        { source: "/contacte/avis-legal", destination: "/avis-legal", permanent: true },
      ];
    },
  }),
};

export default nextConfig;
