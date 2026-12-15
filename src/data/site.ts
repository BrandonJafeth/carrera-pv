import { SITE_URL } from './site-url.mjs'

const CLD = 'https://res.cloudinary.com/dkwvaxxdw/image/upload'
const ROUTE_DEMO = typeof process !== 'undefined' && process.env.ROUTE_DEMO === '1'

/** Inserta transformaciones de Cloudinary en una URL de /image/upload/. */
export function cld(url: string, transforms: string): string {
  return url.replace('/image/upload/', `/image/upload/${transforms}/`)
}

const formatCRC = (n: number) =>
  new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    maximumFractionDigits: 0,
  })
    .format(n)
    // Afiche: "₡10 000" con espacio fino, sin espacio tras el símbolo
    .replace(/\s/g, ' ')
    .replace(/^₡ /, '₡')

const waMsg = encodeURIComponent('Hola, quiero información sobre la Carrera y Caminata Pueblo Viejo.')

export const site = {
  url: SITE_URL,
  name: 'Carrera y Caminata Pueblo Viejo',
  shortName: 'Pueblo Viejo',
  description:
    'Carrera y caminata de 7 km en Pueblo Viejo, Nicoya, Guanacaste. Domingo 27 de diciembre de 2026, 7:00 a. m. Inscríbete desde ₡10 000.',
  locale: 'es-CR',

  logo: `${CLD}/v1797345183/Logo_Carrera_y_Caminata_Pueblo_Viejo_mmnigp.png`,
  heroImage: {
    src: `${CLD}/v1797346096/605971888_2146823702515357_6845070650322330043_n_kjjqsh.jpg`,
    width: 1920,
    height: 1280,
    alt: 'Grupo de corredores y caminantes de la edición anterior posando bajo el arco inflable de salida, sobre la gramilla y con árboles de fondo',
    credit: 'Foto: Obregon Photo',
  },
  // TODO: reemplazar por arte final de 1200×630
  get ogImage() {
    return cld(this.logo, 'c_pad,b_rgb:F8F5E7,w_1200,h_630,f_jpg,q_auto')
  },

  event: {
    distance: '7 KM',
    distanceKm: 7,
    startISO: '2026-12-27T07:00:00-06:00',
    endISO: '2026-12-27T11:00:00-06:00', // TODO: confirmar hora de cierre con el organizador
    /** Ventana "¡Hoy es la carrera!" */
    raceDayEndISO: '2026-12-27T12:00:00-06:00',
    dateLong: 'DOMINGO 27 DE DICIEMBRE 2026 · 7:00 AM',
    dayShort: '27 DIC',
    dayLabel: 'Domingo',
    time: '7:00 AM',
    timeLabel: 'Salida',
    place: 'Pueblo Viejo, Nicoya',
    region: 'Guanacaste',
    country: 'CR',
    // TODO: punto exacto de salida (lat, lng) — usado en JSON-LD y en "Abrir salida en Google Maps"
    start: null as null | { lat: number; lng: number; label: string },
    ics: '/pueblo-viejo-2026.ics',
    organizer: 'Carrera y Caminata Pueblo Viejo', // TODO: nombre real del comité organizador
  },

  prices: {
    basic: { name: 'Paquete básico', amount: 10000, label: formatCRC(10000) },
    shirt: { name: 'Paquete con camiseta', amount: 15000, label: formatCRC(15000) },
  },

  sinpe: {
    number: '8510-4928',
    raw: '85104928',
    holder: 'Diana Acosta',
  },

  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSfZZydyoxSqz7Njl3EU2ERD_rz92QfN9lWWNprtuJSftel_6w/viewform',

  contacts: [
    {
      name: 'Ronald Acosta',
      phone: '8813-2105',
      tel: 'tel:+50688132105',
      whatsapp: `https://wa.me/50688132105?text=${waMsg}`,
    },
    {
      name: 'Víctor Juárez',
      phone: '6011-0220',
      tel: 'tel:+50660110220',
      whatsapp: `https://wa.me/50660110220?text=${waMsg}`,
    },
  ],
  whatsappPrimary: `https://wa.me/50688132105?text=${waMsg}`,

  social: {
    instagram: {
      url: 'https://www.instagram.com/carrera_atleticapv26/',
      handle: '@carrera_atleticapv26',
    },
  },
  reel: {
    url: 'https://www.instagram.com/reel/Dgr_BVgRuh6/',
    // TODO: captura del reel subida a Cloudinary (miniatura de la fachada)
    thumbnail: null as string | null,
  },

  route: {
    /**
     * Activar cuando exista el GPX real en src/data/route/ (ver README).
     * Para probar el mapa con la ruta sintética: `ROUTE_DEMO=1 npm run dev` (nunca en producción).
     */
    ready: false || ROUTE_DEMO,
    gpx: ROUTE_DEMO ? '_ejemplo.gpx' : 'ruta-pueblo-viejo.gpx',
    demo: ROUTE_DEMO,
    terrain: 'Por confirmar', // TODO: ej. "calle lastreada y asfalto"
    level: 'Apto para todo nivel',
  },

  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'La ruta', href: '/ruta' },
    { label: 'Galería', href: '/galeria' },
  ],
  cta: { label: 'Inscríbete', href: '/inscribete' },
}

export type Site = typeof site
