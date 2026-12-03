import { useEffect, useRef } from 'react'
import type { Move } from 'chess.js'
import { Character } from './Character'
import { useLang } from '../i18n/LangContext'

function MoveText({ m }: { m: Move }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="w-6 h-6 inline-block -my-1"><Character color={m.color} type={m.promotion ?? m.piece} textured={false} /></span>
      <span dir="ltr" className={m.san.includes('#') ? 'text-pencilRed' : m.san.includes('+') ? 'text-[#c0562f]' : ''}>{m.san}</span>
    </span>
  )
}

/** Moves written down the ruled lines like homework notes. */
export function MoveHistory({ history }: { history: Move[] }) {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [history.length])

  const rows: [Move, Move | undefined][] = []
  for (let i = 0; i < history.length; i += 2) rows.push([history[i], history[i + 1]])

  return (
    <section aria-label={t.historyLabel}>
      <h2 className="font-title text-2xl mb-1">
        <span className="highlighter">{t.history}</span>
        <span className="text-base text-graphite ms-2">{t.soFar(history.length)}</span>
      </h2>
      <div ref={ref} className="history-scroll overflow-y-auto pe-1 max-h-[240px] lg:max-h-[300px]">
        {rows.length === 0 && <p className="text-lg text-graphite leading-8 italic">{t.noMoves}</p>}
        <ol className="text-lg">
          {rows.map(([w, b], i) => (
            <li key={i} className="grid grid-cols-[2.2rem_1fr_1fr] items-center h-8 leading-8">
              <span dir="ltr" className="text-[#c0562f] font-title text-start">{i + 1}.</span>
              <MoveText m={w} />
              {b ? <MoveText m={b} /> : <span />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
