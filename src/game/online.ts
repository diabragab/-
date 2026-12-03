// Online play with a friend through the artifact "room": each page shares
// its list of moves in its presence, and the other page catches up.
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Color } from 'chess.js'
import type { Game } from './useChessGame'

type Json = unknown
type Peer = { isMe: boolean; presence: Readonly<Record<string, Json>> }
type NamedRoom = {
  presence(patch: Record<string, Json | null>): Promise<void>
  peers(): readonly Peer[]
  onPeers(fn: (c: { peers: readonly Peer[] }) => void, onError?: (e: { code: string }) => void): () => void
  leave(): Promise<void>
}
type Room = { join(name: string): Promise<NamedRoom> }

declare global {
  interface Window { claude?: { use?: (name: string) => Promise<unknown> } }
}

export type OnlineStatus = 'off' | 'connecting' | 'unavailable' | 'waiting' | 'connected' | 'left'

let roomPromise: Promise<Room | null> | null = null
function getRoom(): Promise<Room | null> {
  if (!roomPromise) {
    roomPromise = (async () => {
      try {
        const use = window.claude?.use
        if (!use) return null
        return ((await Promise.race([use('room'), new Promise((r) => setTimeout(() => r(null), 10000))])) as Room | null) ?? null
      } catch { return null }
    })()
  }
  return roomPromise
}

const randomCode = () => {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789'
  return Array.from({ length: 5 }, () => abc[Math.floor(Math.random() * abc.length)]).join('')
}

export function useOnline(game: Game, onFirstGame: () => void) {
  const [status, setStatus] = useState<OnlineStatus>('off')
  const [code, setCode] = useState('')
  const [myColor, setMyColor] = useState<Color>('w')
  const roomRef = useRef<NamedRoom | null>(null)
  const unsubRef = useRef<(() => void) | null>(null)
  const roleRef = useRef<'host' | 'guest'>('host')
  const gameNoRef = useRef(0)
  const gameRef = useRef(game)
  gameRef.current = game
  const statusRef = useRef(status)
  statusRef.current = status

  const leave = useCallback(async () => {
    unsubRef.current?.()
    unsubRef.current = null
    const r = roomRef.current
    roomRef.current = null
    setStatus('off')
    try { await r?.leave() } catch { /* already gone */ }
  }, [])

  const handlePeers = useCallback((peers: readonly Peer[]) => {
    const other = peers.find((p) => !p.isMe && p.presence?.app === 'doodle-chess')
    if (!other) {
      if (statusRef.current === 'connected') setStatus('left')
      return
    }
    const pr = other.presence
    const theirColor = pr.color === 'b' ? 'b' : 'w'
    const theirMoves = Array.isArray(pr.moves) ? (pr.moves as unknown[]).filter((m): m is string => typeof m === 'string').slice(0, 600) : []
    const theirGameNo = typeof pr.gameNo === 'number' ? pr.gameNo : 0
    const g = gameRef.current
    if (statusRef.current !== 'connected') {
      setStatus('connected')
      onFirstGame()
      if (roleRef.current === 'guest') {
        const mine: Color = theirColor === 'w' ? 'b' : 'w'
        setMyColor(mine)
        gameNoRef.current = theirGameNo
        g.newGame({ mode: 'online', difficulty: g.settings.difficulty, playerColor: mine, minutes: null })
        void roomRef.current?.presence({ app: 'doodle-chess', color: mine, moves: [], gameNo: theirGameNo })
        setTimeout(() => gameRef.current.syncMoves(theirMoves, true), 0)
        return
      }
    }
    if (theirGameNo > gameNoRef.current) {
      gameNoRef.current = theirGameNo
      g.syncMoves(theirMoves, true)
      return
    }
    if (theirGameNo === gameNoRef.current) g.syncMoves(theirMoves)
  }, [onFirstGame])

  const connect = useCallback(async (roomCode: string, role: 'host' | 'guest') => {
    await leave()
    setStatus('connecting')
    const room = await getRoom()
    if (!room) { setStatus('unavailable'); return }
    try {
      const named = await room.join(`dc-${roomCode}`)
      roomRef.current = named
      roleRef.current = role
      setCode(roomCode)
      if (role === 'host') {
        setMyColor('w')
        gameNoRef.current = 1
        gameRef.current.newGame({ mode: 'online', difficulty: gameRef.current.settings.difficulty, playerColor: 'w', minutes: null })
        await named.presence({ app: 'doodle-chess', color: 'w', moves: [], gameNo: 1 })
      }
      setStatus('waiting')
      unsubRef.current = named.onPeers((c) => handlePeers(c.peers), () => setStatus('unavailable'))
    } catch {
      setStatus('unavailable')
    }
  }, [leave, handlePeers])

  const host = useCallback(() => connect(randomCode(), 'host'), [connect])
  const join = useCallback((c: string) => {
    const clean = c.trim().toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12)
    if (clean) void connect(clean, 'guest')
  }, [connect])

  /** Start a fresh game with the same friend (both boards reset). */
  const rematch = useCallback(() => {
    gameNoRef.current++
    gameRef.current.newGame({ mode: 'online', difficulty: gameRef.current.settings.difficulty, playerColor: myColor, minutes: null })
    void roomRef.current?.presence({ app: 'doodle-chess', color: myColor, moves: [], gameNo: gameNoRef.current }).catch(() => {})
  }, [myColor])

  // Share our moves whenever they change.
  const sans = game.history.map((m) => m.san)
  const sansKey = sans.join(' ')
  useEffect(() => {
    if (!roomRef.current || game.settings.mode !== 'online') return
    void roomRef.current.presence({ app: 'doodle-chess', color: myColor, moves: sans, gameNo: gameNoRef.current }).catch(() => {})
  }, [sansKey, myColor, game.settings.mode]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => { unsubRef.current?.() }, [])

  return { status, code, myColor, host, join, leave, rematch }
}

export type OnlineApi = ReturnType<typeof useOnline>
