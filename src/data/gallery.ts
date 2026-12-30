/**
 * Galería — fotos y videos en Cloudinary (2025: © Obregon Photo · 2026: © Scarleth Arce).
 * Agregar un objeto por archivo. `src` = URL de Cloudinary SIN transformaciones;
 * el componente agrega f_auto,q_auto,w_… según el tamaño de pantalla.
 * width/height = tamaño real del original (define la proporción en la grilla, sin recortes).
 * Cada foto lleva su edición ('2019' | '2025' | '2026'). En /galeria cada año es una pestaña;
 * mientras 2026 no tenga fotos, su pestaña muestra el estado "Esperando la salida".
 * `home: true` = aparece en la vista previa de Inicio.
 */
export type GalleryItem = {
  type: 'image' | 'video'
  src: string
  /** Solo videos: imagen de portada (URL Cloudinary). */
  poster?: string
  alt: string
  width: number
  height: number
  edition: '2019' | '2025' | '2026'
  home?: boolean
}

/** Código corto y estable de la foto: edición + el sufijo que Cloudinary le pone al archivo. */
export const photoId = (it: GalleryItem) => `${it.edition}-${it.src.replace(/\.\w+$/, '').split('_').pop()!.toLowerCase()}`
/** Página propia de la foto (la que se comparte). */
export const photoPath = (it: GalleryItem) => `/foto/${photoId(it)}/`

/** En orden cronológico: así se dibujan las pestañas (de la edición pasada a la que viene). */
export const editions: { id: GalleryItem['edition']; note: string }[] = [
  { id: '2019', note: 'Archivo' },
  { id: '2025', note: 'Edición anterior' },
  { id: '2026', note: '27 de diciembre' },
]

export const gallery: GalleryItem[] = [
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346096/605971888_2146823702515357_6845070650322330043_n_kjjqsh.jpg', alt: 'Grupo de participantes de la edición anterior bajo el arco inflable de salida', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346599/604994891_2146823675848693_813563229408411082_n_dw3qmp.jpg', alt: 'Tres corredoras posan bajo el arco de la meta', width: 1920, height: 1314, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346599/605122648_2146822055848855_794729904132020807_n_viairn.jpg', alt: 'Pareja de corredores sonríe con sus números 32 y 19', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346599/605036695_2146823219182072_6473031137010903862_n_w6r2vg.jpg', alt: 'Corredor de camiseta celeste llega a la meta bajo el arco', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346600/605217256_2146822705848790_8941747535805607015_n_x6xsoc.jpg', alt: 'Dos corredores caminan junto al arco con las montañas de fondo', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346600/605577247_2146822259182168_32973350113156527_n_r1satl.jpg', alt: 'Tres corredores posan bajo el arco de salida', width: 1920, height: 1242, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346600/605726364_2146821895848871_3946944561623108728_n_dscuyz.jpg', alt: 'Seis corredoras posan juntas sobre la gramilla', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346601/605627323_2146823109182083_5181486744802661643_n_n1t6ja.jpg', alt: 'Grupo de corredoras posa bajo el arco', width: 1920, height: 1251, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346600/605608597_2146822335848827_1126969901218979760_n_nc5xdx.jpg', alt: 'Grupo de corredores de espalda, listos en la salida', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346600/605711477_2146823152515412_931289130843494601_n_f7ko95.jpg', alt: 'Fila de corredores posa bajo el arco con los brazos en alto', width: 1920, height: 1443, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346601/605726973_2146823499182044_4671799147041844286_n_kdogbd.jpg', alt: 'Corredor de camiseta amarilla celebra con los brazos arriba al llegar a la meta', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346603/606138905_2146823195848741_8908717197031197105_n_cro26k.jpg', alt: 'Dos corredoras llegan juntas a la meta', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346608/606155972_2146822752515452_6202251213657313615_n_eqmeom.jpg', alt: 'Tres corredores cruzan la llegada con los brazos abiertos', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346609/607879919_2146823042515423_8805437561106480703_n_jvodu6.jpg', alt: 'Corredor sonriente muestra su medalla', width: 1365, height: 2048, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346609/605879955_2146823382515389_5327370719762280119_n_i6qgui.jpg', alt: 'Corredor de camiseta amarilla acelera hacia la meta', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346609/608517125_2146823092515418_4893445070971142193_n_sqdkqw.jpg', alt: 'Dos corredoras con camiseta amarilla posan después de la carrera', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346609/608074439_2146822835848777_6902405484312519574_n_srdct4.jpg', alt: 'Corredor de camiseta amarilla levanta el puño al llegar', width: 1365, height: 2048, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346609/608538597_2146822419182152_8978092129180967041_n_saxmqz.jpg', alt: 'Corredor de camiseta amarilla abre los brazos al cruzar la meta', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346613/603798312_2146822922515435_3574579952829157393_n_oadiud.jpg', alt: 'Corredor con el número 32 mira al cielo con los brazos arriba', width: 1365, height: 2048, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346614/605964093_2146822939182100_7047682726163001125_n_dc3wpt.jpg', alt: 'Corredora llega a la meta por la recta final', width: 1920, height: 1280, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346614/603943930_2146823572515370_6104034959543655645_n_q45vwn.jpg', alt: 'Foto grupal de los participantes bajo el arco', width: 1920, height: 1285, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346614/604486802_2146822099182184_6442503726406186960_n_vqgchx.jpg', alt: 'Tres corredores posan con medalla haciendo la señal de victoria', width: 1920, height: 1513, edition: '2025' },
  { type: 'image', src: 'https://res.cloudinary.com/dkwvaxxdw/image/upload/v1797346615/604928720_2146823202515407_867209279979573623_n_rkrpim.jpg', alt: 'Corredor en la recta final hacia el arco de meta', width: 1920, height: 1280, edition: '2025' },
]

