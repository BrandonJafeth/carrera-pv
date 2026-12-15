/**
 * Puntos clave de la ruta. lngLat = [longitud, latitud].
 * TODO: salida, meta, puestos de hidratación/asistencia y desayuno (aún no definidos).
 * La lista "Puntos clave" y la leyenda solo muestran los tipos que existan; vacío = se oculta la sección.
 */
export type PoiType = 'salida' | 'meta' | 'hidratacion' | 'asistencia' | 'desayuno'

export type Poi = {
  id: string
  type: PoiType
  name: string
  km: number
  lngLat: [number, number]
  description: string
}

export const pois: Poi[] = []

export const poiLabels: Record<PoiType, string> = {
  salida: 'Salida',
  meta: 'Meta',
  hidratacion: 'Hidratación',
  asistencia: 'Asistencia',
  desayuno: 'Desayuno',
}
