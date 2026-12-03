// Stockfish.js running in a Web Worker, spoken to over UCI.
// Tries the WebAssembly build first, then the pure-JS (asm.js) build,
// and finally falls back to a small built-in search.
import { Chess } from 'chess.js'
import { fallbackBestMove } from './fallbackAi'

export type Difficulty = 'easy' | 'medium' | 'hard'

type Level = { skill: number; depth: number; movetime: number; blunder: number; fbDepth: number; fbNoise: number }

const LEVELS: Record<Difficulty, Level> = {
  // blunder = chance of just playing a random legal move (keeps Easy friendly)
  easy: { skill: 0, depth: 2, movetime: 150, blunder: 0.3, fbDepth: 1, fbNoise: 180 },
  medium: { skill: 7, depth: 8, movetime: 600, blunder: 0.04, fbDepth: 2, fbNoise: 40 },
  hard: { skill: 20, depth: 18, movetime: 1500, blunder: 0, fbDepth: 3, fbNoise: 0 },
}

const base = import.meta.env.BASE_URL
const BUILDS = [`${base}stockfish/stockfish.js`, `${base}stockfish/stockfish.asm.js`]

function startWorker(url: string, timeoutMs: number): Promise<Worker> {
  return new Promise((resolve, reject) => {
    let w: Worker
    try {
      w = new Worker(url)
    } catch (e) {
      reject(e)
      return
    }
    const timer = setTimeout(() => { w.terminate(); reject(new Error('timeout')) }, timeoutMs)
    w.onmessage = (e) => {
      if (String(e.data).includes('uciok')) {
        clearTimeout(timer)
        w.onmessage = null
        resolve(w)
      }
    }
    w.onerror = (e) => { clearTimeout(timer); w.terminate(); reject(e) }
    w.postMessage('uci')
  })
}

class Engine {
  private worker: Worker | null = null
  private booting: Promise<Worker | null> | null = null
  private pending: ((uci: string | null) => void) | null = null
  private lastScore: { cp: number; mate: number | null } = { cp: 0, mate: null }
  public kind: 'stockfish' | 'built-in' | 'loading' = 'loading'

  boot(): Promise<Worker | null> {
    if (!this.booting) {
      this.booting = (async () => {
        for (const url of BUILDS) {
          try {
            const w = await startWorker(url, 9000)
            w.onmessage = (e) => this.onLine(String(e.data))
            w.postMessage('setoption name Hash value 16')
            w.postMessage('isready')
            this.worker = w
            this.kind = 'stockfish'
            return w
          } catch {
            /* try the next build */
          }
        }
        this.kind = 'built-in'
        return null
      })()
    }
    return this.booting
  }

  private onLine(line: string) {
    const sc = line.match(/ score (cp|mate) (-?\d+)/)
    if (sc) this.lastScore = sc[1] === 'cp' ? { cp: Number(sc[2]), mate: null } : { cp: Number(sc[2]) > 0 ? 10000 : -10000, mate: Number(sc[2]) }
    if (line.startsWith('bestmove')) {
      const uci = line.split(' ')[1]
      const cb = this.pending
      this.pending = null
      cb?.(uci && uci !== '(none)' ? uci : null)
    }
  }

  /** Cancel any search in progress; its result is dropped. */
  stop() {
    if (this.pending) {
      const cb = this.pending
      this.pending = null
      cb(null)
      this.worker?.postMessage('stop')
    }
  }

  async bestMove(fen: string, difficulty: Difficulty): Promise<string | null> {
    const lvl = LEVELS[difficulty]
    const chess = new Chess(fen)
    const legal = chess.moves({ verbose: true })
    if (legal.length === 0) return null
    if (Math.random() < lvl.blunder) {
      const m = legal[Math.floor(Math.random() * legal.length)]
      return m.from + m.to + (m.promotion ?? '')
    }
    const w = await this.boot()
    if (!w) {
      // Let the browser paint the "thinking" doodle first.
      await new Promise((r) => setTimeout(r, 30))
      return fallbackBestMove(fen, lvl.fbDepth, lvl.fbNoise)
    }
    this.stop()
    return new Promise((resolve) => {
      const guard = setTimeout(() => {
        if (this.pending === done) { this.pending = null; w.postMessage('stop'); resolve(fallbackBestMove(fen, lvl.fbDepth, lvl.fbNoise)) }
      }, lvl.movetime + 8000)
      const done = (uci: string | null) => { clearTimeout(guard); resolve(uci) }
      this.pending = done
      w.postMessage('ucinewgame')
      w.postMessage(`setoption name Skill Level value ${lvl.skill}`)
      w.postMessage(`position fen ${fen}`)
      w.postMessage(`go depth ${lvl.depth} movetime ${lvl.movetime}`)
    })
  }

  /**
   * Full-strength look at a position: best move plus its score in
   * centipawns from the side to move's point of view.
   */
  async analyse(fen: string, depth = 10): Promise<{ best: string | null; cp: number } | null> {
    const w = await this.boot()
    if (!w) {
      const best = fallbackBestMove(fen, 2, 0)
      return { best, cp: 0 }
    }
    this.stop()
    return new Promise((resolve) => {
      const guard = setTimeout(() => { if (this.pending === done) { this.pending = null; w.postMessage('stop'); resolve(null) } }, 8000)
      const done = (uci: string | null) => { clearTimeout(guard); resolve({ best: uci, cp: this.lastScore.cp }) }
      this.lastScore = { cp: 0, mate: null }
      this.pending = done
      w.postMessage('setoption name Skill Level value 20')
      w.postMessage(`position fen ${fen}`)
      w.postMessage(`go depth ${depth} movetime 1200`)
    })
  }
}

export const engine = new Engine()
/** A second engine just for hints and the teacher's notes, so it never blocks the opponent. */
export const coach = new Engine()
