// Building blocks for the doodle characters. Every shape is filled with a
// flat colored-pencil color, shaded with hatching, then outlined twice with
// a slightly offset "sketchy" ink line, like a kid going over their drawing.
import type { ReactNode } from 'react'

export const INK = '#3b2a24'

export const ell = (cx: number, cy: number, rx: number, ry = rx) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`

type ShapeProps = {
  d: string
  c: string
  sw?: number
  hatch?: boolean
  shine?: boolean
  stroke?: boolean
  opacity?: number
}

export function Shape({ d, c, sw = 2.2, hatch = true, shine = false, stroke = true, opacity = 1 }: ShapeProps) {
  return (
    <g opacity={opacity}>
      <path d={d} fill={c} />
      {hatch && <path d={d} fill="url(#dc-hatch)" />}
      {shine && <path d={d} fill="url(#dc-hatch-light)" />}
      {stroke && (
        <>
          <path d={d} fill="none" stroke={INK} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
          <path d={d} fill="none" stroke={INK} strokeWidth={sw * 0.45} strokeOpacity={0.35}
            strokeLinejoin="round" transform="translate(0.9,-0.7)" />
        </>
      )}
    </g>
  )
}

export function Line({ d, sw = 2, c = INK, o = 1 }: { d: string; sw?: number; c?: string; o?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={o} />
}

/** Round shiny cartoon eye. */
export function Eye({ x, y, rx = 3, ry = 4, look = 0.4, sclera }: { x: number; y: number; rx?: number; ry?: number; look?: number; sclera?: string }) {
  return (
    <g>
      {sclera && <Shape d={ell(x, y, rx * 1.7, ry * 1.4)} c={sclera} sw={1.6} hatch={false} />}
      <path d={ell(x + look, y + 0.4, rx, ry)} fill={INK} />
      <circle cx={x + look - rx * 0.35} cy={y - ry * 0.4} r={Math.max(0.9, rx * 0.38)} fill="#fff" />
      <circle cx={x + look + rx * 0.3} cy={y + ry * 0.35} r={Math.max(0.5, rx * 0.16)} fill="#fff" opacity={0.8} />
    </g>
  )
}

export function Cheek({ x, y, r = 4, c = '#ff8fa3' }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g opacity={0.6}>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.7} fill={c} />
      <path d={`M${x - r * 0.6},${y + 0.6} l${r * 0.4},-1.6 M${x - 0.2},${y + 0.8} l${r * 0.4},-1.6`} stroke="#e0607a" strokeWidth={0.8} />
    </g>
  )
}

/** A pencil-scribbled shadow under a character's feet. */
export function GroundShadow({ w = 30, y = 92 }: { w?: number; y?: number }) {
  return (
    <path
      d={`M${50 - w},${y} q${w * 0.25},-2.4 ${w * 0.5},0 t${w * 0.5},0 t${w * 0.5},0 t${w * 0.5},0 M${50 - w * 0.8},${y + 2.2} q${w * 0.2},-2 ${w * 0.4},0 t${w * 0.4},0 t${w * 0.4},0 t${w * 0.4},0`}
      fill="none" stroke="#7d7166" strokeWidth={1.6} strokeOpacity={0.45} strokeLinecap="round"
    />
  )
}

export function Sparkle({ x, y, s = 3, c = '#f6c343' }: { x: number; y: number; s?: number; c?: string }) {
  return <path d={`M${x},${y - s} L${x},${y + s} M${x - s},${y} L${x + s},${y}`} stroke={c} strokeWidth={1.4} strokeLinecap="round" />
}

export function Group({ children, t }: { children: ReactNode; t?: string }) {
  return <g transform={t}>{children}</g>
}
