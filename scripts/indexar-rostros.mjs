/**
 * Lee las fotos de la galería y guarda en public/rostros.json los rostros de cada una.
 *   npm run rostros            → solo procesa fotos nuevas
 *   npm run rostros -- --todo  → vuelve a procesar todas
 * Correrlo cada vez que se agreguen fotos, y subir el archivo generado.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import jpeg from 'jpeg-js'
import { gallery } from '../src/data/gallery.ts'
import { encodeFace } from '../src/lib/faces.ts'

const require = createRequire(import.meta.url)
const tf = require('@tensorflow/tfjs')
const wasm = require('@tensorflow/tfjs-backend-wasm')
const faceapi = require('@vladmandic/face-api/dist/face-api.node-wasm.js')

const OUT = 'public/rostros.json'
/** Lado del recorte: el detector reduce a 512 px, así que en la foto entera las caras lejanas se pierden. */
const TILE = 640
/**
 * Caras más angostas que esto (en px del original) no se guardan: su huella sale genérica y "se parece"
 * a medio mundo (medido con las fotos de 2025 y 2026: con menos de 90 px cada una coincidía con hasta 20 fotos).
 */
const MIN_FACE = 90

wasm.setWasmPaths(path.resolve('node_modules/@tensorflow/tfjs-backend-wasm/dist') + path.sep)
await tf.setBackend('wasm')
await tf.ready()
const models = path.resolve('node_modules/@vladmandic/face-api/model')
await faceapi.nets.ssdMobilenetv1.loadFromDisk(models)
await faceapi.nets.faceLandmark68Net.loadFromDisk(models)
await faceapi.nets.faceRecognitionNet.loadFromDisk(models)
const options = new faceapi.SsdMobilenetv1Options({ minConfidence: 0.6 })

/** Posiciones de recortes solapados (25 %) a lo largo de un lado. */
const starts = (size) => {
  if (size <= TILE) return [0]
  const n = Math.ceil((size - TILE) / (TILE * 0.75)) + 1
  return Array.from({ length: n }, (_, i) => Math.round((i * (size - TILE)) / (n - 1)))
}

const overlap = (a, b) => {
  const x = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x))
  const y = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y))
  return (x * y) / Math.min(a.width * a.height, b.width * b.height)
}

async function facesOf(src) {
  const url = src.replace('/image/upload/', '/image/upload/f_jpg,q_90,c_limit,w_2400/')
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const { width, height, data } = jpeg.decode(Buffer.from(await res.arrayBuffer()), {
    useTArray: true,
    formatAsRGBA: false,
    maxMemoryUsageInMB: 1024,
  })
  const image = tf.tensor3d(data, [height, width, 3], 'int32')
  const tiles = [{ x: 0, y: 0, w: width, h: height }]
  for (const y of starts(height))
    for (const x of starts(width)) tiles.push({ x, y, w: Math.min(TILE, width), h: Math.min(TILE, height) })

  const found = []
  for (const t of tiles) {
    const crop = image.slice([t.y, t.x, 0], [t.h, t.w, 3])
    const results = await faceapi.detectAllFaces(crop, options).withFaceLandmarks().withFaceDescriptors()
    crop.dispose()
    for (const r of results) {
      const b = r.detection.box
      // cara cortada por el borde de un recorte: la toma completa el recorte vecino
      const cut =
        (t.x > 0 && b.x < 2) ||
        (t.y > 0 && b.y < 2) ||
        (t.x + t.w < width && b.x + b.width > t.w - 2) ||
        (t.y + t.h < height && b.y + b.height > t.h - 2)
      if (cut || b.width < MIN_FACE) continue
      found.push({
        box: { x: b.x + t.x, y: b.y + t.y, width: b.width, height: b.height },
        score: r.detection.score,
        descriptor: r.descriptor,
      })
    }
  }
  image.dispose()
  // la misma cara aparece en varios recortes: queda la detección más segura
  found.sort((a, b) => b.score - a.score)
  return found.filter((f, i) => !found.slice(0, i).some((g) => overlap(f.box, g.box) > 0.5))
}

const all = process.argv.includes('--todo')
const previous = !all && fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).fotos : {}
const fotos = {}
const photos = gallery.filter((g) => g.type === 'image')
let failed = 0
for (const [i, photo] of photos.entries()) {
  if (previous[photo.src]) {
    fotos[photo.src] = previous[photo.src]
    continue
  }
  try {
    const faces = await facesOf(photo.src)
    fotos[photo.src] = faces.map((f) => encodeFace(f.descriptor))
    const sizes = faces.map((f) => Math.round(f.box.width)).join(', ')
    console.log(`${i + 1}/${photos.length} ${photo.edition} · ${faces.length} caras${sizes ? ` (${sizes} px)` : ''}`)
  } catch (err) {
    failed++
    console.warn(`${i + 1}/${photos.length} no se pudo leer ${photo.src}: ${err.message}`)
  }
}
fs.writeFileSync(OUT, JSON.stringify({ v: 1, fotos }))
const total = Object.values(fotos).reduce((n, f) => n + f.length, 0)
console.log(`Listo: ${Object.keys(fotos).length} fotos, ${total} caras en ${OUT}${failed ? `, ${failed} fallaron` : ''}`)
