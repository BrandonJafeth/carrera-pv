import { site } from './site'
export type Feature = { icon: string; title: string; text: string; soldOut?: boolean }

/** Lo que incluye el paquete (grid de Inicio y lista del paquete básico). */
export const packageIncludes: Feature[] = [
  { icon: 'hash', title: 'Número', text: 'Tu número oficial de participante.' },
  { icon: 'route', title: 'Ruta marcada', text: 'Recorrido señalizado de principio a fin.' },
  { icon: 'droplet', title: 'Puestos de hidratación', text: 'Agua en el recorrido para mantenerte fresco.' },
  { icon: 'life-buoy', title: 'Puestos de asistencia', text: 'Apoyo a lo largo de la ruta.' },
  { icon: 'camera', title: 'Fotografía', text: 'Fotos de tu recorrido para recordar el día.' },
  site.medalsSoldOut
    ? { icon: 'medal', title: 'Medalla agotada', text: 'Las nuevas inscripciones ya no incluyen medalla.', soldOut: true }
    : { icon: 'medal', title: 'Medalla', text: 'Para todos los que crucen la meta.' },
  { icon: 'coffee', title: 'Desayuno gratis', text: 'Para recargar energía al terminar.' },
  {
    icon: 'music',
    title: 'Zumba gratis',
    text: `A las ${site.zumba.time} en el ${site.zumba.place}, con ${site.zumba.instructor}. Sin inscripción: ${site.zumba.guestLabel}.`,
  },
]

const included = packageIncludes.filter((f) => !f.soldOut).map((f) => f.title)
const unavailable = site.medalsSoldOut ? ['Medalla agotada para nuevas inscripciones'] : []

export const plans = [
  {
    name: site.prices.basic.name,
    price: site.prices.basic.label,
    desc: 'Carrera o caminata de 7 km.',
    features: included,
    unavailable,
    button: { label: 'Inscribirme', href: '/inscribete' },
  },
  {
    name: site.prices.shirt.name,
    price: site.prices.shirt.label,
    desc: 'Todo el paquete básico, más la camiseta oficial del evento.',
    features: ['Camiseta oficial', ...included],
    unavailable,
    button: { label: 'Inscribirme', href: '/inscribete' },
    featured: 'Más completo',
  },
]

export const packagesNote = `Pago por SINPE Móvil al ${site.sinpe.number} (${site.sinpe.holder}).`
