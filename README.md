# Doodle Chess ✎

A fully playable chess game that looks like it was drawn in a school notebook:
pencil-and-ruler board, colored-pencil characters, margin doodles and
handwritten move notes.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/ (works from any folder, base is './')
npm run preview  # serve the build
```

## Features

- Player vs Player, or Player vs Computer (Easy / Medium / Hard)
- Full chess rules via **chess.js**: check, checkmate, stalemate, castling,
  en passant, promotion (with a picker), threefold repetition, 50-move rule,
  insufficient material
- **Stockfish 11** (stockfish.js) in a Web Worker, WebAssembly build with a
  pure-JS fallback, and a small built-in alpha-beta search if workers are blocked
- Undo (steps back to your turn against the computer), Restart, New Game setup,
  board flip, game clocks (no limit / 3 / 5 / 10 min, timeouts end the game)
- Move history written as notebook notes, captured-piece tallies, material lead
- Synthesised sound effects (Web Audio, no files) with an on/off switch
- Animations: sliding + hopping moves, idle wobble, shaking/flying captures,
  promotion spin with sparkles, red check circles, drawn-on legal-move circles,
  victory card with doodle confetti
- Responsive layout for desktop and phones; keyboard accessible squares
- English and Arabic (full right-to-left layout, Arabic handwritten fonts, margin on the right like an Arabic notebook). Language is remembered; `src/i18n/strings.ts` holds all text

## Extras

- **Speech bubbles**: characters say funny lines (English or Egyptian Arabic) when they capture, check, castle or promote
- **Teacher**: a "Help me" button draws a pencil arrow for the best move, and red-pen margin notes flag mistakes (a second Stockfish worker)
- **Lessons & puzzles**: six "collect the stars" lessons (one per piece) and eight mate-in-one puzzles
- **Stickers & coins**: 16 stickers to collect; coins from wins, puzzles, lessons and stickers (saved in the browser)
- **Theme shop**: classic notebook (free), graph paper, chalkboard and Ramadan nights, bought with coins. Each theme also has a disabled "real money" button (`data-pay-slot`) ready to wire to Stripe once the game has a server
- **Online play**: start a game, send the 5-letter code, your friend joins. Uses the claude.ai artifact `room` capability (both players must be signed in and have access to the page); outside claude.ai this shows a friendly message
- **Save match as GIF**: one frame per move, drawn with the same doodles (gifenc)

## The cast (all original SVG doodles)

| | Sunshine Club (white) | Midnight Scribbles (black) |
|---|---|---|
| King | Sir Bun: round king, huge crown, red cape | Grumblor: horned purple grump, wonky crown |
| Queen | Princess Petal: flower princess, star wand | Lady Nyx: moon witch with a glowing orb |
| Rook | Tower Tom: waving castle | Chompers: cracked tower with a toothy grin |
| Bishop | Wizzle: sleepy starry wizard | Boo-dini: ghost in a wizard hat |
| Knight | Biscuit: goofy pony in a bandana | Starmare: unicorn with flame mane and bat wings |
| Pawn | Sprout: seedling with a leaf | Blobbit: one-eyed jelly monster |

## Project layout

```
src/
  App.tsx                     page layout (notebook, board column, sidebar)
  index.css                   paper, doodle buttons, all animations
  lib/rough.ts                hand-drawn geometry (wobbly lines, loopy circles, stars)
  game/useChessGame.ts        game state, AI turns, clocks, undo/restart
  game/usePieceTracking.ts    stable piece ids so moves slide and captures animate
  engine/stockfish.ts         Stockfish worker wrapper + difficulty levels
  engine/fallbackAi.ts        tiny alpha-beta search used if Stockfish can't load
  audio/sounds.ts             Web Audio sound effects
  components/
    SvgDefs.tsx               shared pencil-grain filters and hatching patterns
    characters/               the 12 characters (parts.tsx = drawing helpers)
    Character.tsx             renders one character
    Board.tsx, BoardGrid.tsx  the board, markers, pieces, capture ghosts
    PlayerTag.tsx, MoveHistory.tsx, SetupDialog.tsx,
    PromotionPicker.tsx, VictoryOverlay.tsx, Choice.tsx, MarginDoodles.tsx
public/stockfish/             stockfish.js / .wasm / .asm.js (GPL, see license)
```

Stockfish.js is GPL-3.0 licensed (see `public/stockfish/LICENSE-stockfish.txt`).
