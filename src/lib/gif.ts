// Turns a finished (or ongoing) match into an animated GIF, one frame per move,
// drawn with the same doodle characters and pencil board.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Chess, type Move } from 'chess.js'
import { GIFEncoder, quantize, applyPalette } from 'gifenc'
import { GifFrame } from '../components/GifFrame'
import { isNative, shareFileNative } from '../native'

const W = 400
const H = 450

const VARS = ['--sq-line', '--sq-line2', '--sq-fill', '--board-wash', '--wash-op', '--grid-ink', '--paper', '--coord', '--page-ink']

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image()
    img.onload = () => res(img)
    img.onerror = rej
    img.src = src
  })
}

export async function makeMatchGif(history: Move[], title: string, onProgress: (i: number, n: number) => void): Promise<Blob> {
  const css = getComputedStyle(document.documentElement)
  const vars: Record<string, string> = {}
  for (const v of VARS) vars[v] = css.getPropertyValue(v).trim()

  const plies = history.slice(-120)
  const chess = new Chess()
  const all = history.length - plies.length
  for (const m of history.slice(0, all)) chess.move(m.san)
  const positions: { fen: string; move: Move | null; no: number }[] = [{ fen: chess.fen(), move: null, no: all }]
  plies.forEach((m, i) => { chess.move(m.san); positions.push({ fen: chess.fen(), move: m, no: all + i + 1 }) })

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const gif = GIFEncoder()
  const hand = '"Gochi Hand", "Marhey", "Patrick Hand", cursive'

  for (let i = 0; i < positions.length; i++) {
    onProgress(i + 1, positions.length)
    const p = positions[i]
    const svg = renderToStaticMarkup(createElement(GifFrame, { fen: p.fen, lastMove: p.move, vars }))
    const img = await loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg))
    ctx.fillStyle = vars['--paper'] || '#fbf5e4'
    ctx.fillRect(0, 0, W, H)
    ctx.drawImage(img, 0, 0, W, W)
    ctx.fillStyle = vars['--page-ink'] || '#3b2f2f'
    ctx.textBaseline = 'middle'
    ctx.font = `26px ${hand}`
    ctx.textAlign = 'left'
    ctx.direction = 'ltr'
    const label = p.move ? `${Math.ceil(p.no / 2)}${p.move.color === 'w' ? '.' : '...'} ${p.move.san}` : ''
    ctx.fillText(label, 16, W + 25)
    ctx.textAlign = 'right'
    ctx.font = `22px ${hand}`
    ctx.fillStyle = vars['--coord'] || '#e0663a'
    ctx.fillText(title, W - 16, W + 25)
    const { data } = ctx.getImageData(0, 0, W, H)
    const palette = quantize(data, 256)
    const index = applyPalette(data, palette)
    const last = i === positions.length - 1
    gif.writeFrame(index, W, H, { palette, delay: i === 0 ? 1000 : last ? 3000 : 700 })
    await new Promise((r) => setTimeout(r, 0))
  }
  gif.finish()
  return new Blob([gif.bytes()], { type: 'image/gif' })
}

/** Hand the GIF to the viewer: through the artifact download bridge when there is one. */
export async function saveBlob(blob: Blob, filename: string): Promise<boolean> {
  if (isNative) {
    try { return await shareFileNative(blob, filename, 'Doodle Chess') } catch { return false }
  }
  try {
    const dl = (await Promise.race([window.claude?.use?.('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))])) as
      { save(r: { filename: string; data: Blob }): Promise<unknown> } | null | undefined
    if (dl) { await dl.save({ filename, data: blob }); return true }
  } catch (e) {
    const code = (e as { code?: string })?.code
    if (code && code !== 'unavailable') return false
  }
  try {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 10000)
    return true
  } catch { return false }
}
