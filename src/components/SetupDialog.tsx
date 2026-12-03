import { useEffect, useState } from 'react'
import type { Color } from 'chess.js'
import { Character } from './Character'
import { Choice } from './Choice'
import type { Settings } from '../game/types'
import { LangToggle, useLang } from '../i18n/LangContext'
import type { Difficulty } from '../engine/stockfish'

type Props = { initial: Settings; onStart: (s: Settings) => void; onClose: (() => void) | null }

const TIMES: (number | null)[] = [null, 3, 5, 10]

/** "New game" sticky note: who you're playing, how hard, which team, clock. */
export function SetupDialog({ initial, onStart, onClose }: Props) {
  const { t } = useLang()
  const [s, setS] = useState<Settings>(initial)
  const [side, setSide] = useState<Color | 'random'>(initial.playerColor)
  const set = (p: Partial<Settings>) => setS((x) => ({ ...x, ...p }))

  useEffect(() => {
    if (!onClose) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  const start = () => {
    const playerColor: Color = side === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : side
    onStart({ ...s, playerColor })
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[rgba(60,45,25,0.28)]" role="dialog" aria-modal="true" aria-labelledby="setup-title">
      <div className="sticky-note relative pop-in w-full max-w-[440px] px-6 pt-8 pb-5 max-h-[92vh] overflow-y-auto">
        <div className="tape" />
        {onClose && (
          <button type="button" onClick={onClose} aria-label={t.close} className="absolute end-3 top-2 text-3xl font-title leading-none text-graphite hover:text-ink">×</button>
        )}
        <h2 id="setup-title" className="font-title text-4xl text-center -rotate-1">{t.setupTitle}</h2>
        <svg viewBox="0 0 200 10" className="w-40 h-2.5 mx-auto mb-3" aria-hidden="true">
          <path d="M3,6 Q50,1 100,6 T197,4" stroke="#f08a2c" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        <div className="flex items-center justify-center gap-2 mb-3 text-lg">
          <span>{t.language}</span><span className="font-title">{t.langName}</span><LangToggle />
        </div>

        <fieldset className="mb-4">
          <legend className="text-xl font-title mb-1">{t.q1}</legend>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Choice active={s.mode === 'ai'} onClick={() => set({ mode: 'ai' })} seed={3}>{t.vsComputer}</Choice>
            <Choice active={s.mode === 'pvp'} onClick={() => set({ mode: 'pvp' })} seed={5}>{t.twoPlayers}</Choice>
          </div>
        </fieldset>

        {s.mode === 'ai' && (
          <>
            <fieldset className="mb-4">
              <legend className="text-xl font-title mb-1">{t.q2}</legend>
              <div className="flex flex-wrap gap-x-4">
                {(['easy', 'medium', 'hard'] as Difficulty[]).map((d, i) => (
                  <Choice key={d} active={s.difficulty === d} onClick={() => set({ difficulty: d })} seed={10 + i}>
                    <span dir="auto">{t.levelFaces[d]}</span>
                  </Choice>
                ))}
              </div>
            </fieldset>
            <fieldset className="mb-4">
              <legend className="text-xl font-title mb-1">{t.q3}</legend>
              <div className="flex flex-wrap items-center gap-x-3">
                {(['w', 'b', 'random'] as const).map((c, i) => (
                  <Choice key={c} active={side === c} onClick={() => setSide(c)} seed={20 + i}
                    label={t.sideLabel[c]}>
                    <span className="inline-flex items-center gap-1">
                      {c === 'random' ? <span className="text-2xl font-title w-9 text-center">?</span> : <span className="w-9 h-9 inline-block"><Character color={c} type="k" textured={false} /></span>}
                      <span>{c === 'random' ? t.surprise : t.teamShort[c]}</span>
                    </span>
                  </Choice>
                ))}
              </div>
            </fieldset>
          </>
        )}

        <fieldset className="mb-4">
          <legend className="text-xl font-title mb-1">{t.clock(s.mode === 'ai' ? (t.dir === 'rtl' ? '٤.' : '4.') : (t.dir === 'rtl' ? '٢.' : '2.'))}</legend>
          <div className="flex flex-wrap gap-x-3">
            {TIMES.map((m, i) => (
              <Choice key={String(m)} active={s.minutes === m} onClick={() => set({ minutes: m })} seed={30 + i}>
                {m === null ? t.noLimit : t.minutes(m)}
              </Choice>
            ))}
          </div>
        </fieldset>

        <div className="flex justify-center">
          <button type="button" className="doodle-btn green text-2xl px-8" onClick={start} autoFocus><span dir="auto">{t.letsPlay}</span></button>
        </div>
      </div>
    </div>
  )
}
