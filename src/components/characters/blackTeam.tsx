// BLACK TEAM: the "Midnight Scribbles", spooky-cute monsters in inky purples and blues.
import { Cheek, Eye, GroundShadow, INK, Line, Shape, Sparkle, ell } from './parts'
import { handStar } from '../../lib/rough'

/** King: "Grumblor", a horned purple monster wearing a wonky crown. */
export function BlackKing() {
  return (
    <g>
      <GroundShadow w={27} />
      <Shape d="M23,60 Q14,86 27,91 L73,91 Q86,86 77,60 Z" c="#9b2f55" />
      <Shape d="M29,86 Q24,93 34,93 L44,93 Q44,87 40,85 Z" c="#45306e" sw={1.8} />
      <Shape d="M56,85 Q56,93 66,93 Q76,93 71,86 Z" c="#45306e" sw={1.8} />
      <Line d="M31,92 l1,-3 M36,93 l0.5,-3 M64,93 l0,-3 M69,92 l-1,-3" sw={1.2} c="#e8dcc0" />
      <Shape d={ell(50, 64, 26, 25)} c="#634296" shine />
      <Shape d={ell(35, 76, 3.4)} c="#8466c0" sw={1} hatch={false} />
      <Shape d={ell(66, 74, 4.2)} c="#8466c0" sw={1} hatch={false} />
      <Shape d={ell(60, 82, 2.4)} c="#8466c0" sw={1} hatch={false} />
      {/* horns */}
      <Shape d="M29,50 Q16,38 23,25 Q27,39 37,44 Z" c="#efe3c4" sw={1.8} />
      <Shape d="M71,50 Q84,38 77,25 Q73,39 63,44 Z" c="#efe3c4" sw={1.8} />
      {/* wonky crown */}
      <g transform="rotate(-12 50 34)">
        <Shape d="M36,44 L33,24 L43,33 L50,19 L57,33 L67,24 L64,44 Q50,47 36,44 Z" c="#d7ad2e" shine />
        <Shape d={ell(50, 37, 3.4, 3.8)} c="#3fc37f" sw={1.3} hatch={false} />
        <Line d="M38,41 Q50,44 62,41" sw={1.2} c="#9a7716" />
      </g>
      {/* grumpy face */}
      <Eye x={41} y={58} rx={2.2} ry={2.4} look={0.8} sclera="#fff3a0" />
      <Eye x={59} y={58} rx={2.2} ry={2.4} look={-0.8} sclera="#fff3a0" />
      <Line d="M33,50 L46,55" sw={3} />
      <Line d="M67,50 L54,55" sw={3} />
      <Shape d="M37,70 Q50,82 63,70 Q50,74 37,70 Z" c="#2a1838" sw={1.8} hatch={false} />
      <path d="M42,72 L44.5,78 L47,73.4 Z" fill="#fff" stroke={INK} strokeWidth={1} />
      <path d="M53,73.4 L55.5,78 L58,72 Z" fill="#fff" stroke={INK} strokeWidth={1} />
      <Line d="M24,66 q-6,-2 -8,-8 M76,66 q6,-2 8,-8" sw={2.6} />
    </g>
  )
}

/** Queen: "Lady Nyx", a mysterious moon witch with a glowing orb. */
export function BlackQueen() {
  return (
    <g>
      <GroundShadow w={28} />
      {/* flowing hair behind */}
      <Shape d="M32,40 Q22,62 26,82 Q36,76 38,62 L62,62 Q64,76 74,82 Q78,62 68,40 Z" c="#2d2f66" />
      <Shape d="M50,44 C34,50 28,70 21,90 Q50,96 79,90 C72,70 66,50 50,44 Z" c="#4250a0" shine />
      {[[35, 78, 2.6], [58, 70, 3], [64, 85, 2.2], [46, 62, 2]].map(([x, y, r], i) => (
        <Shape key={i} d={handStar(x, y, r, 60 + i)} c="#ffe58a" sw={0.9} hatch={false} />
      ))}
      <Shape d="M41,48 Q50,56 59,48 L57,54 Q50,60 43,54 Z" c="#8b6fd6" sw={1.5} />
      <Shape d={ell(50, 38, 13, 13)} c="#c6cdf5" />
      <Shape d="M36,38 Q34,22 50,22 Q66,22 64,38 Q60,28 50,29 Q40,28 36,38 Z" c="#2d2f66" sw={1.8} />
      {/* crescent moon headpiece */}
      <Shape d="M43,20 A10,10 0 1,0 59,12 A8,8 0 1,1 43,20 Z" c="#ffe58a" shine sw={1.8} />
      {/* glowing almond eyes */}
      <Shape d="M40,39 Q45,34 49,39 Q45,42 40,39 Z" c="#6ff0e0" sw={1.4} hatch={false} />
      <Shape d="M51,39 Q55,34 60,39 Q55,42 51,39 Z" c="#6ff0e0" sw={1.4} hatch={false} />
      <path d="M44.5,36.6 L44.5,41 M55.5,36.6 L55.5,41" stroke={INK} strokeWidth={1.8} />
      <Line d="M39,35 l-3,-1.5 M61,35 l3,-1.5" sw={1.2} />
      <Line d="M46,46 Q50,48.5 54,45.5" sw={1.6} c="#6a2a7a" />
      <Cheek x={41} y={44} r={2.6} c="#b48cff" />
      <Cheek x={59} y={44} r={2.6} c="#b48cff" />
      {/* orb */}
      <Shape d={ell(78, 62, 8)} c="#b48cff" shine />
      <path d="M74,58 q2,-3 5,-2" stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Shape d={ell(70, 68, 4)} c="#c6cdf5" sw={1.5} />
      <Sparkle x={88} y={52} s={2.6} c="#b48cff" />
      <Sparkle x={86} y={72} s={2} c="#6ff0e0" />
      <Sparkle x={70} y={50} s={1.8} c="#ffe58a" />
    </g>
  )
}

