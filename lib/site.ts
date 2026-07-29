export const SITE = {
  name: "La Sorrera Bike Park",
  tagline: "Bike park del Club BTT La Garriga",
  season: {
    label: "Temporada 2025 – 2026",
    open: "21 de setembre de 2025",
    close: "31 de maig de 2026",
  },
  hours: {
    bikePark: "De dimarts a diumenge i festius, de 9.00 a 15.00 h",
    lifts: "De dimarts a diumenge i festius, de 9.00 a 14.30 h",
    shop: "De dimarts a dissabte de 9.00 a 13.00 h · De dilluns a divendres de 16.30 a 20.00 h",
  },
  contact: {
    club: "Club BTT La Garriga",
    address: "C/ Maduixers 10, 08530 La Garriga (Barcelona)",
    phoneBikePark: "+34 639 779 310",
    phoneSchool: "+34 684 411 705",
    email: "infolasorrerabikepark@gmail.com",
    mapsUrl: "https://maps.google.com/?q=La+Sorrera+Bike+Park+La+Garriga",
    hashtag: "#LSBPTEAM",
  },
  social: {
    instagram: "https://www.instagram.com/lasorrera_bikepark/",
    facebook: "https://www.facebook.com/La-Sorrera-Bike-Park-102884447749076/",
    youtube: "https://www.youtube.com/channel/UC0jOUcnvT6wCHelFqcpnUaQ",
  },
  // La reserva i el pagament segueixen al sistema actual (Mozello) fins que es migri
  booking: {
    forfaitCatalog: "https://www.lasorrerabikepark.com/reservar-1/category/forfait/",
    forfaitWeekend: "https://www.lasorrerabikepark.com/reservar-1/item/forfait/946009/",
    forfaitWeek: "https://www.lasorrerabikepark.com/reservar-1/item/forfait/947017/",
    rental: "https://www.lasorrerabikepark.com/reservar-1/params/category/166503/",
  },
  files: {
    minorAuth: "https://site-824874.mozfiles.com/files/824874/autoritzacio_menors_CAT.pdf",
    liability: "https://site-824874.mozfiles.com/files/824874/RESPONSABILITAT_DOC__CAT.pdf",
    protocol: "https://site-824874.mozfiles.com/files/824874/PROTOCOL_D_ACCIDENTS_CAT.pdf",
    boschCert: "https://site-824874.mozfiles.com/files/824874/Certificate-1.pdf",
    trackMap: "https://site-824874.mozfiles.com/files/824874/medium/mapa_la_sorrera_ok_2022.jpg",
  },
};

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavItem[];
};

export const NAV: NavItem[] = [
  { label: "Inici", href: "/" },
  {
    label: "Reservar",
    href: "/reservar",
    children: [
      { label: "Forfait Bike Park", href: SITE.booking.forfaitCatalog, external: true },
      { label: "Lloguer de material", href: SITE.booking.rental, external: true },
    ],
  },
  {
    label: "Bike Park",
    href: "/bike-park",
    children: [
      { label: "Mapa de pistes", href: "/bike-park/mapa" },
      { label: "Documentació", href: "/bike-park/documentacio" },
      { label: "Normes", href: "/bike-park/normes" },
      { label: "Protocol d'evacuació", href: "/bike-park/protocol-evacuacio" },
      { label: "Soci La Sorrera", href: "/bike-park/soci" },
    ],
  },
  {
    label: "Cursos",
    href: "/cursos",
    children: [
      { label: "Cursos de bicicleta", href: "/cursos/bicicleta" },
      { label: "Cursos d'e-bike", href: "/cursos/e-bike" },
    ],
  },
  {
    label: "Escola",
    href: "/escola",
    children: [
      { label: "Escola 5–18 anys", href: "/escola/infants-i-joves" },
      { label: "Escola adults", href: "/escola/adults" },
    ],
  },
  { label: "Contacte", href: "/contacte" },
  { label: "FAQs", href: "/faqs" },
];
