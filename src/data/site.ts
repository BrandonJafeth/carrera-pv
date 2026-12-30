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
  /** Otras formas en que la gente busca el evento (schema.org alternateName). */
  alternateNames: [
    'Carrera Pueblo Viejo',
    'Carrera Pueblo Viejo 2026',
    'Carrera Atlética Pueblo Viejo',
    'Caminata Pueblo Viejo Nicoya',
  ],
  get description() {
    return this.event.finished
      ? 'Carrera y caminata de 7 km en Pueblo Viejo, Nicoya, Guanacaste. Así se vivió el 27 de diciembre de 2026: busca tus fotos y mira la ruta.'
      : 'Carrera y caminata de 7 km en Pueblo Viejo, Nicoya, Guanacaste. Domingo 27 de diciembre de 2026, 7:00 a. m. Inscríbete desde ₡10 000.'
  },
  locale: 'es-CR',

  logo: `${CLD}/v1797345183/Logo_Carrera_y_Caminata_Pueblo_Viejo_mmnigp.png`,
  heroImage: {
    src: `${CLD}/v1797346096/605971888_2146823702515357_6845070650322330043_n_kjjqsh.jpg`,
    width: 1920,
    height: 1280,
    alt: 'Participantes de la edición 2025 junto al arco inflable de la llegada, sobre la gramilla y con árboles de fondo',
    credit: 'Foto: Obregon Photo',
    /** Versión vertical para móvil (la horizontal pierde nitidez al recortarse en pantallas altas). */
    mobile: {
      src: `${CLD}/v1797346609/608074439_2146822835848777_6902405484312519574_n_srdct4.jpg`,
      width: 1365,
      height: 2048,
    },
  },
  /** Camiseta oficial (paquete con camiseta): foto de frente y espalda, 4:3. */
  shirtImage: {
    src: `${CLD}/v1797382005/WhatsApp_Image_2026-12-15_at_6.42.18_PM_oglhtg.jpg`,
    width: 1448,
    height: 1086,
    alt: 'Camiseta oficial vista de frente y de espalda: tela negra con curvas de nivel en dorado y azul, el texto “Carrera de montaña Pueblo Viejo” en el pecho y los logos de los patrocinadores',
  },
  /** Portada después de la carrera (foto de la edición 2026). */
  recapImage: {
    src: `${CLD}/v1798667078/17_lm103t.jpg`,
    width: 1920,
    height: 1274,
    alt: 'Corredor de camiseta azul y verde, con gafas de sol y dorsal, corre por la calle en la mañana de la carrera',
    credit: 'Foto: Scarleth Arce',
  },
  /** La foto que representa al sitio: la de este año cuando ya se corrió. */
  get coverImage() {
    return this.event.finished ? this.recapImage : this.heroImage
  },
  /** Open Graph: la portada recortada a 1200×630. */
  get ogImage() {
    return cld(this.coverImage.src, 'c_fill,g_auto,w_1200,h_630,f_jpg,q_auto')
  },

  event: {
    /**
     * true = la carrera ya se corrió: la portada muestra «Así se vivió», se cierran las inscripciones
     * y el botón principal lleva a buscar fotos. Para anunciar la próxima edición: actualizar fechas y precios, y poner false.
     */
    finished: true as boolean,
    distance: '7 KM',
    distanceKm: 7,
    startISO: '2026-12-27T07:00:00-06:00',
    /** El evento termina entre las 11:00 a. m. y las 12:00 m. d. (cierre de meta). */
    endISO: '2026-12-27T12:00:00-06:00',
    /** Desde aquí el contador anuncia el cierre de meta. */
    closingISO: '2026-12-27T11:00:00-06:00',
    raceDayEndISO: '2026-12-27T12:00:00-06:00',
    finishWindow: 'Cierre de meta entre 11:00 a. m. y 12:00 m. d.',
    dateLong: 'DOMINGO 27 DE DICIEMBRE 2026 · 7:00 AM',
    dayShort: '27 DIC',
    dayLabel: 'Domingo',
    time: '7:00 AM',
    timeLabel: 'Salida',
    place: 'Pueblo Viejo, Nicoya',
    region: 'Guanacaste',
    country: 'CR',
    // Primer punto del GPX del recorrido (circuito: la llegada queda a unos 60 m).
    start: { lat: 10.118048, lng: -85.342182, label: 'Salida' } as null | {
      lat: number
      lng: number
      label: string
    },
    ics: '/pueblo-viejo-2026.ics',
    /** Apertura de inscripciones (schema.org offers.validFrom). */
    registrationOpensISO: '2026-08-05T00:00:00-06:00',
    organizer: 'Ronald Acosta',
  },

  /** Zumba al finalizar (afiche oficial). Gratis para inscritos. */
  zumba: {
    time: '9:00 a. m.',
    startISO: '2026-12-27T09:00:00-06:00',
    place: 'Salón Comunal',
    instructor: 'Yanela Briones',
    guestPrice: 2000,
    guestLabel: formatCRC(2000),
  },

  /** El evento no tiene fines de lucro: lo recaudado vuelve a la comunidad. */
  community: 'Sin fines de lucro: lo recaudado se invierte en mejoras para la comunidad de Pueblo Viejo.',

  /** Medallas agotadas para nuevas inscripciones. Si vuelve a haber, poner en false. */
  medalsSoldOut: true as boolean,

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

  /** QR que abre formUrl (verificado al decodificarlo). e_trim quita el margen; el blanco lo pone el CSS. */
  formQr: `${CLD}/e_trim/c_pad,w_400,h_400,b_white/f_png/v1797382286/WhatsApp_Image_2026-12-15_at_6.50.58_PM_lmvfjd.jpg`,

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
     * Muestra el mapa; requiere el GPX en src/data/route/ (ver README).
     * Para probar el mapa con la ruta sintética: `ROUTE_DEMO=1 npm run dev` (nunca en producción).
     */
    ready: true,
    gpx: ROUTE_DEMO ? '_ejemplo.gpx' : 'ruta-pueblo-viejo.gpx',
    demo: ROUTE_DEMO,
    /**
     * true = muestra el aviso «Trazado provisional» en el mapa.
     * En false desde el 19-12-2026: el GPX es el recorrido completo de 7 km.
     */
    provisional: false as boolean,
    /** Vacío = no se muestra el dato. TODO: ej. "calle lastreada y asfalto". */
    terrain: '',
    level: 'Apto para todo nivel',
  },

  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'La ruta', href: '/ruta' },
    { label: 'Galería', href: '/galeria' },
  ],
  /** Botón principal (barra y pie). */
  get cta() {
    return this.event.finished
      ? { label: 'Mis fotos', href: '/galeria/#buscar' }
      : { label: 'Inscríbete', href: '/inscribete' }
  },
}

export type Site = typeof site