/** Rook: "Chompers", a cracked monster tower with a toothy grin. */
export function BlackRook() {
  return (
    <g>
      <GroundShadow w={30} />
      <Shape d="M27,90 L29,38 L25,38 L25,21 L35,21 L35,28 L45,28 L45,21 L55,21 L55,28 L65,28 L65,21 L75,21 L75,38 L71,38 L73,90 Z" c="#7487b3" shine />
      <Line d="M31,79 l5,4 l-2,4 M68,42 l-4,5 l3,3 M33,44 h6 M63,84 h6" sw={1.4} c="#3f4b6e" />
      <Shape d="M27,90 Q32,80 38,90 Z" c="#6fbf6a" sw={1.2} />
      <Shape d="M62,90 Q68,82 73,90 Z" c="#6fbf6a" sw={1.2} />
      <Line d="M50,21 L50,5" sw={2} />
      <Shape d="M50,5 L64,7 L59,10 L64,13 L50,13 Z" c="#7b3fb0" sw={1.6} />
      {/* eyes: one big, one small */}
      <Eye x={41} y={46} rx={3} ry={3.2} look={0.6} sclera="#fff3a0" />
      <Eye x={60} y={47} rx={2} ry={2.2} look={-0.4} sclera="#fff3a0" />
      <Line d="M33,38 L47,41 M54,42 L65,40" sw={2.6} />
      {/* chomping mouth */}
      <Shape d="M34,58 L66,58 L66,70 Q50,80 34,70 Z" c="#2a2340" sw={1.9} hatch={false} />
      <path d="M34,58 L38,64 L42,58 L46,64 L50,58 L54,64 L58,58 L62,64 L66,58 Z" fill="#fff" stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M40,73.5 L43,68 L46,75 L50,69 L54,75.5 L57,68 L60,73.5" fill="#fff" stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <Line d="M28,60 Q18,58 16,48" sw={3} />
      <Line d="M14,48 l-1,-4 M16,47 l1,-4 M18,48 l3,-3" sw={1.6} />
      <Line d="M72,60 Q82,62 84,70" sw={3} />
      <Line d="M84,71 l-2,4 M85,70 l3,3 M85,69 l4,0" sw={1.6} />
    </g>
  )
}

/** Bishop: "Boo-dini", a tiny ghost that borrowed a wizard hat. */
export function BlackBishop() {
  return (
    <g>
      <GroundShadow w={22} />
      <Shape d="M29,88 L29,58 C29,40 71,40 71,58 L71,88 Q65.7,82 60.5,88 Q55.2,82 50,88 Q44.8,82 39.5,88 Q34.2,82 29,88 Z" c="#e6dcff" shine />
      <Line d="M31,64 q-8,4 -10,12 M69,64 q8,2 11,-4" sw={2.4} />
      <Line d="M81,71 L88,58" sw={2} c="#8a5a2b" />
      <Shape d={handStar(89, 55, 5, 77)} c="#b48cff" sw={1.4} />
      <Sparkle x={82} y={48} s={2} c="#b48cff" />
      {/* face */}
      <Shape d={ell(43, 62, 3.4, 5.4)} c="#2a1e3d" stroke={false} hatch={false} />
      <Shape d={ell(57, 62, 3.4, 5.4)} c="#2a1e3d" stroke={false} hatch={false} />
      <circle cx={42} cy={60} r={1.3} fill="#fff" />
      <circle cx={56} cy={60} r={1.3} fill="#fff" />
      <Shape d={ell(50, 73, 3.2, 4.2)} c="#2a1e3d" sw={1.2} hatch={false} />
      <Cheek x={36} y={69} r={3.2} c="#9fb4ff" />
      <Cheek x={64} y={69} r={3.2} c="#9fb4ff" />
      {/* floppy wizard hat */}
      <Shape d="M33,47 Q40,24 50,12 Q56,4 64,9 Q70,13 66,16 Q60,14 58,18 Q62,32 67,47 Q50,43 33,47 Z" c="#6a3fb5" shine />
      <Shape d={ell(50, 47, 23, 5)} c="#54309a" />
      <Shape d="M44,36 a3,3 0 1,0 3,-4 a2.4,2.4 0 1,1 -3,4 Z" c="#ffe58a" sw={1} hatch={false} />
      <Shape d={handStar(56, 30, 2.6, 81)} c="#ffe58a" sw={0.9} hatch={false} />
      <circle cx={65} cy={13} r={2.2} fill="#ffe58a" stroke={INK} strokeWidth={1} />
    </g>
  )
}

