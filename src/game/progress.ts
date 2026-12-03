// The player's coins, stickers, themes and learning progress.
// Kept in this browser (localStorage); everything still works without it.
import { useCallback, useEffect, useState } from 'react'

export type ThemeId = 'notebook' | 'graph' | 'chalk' | 'ramadan'

export const THEMES: { id: ThemeId; price: number }[] = [
  { id: 'notebook', price: 0 },
  { id: 'graph', price: 60 },
  { id: 'chalk', price: 120 },
  { id: 'ramadan', price: 150 },
]

export const STICKER_IDS = [
  'first-move', 'first-capture', 'check', 'castle', 'en-passant', 'promote',
  'great-move', 'win-easy', 'win-medium', 'win-hard', 'quick-win', 'draw',
  'puzzle-1', 'puzzle-all', 'lessons', 'online',
] as const
export type StickerId = (typeof STICKER_IDS)[number]

export const STICKER_COINS = 15

type Progress = {
  coins: number
  stickers: StickerId[]
  owned: ThemeId[]
  theme: ThemeId
  lessons: number[]
  puzzles: number[]
}

const KEY = 'doodle-chess-progress'
const START: Progress = { coins: 20, stickers: [], owned: ['notebook'], theme: 'notebook', lessons: [], puzzles: [] }

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...START, ...JSON.parse(raw) }
  } catch { /* private mode */ }
  return START
}

export type Toast = { id: number; kind: 'sticker' | 'coins' | 'theme'; sticker?: StickerId; coins: number; theme?: ThemeId }

export function useProgress() {
  const [p, setP] = useState<Progress>(load)
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* private mode */ }
    document.documentElement.dataset.skin = p.theme
  }, [p])

  const toast = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random()
    setToasts((x) => [...x, { ...t, id }])
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), 3600)
  }, [])

  const award = useCallback((s: StickerId) => {
    setP((x) => {
      if (x.stickers.includes(s)) return x
      setTimeout(() => toast({ kind: 'sticker', sticker: s, coins: STICKER_COINS }), 0)
      return { ...x, stickers: [...x.stickers, s], coins: x.coins + STICKER_COINS }
    })
  }, [toast])

  const addCoins = useCallback((n: number) => {
    if (n <= 0) return
    setP((x) => ({ ...x, coins: x.coins + n }))
    toast({ kind: 'coins', coins: n })
  }, [toast])

  const buyTheme = useCallback((id: ThemeId) => {
    const price = THEMES.find((t) => t.id === id)?.price ?? 0
    let ok = false
    setP((x) => {
      if (x.owned.includes(id)) return { ...x, theme: id }
      if (x.coins < price) return x
      ok = true
      return { ...x, coins: x.coins - price, owned: [...x.owned, id], theme: id }
    })
    return ok
  }, [])

  const setTheme = useCallback((id: ThemeId) => setP((x) => (x.owned.includes(id) ? { ...x, theme: id } : x)), [])

  const markLesson = useCallback((i: number) => setP((x) => (x.lessons.includes(i) ? x : { ...x, lessons: [...x.lessons, i] })), [])
  const markPuzzle = useCallback((i: number) => setP((x) => (x.puzzles.includes(i) ? x : { ...x, puzzles: [...x.puzzles, i] })), [])

  return { ...p, toasts, award, addCoins, buyTheme, setTheme, markLesson, markPuzzle }
}

export type ProgressApi = ReturnType<typeof useProgress>