// Vista previa de Inicio: mezcla de grupo, llegada y retrato
for (const i of [0, 2, 13, 10, 12, 21]) gallery[i].home = true

/* ── Ediciones cargadas desde Cloudinary por etiqueta ─────────────────────────
 * Subir las fotos a Cloudinary y ponerles la etiqueta (p. ej. `galeria-2026`).
 * En el build se lee https://res.cloudinary.com/<cloud>/image/list/<tag>.json
 * (requiere "Resource list" sin restringir en Settings → Security).
 * `pick` = curaduría: solo esas fotos, en ese orden, con su texto alternativo.
 * Sin `pick` entran todas las de la etiqueta (alt desde el campo "alt" de Cloudinary
 * o `fallbackAlt`).
 */
type TagEdition = {
  edition: GalleryItem['edition']
  tag: string
  fallbackAlt: string
  pick?: [publicId: string, alt: string][]
  /** Sin `pick`: texto alternativo para algunas fotos (las demás usan el de Cloudinary o `fallbackAlt`). */
  alts?: Record<string, string>
}
type ListResource = {
  public_id: string
  version: number
  format: string
  width: number
  height: number
  context?: { custom?: { alt?: string } }
}

const CLD_CLOUD = 'dkwvaxxdw'

const tagEditions: TagEdition[] = [
  {
    edition: '2019',
    tag: 'galeria-2019',
    fallbackAlt: 'Participantes de la edición 2019 en el camino de Pueblo Viejo',
    pick: [
      ['9CF656F0-29EC-4F72-8125-44CE348F692C_bowzc2', 'Dos corredores se toman una selfi en un potrero verde, uno con chaleco de hidratación y el pulgar arriba'],
      ['IMG_6385_xdhx57', 'Corredor por un camino de tierra entre árboles altos y sombra'],
      ['IMG_6401_yeoi7g', 'Corredora por un camino de tierra bajo la sombra de los árboles'],
      ['IMG_6402_gndc8l', 'Corredor con número en el pecho posa con el pulgar arriba junto al bosque'],
      ['IMG_6393_e9haax', 'Corredora de camiseta rosada pasa junto a un charco, con potreros y cerros de fondo'],
      ['IMG_6395_oew92u', 'Corredora avanza por el camino de tierra junto a la cerca de alambre y los potreros'],
      ['IMG_6396_nhg3ur', 'Corredor de camiseta roja corre por el camino de tierra bajo los árboles'],
      ['IMG_6403_ewzycr', 'Dos participantes caminan por el camino de tierra con los potreros de fondo'],
      ['IMG_6405_vfougk', 'Caminante de camiseta celeste avanza con los brazos abiertos por el camino'],
      ['IMG_6407_1_naw4q9', 'Grupo de participantes camina por el camino de tierra junto a la cerca'],
      ['IMG_6408_nadbb2', 'Varias participantes caminan a paso rápido por el camino con charcos'],
      ['IMG_6410_qp8ind', 'Dos caminantes con gorra pasan de cerca por el camino de tierra'],
      ['IMG_6413_ji4egq', 'Participante de camiseta celeste estira el brazo mientras avanza por el camino'],
      ['IMG_6419_enllzi', 'Dos corredoras avanzan por el camino, con cerros verdes de fondo'],
      ['IMG_6421_smkpim', 'Corredora de camiseta turquesa avanza bajo los árboles con cerros de fondo'],
      ['IMG_6424_lgwx77', 'Corredor de camiseta azul avanza por el camino de tierra a la sombra'],
      ['IMG_6429_abic9l', 'Dos corredores de camiseta roja corren juntos por el camino'],
      ['IMG_6430_xn8eop', 'Dos corredores con número en el pecho avanzan por el camino bajo los árboles'],
      ['IMG_6433_tyioh1', 'Corredora de top amarillo avanza por el camino con cerros de fondo'],
      ['IMG_6434_2_b46vd8', 'Corredor de camiseta verde fosforescente con número avanza hacia la cámara'],
      ['IMG_6439_a3im4u', 'Corredora de camiseta roja llega corriendo por el camino de tierra'],
      ['57652CB6-38D9-4C19-9E77-018A7C939D63_sajg8g', 'Corredores sonrientes comparten el desayuno en una mesa después de la carrera'],
    ],
  },
  {
    edition: '2026',
    tag: 'galeria-2026',
    fallbackAlt: 'Recorrido de la edición 2026 en Pueblo Viejo · © Scarleth Arce',
    alts: {
      '11_pm5a5j': 'Corredores esperan la salida junto a la plaza, con la iglesia al fondo',
      '16_ghiibs': 'Dos participantes sentadas a la orilla de la plaza antes de la salida',
      '7_xrmkd1': 'Corredor con el dorsal 98 sonríe antes de salir',
      '5_j5cw2i': 'Participante con el dorsal 95 conversa con el grupo antes de la salida',
      '17_lm103t': 'Corredor de camiseta azul y verde trota con su dorsal por la calle',
      '19_tfqdme': 'Dos participantes con canguro verde caminan hacia la salida',
      'WhatsApp_Image_2026-12-27_at_8.19.06_AM_1_s9kumh': 'Grupo de participantes avanza por un camino de tierra con un cerro al fondo',
      'WhatsApp_Image_2026-12-27_at_8.13.08_AM_l0jrfy': 'Dos corredoras avanzan por el camino junto a un árbol grande',
      'WhatsApp_Image_2026-12-27_at_8.15.18_AM_3_rkcni5': 'Corredora pasa por un camino de tierra bajo una hilera de árboles',
      'WhatsApp_Image_2026-12-27_at_8.08.17_AM_dyss9d': 'Dos corredores avanzan junto a una cerca, con el cerro al fondo',
      'WhatsApp_Image_2026-12-27_at_8.08.16_AM_2_z9ynzt': 'Corredora de gorra celeste pasa por un potrero a la sombra',
      'WhatsApp_Image_2026-12-27_at_8.08.16_AM_6_zgnz7j': 'Dos corredores saludan a la cámara mientras pasan junto a un potrero, con un cerro al fondo',
      '29_acf60o': 'Potrero verde y los cerros de Pueblo Viejo bajo un cielo despejado',
      '25_ntc2zi': 'Un árbol grande en medio de un potrero, al pie del cerro',
      '24_os7oyc': 'Camino de tierra entre zacate alto que entra al bosque',
      '26_oi64fq': 'Potrero dorado al pie de una montaña verde',
    },
  },
]

