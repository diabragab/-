import type { Color, PieceSymbol } from 'chess.js'
import { Character } from './Character'
import { useLang } from '../i18n/LangContext'
import { scribble } from '../lib/rough'

type Props = {
  color: Color
  name: string
  timeMs: number
  limitMs: number | null
  active: boolean
  thinking: boolean
  captured: PieceSymbol[]
  advantage: number
}

const fmt = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function PlayerTag({ color, name, timeMs, limitMs, active, thinking, captured, advantage }: Props) {
  const { t } = useLang()
  const shown = limitMs ? limitMs - timeMs : timeMs
  const low = limitMs !== null && shown < 20_000
  const enemy: Color = color === 'w' ? 'b' : 'w'
  return (
    <div className="flex items-center gap-2 sm:gap-3 min-h-[52px]">
      <div className={`relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 ${active ? 'bounce-slow' : ''}`}>
        <Character color={color} type="k" textured={false} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 leading-none">
          <span className="relative text-xl sm:text-2xl font-title">
            {name}
            {active && (
              <svg className="absolute start-0 -bottom-2 w-full h-3" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                <path className="draw-on" pathLength={1} d="M2,6 Q30,2 55,6 T98,4" fill="none" stroke="#f08a2c" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
          </span>
          <span className="text-sm text-graphite truncate hidden sm:inline">({t.team[color]})</span>
          {thinking && (
            <span className="text-base text-graphite">{t.thinking}<span className="thinking-dots"><span>.</span><span>.</span><span>.</span></span></span>
          )}
        </div>
        <div className="flex items-center h-6 mt-1" aria-label={t.capturedLabel(captured.length)}>
          {captured.map((t, i) => (
            <div key={i} className="w-6 h-6 -me-2.5 shrink-0"><Character color={enemy} type={t} textured={false} /></div>
          ))}
          {advantage > 0 && <span className="ms-4 text-base text-graphite ltr">+{advantage}</span>}
        </div>
      </div>
      <div className={`relative shrink-0 px-3 py-0.5 doodle-box text-2xl tabular-nums font-title ${active ? 'bg-[#fff3a6]' : 'bg-[#fffdf5]'} ${low ? 'text-pencilRed' : ''}`}
        aria-label={`${limitMs ? t.timeLeft : t.timeUsed} ${fmt(shown)}`}>
        {active && (
          <svg className="absolute -left-1 -top-1 w-[calc(100%+8px)] h-[calc(100%+8px)] pointer-events-none" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path d={scribble(4, 4, 18, 32, 3, 6)} stroke="#f6c343" strokeWidth="2" fill="none" opacity="0.6" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        <span className="relative ltr">{fmt(shown)}</span>
      </div>
    </div>
  )
}
