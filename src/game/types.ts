import type { Color, PieceSymbol, Square } from 'chess.js'
import type { Difficulty } from '../engine/stockfish'

export type Mode = 'ai' | 'pvp' | 'online'
export type Settings = {
  mode: Mode
  difficulty: Difficulty
  playerColor: Color
  /** Minutes per side, or null for no limit (clocks count up instead). */
  minutes: number | null
}

export type Result =
  | { kind: 'checkmate'; winner: Color }
  | { kind: 'timeout'; winner: Color }
  | { kind: 'stalemate' | 'repetition' | 'insufficient' | 'fifty' }

export type MoveEvent = {
  id: number
  kind: 'move' | 'undo' | 'reset'
  promotedSquare?: Square
}

export type PromotionRequest = { from: Square; to: Square; color: Color }
export type CoachNote = { id: number; kind: 'blunder' | 'mistake' | 'great'; moveNo: number; san: string; best: string }
export type Hint = { from: Square; to: Square; san: string }

export type PromoPiece = Exclude<PieceSymbol, 'p' | 'k'>