async function loadTag(t: TagEdition): Promise<GalleryItem[]> {
  const url = `https://res.cloudinary.com/${CLD_CLOUD}/image/list/${t.tag}.json`
  let resources: ListResource[]
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    resources = ((await res.json()) as { resources: ListResource[] }).resources
  } catch (err) {
    // No romper el build si Cloudinary falla: la edición queda vacía y se avisa en consola.
    console.warn(`[galería] No se pudo leer la etiqueta "${t.tag}" (${url}): ${err}`)
    return []
  }
  const byId = new Map(resources.map((r) => [r.public_id, r]))
  const toItem = (r: ListResource, alt: string): GalleryItem => ({
    type: 'image',
    src: `https://res.cloudinary.com/${CLD_CLOUD}/image/upload/v${r.version}/${r.public_id}.${r.format}`,
    alt,
    width: r.width,
    height: r.height,
    edition: t.edition,
  })
  if (t.pick) {
    const missing = t.pick.filter(([id]) => !byId.has(id)).map(([id]) => id)
    if (missing.length) console.warn(`[galería] "${t.tag}" ya no tiene: ${missing.join(', ')}`)
    return t.pick.filter(([id]) => byId.has(id)).map(([id, alt]) => toItem(byId.get(id)!, alt))
  }
  return resources
    .sort((a, b) => a.public_id.localeCompare(b.public_id))
    .map((r) => toItem(r, t.alts?.[r.public_id] ?? r.context?.custom?.alt ?? t.fallbackAlt))
}

// Se agregan al final: los índices de arriba (vista previa de Inicio) no cambian.
for (const items of await Promise.all(tagEditions.map(loadTag))) gallery.push(...items)
