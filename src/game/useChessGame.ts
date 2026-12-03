import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Chess, type Color, type Move, type Square } from 'chess.js'
import { coach, engine } from '../engine/stockfish'
import { sfx } from '../audio/sounds'
import type { CoachNote, Hint, MoveEvent, PromoPiece, PromotionRequest, Result, Settings } from './types'

export const DEFAULT_SETTINGS: Settings = { mode: 'ai', difficulty: 'easy', playerColor: 'w', minutes: null }

const other = (c: Color): Color => (c === 'w' ? 'b' : 'w')

function detectResult(chess: Chess): Result | null {
  if (chess.isCheckmate()) return { kind: 'checkmate', winner: other(chess.turn()) }
  if (chess.isStalemate()) return { kind: 'stalemate' }
  if (chess.isInsufficientMaterial()) return { kind: 'insufficient' }
  if (chess.isThreefoldRepetition()) return { kind: 'repetition' }
  if (chess.isDraw()) return { kind: 'fifty' }
  return null
}

function playMoveSound(m: Move, chess: Chess, result: Result | null) {
  if (result) return // the victory screen plays its own tune
  if (m.promotion) sfx.promote()
  else if (m.captured) sfx.capture()
  else if (m.isKingsideCastle() || m.isQueensideCastle()) sfx.castle()
  else sfx.move()
  if (chess.inCheck()) setTimeout(() => sfx.check(), 180)
}

const uciToSan = (fen: string, uci: string) => {
  try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }).san } catch { return uci }
}

// The teacher's engine works through one request at a time.
let coachQueue: Promise<unknown> = Promise.resolve()
const enqueue = <T,>(job: () => Promise<T>) => {
  const p = coachQueue.then(job, job)
  coachQueue = p.catch(() => undefined)
  return p
}