/** Knight: "Starmare", a midnight-blue unicorn with a purple flame mane and bat wings. */
export function BlackKnight() {
  return (
    <g>
      <GroundShadow w={28} />
      <Shape d="M70,50 Q90,36 94,48 Q88,50 90,58 Q82,56 80,64 Q76,58 70,62 Z" c="#2f3c7c" sw={1.8} />
      <Shape d="M62,30 C76,36 76,58 70,72 L73,91 L35,91 C37,80 43,74 45,67 C37,67 23,64 19,56 C15,48 21,40 29,38 C35,30 48,26 62,30 Z" c="#4660b5" shine />
      <Shape d="M60,28 L68,20 L70,30 L80,26 L77,38 L86,40 L79,48 L87,54 L79,60 L86,68 L77,72 L80,82 L72,82 L70,72 C76,58 76,36 60,28 Z" c="#b06ad8" />
      <Shape d={handStar(78, 50, 3, 91)} c="#ffe58a" sw={0.9} hatch={false} />
      <Shape d={handStar(76, 66, 2.4, 92)} c="#ffe58a" sw={0.9} hatch={false} />
      {/* horn */}
      <Shape d="M44,31 L38,8 L52,28 Z" c="#ffd36e" shine sw={1.8} />
      <Line d="M41,22 l6,-2 M43,27 l6,-2 M39.5,16 l4,-1.5" sw={1.1} c="#b8892a" />
      <Shape d="M56,30 L58,13 L66,29 Z" c="#4660b5" sw={1.8} />
      <path d="M58.5,26 L59.3,18 L63,26 Z" fill="#b06ad8" />
      <Shape d="M33,45 Q22,42 17,48 Q13,56 19,61 Q27,64 35,60 Z" c="#7186d1" sw={1.9} />
      <Shape d={ell(19.5, 51, 1.1, 1.6)} c={INK} stroke={false} hatch={false} />
      
      <Line d="M20,59 Q27,63 34,58" sw={1.7} />
      <path d="M28,60.4 L29.5,64 L31,60 Z" fill="#fff" stroke={INK} strokeWidth={0.9} />
      {/* glowing eye with sly brow */}
      <Shape d={ell(47, 44, 5, 5.6)} c="#fff08a" sw={1.5} hatch={false} />
      <path d={ell(46.2, 45, 2.4, 3.6)} fill={INK} />
      <circle cx={45.4} cy={43} r={1} fill="#fff" />
      <Line d="M40,37 L53,39" sw={2.4} />
      <Cheek x={41} y={54} r={3.2} c="#c08cff" />
    </g>
  )
}

/** Pawn: "Blobbits", one-eyed jelly monsters with wiggly antennae. */
export function BlackPawn() {
  return (
    <g>
      <GroundShadow w={24} />
      <Line d="M42,51 Q38,42 35,36" sw={2} />
      <Line d="M58,51 Q63,43 66,36" sw={2} />
      <Shape d={ell(35, 34, 3.4)} c="#ff8fc7" sw={1.4} hatch={false} />
      <Shape d={ell(66, 34, 3.4)} c="#ff8fc7" sw={1.4} hatch={false} />
      <Shape d="M28,86 C21,70 29,48 50,48 C71,48 79,70 72,86 Q61,93 50,88 Q39,93 28,86 Z" c="#8b7ce8" shine />
      <Shape d={ell(33, 72, 2.6)} c="#6c5ccf" stroke={false} hatch={false} />
      <Shape d={ell(68, 66, 3)} c="#6c5ccf" stroke={false} hatch={false} />
      <Shape d={ell(64, 80, 2)} c="#6c5ccf" stroke={false} hatch={false} />
      <Shape d={ell(50, 63, 8.5, 8)} c="#ffffff" sw={1.7} hatch={false} />
      <path d={ell(51, 64, 4.4, 4.6)} fill={INK} />
      <circle cx={49.4} cy={62} r={1.6} fill="#fff" />
      <Line d="M41,77 Q50,83 59,77" sw={1.8} />
      <path d="M46,78.6 L47.5,82.2 L49,79.4 Z" fill="#fff" stroke={INK} strokeWidth={0.9} />
      <Cheek x={38} y={76} r={3} c="#ff8fc7" />
      <Cheek x={62} y={76} r={3} c="#ff8fc7" />
    </g>
  )
}
