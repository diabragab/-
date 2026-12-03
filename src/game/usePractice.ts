// Lessons (collect the stars) and mate-in-one puzzles, on their own board.
import { useCallback, useMemo, useState } from 'react'
import { Chess, type Move, type Square } from 'chess.js'
import { sfx } from '../audio/sounds'
import { LESSONS, PUZZLES } from './lessons'
import type { MoveEvent, Result } from './types'

export type PracticeKind = 'lesson' | 'puzzle'
export type PracticeStatus = 'playing' | 'done' | 'wrong'

function setWhiteToMove(chess: Chess) {
  const parts = chess.fen().split(' ')
  parts[1] = 'w'
  parts[3] = '-'
  chess.load(parts.join(' '), { skipValidation: true })
}

export function usePractice(kind: PracticeKind, index: number) {
  const chess = useMemo(() => new Chess(), [])
  const [, setV] = useState(0)
  const [selected, setSelected] = useState<Square | null>(null)
  const [stars, setStars] = useState<Square[]>([])
  const [status, setStatus] = useState<PracticeStatus>('playing')
  const [event, setEvent] = useState<MoveEvent>({ id: 0, kind: 'reset' })
  const [lastMove, setLastMove] = useState<Move | null>(null)
  const [loadedKey, setLoadedKey] = useState('')
  const bump = () => setV((v) => v + 1)

  const lesson = kind === 'lesson' ? LESSONS[index] : null
  const startFen = lesson ? lesson.fen : PUZZLES[index]

  const reset = useCallback(() => {
    chess.load(startFen, { skipValidation: true })
    setStars(lesson ? [...lesson.stars] : [])
    setSelected(null)
    setStatus('playing')
    setLastMove(null)
    setEvent((e) => ({ id: e.id + 1, kind: 'reset' }))
    bump()
  }, [chess, startFen, lesson])

  const key = `${kind}-${index}`
  if (loadedKey !== key) {
    // Load synchronously the first time this lesson/puzzle is shown.
    setLoadedKey(key)
    chess.load(startFen, { skipValidation: true })
    setStars(lesson ? [...lesson.stars] : [])
    setSelected(null)
    setStatus('playing')
    setLastMove(null)
    setEvent((e) => ({ id: e.id + 1, kind: 'reset' }))
  }

  const legalTargets = useMemo(() => (selected ? chess.moves({ square: selected, verbose: true }) : []),
    [selected, chess, event]) // eslint-disable-line react-hooks/exhaustive-deps

  const canPick = (sq: Square) => {
    const p = chess.get(sq)
    if (!p || p.color !== 'w') return false
    return lesson ? p.type === lesson.piece : true
  }

  const clickSquare = useCallback((sq: Square) => {
    if (status !== 'playing') return
    if (selected) {
      const mv = legalTargets.find((m) => m.to === sq)
      if (mv) {
        const m = chess.move({ from: mv.from, to: mv.to, promotion: mv.promotion ? 'q' : undefined })
        setLastMove(m)
        setSelected(null)
        setEvent((e) => ({ id: e.id + 1, kind: 'move', promotedSquare: m.promotion ? m.to : undefined }))
        if (lesson) {
          const left = stars.filter((s) => s !== m.to)
          if (left.length < stars.length) sfx.promote(); else sfx.move()
          setStars(left)
          if (left.length === 0) { setStatus('done'); setTimeout(() => sfx.win(), 250) }
          else setWhiteToMove(chess)
        } else if (chess.isCheckmate()) {
          setStatus('done'); sfx.capture(); setTimeout(() => sfx.win(), 300)
        } else {
          sfx.illegal()
          setStatus('wrong')
        }
        bump()
        return
      }
      if (canPick(sq)) { setSelected(sq); sfx.select(); return }
      setSelected(null)
      return
    }
    if (canPick(sq)) { setSelected(sq); sfx.select() }
  }, [status, selected, legalTargets, chess, lesson, stars]) // eslint-disable-line react-hooks/exhaustive-deps

  const result: Result | null = null
  const game = {
    chess, fen: chess.fen(), event, selected, legalTargets, lastMove,
    inCheck: kind === 'puzzle' && chess.inCheck(), turn: chess.turn(), clickSquare,
    isHumanTurn: status === 'playing', result, hint: null,
  }
  return { game, stars, status, reset, lesson }
}
