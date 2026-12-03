import { useEffect, useRef, useState } from 'react'
import { Board } from './Board'
import { Character } from './Character'
import { Sheet } from './Sheet'
import { Choice } from './Choice'
import { useLang } from '../i18n/LangContext'
import { LESSONS, PUZZLES } from '../game/lessons'
import { usePractice, type PracticeKind } from '../game/usePractice'
import type { ProgressApi } from '../game/progress'

const FILES = 'abcdefgh'

/** Lessons for kids (collect the stars) and mate-in-one puzzles. */
export function Practice({ progress, onClose }: { progress: ProgressApi; onClose: () => void }) {
  const { t } = useLang()
  const [kind, setKind] = useState<PracticeKind>('lesson')
  const [index, setIndex] = useState(() => {
    const firstUndone = LESSONS.findIndex((_, i) => !progress.lessons.includes(i))
    return firstUndone < 0 ? 0 : firstUndone
  })
  const { game, stars, status, reset, lesson } = usePractice(kind, index)
  const total = kind === 'lesson' ? LESSONS.length : PUZZLES.length
  const rewarded = useRef(new Set<string>())

  // Rewards, once per lesson/puzzle.
  useEffect(() => {
    if (status !== 'done') return
    const key = `${kind}-${index}`
    if (rewarded.current.has(key)) return
    rewarded.current.add(key)
    if (kind === 'lesson') {
      if (!progress.lessons.includes(index)) progress.addCoins(5)
      progress.markLesson(index)
      const done = new Set([...progress.lessons, index])
      if (done.size >= LESSONS.length) progress.award('lessons')
    } else {
      if (!progress.puzzles.includes(index)) progress.addCoins(5)
      progress.markPuzzle(index)
      progress.award('puzzle-1')
      const done = new Set([...progress.puzzles, index])
      if (done.size >= PUZZLES.length) progress.award('puzzle-all')
    }
  }, [status, kind, index, progress])

  // A wrong puzzle move snaps back after a moment.
  useEffect(() => {
    if (status !== 'wrong') return
    const id = setTimeout(reset, 1300)
    return () => clearTimeout(id)
  }, [status, reset])

  const switchKind = (k: PracticeKind) => { setKind(k); setIndex(0) }
  const doneList = kind === 'lesson' ? progress.lessons : progress.puzzles

  return (
    <Sheet title={t.learn} onClose={onClose} wide>
      <div className="flex flex-wrap items-center gap-x-4 mb-3 text-xl">
        <Choice active={kind === 'lesson'} onClick={() => switchKind('lesson')} seed={61}>{t.lessonsTab}</Choice>
        <Choice active={kind === 'puzzle'} onClick={() => switchKind('puzzle')} seed={62}>{t.puzzlesTab}</Choice>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_260px] gap-5 items-start">
        <div className="mx-auto w-full max-w-[440px]">
          <div dir="ltr" className="grid grid-cols-[1.2rem_1fr] grid-rows-[1fr_1.4rem]">
            <div className="grid grid-rows-8 coord font-title text-base" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => <span key={i} className="flex items-center justify-center">{8 - i}</span>)}
            </div>
            <Board game={game} flipped={false} stars={stars} />
            <span />
            <div className="grid grid-cols-8 coord font-title text-base uppercase" aria-hidden="true">
              {FILES.split('').map((f) => <span key={f} className="flex items-center justify-center">{f}</span>)}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-title text-2xl">{kind === 'lesson' ? t.lessonN(index + 1, total) : t.puzzleN(index + 1, total)}
            {doneList.includes(index) && <span className="text-base text-[#2f8f4e] ms-2">✓ {t.solvedMark}</span>}</p>
          {lesson && (
            <div className="flex items-center gap-2">
              <span className="w-16 h-16 shrink-0"><Character color="w" type={lesson.piece} /></span>
              <p className="text-lg leading-snug">{t.lessonText[lesson.piece]}</p>
            </div>
          )}
          <p className={`text-xl font-title ${status === 'wrong' ? 'text-pencilRed' : status === 'done' ? 'text-[#2f8f4e]' : ''}`} role="status">
            {status === 'done' ? (kind === 'lesson' ? t.lessonDone : t.puzzleSolved)
              : status === 'wrong' ? t.puzzleWrong
              : lesson ? t.lessonGoal(t.names.w[lesson.piece]) : t.puzzleGoal}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="doodle-btn" disabled={index === 0} onClick={() => setIndex(index - 1)}>{t.prev}</button>
            <button type="button" className={`doodle-btn ${status === 'done' ? 'yellow' : ''}`} disabled={index >= total - 1} onClick={() => setIndex(index + 1)}>{t.next}</button>
            <button type="button" className="doodle-btn blue" onClick={reset}>{t.tryAgain}</button>
          </div>
          <button type="button" className="doodle-btn pink self-start" onClick={onClose}>{t.backToGame}</button>
        </div>
      </div>
    </Sheet>
  )
}
