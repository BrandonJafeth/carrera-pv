/**
 * Patrocinadores (con logo) y aliados (clubes y corredores, por Instagram).
 * Logos en Cloudinary: el componente pide el tamaño con cld(); pega la URL original.
 * `url` es opcional: sin url el logo no es enlace.
 */
const CLD = 'https://res.cloudinary.com/dkwvaxxdw/image/upload'

export type Sponsor = {
  name: string
  logo: string
  url?: string
  /** Fondo de la placa cuando el logo trae su propio color de fondo (p. ej. logo blanco). */
  plate?: string
}

export type Ally = { handle: string; instagram: string }

export const sponsors: Sponsor[] = [
  { name: 'Vargas Autorepuestos', logo: `${CLD}/v1797354777/IMG-20261215-WA0002.jpg_h3syog.jpg` },
  { name: 'El Alto Nicoya', logo: `${CLD}/v1797354777/IMG-20261215-WA0003.jpg_r4s67w.jpg` },
  { name: 'Mini Súper Licorera La Farmacia', logo: `${CLD}/v1797354777/IMG-20261215-WA0004.jpg_goyg2r.jpg` },
  { name: 'ADI Pueblo Viejo', logo: `${CLD}/v1797354777/IMG-20261215-WA0005.jpg_xhhlqh.jpg` },
  { name: 'C.R.I. Pueblo Viejo', logo: `${CLD}/v1797354777/IMG-20261215-WA0006.jpg_fnsyeb.jpg` },
  { name: 'Jardinería Eclipse', logo: `${CLD}/v1797354777/IMG-20261215-WA0007.jpg_paoipz.jpg` },
  {
    name: 'One Out Creative',
    logo: `${CLD}/v1779290752/Logo_blanco_1_kintyq.png`,
    url: 'https://oneoutcr.net/',
    plate: '#e87722',
  },
]

export const allies: Ally[] = [
  { handle: 'run_506', instagram: 'https://www.instagram.com/run_506/' },
  { handle: 'guan.arunners', instagram: 'https://www.instagram.com/guan.arunners/' },
  { handle: 'runningplanet.cr', instagram: 'https://www.instagram.com/runningplanet.cr/' },
  { handle: 'warnerrojasch', instagram: 'https://www.instagram.com/warnerrojasch/' },
  { handle: 'bluezonemoverunclub', instagram: 'https://www.instagram.com/bluezonemoverunclub/' },
]
