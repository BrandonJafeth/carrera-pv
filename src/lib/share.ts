/**
 * Botones con `data-share="/ruta"`: abren el menú de compartir del teléfono.
 * Donde no existe (muchas computadoras), copian el enlace y avisan.
 */
export async function share(el: HTMLElement) {
  const url = new URL(el.dataset.share || location.pathname, location.origin).href
  const title = el.dataset.shareTitle || document.title
  if (navigator.share) {
    try {
      await navigator.share({ title, url })
      return
    } catch (err) {
      if ((err as Error).name === 'AbortError') return // la persona cerró el menú
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    el.dataset.copied = ''
    setTimeout(() => delete el.dataset.copied, 2200)
  } catch {
    window.prompt('Copia el enlace:', url)
  }
}
