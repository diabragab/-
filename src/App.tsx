import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Color, PieceSymbol } from 'chess.js'
import SvgDefs from './components/SvgDefs'
import { Board } from './components/Board'
import { PlayerTag } from './components/PlayerTag'
import { MoveHistory } from './components/MoveHistory'
import { PromotionPicker } from './components/PromotionPicker'
import { SetupDialog } from './components/SetupDialog'
import { VictoryOverlay } from './components/VictoryOverlay'
import { Checkbox, Choice } from './components/Choice'
import { Ants, Cloud, Flower, Heart, LeftMargin, Rainbow, RamadanMargin, Lantern, Scribble, Star } from './components/MarginDoodles'
import { Coin, StickerAlbum, Toasts } from './components/Stickers'
import { Shop } from './components/Shop'
import { Practice } from './components/Practice'
import { OnlinePanel } from './components/OnlinePanel'
import { CoachNotes } from './components/CoachNotes'
import { LangToggle, useLang } from './i18n/LangContext'
import { useChessGame } from './game/useChessGame'
import { useProgress } from './game/progress'
import { useOnline } from './game/online'
import { setSoundEnabled } from './audio/sounds'
import { makeMatchGif, saveBlob } from './lib/gif'
import { hideSplash, isNative, onBackButton } from './native'
import type { Difficulty } from './engine/stockfish'
import type { Settings } from './game/types'

const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const FILES = 'abcdefgh'
const WIN_COINS: Record<Difficulty, number> = { easy: 10, medium: 25, hard: 50 }

type Panel = null | 'learn' | 'stickers' | 'shop' | 'online'

function loadFlag(key: string, fallback: boolean) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : v === 'on' } catch { return fallback }
}
function saveFlag(key: string, on: boolean) {
  try { localStorage.setItem(key, on ? 'on' : 'off') } catch { /* private mode */ }
}

