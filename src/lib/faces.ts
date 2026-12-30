/**
 * Búsqueda por selfie: formato del índice de rostros y comparación.
 * Lo usan el navegador (FaceSearch.astro) y el script `scripts/indexar-rostros.mjs`.
 * Cada rostro es un vector de 128 números; se guarda en 128 bytes (base64) para que el índice pese poco.
 */
export type FaceIndex = { v: 1; fotos: Record<string, string[]> }

/** Distancia máxima para considerar que es la misma persona (menor = más estricto). */
export const MAX_DISTANCE = 0.5
const SCALE = 256

export function encodeFace(d: ArrayLike<number>): string {
  const bytes = new Int8Array(d.length)
  for (let i = 0; i < d.length; i++) bytes[i] = Math.max(-127, Math.min(127, Math.round(d[i] * SCALE)))
  return btoa(String.fromCharCode(...new Uint8Array(bytes.buffer)))
}

export function decodeFace(s: string): Float32Array {
  const bin = atob(s)
  const out = new Float32Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = ((bin.charCodeAt(i) << 24) >> 24) / SCALE
  return out
}

export function distance(a: ArrayLike<number>, b: ArrayLike<number>): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2
  return Math.sqrt(sum)
}

/** Fotos donde aparece la cara buscada, de la coincidencia más segura a la menos. */
export function findPhotos(index: FaceIndex, query: ArrayLike<number>, max = MAX_DISTANCE) {
  return Object.entries(index.fotos)
    .map(([src, faces]) => ({ src, dist: Math.min(Infinity, ...faces.map((f) => distance(query, decodeFace(f)))) }))
    .filter((m) => m.dist <= max)
    .sort((a, b) => a.dist - b.dist)
}
