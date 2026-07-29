import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "site-824874.mozfiles.com",
      },
    ],
  },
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
};

export default nextConfig;