export default function App() {
  const { t } = useLang()
  const [showSetup, setShowSetup] = useState(true)
  const [firstSetup, setFirstSetup] = useState(true)
  const [sound, setSound] = useState(() => loadFlag('doodle-chess-sound', true))
  const [coachOn, setCoachOn] = useState(() => loadFlag('doodle-chess-coach', true))
  const [manualFlip, setManualFlip] = useState(false)
  const [dismissedResult, setDismissedResult] = useState(-1)
  const [panel, setPanel] = useState<Panel>(null)
  const [gifMsg, setGifMsg] = useState('')
  const progress = useProgress()
  const game = useChessGame(showSetup || panel === 'learn', coachOn)
  const { settings, history, turn, result, inCheck, aiThinking, clocks, event, lastMove, notes } = game
  const onFirstOnline = useCallback(() => { setShowSetup(false); setFirstSetup(false); setManualFlip(false) }, [])
  const online = useOnline(game, onFirstOnline)

  useEffect(() => { setSoundEnabled(sound); saveFlag('doodle-chess-sound', sound) }, [sound])
  useEffect(() => { saveFlag('doodle-chess-coach', coachOn) }, [coachOn])
  useEffect(() => { void hideSplash() }, [])

  // Android back button closes whatever is open on top of the board.
  const backRef = useRef<() => boolean>(() => false)
  backRef.current = () => {
    if (panel) { setPanel(null); return true }
    if (game.promotion) { game.choosePromotion(null); return true }
    if (showSetup && !firstSetup) { setShowSetup(false); return true }
    if (result && dismissedResult !== event.id) { setDismissedResult(event.id); return true }
    return false
  }
  useEffect(() => {
    let off = () => {}
    void onBackButton(() => backRef.current()).then((f) => { off = f })
    return () => off()
  }, [])

  // ---- Stickers and coins for what happens on the board ----
  const { award, addCoins } = progress
  const seenEvent = useRef(-1)
  useEffect(() => {
    if (event.kind !== 'move' || !lastMove || seenEvent.current === event.id) return
    seenEvent.current = event.id
    if (!game.isMine(lastMove.color)) return
    award('first-move')
    if (lastMove.captured) award('first-capture')
    if (lastMove.flags.includes('e')) award('en-passant')
    if (lastMove.flags.includes('k') || lastMove.flags.includes('q')) award('castle')
    if (lastMove.promotion) award('promote')
    if (/[+#]/.test(lastMove.san)) award('check')
  }, [event, lastMove, game, award])

  useEffect(() => { if (notes.some((n) => n.kind === 'great')) award('great-move') }, [notes, award])
  useEffect(() => { if (online.status === 'connected') award('online') }, [online.status, award])

  const rewardedResult = useRef(-1)
  useEffect(() => {
    if (!result || rewardedResult.current === event.id) return
    rewardedResult.current = event.id
    if (!('winner' in result)) { award('draw'); addCoins(5); return }
    if (settings.mode === 'pvp') { addCoins(5); return }
    if (result.winner !== settings.playerColor) return
    if (settings.mode === 'ai') {
      award(`win-${settings.difficulty}`)
      addCoins(WIN_COINS[settings.difficulty])
    } else addCoins(20)
    if (history.length < 50) award('quick-win')
  }, [result, event.id, settings, history.length, award, addCoins])

  const flipped = (settings.mode !== 'pvp' && settings.playerColor === 'b') !== manualFlip
  const bottom: Color = flipped ? 'b' : 'w'
  const top: Color = bottom === 'w' ? 'b' : 'w'

  const captured = useMemo(() => {
    const by: Record<Color, PieceSymbol[]> = { w: [], b: [] }
    for (const m of history) if (m.captured) by[m.color].push(m.captured)
    for (const c of ['w', 'b'] as Color[]) by[c].sort((a, b) => VALUE[a] - VALUE[b])
    return by
  }, [history])
  const material = (c: Color) => captured[c].reduce((s, p) => s + VALUE[p], 0)

  const nameOf = (c: Color) => {
    if (settings.mode === 'pvp') return t.player(c)
    if (c === settings.playerColor) return t.you
    return settings.mode === 'online' ? t.onlineOpponent : t.computer
  }

  const status = (() => {
    if (result) {
      if (result.kind === 'checkmate') return t.checkmateWins(t.team[result.winner])
      if (result.kind === 'timeout') return t.timeoutWins(t.team[result.winner])
      return t.drawShort
    }
    if (aiThinking) return t.aiDrawing
    const who = settings.mode === 'pvp'
      ? t.playersMove(nameOf(turn), t.team[turn])
      : turn === settings.playerColor ? t.yourMove : settings.mode === 'ai' ? t.computersMove : t.playersMove(t.onlineOpponent, t.team[turn])
    return inCheck ? t.check(who) : who
  })()

  const startGame = (s: Settings) => {
    if (settings.mode === 'online') void online.leave()
    game.newGame(s)
    setShowSetup(false)
    setFirstSetup(false)
    setManualFlip(false)
  }
  const restart = () => (settings.mode === 'online' ? online.rematch() : game.newGame())
  const setDifficulty = (d: Difficulty) => game.newGame({ ...settings, difficulty: d })

  const saveGif = async () => {
    if (gifMsg) return
    try {
      const blob = await makeMatchGif(history, `${t.titleA} ${t.titleB} ✎`, (i, n) => setGifMsg(t.gifMaking(i, n)))
      const ok = await saveBlob(blob, `doodle-chess-${new Date().toISOString().slice(0, 10)}.gif`)
      setGifMsg(ok ? t.gifDone : t.gifFailed)
    } catch {
      setGifMsg(t.gifFailed)
    }
    setTimeout(() => setGifMsg(''), 2500)
  }

  const showVictory = result && dismissedResult !== event.id
  const ramadan = progress.theme === 'ramadan'

  const tag = (c: Color) => (
    <PlayerTag color={c} name={nameOf(c)} timeMs={clocks[c]} limitMs={settings.minutes ? settings.minutes * 60_000 : null}
      active={!result && turn === c} thinking={aiThinking && turn === c} captured={captured[c]}
      advantage={material(c) - material(c === 'w' ? 'b' : 'w')} />
  )

  return (
    <>
      <SvgDefs />
      <div className="min-h-screen px-0 sm:px-4 py-0 sm:py-5">
        <main className="notebook mx-auto max-w-[1320px] min-h-screen sm:min-h-0 sm:rounded-[3px] overflow-hidden ps-8 pe-3 sm:ps-[88px] sm:pe-6 pb-10 pt-3">
          <div className="punch-holes" />
          {ramadan
            ? <Lantern className="absolute end-6 top-0 w-8 h-16 pointer-events-none" />
            : <>
              <Star className="absolute end-6 top-4 w-8 h-8 rotate-12 pointer-events-none" seed={3} />
              <Heart className="absolute end-16 top-10 w-6 h-6 -rotate-12 pointer-events-none" />
            </>}
          <Scribble className="absolute right-[38%] bottom-2 w-20 opacity-70 pointer-events-none hidden sm:block" />
          {!ramadan && <Ants className="absolute left-[30%] bottom-1 w-48 pointer-events-none hidden md:block" />}
          {!ramadan && <Flower className="absolute end-4 bottom-4 w-10 h-14 pointer-events-none hidden md:block" color="#a98be6" />}

          <header className="relative flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-3 pe-10 sm:pe-20">
            <div>
              <h1 className="font-title text-[2.6rem] sm:text-6xl leading-none -rotate-1 inline-block relative">
                <span className="text-[#e0663a]">{t.titleA}</span> <span className="text-[#4f7fd1]">{t.titleB}</span>
                <svg className="absolute left-0 -bottom-3 w-full h-4" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4,10 Q80,2 150,9 T296,6" fill="none" stroke="#f6c343" strokeWidth="5" strokeLinecap="round" />
                  <path d="M20,14 Q100,8 180,13 T290,11" fill="none" stroke="#f6c343" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
                </svg>
              </h1>
              <p className="font-scrawl text-xl sm:text-2xl text-graphite mt-2">{t.subtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-scrawl text-xl text-[#5b78b8] rotate-2 hidden xl:block">{t.pageNote}</p>
              <button type="button" className="doodle-btn yellow !text-lg !py-0.5" onClick={() => setPanel('shop')} aria-label={`${progress.coins} ${t.coins}, ${t.shopBtn}`}>
                <Coin /> <span className="ltr">{progress.coins}</span>
              </button>
              <LangToggle />
            </div>
          </header>

          <nav className="flex flex-wrap gap-2 sm:gap-3 mb-4" aria-label={t.controls}>
            <button type="button" className="doodle-btn green" onClick={() => setPanel('learn')}>{t.learn}</button>
            <button type="button" className="doodle-btn pink" onClick={() => setPanel('stickers')}>{t.stickersBtn} <span className="ltr text-base">({progress.stickers.length})</span></button>
            <button type="button" className="doodle-btn yellow" onClick={() => setPanel('shop')}>{t.shopBtn}</button>
            {!isNative && <button type="button" className="doodle-btn blue" onClick={() => setPanel('online')}>{t.onlineBtn}{settings.mode === 'online' && online.status === 'connected' ? ' •' : ''}</button>}
            <button type="button" className="doodle-btn" onClick={() => void saveGif()} disabled={!!gifMsg || history.length === 0}>{gifMsg || t.gifBtn}</button>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[150px_minmax(0,1fr)_330px] gap-x-6 gap-y-4">
            <aside className="hidden lg:block" aria-hidden="true">{ramadan ? <RamadanMargin /> : <LeftMargin />}</aside>

            {/* Board column */}
            <section className="mx-auto w-full max-w-[min(100%,max(300px,calc(100vh-150px)))] lg:max-w-[min(100%,max(460px,calc(100vh-300px)))]" aria-label={t.board}>
              {tag(top)}
              <div dir="ltr" className="grid grid-cols-[1.4rem_1fr] grid-rows-[1fr_1.6rem] sm:grid-cols-[1.8rem_1fr] mt-2">
                <div className="grid grid-rows-8 coord font-title text-lg sm:text-2xl" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} className="flex items-center justify-center" style={{ transform: `rotate(${((i * 37) % 13) - 6}deg)` }}>
                      {flipped ? i + 1 : 8 - i}
                    </span>
                  ))}
                </div>
                <div className="relative">
                  <Board game={game} flipped={flipped} />
                  {game.promotion && <PromotionPicker req={game.promotion} onPick={game.choosePromotion} />}
                </div>
                <span />
                <div className="grid grid-cols-8 coord font-title text-lg sm:text-2xl" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} className="flex items-center justify-center uppercase" style={{ transform: `rotate(${((i * 29) % 11) - 5}deg)` }}>
                      {flipped ? FILES[7 - i] : FILES[i]}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-1">{tag(bottom)}</div>
            </section>

            {/* Sidebar: like notes written on the right of the page */}
            <aside className="flex flex-col gap-5 lg:pt-2" aria-label={t.controls}>
              <div className={`relative text-2xl font-title px-1 ${inCheck && !result ? 'text-pencilRed' : ''}`} role="status" aria-live="polite">
                <span className="me-2">✎</span>{status}
              </div>

              <div className="flex flex-wrap gap-3">
                <button type="button" className="doodle-btn yellow" onClick={() => setShowSetup(true)}>{t.newGame}</button>
                <button type="button" className="doodle-btn pink" onClick={game.undo} disabled={!game.canUndo}>{t.undo}</button>
                <button type="button" className="doodle-btn blue" onClick={restart}>{t.restart}</button>
                <button type="button" className="doodle-btn" onClick={() => setManualFlip((f) => !f)}>{t.flip}</button>
                <button type="button" className="doodle-btn green" onClick={game.requestHint} disabled={!game.isHumanTurn || game.hintLoading || aiThinking}>
                  {game.hintLoading ? t.hintThinking : t.hint}
                </button>
              </div>
              {game.hint && <p className="font-scrawl text-2xl text-[#4a6fd1] -mt-2" role="status"><span dir="auto">{t.hintSays(game.hint.san)}</span></p>}

              <div className="space-y-1">
                <p className="text-xl">
                  <span className="font-title">{t.playing}</span>
                  {settings.mode === 'ai' ? t.playingAi(t.team[settings.playerColor])
                    : settings.mode === 'online' ? `${t.onlineOpponent} (${online.code.toUpperCase()}) · ${t.onlineYouAre(t.team[settings.playerColor])}`
                    : t.playingPvp}
                  {settings.minutes ? t.minEach(settings.minutes) : ''}
                </p>
                {settings.mode === 'ai' && (
                  <div className="flex flex-wrap items-center gap-x-2 text-lg">
                    <span className="font-title text-xl">{t.level}</span>
                    {(['easy', 'medium', 'hard'] as Difficulty[]).map((d, i) => (
                      <Choice key={d} active={settings.difficulty === d} onClick={() => setDifficulty(d)} seed={50 + i}
                        label={t.levelRestarts(t.levels[d])}>{t.levels[d]}</Choice>
                    ))}
                  </div>
                )}
                <div className="pt-1 flex flex-col gap-1">
                  <Checkbox checked={sound} onChange={setSound}>{t.sound}</Checkbox>
                  <Checkbox checked={coachOn} onChange={setCoachOn}>{t.coachToggle}</Checkbox>
                </div>
              </div>

              {coachOn && <CoachNotes notes={notes} />}
              <MoveHistory history={history} />

              <div className="hidden lg:flex items-end justify-between pointer-events-none" aria-hidden="true">
                {ramadan ? <><Lantern className="w-10 h-20" glow="#ff9f6b" /><Lantern className="w-12 h-24" /></> : <><Cloud className="w-24" /><Rainbow className="w-32" /></>}
              </div>
            </aside>
          </div>
        </main>
      </div>

      {showSetup && (
        <SetupDialog initial={settings.mode === 'online' ? { ...settings, mode: 'ai' } : settings} onStart={startGame} onClose={firstSetup ? null : () => setShowSetup(false)} />
      )}
      {showVictory && !showSetup && !panel && (
        <VictoryOverlay key={event.id} result={result} settings={settings}
          onAgain={() => { setDismissedResult(event.id); restart() }}
          onClose={() => setDismissedResult(event.id)} />
      )}
      {panel === 'learn' && <Practice progress={progress} onClose={() => setPanel(null)} />}
      {panel === 'stickers' && <StickerAlbum owned={progress.stickers} onClose={() => setPanel(null)} />}
      {panel === 'shop' && <Shop progress={progress} onClose={() => setPanel(null)} />}
      {panel === 'online' && <OnlinePanel online={online} onClose={() => setPanel(null)} />}
      <Toasts toasts={progress.toasts} />
    </>
  )
}
