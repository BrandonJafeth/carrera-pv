/**
 * Galería — fotos y videos en Cloudinary (© Obregon Photo).
 * Agregar un objeto por archivo. `src` = URL de Cloudinary SIN transformaciones;
 * el componente agrega f_auto,q_auto,w_… según el tamaño de pantalla.
 * width/height = tamaño real del original (define la proporción en la grilla, sin recortes).
 * Cada foto lleva su edición ('2025' | '2026'). En /galeria cada año es una pestaña;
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
  edition: '2025' | '2026'
  home?: boolean
}

/** En orden cronológico: así se dibujan las pestañas (de la edición pasada a la que viene). */
export const editions: { id: GalleryItem['edition']; note: string }[] = [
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
