// Gives every piece a stable id across moves so React can slide it from
// square to square (and show captured pieces shaking before they vanish).
import { useMemo, useRef } from 'react'
import type { Chess, Color, PieceSymbol, Square } from 'chess.js'
import type { MoveEvent } from './types'

export type TrackedPiece = { id: string; color: Color; type: PieceSymbol; square: Square; file: number; rank: number; movedAt: number }
export type Ghost = TrackedPiece & { key: string }

let nextId = 0

const dist = (a: TrackedPiece, file: number, rank: number) => Math.hypot(a.file - file, a.rank - rank)

export function usePieceTracking(chess: Chess, fen: string, event: MoveEvent) {
  const prevRef = useRef<TrackedPiece[]>([])
  const ghostsRef = useRef<Ghost[]>([])
  const lastEventRef = useRef(-1)

  return useMemo(() => {
    const prev = prevRef.current
    const board = chess.board()
    const now: Omit<TrackedPiece, 'id' | 'movedAt'>[] = []
    board.forEach((row, r) =>
      row.forEach((p, f) => {
        if (p) now.push({ color: p.color, type: p.type, square: p.square, file: f, rank: 7 - r })
      }),
    )

    const used = new Set<string>()
    const out: (TrackedPiece | null)[] = now.map(() => null)

    // 1) Same piece still on the same square.
    now.forEach((p, i) => {
      const hit = prev.find((q) => !used.has(q.id) && q.square === p.square && q.color === p.color && q.type === p.type)
      if (hit) { used.add(hit.id); out[i] = { ...p, id: hit.id, movedAt: hit.movedAt } }
    })
    // 2) Same kind of piece, nearest previous position (normal moves, castling, undo).
    const assign = (match: (q: TrackedPiece, p: Omit<TrackedPiece, 'id' | 'movedAt'>) => boolean, maxDist = Infinity) => {
      now.forEach((p, i) => {
        if (out[i]) return
        let best: TrackedPiece | null = null
        let bestD = Infinity
        for (const q of prev) {
          if (used.has(q.id) || !match(q, p)) continue
          const d = dist(q, p.file, p.rank)
          if (d < bestD && d <= maxDist) { best = q; bestD = d }
        }
        if (best) { used.add(best.id); out[i] = { ...p, id: best.id, movedAt: event.id } }
      })
    }
    assign((q, p) => q.color === p.color && q.type === p.type)
    // 3) Promotion (pawn -> new piece) and un-promotion on undo.
    assign((q, p) => q.color === p.color && (q.type === 'p' || p.type === 'p'), 1.5)
    // 4) Anything left is brand new.
    const pieces = out.map((p, i) => p ?? { ...now[i], id: `pc${nextId++}`, movedAt: -1 })

    // Pieces that disappeared because of a forward move were captured.
    if (event.id !== lastEventRef.current) {
      lastEventRef.current = event.id
      ghostsRef.current = event.kind === 'move'
        ? prev.filter((q) => !used.has(q.id)).map((q) => ({ ...q, key: `${q.id}-${event.id}` }))
        : []
    }
    prevRef.current = pieces
    return { pieces, ghosts: ghostsRef.current }
  }, [fen, event]) // eslint-disable-line react-hooks/exhaustive-deps
}