export function useChessGame(paused: boolean, coachOn: boolean) {
  const chessRef = useRef(new Chess())
  const chess = chessRef.current
  const [version, setVersion] = useState(0)
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [selected, setSelected] = useState<Square | null>(null)
  const [promotion, setPromotion] = useState<PromotionRequest | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const [clocks, setClocks] = useState({ w: 0, b: 0 })
  const [aiThinking, setAiThinking] = useState(false)
  const [event, setEvent] = useState<MoveEvent>({ id: 0, kind: 'reset' })
  const aiRequest = useRef(0)
  const [hint, setHint] = useState<Hint | null>(null)
  const [hintLoading, setHintLoading] = useState(false)
  const [notes, setNotes] = useState<CoachNote[]>([])
  const gameId = useRef(0)
  const coachOnRef = useRef(coachOn)
  coachOnRef.current = coachOn
  const bump = () => setVersion((v) => v + 1)

  const fen = chess.fen()
  const turn = chess.turn()
  const history = useMemo(() => chess.history({ verbose: true }), [version]) // eslint-disable-line react-hooks/exhaustive-deps
  const lastMove = (history[history.length - 1] ?? null) as Move | null
  const inCheck = chess.inCheck()

  const isHumanTurn = !result && !promotion && (settings.mode === 'pvp' || turn === settings.playerColor)
  const isMine = useCallback((c: Color) => settings.mode === 'pvp' || c === settings.playerColor, [settings])

  const legalTargets = useMemo(() => {
    if (!selected) return []
    return chess.moves({ square: selected, verbose: true })
  }, [selected, version]) // eslint-disable-line react-hooks/exhaustive-deps

  const cancelAi = useCallback(() => {
    aiRequest.current++
    engine.stop()
    setAiThinking(false)
  }, [])

  /** The teacher looks at a move just played and writes a note if it was very good or a slip. */
  const review = useCallback((fenBefore: string, m: Move, moveNo: number) => {
    const gid = gameId.current
    void enqueue(async () => {
      const before = await coach.analyse(fenBefore, 10)
      if (!before?.best || gid !== gameId.current) return
      const playedUci = m.from + m.to + (m.promotion ?? '')
      if (before.best === playedUci) {
        if (m.captured || m.san.includes('+') || moveNo % 4 === 0) {
          setNotes((n) => [...n, { id: Date.now(), kind: 'great' as const, moveNo, san: m.san, best: m.san }].slice(-6))
        }
        return
      }
      const after = await coach.analyse(m.after, 10)
      if (!after || gid !== gameId.current) return
      const loss = before.cp + after.cp // after.cp is from the opponent's side
      if (loss < 120 || before.cp < -600) return
      const kind = loss >= 300 ? 'blunder' : 'mistake'
      setNotes((n) => [...n, { id: Date.now(), kind, moveNo, san: m.san, best: uciToSan(fenBefore, before.best!) } as CoachNote].slice(-6))
    })
  }, [])

  const applyMove = useCallback((from: Square, to: Square, promo?: PromoPiece, byHuman = true) => {
    const fenBefore = chess.fen()
    let m: Move
    try {
      m = chess.move({ from, to, promotion: promo })
    } catch {
      return false
    }
    const r = detectResult(chess)
    playMoveSound(m, chess, r)
    setSelected(null)
    setHint(null)
    setResult(r)
    setEvent((e) => ({ id: e.id + 1, kind: 'move', promotedSquare: m.promotion ? m.to : undefined }))
    bump()
    if (byHuman && coachOnRef.current && !r) review(fenBefore, m, Math.ceil(chess.history().length / 2))
    return true
  }, [chess, review])

  /** Pencil arrow showing the teacher's favourite move. */
  const requestHint = useCallback(() => {
    if (!isHumanTurn || hintLoading) return
    const fenNow = chess.fen()
    setHintLoading(true)
    void enqueue(async () => {
      const a = await coach.analyse(fenNow, 12)
      setHintLoading(false)
      if (!a?.best || chess.fen() !== fenNow) return
      setHint({ from: a.best.slice(0, 2) as Square, to: a.best.slice(2, 4) as Square, san: uciToSan(fenNow, a.best) })
      sfx.select()
    })
  }, [isHumanTurn, hintLoading, chess])

  /** Online play: bring this board up to date with the moves the other player's page holds. */
  const syncMoves = useCallback((sans: string[], force = false) => {
    const mine = chess.history()
    const sameStart = mine.every((s, i) => sans[i] === s)
    if (sameStart && sans.length > mine.length) {
      for (const san of sans.slice(mine.length)) {
        const ok = (() => { try { chess.move(san); chess.undo(); return true } catch { return false } })()
        if (!ok) return
        const m = chess.move(san)
        chess.undo()
        applyMove(m.from, m.to, (m.promotion as PromoPiece) || undefined, false)
      }
      return
    }
    if (force || !sameStart) {
      // The other side restarted or we joined late: rebuild quietly.
      chess.reset()
      for (const san of sans) { try { chess.move(san) } catch { break } }
      setSelected(null); setHint(null); setPromotion(null)
      setResult(detectResult(chess))
      setEvent((e) => ({ id: e.id + 1, kind: 'reset' }))
      bump()
    }
  }, [chess, applyMove])

  /** Click/tap on a square: select, move, or open the promotion picker. */
  const clickSquare = useCallback((sq: Square) => {
    if (!isHumanTurn || paused) return
    const piece = chess.get(sq)
    if (selected) {
      if (sq === selected) { setSelected(null); return }
      const move = legalTargets.find((m) => m.to === sq)
      if (move) {
        if (move.promotion) { setPromotion({ from: selected, to: sq, color: move.color }); return }
        applyMove(selected, sq)
        return
      }
      if (piece && piece.color === turn) { setSelected(sq); sfx.select(); return }
      sfx.illegal()
      setSelected(null)
      return
    }
    if (piece && piece.color === turn) {
      setSelected(sq)
      sfx.select()
    }
  }, [isHumanTurn, paused, chess, selected, legalTargets, applyMove, turn])

  const choosePromotion = useCallback((p: PromoPiece | null) => {
    const req = promotion
    setPromotion(null)
    if (req && p) applyMove(req.from, req.to, p)
    else setSelected(null)
  }, [promotion, applyMove])

  // ---- Computer opponent ----
  useEffect(() => {
    if (settings.mode !== 'ai' || result || paused || turn === settings.playerColor) return
    const id = ++aiRequest.current
    setAiThinking(true)
    const started = performance.now()
    void engine.bestMove(fen, settings.difficulty).then(async (uci) => {
      // A short pause so the computer feels like it's "drawing" its move.
      const wait = 550 - (performance.now() - started)
      if (wait > 0) await new Promise((r) => setTimeout(r, wait))
      if (id !== aiRequest.current) return
      setAiThinking(false)
      if (!uci) return
      applyMove(uci.slice(0, 2) as Square, uci.slice(2, 4) as Square, (uci[4] as PromoPiece) || undefined, false)
    })
  }, [fen, settings, result, paused, turn, applyMove])

  // Start the engine loading early.
  useEffect(() => { void engine.boot() }, [])

  // ---- Clocks ----
  useEffect(() => {
    if (result || paused) return
    let last = performance.now()
    const t = setInterval(() => {
      const now = performance.now()
      const dt = now - last
      last = now
      setClocks((c) => ({ ...c, [turn]: c[turn] + dt }))
    }, 200)
    return () => clearInterval(t)
  }, [turn, result, paused, version])

  useEffect(() => {
    if (!settings.minutes || result) return
    const limit = settings.minutes * 60_000
    if (clocks[turn] >= limit) {
      cancelAi()
      setPromotion(null)
      setSelected(null)
      setResult({ kind: 'timeout', winner: other(turn) })
    }
  }, [clocks, settings.minutes, turn, result, cancelAi])

  // ---- Undo / restart ----
  const undo = useCallback(() => {
    cancelAi()
    setPromotion(null)
    setSelected(null)
    if (chess.history().length === 0) return
    chess.undo()
    // Against the computer, step back to the human's turn.
    if (settings.mode === 'ai' && chess.turn() !== settings.playerColor && chess.history().length > 0) chess.undo()
    setResult(null)
    setHint(null)
    setEvent((e) => ({ id: e.id + 1, kind: 'undo' }))
    sfx.tick()
    bump()
  }, [chess, settings, cancelAi])

  const newGame = useCallback((next?: Settings) => {
    cancelAi()
    gameId.current++
    chess.reset()
    if (next) setSettings(next)
    setHint(null)
    setNotes([])
    setSelected(null)
    setPromotion(null)
    setResult(null)
    setClocks({ w: 0, b: 0 })
    setEvent((e) => ({ id: e.id + 1, kind: 'reset' }))
    bump()
  }, [chess, cancelAi])

  const canUndo = settings.mode !== 'online' && history.length > 0 && !(settings.mode === 'ai' && settings.playerColor === 'b' && history.length <= 1)

  return {
    chess, fen, turn, history, lastMove, inCheck, settings, selected, legalTargets, promotion,
    result, clocks, aiThinking, event, isHumanTurn, canUndo, hint, hintLoading, notes, isMine,
    clickSquare, choosePromotion, undo, newGame, requestHint, syncMoves, setResult,
  }
}

export type Game = ReturnType<typeof useChessGame>
