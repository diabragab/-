import type { CSSProperties } from 'react'
import type { Move, Square } from 'chess.js'
import { useLang } from '../i18n/LangContext'
import type { MoveEvent } from '../game/types'

const FILES = 'abcdefgh'
const pick = (arr: string[], n: number) => arr[n % arr.length]

type Bubble = { square: Square; text: string; delay: number }

/** Characters say something when they do something interesting. */
export function SpeechBubbles({ lastMove, event, inCheck, kingSquare, mate, flipped }: {
  lastMove: Move | null
  event: MoveEvent
  inCheck: boolean
  kingSquare: Square | null
  mate: boolean
  flipped: boolean
}) {
  const { t } = useLang()
  if (!lastMove || event.kind !== 'move') return null
  const n = event.id
  const L = t.lines
  const bubbles: Bubble[] = []
  const m = lastMove
  if (mate) bubbles.push({ square: m.to, text: pick(L.mate, n), delay: 0 })
  else if (m.promotion) bubbles.push({ square: m.to, text: pick(L.promote, n), delay: 0.25 })
  else if (inCheck) bubbles.push({ square: m.to, text: pick(L.check, n), delay: 0 })
  else if (m.captured) bubbles.push({ square: m.to, text: pick(L.capture, n), delay: 0 })
  else if (m.isKingsideCastle() || m.isQueensideCastle()) bubbles.push({ square: m.to, text: pick(L.castle, n), delay: 0 })
  else if (n % 3 === 0) bubbles.push({ square: m.to, text: pick(L.move[m.piece], Math.floor(n / 3)), delay: 0.1 })
  if (inCheck && kingSquare) bubbles.push({ square: kingSquare, text: pick(mate ? L.captured : L.inCheck, n), delay: 0.7 })

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 8 }} aria-live="polite">
      {bubbles.map((b, i) => {
        const file = FILES.indexOf(b.square[0])
        const rank = Number(b.square[1]) - 1
        const col = flipped ? 7 - file : file
        const row = flipped ? rank : 7 - rank
        const below = row === 0
        const align = col <= 1 ? 'left' : col >= 6 ? 'right' : 'center'
        const style: CSSProperties = {
          left: align === 'right' ? undefined : `${(align === 'left' ? col : col + 0.5) * 12.5}%`,
          right: align === 'right' ? `${(7 - col) * 12.5}%` : undefined,
          top: below ? `${(row + 1) * 12.5 - 1}%` : undefined,
          bottom: below ? undefined : `${(8 - row) * 12.5 - 2}%`,
          animationDelay: `${b.delay}s`,
          transform: align === 'center' ? 'translateX(-50%)' : undefined,
        }
        const tailLeft = align === 'left' ? '10px' : align === 'right' ? 'auto' : '50%'
        return (
          <div key={`${n}-${i}`} className="speech" style={style}>
            <div className="speech-inner" style={{ animationDelay: `${b.delay}s` }}>
              <span dir="auto">{b.text}</span>
              <span className={`speech-tail ${below ? 'up' : ''}`}
                style={{ left: tailLeft, right: align === 'right' ? '10px' : undefined, marginLeft: align === 'center' ? '-7px' : 0 }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
