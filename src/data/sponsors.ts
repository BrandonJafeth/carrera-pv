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
  /** Ajuste óptico de altura (1 = normal) para logos muy macizos o muy delgados. */
  scale?: number
  /**
   * Transformación de Cloudinary para que el logo quede sin fondo sobre la página:
   * `e_make_transparent:12` quita un fondo blanco liso; `r_max` recorta en círculo (logos redondos).
   */
  fx?: string
}

export type Ally = { handle: string; instagram: string }

export const sponsors: Sponsor[] = [
  { name: 'Vargas Autorepuestos', logo: `${CLD}/v1797354777/IMG-20261215-WA0002.jpg_h3syog.jpg`, fx: 'e_make_transparent:12' },
  { name: 'El Alto Nicoya', logo: `${CLD}/v1797354777/IMG-20261215-WA0003.jpg_r4s67w.jpg`, fx: 'e_make_transparent:18' },
  {
    name: 'Mini Súper Licorera La Farmacia',
    logo: `${CLD}/v1797354777/IMG-20261215-WA0004.jpg_goyg2r.jpg`,
    url: 'https://www.facebook.com/profile.php?id=61583462351543',
    fx: 'r_max',
  },
  {
    name: 'ADI Pueblo Viejo',
    logo: `${CLD}/v1797354777/IMG-20261215-WA0005.jpg_xhhlqh.jpg`,
    url: 'https://www.facebook.com/profile.php?id=100095351805139',
    fx: 'e_make_transparent:12',
  },
  { name: 'C.R.I. Pueblo Viejo', logo: `${CLD}/v1797354777/IMG-20261215-WA0006.jpg_fnsyeb.jpg`, fx: 'e_make_transparent:12' },
  { name: 'Jardinería Eclipse', logo: `${CLD}/v1797354777/IMG-20261215-WA0007.jpg_paoipz.jpg`, fx: 'r_max' },
  {
    name: 'Brandon Carrillo · Desarrollo web',
    logo: `${CLD}/v1797357005/Monograma_tecnol%C3%B3gico_BC_blanco_cyfpwg.png`,
    url: 'https://www.brandoncarrillo.dev/',
    // logo blanco: se recorta el margen y se pinta verde bosque para la franja crema
    fx: 'e_trim/e_colorize:100,co_rgb:173D29',
    scale: 0.55,
  },
]

export const allies: Ally[] = [
  { handle: 'run_506', instagram: 'https://www.instagram.com/run_506/' },
  { handle: 'guan.arunners', instagram: 'https://www.instagram.com/guan.arunners/' },
  { handle: 'runningplanet.cr', instagram: 'https://www.instagram.com/runningplanet.cr/' },
  { handle: 'warnerrojasch', instagram: 'https://www.instagram.com/warnerrojasch/' },
  { handle: 'bluezonemoverunclub', instagram: 'https://www.instagram.com/bluezonemoverunclub/' },
]
