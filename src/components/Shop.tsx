import { Sheet } from './Sheet'
import { Coin } from './Stickers'
import { useLang } from '../i18n/LangContext'
import { THEMES, type ProgressApi, type ThemeId } from '../game/progress'

/** Tiny picture of each theme's paper and board. */
function ThemeSwatch({ id }: { id: ThemeId }) {
  const s = {
    notebook: { bg: '#fbf5e4', line: '#a9c4e4', sq: '#8cc46f', ink: '#4a4440', extra: '#e59a9a' },
    graph: { bg: '#f8fbff', line: '#9cc3ea', sq: '#6f9fe0', ink: '#3d5a8a', extra: '#9cc3ea' },
    chalk: { bg: '#2f4a3a', line: '#2f4a3a', sq: '#e9f2dc', ink: '#f3f1e8', extra: '#c9a06a' },
    ramadan: { bg: '#1f2752', line: '#2c3670', sq: '#e7b84a', ink: '#f6e6b4', extra: '#e7b84a' },
  }[id]
  return (
    <svg viewBox="0 0 120 80" className="w-full h-auto rounded-sm border-2 border-ink" aria-hidden="true">
      <rect width="120" height="80" fill={s.bg} />
      {id === 'graph'
        ? Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 8},0 V80 M0,${i * 8} H120`} stroke={s.line} strokeWidth="0.6" />)
        : Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0,${i * 10 + 6} H120`} stroke={s.line} strokeWidth="0.7" />)}
      <path d="M14,0 V80" stroke={s.extra} strokeWidth="1.2" />
      <g transform="translate(40 10)">
        {Array.from({ length: 16 }, (_, i) => {
          const x = (i % 4) * 15, y = Math.floor(i / 4) * 15
          return <rect key={i} x={x} y={y} width="15" height="15" fill={(i + Math.floor(i / 4)) % 2 ? s.sq : 'transparent'} fillOpacity="0.55" stroke={s.ink} strokeWidth="0.8" />
        })}
      </g>
      {id === 'ramadan' && <>
        <path d="M100,14 a9,9 0 1,0 8,12 a7,7 0 1,1 -8,-12 Z" fill="#f6d36b" />
        <path d="M22,30 l4,-6 l4,6 v12 h-8 Z" fill="#e7b84a" stroke="#f6e6b4" strokeWidth="0.8" />
      </>}
      {id === 'chalk' && <path d="M100,60 q6,-8 12,0" stroke="#f3f1e8" strokeWidth="1.5" fill="none" />}
    </svg>
  )
}

export function Shop({ progress, onClose }: { progress: ProgressApi; onClose: () => void }) {
  const { t } = useLang()
  return (
    <Sheet title={t.shopTitle} onClose={onClose} wide>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p className="text-lg text-graphite max-w-[520px]">{t.shopEarn}</p>
        <p className="font-title text-3xl doodle-box px-4 py-1 bg-[#fff3a6]"><Coin className="inline-block w-7 h-7 align-[-5px]" /> {progress.coins}</p>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {THEMES.map(({ id, price }) => {
          const owned = progress.owned.includes(id)
          const using = progress.theme === id
          const short = price - progress.coins
          return (
            <li key={id} className="doodle-box bg-[#fffdf5] text-ink p-3 flex flex-col gap-2">
              <ThemeSwatch id={id} />
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-title text-2xl">{t.themeNames[id]}</h3>
                <span className="text-lg whitespace-nowrap">{price === 0 ? t.free : <><Coin /> {price}</>}</span>
              </div>
              <p className="text-base text-[#6b625a]">{t.themeBlurb[id]}</p>
              <div className="flex flex-wrap gap-2 items-center">
                {using ? (
                  <span className="font-title text-xl text-[#2f8f4e]">{t.inUse}</span>
                ) : owned ? (
                  <button type="button" className="doodle-btn green" onClick={() => progress.setTheme(id)}>{t.use}</button>
                ) : (
                  <button type="button" className="doodle-btn yellow" disabled={short > 0} onClick={() => progress.buyTheme(id)}>
                    {t.buy(price)}
                  </button>
                )}
                {!owned && short > 0 && <span className="text-base text-pencilRed">{t.needMore(short)}</span>}
                {!owned && (
                  // Ready for real payments later (needs a server + Stripe account).
                  <button type="button" className="doodle-btn !text-base" disabled title={t.comingSoon} data-pay-slot={id}>
                    {t.realMoney} <span className="text-sm">({t.comingSoon})</span>
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}
