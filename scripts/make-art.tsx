import React from 'react'
// Renders the app icon, splash screen and Play Store graphics from the game's own doodles.
// Run: npx tsx scripts/make-art.tsx  (writes SVGs to scripts/out, rasterised by render-art.cjs)
import { mkdirSync, writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { DefsContent } from '../src/components/SvgDefs'
import { CHARACTERS } from '../src/components/characters'
import { handStar, wobblyLine } from '../src/lib/rough'

const out = new URL('file://' + process.cwd() + '/scripts/out/')
mkdirSync(out, { recursive: true })

const VARS = { '--sq-line': '#6fae54', '--sq-line2': '#9bcc79', '--sq-fill': '#e3f0cf', '--board-wash': '#fffaf0', '--wash-op': '0.55', '--grid-ink': '#4a4440' }

function paper(w: number, h: number, ruled = true) {
  const lines = []
  if (ruled) for (let y = 40; y < h; y += 46) lines.push(<path key={y} d={`M0,${y} H${w}`} stroke="#a9c4e4" strokeWidth="2.4" strokeOpacity="0.7" />)
  return (
    <g>
      <rect width={w} height={h} fill="#fbf5e4" />
      {lines}
    </g>
  )
}

function Char({ c, p, x, y, s }: { c: 'w' | 'b'; p: 'k' | 'q' | 'r' | 'b' | 'n' | 'p'; x: number; y: number; s: number }) {
  const { Art } = CHARACTERS[c][p]
  return <g transform={`translate(${x} ${y}) scale(${s / 100})`} filter="url(#dc-pencil)"><Art /></g>
}

function svg(w: number, h: number, body: JSX.Element) {
  return '<?xml version="1.0" encoding="UTF-8"?>' + renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={VARS as unknown as React.CSSProperties}>
      <DefsContent />
      {body}
    </svg>,
  )
}

// Adaptive icon foreground: Sir Bun inside the 66% safe zone, on transparent.
writeFileSync(new URL('icon-foreground.svg', out), svg(1024, 1024, <Char c="w" p="k" x={232} y={210} s={560} />))

// Adaptive icon background: notebook paper with a corner of the green board.
writeFileSync(new URL('icon-background.svg', out), svg(1024, 1024, (
  <g>
    {paper(1024, 1024)}
    <path d="M150,0 V1024" stroke="#e59a9a" strokeWidth="5" />
    <g filter="url(#dc-rough)">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i % 2 ? 512 : 0} y={i < 2 ? 0 : 512} width="512" height="512" fill={(i === 1 || i === 2) ? 'url(#dc-green-0)' : 'none'} opacity="0.55" />)}
    </g>
  </g>
)))

// Legacy/full icon (also the Play Store 512px icon).
writeFileSync(new URL('icon-only.svg', out), svg(1024, 1024, (
  <g>
    {paper(1024, 1024)}
    <path d="M110,0 V1024" stroke="#e59a9a" strokeWidth="5" />
    <g filter="url(#dc-rough)">
      <rect x="512" y="0" width="512" height="512" fill="url(#dc-green-0)" opacity="0.6" />
      <rect x="0" y="512" width="512" height="512" fill="url(#dc-green-1)" opacity="0.6" />
    </g>
    <g filter="url(#dc-graphite)"><path d={wobblyLine(-10, 512, 1034, 512, 3, 8)} stroke="#4a4440" strokeWidth="6" fill="none" /><path d={wobblyLine(512, -10, 512, 1034, 4, 8)} stroke="#4a4440" strokeWidth="6" fill="none" /></g>
    <Char c="w" p="k" x={170} y={150} s={700} />
    <path d={handStar(860, 150, 70, 3)} fill="#ffd23f" stroke="#3b2f2f" strokeWidth="6" />
  </g>
)))

// Splash: title area left empty (drawn by text in the HTML step), characters around.
function splash() {
  const W = 2732
  return svg(W, W, (
    <g>
      {paper(W, W)}
      <path d="M520,0 V2732" stroke="#e59a9a" strokeWidth="6" />
      <Char c="w" p="k" x={866} y={900} s={500} />
      <Char c="b" p="k" x={1366} y={900} s={500} />
      <Char c="w" p="p" x={900} y={1450} s={300} />
      <Char c="b" p="p" x={1530} y={1450} s={300} />
      <path d={handStar(1366, 820, 60, 9)} fill="#ffd23f" stroke="#3b2f2f" strokeWidth="6" />
      <text x="1366" y="2010" textAnchor="middle" fontFamily="Gochi Hand" fontSize="230" fill="#3b2f2f">Doodle <tspan fill="#e0533f">Chess</tspan></text>
      <text x="1366" y="2230" textAnchor="middle" fontFamily="Marhey" fontWeight="700" fontSize="150" fill="#3f6fb5">شطرنج الكشكول</text>
    </g>
  ))
}
writeFileSync(new URL('splash.svg', out), splash())

// Play Store feature graphic 1024x500.
writeFileSync(new URL('feature.svg', out), svg(1024, 500, (
  <g>
    {paper(1024, 500)}
    <path d="M60,0 V500" stroke="#e59a9a" strokeWidth="4" />
    <g filter="url(#dc-rough)">
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={560 + (i % 4) * 110} y={60 + Math.floor(i / 4) * 130} width="110" height="130" fill={(i + Math.floor(i / 4)) % 2 ? 'url(#dc-green-2)' : 'none'} opacity="0.6" />)}
    </g>
    <Char c="w" p="q" x={560} y={60} s={115} />
    <Char c="b" p="n" x={780} y={60} s={115} />
    <Char c="w" p="k" x={670} y={190} s={120} />
    <Char c="b" p="k" x={890} y={190} s={120} />
    <Char c="w" p="p" x={560} y={320} s={110} />
    <Char c="b" p="b" x={780} y={320} s={115} />
    <Char c="w" p="n" x={670} y={330} s={110} />
    <Char c="b" p="p" x={890} y={330} s={110} />
    <text x="290" y="215" textAnchor="middle" fontFamily="Gochi Hand" fontSize="90" fill="#3b2f2f" transform="rotate(-3 290 200)">Doodle <tspan fill="#e0533f">Chess</tspan></text>
    <text x="300" y="320" textAnchor="middle" fontFamily="Marhey" fontWeight="700" fontSize="62" fill="#3f6fb5">شطرنج الكشكول</text>
    <text x="300" y="400" textAnchor="middle" fontFamily="Patrick Hand" fontSize="32" fill="#6b5f55">chess drawn in your school notebook</text>
  </g>
)))
console.log('svgs written')
