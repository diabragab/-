import type { CSSProperties } from 'react'
import { Chess, type Move } from 'chess.js'
import { DefsContent } from './SvgDefs'
import { CHARACTERS } from './characters'
import { wobblyLine } from '../lib/rough'

/** One standalone SVG picture of a position, used as a GIF frame. */
export function GifFrame({ fen, lastMove, vars }: { fen: string; lastMove: Move | null; vars: Record<string, string> }) {
  const board = new Chess(fen).board()
  const lines: string[] = []
  for (let i = 0; i <= 8; i++) {
    lines.push(wobblyLine(-8, i * 100, 808, i * 100, i + 1, 3))
    lines.push(wobblyLine(i * 100, -8, i * 100, 808, i + 31, 3))
  }
  const sq = (s: string) => ({ x: 'abcdefgh'.indexOf(s[0]) * 100, y: (8 - Number(s[1])) * 100 })
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 840 840" width="800" height="800" style={vars as CSSProperties}>
      <DefsContent />
      <rect x="-20" y="-20" width="840" height="840" style={{ fill: 'var(--paper)' }} />
      <rect x="0" y="0" width="800" height="800" style={{ fill: 'var(--board-wash)', opacity: 'var(--wash-op)' }} />
      <g filter="url(#dc-rough)">
        {Array.from({ length: 64 }, (_, i) => {
          const r = Math.floor(i / 8), f = i % 8
          if ((r + f) % 2 === 0) return null
          return (
            <g key={i}>
              <rect x={f * 100 + 3} y={r * 100 + 3} width="94" height="94" style={{ fill: 'var(--sq-fill)' }} opacity="0.55" />
              <rect x={f * 100 + 2} y={r * 100 + 2} width="96" height="96" fill={`url(#dc-green-${(r * 3 + f) % 4})`} />
            </g>
          )
        })}
      </g>
      {lastMove && [lastMove.from, lastMove.to].map((s) => {
        const { x, y } = sq(s)
        return <rect key={s} x={x + 5} y={y + 5} width="90" height="90" fill="url(#dc-highlighter)" />
      })}
      <g filter="url(#dc-graphite)" fill="none" strokeLinecap="round">
        {lines.map((d, i) => <path key={i} d={d} style={{ stroke: 'var(--grid-ink)' }} strokeWidth="2.6" strokeOpacity="0.85" />)}
      </g>
      {board.map((row, r) => row.map((p, f) => {
        if (!p) return null
        const { Art } = CHARACTERS[p.color][p.type]
        const pawn = p.type === 'p' ? ' translate(50 94) scale(0.86) translate(-50 -94)' : ''
        return (
          <g key={`${r}-${f}`} transform={`translate(${f * 100} ${r * 100})${pawn}`} filter="url(#dc-pencil)">
            <Art />
          </g>
        )
      }))}
    </svg>
  )
}
