/**
 * Patrocinadores. Con `logo` (URL Cloudinary) se muestra el logo; sin logo, una pastilla con el @usuario.
 * TODO: logos y nombres comerciales de cada patrocinador.
 */
export type Sponsor = {
  name: string
  handle: string
  instagram: string
  logo?: string
  tier?: 'principal' | 'aliado'
}

export const sponsors: Sponsor[] = [
  { name: 'run_506', handle: 'run_506', instagram: 'https://www.instagram.com/run_506/', tier: 'aliado' },
  { name: 'guan.arunners', handle: 'guan.arunners', instagram: 'https://www.instagram.com/guan.arunners/', tier: 'aliado' },
  { name: 'runningplanet.cr', handle: 'runningplanet.cr', instagram: 'https://www.instagram.com/runningplanet.cr/', tier: 'aliado' },
  { name: 'warnerrojasch', handle: 'warnerrojasch', instagram: 'https://www.instagram.com/warnerrojasch/', tier: 'aliado' },
  { name: 'bluezonemoverunclub', handle: 'bluezonemoverunclub', instagram: 'https://www.instagram.com/bluezonemoverunclub/', tier: 'aliado' },
]
