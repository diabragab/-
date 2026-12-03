// A small alpha-beta search used only if Stockfish can't start
// (for example, on a host that blocks web workers or WebAssembly).
import { Chess, type Move } from 'chess.js'

const VALUE: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 }

// Centralisation bonus (same table for both colours, mirrored by rank).
const CENTER = [
  0, 1, 2, 3, 3, 2, 1, 0,
  1, 2, 4, 5, 5, 4, 2, 1,
  2, 4, 6, 8, 8, 6, 4, 2,
  3, 5, 8, 10, 10, 8, 5, 3,
  3, 5, 8, 10, 10, 8, 5, 3,
  2, 4, 6, 8, 8, 6, 4, 2,
  1, 2, 4, 5, 5, 4, 2, 1,
  0, 1, 2, 3, 3, 2, 1, 0,
]

function evaluate(chess: Chess): number {
  // Score from White's point of view.
  let score = 0
  const board = chess.board()
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f]
      if (!p) continue
      let v = VALUE[p.type]
      if (p.type !== 'k') v += CENTER[r * 8 + f] * (p.type === 'q' ? 1 : 3)
      if (p.type === 'p') v += (p.color === 'w' ? 6 - r : r - 1) * 8
      score += p.color === 'w' ? v : -v
    }
  }
  return score
}

function orderMoves(moves: Move[]) {
  return moves.sort((a, b) => (b.captured ? VALUE[b.captured] * 10 - VALUE[b.piece] : 0) - (a.captured ? VALUE[a.captured] * 10 - VALUE[a.piece] : 0))
}

function search(chess: Chess, depth: number, alpha: number, beta: number): number {
  if (chess.isCheckmate()) return -100000 - depth
  if (chess.isDraw() || chess.isStalemate()) return 0
  if (depth === 0) {
    const e = evaluate(chess)
    return chess.turn() === 'w' ? e : -e
  }
  for (const m of orderMoves(chess.moves({ verbose: true }))) {
    chess.move(m)
    const s = -search(chess, depth - 1, -beta, -alpha)
    chess.undo()
    if (s >= beta) return beta
    if (s > alpha) alpha = s
  }
  return alpha
}

export function fallbackBestMove(fen: string, depth: number, randomness: number): string {
  const chess = new Chess(fen)
  const moves = orderMoves(chess.moves({ verbose: true }))
  let best = moves[0]
  let bestScore = -Infinity
  for (const m of moves) {
    chess.move(m)
    const s = -search(chess, depth - 1, -Infinity, Infinity) + (Math.random() - 0.5) * randomness
    chess.undo()
    if (s > bestScore) { bestScore = s; best = m }
  }
  return best.from + best.to + (best.promotion ?? '')
}
