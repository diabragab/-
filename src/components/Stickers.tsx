import type { Color, PieceSymbol } from 'chess.js'
import { Character } from './Character'
import { Sheet } from './Sheet'
import { useLang } from '../i18n/LangContext'
import { STICKER_IDS, type StickerId, type Toast } from '../game/progress'
import { handStar } from '../lib/rough'

const ART: Record<StickerId, { bg: string; c: Color; p: PieceSymbol }> = {
  'first-move': { bg: '#bfe8ff', c: 'w', p: 'p' },
  'first-capture': { bg: '#ffd1dc', c: 'b', p: 'r' },
  check: { bg: '#ffe08a', c: 'w', p: 'q' },
  castle: { bg: '#c9f0c0', c: 'w', p: 'r' },
  'en-passant': { bg: '#e2d4ff', c: 'b', p: 'p' },
  promote: { bg: '#ffd6f0', c: 'w', p: 'q' },
  'great-move': { bg: '#fff0a8', c: 'w', p: 'b' },
  'win-easy': { bg: '#d6f5d0', c: 'w', p: 'n' },
  'win-medium': { bg: '#cfe6ff', c: 'b', p: 'n' },
  'win-hard': { bg: '#ffcf9e', c: 'b', p: 'k' },
  'quick-win': { bg: '#ffe2b8', c: 'w', p: 'k' },
  draw: { bg: '#e8e2d6', c: 'b', p: 'b' },
  'puzzle-1': { bg: '#d4f0ff', c: 'b', p: 'q' },
  'puzzle-all': { bg: '#ffd8a8', c: 'w', p: 'b' },
  lessons: { bg: '#f0ffb8', c: 'w', p: 'p' },
  online: { bg: '#ffc8c8', c: 'b', p: 'b' },
}

/** A round, scalloped sticker with a character on it. */
export function StickerArt({ id, locked = false, size = 96 }: { id: StickerId; locked?: boolean; size?: number }) {
  const a = ART[id]
  const n = 14
  let d = ''
  for (let i = 0; i <= n * 2; i++) {
    const ang = (i / (n * 2)) * Math.PI * 2
    const r = i % 2 ? 44 : 47
    d += `${i ? 'L' : 'M'}${(50 + Math.cos(ang) * r).toFixed(1)},${(50 + Math.sin(ang) * r).toFixed(1)} `
  }
  const rot = (id.length * 7) % 13 - 6
  return (
    <div style={{ width: size, height: size, transform: `rotate(${rot}deg)`, filter: locked ? 'grayscale(1) opacity(0.35)' : 'drop-shadow(1px 2px 0 rgba(0,0,0,0.25))' }} className="relative shrink-0">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d={d + 'Z'} fill="#fff" stroke="#3b2f2f" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="38" fill={a.bg} stroke="#3b2f2f" strokeWidth="1.2" strokeDasharray="3 3" />
        {!locked && <path d={handStar(80, 20, 8, id.length)} fill="#ffd23f" stroke="#3b2f2f" strokeWidth="1.4" />}
      </svg>
      <div className="absolute inset-[16%]">
        {locked ? <span className="flex w-full h-full items-center justify-center font-title text-4xl text-graphite">?</span> : <Character color={a.c} type={a.p} textured={false} />}
      </div>
    </div>
  )
}

export function StickerAlbum({ owned, onClose }: { owned: StickerId[]; onClose: () => void }) {
  const { t } = useLang()
  return (
    <Sheet title={t.albumTitle} onClose={onClose} wide>
      <p className="text-lg text-graphite mb-4">{t.albumCount(owned.length, STICKER_IDS.length)}</p>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-5">
        {STICKER_IDS.map((id) => {
          const has = owned.includes(id)
          const [name, how] = t.stickers[id]
          return (
            <li key={id} className="flex flex-col items-center text-center">
              <StickerArt id={id} locked={!has} />
              <span className="font-title text-xl mt-1 leading-tight">{has ? name : '???'}</span>
              <span className="text-base text-graphite leading-tight">{how}</span>
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}

/** Stickers and coins sliding onto the page when you earn them. */
export function Toasts({ toasts }: { toasts: Toast[] }) {
  const { t } = useLang()
  return (
    <div className="fixed bottom-4 inset-x-0 z-50 flex flex-col items-center gap-2 pointer-events-none" aria-live="polite">
      {toasts.map((x) => (
        <div key={x.id} className="toast sticky-note flex items-center gap-3 px-4 py-2 rounded-sm">
          {x.sticker && <StickerArt id={x.sticker} size={56} />}
          <div>
            {x.sticker && <p className="font-title text-xl leading-tight">{t.newSticker} {t.stickers[x.sticker][0]}</p>}
            <p className="text-lg leading-tight text-[#b07a12]"><Coin /> {t.plusCoins(x.coins)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Coin({ className = 'inline-block w-5 h-5 align-[-3px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#ffd23f" stroke="#3b2f2f" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="6.5" fill="none" stroke="#c99a12" strokeWidth="1.4" />
      <path d={handStar(12, 12, 4.2, 3)} fill="#f6b31b" />
    </svg>
  )
}
