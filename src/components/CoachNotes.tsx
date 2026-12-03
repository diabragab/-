import type { CoachNote } from '../game/types'
import { useLang } from '../i18n/LangContext'

/** The teacher's red-pen notes in the margin. */
export function CoachNotes({ notes }: { notes: CoachNote[] }) {
  const { t } = useLang()
  return (
    <section aria-label={t.coachTitle}>
      <h2 className="font-title text-2xl mb-1"><span className="highlighter">{t.coachTitle}</span></h2>
      {notes.length === 0
        ? <p className="text-lg text-graphite italic leading-7">{t.coachEmpty}</p>
        : (
          <ul className="flex flex-col gap-1" aria-live="polite">
            {notes.slice(-3).reverse().map((n, i) => (
              <li key={n.id} className={`font-scrawl text-2xl leading-7 ${n.kind === 'great' ? 'text-[#2f8f4e]' : 'text-pencilRed'} ${i === 0 ? 'pop-in' : 'opacity-70'}`}
                style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                <span className="ltr">{n.moveNo}. {n.san}{n.kind === 'blunder' ? '??' : n.kind === 'mistake' ? '?' : '!'}</span>{' '}
                <span>{t.note[n.kind](n.best)}</span>
              </li>
            ))}
          </ul>
        )}
    </section>
  )
}
