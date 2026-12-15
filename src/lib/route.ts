/**
 * Lee el GPX de la ruta en build (frontmatter de Astro) y prepara todo lo que
 * el cliente necesita: geojson simplificado, bounds, perfil, marcas de km y stats.
 * Cero parseo de GPX en el navegador.
 */
import fs from 'node:fs'
import path from 'node:path'
import { DOMParser } from '@xmldom/xmldom'
import { gpx } from '@tmcw/togeojson'

export type ProfilePoint = { d: number; ele: number; lng: number; lat: number }

export type RouteData = {
  geojson: {
    type: 'Feature'
    properties: Record<string, never>
    geometry: { type: 'LineString'; coordinates: [number, number][] }
  }
  bounds: [[number, number], [number, number]]
  profile: ProfilePoint[]
  kmMarks: { km: number; lngLat: [number, number] }[]
  start: [number, number]
  end: [number, number]
  stats: { distanceKm: number; gain: number; maxEle: number; minEle: number }
}

type Pt = [number, number, number] // lng, lat, ele

const R = 6371008.8
const rad = (x: number) => (x * Math.PI) / 180
function haversine(a: Pt, b: Pt) {
  const dLat = rad(b[1] - a[1])
  const dLng = rad(b[0] - a[0])
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** Douglas-Peucker en coordenadas planas locales (suficiente para 7 km). */
function simplify(points: Pt[], tolerance: number): Pt[] {
  if (points.length < 3) return points
  const lat0 = rad(points[0][1])
  const xy = points.map((p) => [p[0] * Math.cos(lat0), p[1]])
  const keep = new Uint8Array(points.length)
  keep[0] = keep[points.length - 1] = 1
  const stack: [number, number][] = [[0, points.length - 1]]
  while (stack.length) {
    const [s, e] = stack.pop()!
    let maxD = 0
    let idx = -1
    const [x1, y1] = xy[s]
    const [x2, y2] = xy[e]
    const dx = x2 - x1
    const dy = y2 - y1
    const len2 = dx * dx + dy * dy || 1e-18
    for (let i = s + 1; i < e; i++) {
      const [x, y] = xy[i]
      const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / len2))
      const d = (x - (x1 + t * dx)) ** 2 + (y - (y1 + t * dy)) ** 2
      if (d > maxD) {
        maxD = d
        idx = i
      }
    }
    if (idx > -1 && maxD > tolerance * tolerance) {
      keep[idx] = 1
      stack.push([s, idx], [idx, e])
    }
  }
  return points.filter((_, i) => keep[i])
}

function simplifyTo(points: Pt[], max: number): Pt[] {
  let tol = 0.000005
  let out = simplify(points, tol)
  while (out.length > max) {
    tol *= 1.6
    out = simplify(points, tol)
  }
  return out
}

const cache = new Map<string, RouteData>()

export function loadRoute(file: string): RouteData {
  const hit = cache.get(file)
  if (hit) return hit

  const xml = fs.readFileSync(path.join(process.cwd(), 'src/data/route', file), 'utf8')
  const doc = new DOMParser().parseFromString(xml, 'text/xml')
  const fc = gpx(doc as unknown as Document)

  const raw: Pt[] = []
  for (const f of fc.features) {
    const g = f.geometry
    if (!g) continue
    const lines =
      g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []
    for (const line of lines) for (const c of line) raw.push([c[0], c[1], c[2] ?? 0])
  }
  if (raw.length < 2) throw new Error(`GPX sin track: ${file}`)

  // Elevación suavizada (media móvil de 5 puntos) para un desnivel realista
  const ele = raw.map((_, i) => {
    let s = 0
    let n = 0
    for (let k = -2; k <= 2; k++) {
      const p = raw[i + k]
      if (p) {
        s += p[2]
        n++
      }
    }
    return s / n
  })

  const cum: number[] = [0]
  let gain = 0
  for (let i = 1; i < raw.length; i++) {
    cum.push(cum[i - 1] + haversine(raw[i - 1], raw[i]))
    const de = ele[i] - ele[i - 1]
    if (de > 0) gain += de
  }
  const total = cum[cum.length - 1]

  // Perfil: ≤ 300 muestras equiespaciadas
  const samples = Math.min(300, raw.length)
  const profile: ProfilePoint[] = []
  let j = 0
  for (let s = 0; s < samples; s++) {
    const target = (total * s) / (samples - 1)
    while (j < cum.length - 2 && cum[j + 1] < target) j++
    const span = cum[j + 1] - cum[j] || 1
    const t = Math.max(0, Math.min(1, (target - cum[j]) / span))
    const a = raw[j]
    const b = raw[j + 1]
    profile.push({
      d: +(target / 1000).toFixed(3),
      ele: Math.round(ele[j] + (ele[j + 1] - ele[j]) * t),
      lng: +(a[0] + (b[0] - a[0]) * t).toFixed(6),
      lat: +(a[1] + (b[1] - a[1]) * t).toFixed(6),
    })
  }

  // Marcas de km enteros
  const kmMarks: RouteData['kmMarks'] = []
  j = 0
  for (let km = 1; km * 1000 < total - 150; km++) {
    const target = km * 1000
    while (j < cum.length - 2 && cum[j + 1] < target) j++
    const t = (target - cum[j]) / (cum[j + 1] - cum[j] || 1)
    const a = raw[j]
    const b = raw[j + 1]
    kmMarks.push({ km, lngLat: [+(a[0] + (b[0] - a[0]) * t).toFixed(6), +(a[1] + (b[1] - a[1]) * t).toFixed(6)] })
  }

  const simple = simplifyTo(raw, 800)
  let minLng = Infinity
  let minLat = Infinity
  let maxLng = -Infinity
  let maxLat = -Infinity
  for (const p of raw) {
    minLng = Math.min(minLng, p[0])
    maxLng = Math.max(maxLng, p[0])
    minLat = Math.min(minLat, p[1])
    maxLat = Math.max(maxLat, p[1])
  }

  const data: RouteData = {
    geojson: {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: simple.map((p) => [+p[0].toFixed(6), +p[1].toFixed(6)] as [number, number]),
      },
    },
    bounds: [
      [minLng, minLat],
      [maxLng, maxLat],
    ],
    profile,
    kmMarks,
    start: [raw[0][0], raw[0][1]],
    end: [raw[raw.length - 1][0], raw[raw.length - 1][1]],
    stats: {
      distanceKm: +(total / 1000).toFixed(1),
      gain: Math.round(gain),
      maxEle: Math.round(Math.max(...ele)),
      minEle: Math.round(Math.min(...ele)),
    },
  }
  cache.set(file, data)
  return data
}

/** Silueta SVG del trazo (placeholder mientras carga el mapa / sin WebGL). */
export function routeSilhouette(data: RouteData, w = 400, h = 300, pad = 24): string {
  const [[minLng, minLat], [maxLng, maxLat]] = data.bounds
  const k = Math.cos(rad((minLat + maxLat) / 2))
  const sx = (maxLng - minLng) * k || 1e-9
  const sy = maxLat - minLat || 1e-9
  const scale = Math.min((w - pad * 2) / sx, (h - pad * 2) / sy)
  const ox = (w - sx * scale) / 2
  const oy = (h - sy * scale) / 2
  return data.geojson.geometry.coordinates
    .map(([lng, lat], i) => {
      const x = ox + (lng - minLng) * k * scale
      const y = oy + (maxLat - lat) * scale
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join('')
}
