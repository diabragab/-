import { useEffect } from 'react'
import { Character } from './Character'
import { useLang } from '../i18n/LangContext'
import type { PromoPiece, PromotionRequest } from '../game/types'

const OPTIONS: PromoPiece[] = ['q', 'r', 'b', 'n']

/** A sticky note asking which character the pawn grows up into. */
export function PromotionPicker({ req, onPick }: { req: PromotionRequest; onPick: (p: PromoPiece | null) => void }) {
  const { t } = useLang()
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onPick(null) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onPick])
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[rgba(251,245,228,0.55)]" dir={t.dir} role="dialog" aria-modal="true" aria-label={t.promoLabel}>
      <div className="sticky-note relative pop-in px-5 pt-6 pb-4 max-w-[92%]">
        <div className="tape" />
        <p className="font-title text-2xl text-center mb-1">{t.promoTitle} <span className="wobble-text">★</span></p>
        <p className="text-lg text-center text-graphite mb-3">{t.promoQ}</p>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {OPTIONS.map((p, i) => (
            <button key={p} type="button" onClick={() => onPick(p)} autoFocus={i === 0}
              className="doodle-btn !p-1 flex flex-col items-center w-[68px] sm:w-[84px]">
              <span className="w-14 h-14 sm:w-16 sm:h-16 block"><Character color={req.color} type={p} /></span>
              <span className="text-sm leading-tight text-center">{t.names[req.color][p]}</span>
            </button>
          ))}
        </div>
        <button type="button" className="block mx-auto mt-3 text-graphite underline decoration-wavy text-base" onClick={() => onPick(null)}>{t.neverMind}</button>
      </div>
    </div>
  )
}
