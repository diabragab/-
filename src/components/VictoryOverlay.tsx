import { useEffect, useMemo } from 'react'
import { Character } from './Character'
import { useLang } from '../i18n/LangContext'
import type { Strings } from '../i18n/strings'
import { handCircle, handStar } from '../lib/rough'
import { sfx } from '../audio/sounds'
import type { Result, Settings } from '../game/types'

type Props = { result: Result; settings: Settings; onAgain: () => void; onClose: () => void }

const DOODLE_COLORS = ['#ffd23f', '#ff8fb1', '#7ed6f2', '#a6e37a', '#c6a5ff', '#ffa45c']

function headline(result: Result, settings: Settings, t: Strings) {
  if (result.kind === 'checkmate' || result.kind === 'timeout') {
    const how = result.kind === 'checkmate' ? t.checkmate : t.timesUp
    if (settings.mode !== 'pvp') {
      return result.winner === settings.playerColor
        ? { title: how, sub: t.youWon, happy: true }
        : { title: how, sub: settings.mode === 'ai' ? t.youLost : t.teamWins(t.team[result.winner]), happy: false }
    }
    return { title: how, sub: t.teamWins(t.team[result.winner]), happy: true }
  }
  return { title: t.draw, sub: t.drawWhy[result.kind], happy: false }
}

/** Confetti made of hand-drawn stars, hearts and squiggles. */
function Confetti() {
  const bits = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    left: (i * 37) % 100,
    delay: -((i * 0.53) % 4),
    dur: 3.5 + ((i * 0.77) % 3),
    kind: i % 3,
    color: DOODLE_COLORS[i % DOODLE_COLORS.length],
    size: 18 + ((i * 7) % 16),
  })), [])
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {bits.map((b, i) => (
        <svg key={i} className="fall absolute top-0" viewBox="0 0 40 40" width={b.size} height={b.size}
          style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }}>
          {b.kind === 0 && <path d={handStar(20, 20, 17, i)} fill={b.color} stroke="#3b2f2f" strokeWidth="2" />}
          {b.kind === 1 && <path d="M20,34 C4,22 6,8 14,8 C18,8 20,12 20,14 C20,12 22,8 26,8 C34,8 36,22 20,34 Z" fill={b.color} stroke="#3b2f2f" strokeWidth="2" />}
          {b.kind === 2 && <path d="M4,20 q6,-12 12,0 t12,0 t12,0" fill="none" stroke={b.color} strokeWidth="4" strokeLinecap="round" />}
        </svg>
      ))}
    </div>
  )
}

export function VictoryOverlay({ result, settings, onAgain, onClose }: Props) {
  const { t } = useLang()
  const h = headline(result, settings, t)
  const winner = 'winner' in result ? result.winner : null

  useEffect(() => {
    if (h.happy) sfx.win()
    else if (winner) sfx.lose()
    else sfx.draw()
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[rgba(60,45,25,0.25)]" role="dialog" aria-modal="true" aria-labelledby="win-title">
      {h.happy && <Confetti />}
      <div className="notebook relative pop-in w-full max-w-[420px] px-6 pt-8 pb-6 text-center overflow-visible" style={{ borderRadius: '4px' }}>
        <div className="tape" />
        {/* doodles popping around the card */}
        <svg className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] pointer-events-none overflow-visible" viewBox="0 0 500 500" preserveAspectRatio="none" aria-hidden="true">
          {[[40, 50], [455, 70], [30, 400], [470, 430], [250, 18], [480, 250], [20, 230]].map(([x, y], i) => (
            <path key={i} className="doodle-pop" style={{ animationDelay: `${i * 0.2}s` }} d={handStar(x, y, 16 + (i % 3) * 5, i + 40)}
              fill={DOODLE_COLORS[i % DOODLE_COLORS.length]} stroke="#3b2f2f" strokeWidth="2.5" />
          ))}
          <path className="draw-on slow" pathLength={1} d="M70,470 q20,-30 40,0 t40,0 t40,0" stroke="#7ed6f2" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path className="draw-on slow" pathLength={1} d="M330,30 q15,-20 30,0 t30,0 t30,0" stroke="#ff8fb1" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>

        <h2 id="win-title" className="relative font-title text-5xl text-pencilRed -rotate-2 inline-block px-3">
          {h.title}
          <svg className="absolute -inset-x-2 -inset-y-3 w-[calc(100%+16px)] h-[calc(100%+24px)] pointer-events-none" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
            <path className="draw-on slow" pathLength={1} d={handCircle(100, 40, 96, 34, 7, 0.6)} fill="none" stroke="#d9302a" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </h2>

        <div className="relative flex justify-center items-end gap-3 my-4 h-32">
          {winner ? (
            <>
              <div className="w-32 h-32 bounce-slow"><Character color={winner} type="k" /></div>
              <div className="w-16 h-16 bounce-slow" style={{ animationDelay: '-0.4s' }}><Character color={winner} type="q" /></div>
            </>
          ) : (
            <>
              <div className="w-24 h-24 bounce-slow"><Character color="w" type="k" /></div>
              <span className="font-title text-4xl mb-8">&amp;</span>
              <div className="w-24 h-24 bounce-slow" style={{ animationDelay: '-0.5s' }}><Character color="b" type="k" /></div>
            </>
          )}
        </div>
        <p className="text-2xl mb-5">{h.sub}</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <button type="button" className="doodle-btn yellow text-xl" onClick={onAgain} autoFocus>{t.playAgain}</button>
          <button type="button" className="doodle-btn text-xl" onClick={onClose}>{t.lookBoard}</button>
        </div>
      </div>
    </div>
  )
}
