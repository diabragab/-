import type { Square } from 'chess.js'
import { Character } from './Character'
import { BoardGrid } from './BoardGrid'
import { useLang } from '../i18n/LangContext'
import { SpeechBubbles } from './SpeechBubbles'
import { handCircle, handStar, scribble } from '../lib/rough'
import { usePieceTracking } from '../game/usePieceTracking'
import type { Game } from '../game/useChessGame'

const FILES = 'abcdefgh'

export type BoardGame = Pick<Game, 'chess' | 'fen' | 'event' | 'selected' | 'legalTargets' | 'lastMove' | 'inCheck' | 'turn' | 'clickSquare' | 'isHumanTurn' | 'result' | 'hint'>
type Props = { game: BoardGame; flipped: boolean; stars?: Square[] }

const sqIndex = (sq: Square) => ({ file: FILES.indexOf(sq[0]), rank: Number(sq[1]) - 1 })
const seedOf = (sq: string) => sq.charCodeAt(0) * 13 + sq.charCodeAt(1) * 7

export function Board({ game, flipped, stars = [] }: Props) {
  const { chess, fen, event, selected, legalTargets, lastMove, inCheck, turn, clickSquare, isHumanTurn, result, hint } = game
  const { pieces, ghosts } = usePieceTracking(chess, fen, event)
  const { t } = useLang()

  // Board coordinates -> screen position (0..7 from the top-left).
  const pos = (file: number, rank: number) => ({
    col: flipped ? 7 - file : file,
    row: flipped ? rank : 7 - rank,
  })
  const xy = (sq: Square) => {
    const { file, rank } = sqIndex(sq)
    const { col, row } = pos(file, rank)
    return { cx: col * 100 + 50, cy: row * 100 + 50, col, row }
  }

  const checkSquare = inCheck ? (pieces.find((p) => p.type === 'k' && p.color === turn)?.square ?? null) : null
  const promoted = event.kind === 'move' ? event.promotedSquare : undefined

  const squares: Square[] = []
  for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
    const file = flipped ? 7 - col : col
    const rank = flipped ? row : 7 - row
    squares.push(`${FILES[file]}${rank + 1}` as Square)
  }

  return (
    <div className="relative w-full aspect-square select-none" dir="ltr" style={{ touchAction: 'manipulation' }}>
      <BoardGrid />

      {/* Last move: a swipe of yellow highlighter on both squares */}
      <svg viewBox="0 0 800 800" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        {lastMove && [lastMove.from, lastMove.to].map((sq, i) => {
          const { col, row } = xy(sq)
          const x = col * 100, y = row * 100
          return (
            <path key={`${sq}-${i}-${event.id}`} d={`M${x + 6},${y + 10} L${x + 95},${y + 5} L${x + 93},${y + 93} L${x + 4},${y + 96} Z`}
              fill="url(#dc-highlighter)" opacity="0.95" />
          )
        })}
        {selected && (() => {
          const { cx, cy } = xy(selected)
          return <path key={`sel-${selected}`} className="draw-on" pathLength={1} d={handCircle(cx, cy + 4, 44, 40, seedOf(selected))}
            fill="none" stroke="#e0453a" strokeWidth="4" strokeLinecap="round" filter="url(#dc-rough)" />
        })()}
      </svg>

      {/* The characters */}
      {pieces.map((p) => {
        const { col, row } = pos(p.file, p.rank)
        const isSel = p.square === selected
        const isChecked = p.square === checkSquare
        const isPromoted = p.square === promoted
        const moving = p.movedAt === event.id
        const delay = `${-((p.id.length * 7 + p.file * 0.37 + p.rank * 0.53) % 2.8)}s`
        return (
          <div key={p.id}
            className={`piece ${isSel ? 'selected' : ''} ${isChecked ? 'in-check' : ''} ${isPromoted ? 'promoted' : ''} ${moving ? 'moving' : ''}`}
            style={{ transform: `translate(${col * 100}%, ${row * 100}%)` }}>
            <div key={moving ? `hop-${event.id}` : 'still'} className={`hop ${moving && event.kind !== 'reset' ? 'go' : ''}`}>
              <div className="lift">
                <div className="idle" style={{ animationDelay: delay }}>
                  <Character color={p.color} type={p.type} />
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Captured characters shake, spin and fly off the page */}
      {ghosts.map((g) => {
        const { col, row } = pos(g.file, g.rank)
        return (
          <div key={g.key} className="ghost" style={{ transform: `translate(${col * 100}%, ${row * 100}%)` }}>
            <div className="inner"><Character color={g.color} type={g.type} /></div>
            <svg viewBox="0 0 100 100" className="poof absolute inset-0" style={{ overflow: 'visible' }} aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const a = (i / 6) * Math.PI * 2
                return <path key={i} pathLength={1} d={`M${50 + Math.cos(a) * 30},${50 + Math.sin(a) * 30} L${50 + Math.cos(a) * 52},${50 + Math.sin(a) * 52}`}
                  stroke="#3b2f2f" strokeWidth="3" strokeLinecap="round" />
              })}
            </svg>
          </div>
        )
      })}

      {/* Overlays: legal-move pencil circles, capture rings, check scribbles, promotion sparkles */}
      <svg viewBox="0 0 800 800" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 6, overflow: 'visible' }} aria-hidden="true">
        <g filter="url(#dc-rough)">
          {legalTargets.map((m, i) => {
            const { cx, cy } = xy(m.to)
            const capture = !!m.captured
            return capture ? (
              <path key={`${selected}-${m.to}`} className="draw-on" pathLength={1} style={{ animationDelay: `${i * 25}ms` }}
                d={handCircle(cx, cy + 2, 46, 44, seedOf(m.to) + 3, 0.6)} fill="none" stroke="#f06a2c" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="1" />
            ) : (
              <path key={`${selected}-${m.to}`} className="draw-on" pathLength={1} style={{ animationDelay: `${i * 25}ms` }}
                d={handCircle(cx, cy, 17, 16, seedOf(m.to))} fill="none" stroke="#f08a2c" strokeWidth="4" strokeLinecap="round" />
            )
          })}
        </g>
        {checkSquare && (() => {
          const { cx, cy } = xy(checkSquare)
          return (
            <g key={`chk-${checkSquare}-${event.id}`} filter="url(#dc-rough)">
              <g className="pulse">
                <path className="draw-on slow" pathLength={1} d={handCircle(cx, cy + 3, 48, 46, seedOf(checkSquare) + 9, 0.9)}
                  fill="none" stroke="#d9302a" strokeWidth="5" strokeLinecap="round" />
                <path className="draw-on slow" pathLength={1} d={handCircle(cx, cy + 3, 42, 40, seedOf(checkSquare) + 4, 0.5)}
                  fill="none" stroke="#d9302a" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
              </g>
              <text x={cx + 30} y={cy - 34} fill="#d9302a" fontFamily="Gochi Hand, cursive" fontSize="34" transform={`rotate(12 ${cx + 30} ${cy - 34})`}>!!</text>
            </g>
          )
        })()}
        {hint && (() => {
          const a = xy(hint.from), b = xy(hint.to)
          const dx = b.cx - a.cx, dy = b.cy - a.cy, len = Math.hypot(dx, dy)
          const ux = dx / len, uy = dy / len
          const ex = b.cx - ux * 22, ey = b.cy - uy * 22
          const mx = (a.cx + ex) / 2 - uy * 14, my = (a.cy + ey) / 2 + ux * 14
          const head = `M${ex - ux * 26 - uy * 16},${ey - uy * 26 + ux * 16} L${ex},${ey} L${ex - ux * 26 + uy * 16},${ey - uy * 26 - ux * 16}`
          return (
            <g key={`hint-${hint.from}${hint.to}`} filter="url(#dc-graphite)">
              <path className="draw-on slow" pathLength={1} d={`M${a.cx + ux * 22},${a.cy + uy * 22} Q${mx},${my} ${ex},${ey}`}
                fill="none" stroke="#4a6fd1" strokeWidth="9" strokeLinecap="round" strokeOpacity="0.75" />
              <path className="draw-on slow" pathLength={1} d={head} fill="none" stroke="#4a6fd1" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" style={{ animationDelay: '0.5s' }} />
              <path className="draw-on" pathLength={1} d={handCircle(a.cx, a.cy + 3, 42, 40, 77, 0.4)} fill="none" stroke="#4a6fd1" strokeWidth="3" strokeDasharray="1" strokeOpacity="0.7" />
            </g>
          )
        })()}
        {stars.map((sq, i) => {
          const { cx, cy } = xy(sq)
          return (
            <g key={`star-${sq}`} className="doodle-pop" style={{ animationDelay: `${i * 0.25}s` }}>
              <path d={handStar(cx, cy, 30, seedOf(sq))} fill="#ffd23f" stroke="#3b2f2f" strokeWidth="3" strokeLinejoin="round" filter="url(#dc-rough)" />
            </g>
          )
        })}
        {promoted && (() => {
          const { cx, cy } = xy(promoted)
          return (
            <g key={`promo-${event.id}`}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const a = (i / 8) * Math.PI * 2
                const colors = ['#ffd23f', '#ff8fb1', '#7ed6f2', '#a6e37a']
                return <path key={i} className="sparkle-burst" style={{ animationDelay: `${i * 40}ms` }}
                  d={handStar(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62, 13, i + 5)} fill={colors[i % 4]} stroke="#3b2f2f" strokeWidth="2" />
              })}
              <path className="draw-on" pathLength={1} d={scribble(cx - 40, cy - 70, 80, 10, 4, 3)} stroke="#f6b73c" strokeWidth="3" fill="none" />
            </g>
          )
        })()}
      </svg>

      <SpeechBubbles lastMove={lastMove} event={event} inCheck={inCheck} kingSquare={checkSquare}
        mate={result?.kind === 'checkmate'} flipped={flipped} />

      {/* Invisible buttons: one per square, for clicks, taps and keyboard */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8" style={{ zIndex: 7 }}>
        {squares.map((sq) => {
          const p = chess.get(sq)
          const label = p ? `${sq}, ${t.names[p.color][p.type]} (${t.colorWord[p.color]})` : sq
          const target = legalTargets.some((m) => m.to === sq)
          return (
            <button key={sq} type="button" className="sq-btn bg-transparent border-0 p-0 m-0"
              style={{ cursor: isHumanTurn && !result && ((p && p.color === turn) || target) ? 'pointer' : 'default' }}
              aria-label={label + (target ? t.legalMove : '') + (sq === selected ? t.selected : '')}
              onClick={() => clickSquare(sq)} />
          )
        })}
      </div>
    </div>
  )
}
