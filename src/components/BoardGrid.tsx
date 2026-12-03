import { memo } from 'react'
import { handCircle, wobblyLine } from '../lib/rough'

/** The pencil-and-ruler board: shaded squares and wobbly grid lines. Never changes, so it's memoised. */
function BoardGridImpl() {
  const dark: { x: number; y: number; i: number }[] = []
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) if ((r + f) % 2 === 1) dark.push({ x: f * 100, y: r * 100, i: (r * 3 + f) % 4 })
  const lines: string[] = []
  for (let i = 0; i <= 8; i++) {
    lines.push(wobblyLine(-8, i * 100, 808, i * 100, i + 1, 3))
    lines.push(wobblyLine(i * 100, -8, i * 100, 808, i + 31, 3))
  }
  return (
    <svg viewBox="-12 -12 824 824" className="absolute inset-[-1.5%] w-[103%] h-[103%]" aria-hidden="true">
      {/* faint warm wash so the board reads as "drawn on" the paper */}
      <rect x="0" y="0" width="800" height="800" style={{ fill: 'var(--board-wash)', opacity: 'var(--wash-op)' }} />
      <g filter="url(#dc-rough)">
        {dark.map(({ x, y, i }) => (
          <g key={`${x}-${y}`}>
            <rect x={x + 3} y={y + 3} width="94" height="94" style={{ fill: 'var(--sq-fill)' }} opacity="0.55" />
            <rect x={x + 2} y={y + 2} width="96" height="96" fill={`url(#dc-green-${i})`} />
          </g>
        ))}
      </g>
      <g filter="url(#dc-graphite)" fill="none" strokeLinecap="round">
        {lines.map((d, i) => (
          <path key={i} d={d} style={{ stroke: 'var(--grid-ink)' }} strokeWidth={i % 4 === 0 ? 3 : 2.4} strokeOpacity="0.85" />
        ))}
        {/* second, lighter pass: like going over the lines again */}
        {lines.map((d, i) => (
          <path key={`b${i}`} d={d} style={{ stroke: 'var(--grid-ink)' }} strokeWidth="1" strokeOpacity="0.45" transform={`translate(${(i % 3) - 1},${((i + 1) % 3) - 1})`} />
        ))}
        <path d={wobblyLine(-10, -6, 810, -5, 77, 4)} style={{ stroke: 'var(--grid-ink)' }} strokeWidth="1.4" strokeOpacity="0.5" />
        <path d={wobblyLine(-6, 806, 812, 805, 78, 4)} style={{ stroke: 'var(--grid-ink)' }} strokeWidth="1.4" strokeOpacity="0.5" />
        {/* stray eraser smudge + a tiny doodle in a corner of the grid */}
        <path d={handCircle(782, 790, 6, 4, 5)} stroke="#9a938c" strokeWidth="1" strokeOpacity="0.4" />
      </g>
    </svg>
  )
}

export const BoardGrid = memo(BoardGridImpl)
