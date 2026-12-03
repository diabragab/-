import type { PieceSymbol, Square } from 'chess.js'

/** Kids' lessons: move the highlighted character to collect every star. */
export type Lesson = { piece: PieceSymbol; fen: string; stars: Square[] }

export const LESSONS: Lesson[] = [
  { piece: 'p', fen: '7k/8/8/8/8/8/4P3/K7 w - - 0 1', stars: ['e4', 'e5', 'e6'] },
  { piece: 'r', fen: '8/8/7k/8/8/8/8/R6K w - - 0 1', stars: ['a5', 'e5', 'e8'] },
  { piece: 'b', fen: 'k7/8/8/8/8/8/8/2B4K w - - 0 1', stars: ['e3', 'h6', 'f8'] },
  { piece: 'n', fen: '7k/8/8/8/8/8/8/KN6 w - - 0 1', stars: ['c3', 'd5', 'f6'] },
  { piece: 'q', fen: '8/8/k7/8/8/8/8/3Q3K w - - 0 1', stars: ['d5', 'h5', 'e8'] },
  { piece: 'k', fen: '7k/8/8/8/8/8/8/4K3 w - - 0 1', stars: ['e2', 'f3', 'g4'] },
]

/** Mate-in-one puzzles (White to move). Any checkmating move solves it. */
export const PUZZLES: string[] = [
  '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
  '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
  '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1',
  '6k1/8/6K1/8/8/8/8/R7 w - - 0 1',
  'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
  '3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
  '7k/6pp/8/8/8/8/1B6/K5Q1 w - - 0 1',
  '4k3/8/4K3/8/8/8/8/7Q w - - 0 1',
]
