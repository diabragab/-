// WHITE TEAM: the "Sunshine Pencil Club", warm pastel friends.
import { Cheek, Eye, GroundShadow, INK, Line, Shape, Sparkle, ell } from './parts'
import { handStar } from '../../lib/rough'

/** King: "Sir Bun", a round little ruler with a too-big crown and a red cape. */
export function WhiteKing() {
  return (
    <g>
      <GroundShadow w={26} />
      <Shape d="M24,58 Q16,86 28,91 L72,91 Q84,86 76,58 Z" c="#ee6f5f" />
      <Shape d="M30,85 Q26,92 36,92 Q44,92 42,86 Z" c="#f2a35f" />
      <Shape d="M58,86 Q56,92 64,92 Q74,92 70,85 Z" c="#f2a35f" />
      <Shape d={ell(50, 64, 25, 25)} c="#ffd98a" shine />
      <Shape d={ell(50, 73, 13, 10)} c="#fff2cc" sw={1.4} hatch={false} />
      <Shape d="M26,62 Q16,58 18,48 Q24,50 28,57 Z" c="#ffd98a" sw={1.8} />
      {/* scepter */}
      <Line d="M73,80 L83,48" sw={3.2} c="#a46b3c" />
      <Shape d={handStar(84, 44, 8, 4)} c="#ffe36b" sw={1.8} />
      <Shape d="M72,62 Q82,62 80,72 Q74,72 72,66 Z" c="#ffd98a" sw={1.8} />
      {/* crown */}
      <Shape d="M31,43 L28,19 L40,30 L50,12 L60,30 L72,19 L69,43 Q50,47 31,43 Z" c="#f7c437" shine />
      <Line d="M32,38 Q50,42 68,38" sw={1.4} c="#c4901a" />
      <Shape d={ell(50, 31, 3.8, 4.4)} c="#e5484d" sw={1.4} hatch={false} />
      <Shape d={ell(39.5, 37, 2.3)} c="#5aa9e6" sw={1.2} hatch={false} />
      <Shape d={ell(60.5, 37, 2.3)} c="#63c57a" sw={1.2} hatch={false} />
      <circle cx={28} cy={18} r={2.2} fill="#fff6c0" stroke={INK} strokeWidth={1.2} />
      <circle cx={50} cy={11} r={2.2} fill="#fff6c0" stroke={INK} strokeWidth={1.2} />
      <circle cx={72} cy={18} r={2.2} fill="#fff6c0" stroke={INK} strokeWidth={1.2} />
      {/* face */}
      <Eye x={42} y={58} rx={3} ry={4} />
      <Eye x={58} y={58} rx={3} ry={4} />
      <Line d="M37,51 Q41,48 46,50" sw={1.6} />
      <Line d="M54,50 Q59,48 63,51" sw={1.6} />
      <Shape d="M44,66 Q50,74 56,66 Q50,68 44,66 Z" c="#c2453f" sw={1.6} hatch={false} />
      <Cheek x={35} y={66} />
      <Cheek x={65} y={66} />
      {/* tiny mustache: very royal */}
      <Line d="M45,64 Q47.5,62 50,64 Q52.5,62 55,64" sw={1.6} c="#a0622f" />
    </g>
  )
}

/** Queen: "Princess Petal", a twirly flower princess with a star wand. */
export function WhiteQueen() {
  return (
    <g>
      <GroundShadow w={28} />
      <Shape d="M50,48 C36,52 30,72 22,90 Q50,96 78,90 C70,72 64,52 50,48 Z" c="#f7a8c8" shine />
      <Line d="M23,89 q4,-5 8,-1 q4,-5 8,-1 q4,-5 8,-1 q4,-5 8,-1 q4,-5 8,-1 q4,-5 8,-1 q4,-4 6,0" sw={1.5} c="#d96b9b" />
      {[[40, 72], [56, 66], [62, 80], [45, 84]].map(([x, y], i) => (
        <Shape key={i} d={ell(x, y, 2.2)} c="#fff" sw={1} hatch={false} />
      ))}
      <Shape d="M42,50 L58,50 L54,60 L46,60 Z" c="#ffd0e2" sw={1.6} />
      {/* hair */}
      <Shape d="M30,52 Q24,30 40,22 Q50,18 60,22 Q76,30 70,52 Q66,58 62,52 L38,52 Q34,58 30,52 Z" c="#f6c453" shine />
      <Shape d={ell(28, 54, 5.5)} c="#f6c453" sw={1.6} />
      <Shape d={ell(72, 54, 5.5)} c="#f6c453" sw={1.6} />
      <Shape d={ell(50, 39, 14, 13)} c="#ffe2c6" />
      <Shape d="M36,36 Q40,24 50,28 Q60,24 64,36 Q58,31 52,33 Q46,30 36,36 Z" c="#f6c453" sw={1.6} />
      {/* tiara */}
      <Shape d="M39,25 L42,15 L46,21 L50,9 L54,21 L58,15 L61,25 Q50,22 39,25 Z" c="#b9a3ff" shine sw={1.8} />
      <Shape d={handStar(50, 19, 3.6, 9)} c="#fff07a" sw={1} hatch={false} />
      {/* face */}
      <Eye x={44.5} y={40} rx={2.6} ry={3.3} look={0.2} />
      <Eye x={55.5} y={40} rx={2.6} ry={3.3} look={0.2} />
      <Line d="M41,37 l-2.5,-2 M42.5,36 l-1.5,-2.6 M58.5,37 l2.5,-2 M57,36 l1.5,-2.6" sw={1.1} />
      <Line d="M47,46 Q50,49 53,46" sw={1.5} c="#c4455a" />
      <Cheek x={40} y={45} r={3.4} />
      <Cheek x={60} y={45} r={3.4} />
      {/* wand */}
      <Line d="M68,72 L80,46" sw={2.4} c="#b07b4c" />
      <Shape d={ell(68, 72, 4.5)} c="#ffe2c6" sw={1.6} />
      <Shape d={handStar(81, 42, 8, 21)} c="#ffe066" sw={1.8} shine />
      <Sparkle x={90} y={34} s={3} />
      <Sparkle x={72} y={34} s={2.2} c="#f78fb3" />
      <Sparkle x={92} y={50} s={2} c="#8fd3ff" />
    </g>
  )
}

/** Rook: "Tower Tom", a cheerful castle waving hello. */
export function WhiteRook() {
  return (
    <g>
      <GroundShadow w={30} />
      <Shape d="M27,90 L29,38 L25,38 L25,21 L35,21 L35,28 L45,28 L45,21 L55,21 L55,28 L65,28 L65,21 L75,21 L75,38 L71,38 L73,90 Z" c="#f6cfa4" shine />
      <Line d="M33,44 h7 M60,44 h7 M31,76 h6 M64,72 h7 M36,82 h5 M62,82 h6" sw={1.3} c="#c98d5c" />
      <Line d="M50,21 L50,5" sw={2} />
      <Shape d="M50,5 Q58,4 64,8 Q58,10 50,13 Z" c="#ff8a65" sw={1.6} />
      <Shape d="M42,90 L42,80 Q50,71 58,80 L58,90 Z" c="#b5794d" sw={1.8} />
      <circle cx={55} cy={84} r={1.1} fill={INK} />
      {/* face */}
      <Eye x={42} y={51} rx={3.2} ry={4.2} />
      <Eye x={58} y={51} rx={3.2} ry={4.2} />
      <Shape d="M43,59 Q50,70 57,59 Q50,61 43,59 Z" c="#8a2f2f" sw={1.6} hatch={false} />
      <path d="M46.5,63.5 Q50,61.8 53.5,63.5 Q50,67 46.5,63.5 Z" fill="#ff8aa1" />
      <Cheek x={35} y={60} />
      <Cheek x={65} y={60} />
      {/* waving arm */}
      <Line d="M72,60 Q82,56 85,44" sw={3} />
      <Shape d={ell(86, 41, 4.2)} c="#f6cfa4" sw={1.6} />
      <Line d="M90,32 q3,2 2,6 M93,40 q3,1 3,4" sw={1.2} c="#7d7166" />
      <Line d="M28,62 Q20,66 18,74" sw={3} />
      <Shape d={ell(17, 76, 4)} c="#f6cfa4" sw={1.6} />
    </g>
  )
}

/** Bishop: "Wizzle", a sleepy-eyed old wizard with a starry hat. */
export function WhiteBishop() {
  return (
    <g>
      <GroundShadow w={26} />
      <Shape d="M35,56 L27,90 Q50,95 73,90 L65,56 Z" c="#a9dbf7" shine />
      <Shape d={handStar(37, 80, 3.4, 31)} c="#ffe066" sw={1} hatch={false} />
      <Shape d={handStar(62, 72, 2.8, 32)} c="#ffe066" sw={1} hatch={false} />
      {/* staff */}
      <Line d="M78,92 L79,40" sw={3.4} c="#a0703c" />
      <Shape d={ell(79, 35, 5.5)} c="#ffe066" shine sw={1.8} />
      <Sparkle x={88} y={28} s={2.5} />
      <Shape d={ell(72, 68, 4.5)} c="#ffe0c4" sw={1.6} />
      <Shape d={ell(50, 50, 13, 11)} c="#ffe0c4" />
      {/* beard */}
      <Shape d="M37,53 Q36,72 44,80 Q50,88 56,80 Q64,72 63,53 Q57,62 50,59 Q43,62 37,53 Z" c="#ffffff" sw={1.9} />
      <Line d="M44,66 q2,4 1,8 M51,64 q1,5 0,10 M57,66 q-1,4 -2,7" sw={1} c="#9a9590" />
      <Shape d="M42,57 Q46,54 50,57 Q54,54 58,57 Q54,61 50,58.5 Q46,61 42,57 Z" c="#ffffff" sw={1.5} />
      <Shape d={ell(50, 53.5, 2.6, 2.2)} c="#f5a38c" sw={1.2} hatch={false} />
      {/* sleepy eyes */}
      <Line d="M41.5,48.5 Q44.5,51 47.5,48.5" sw={1.8} />
      <Line d="M52.5,48.5 Q55.5,51 58.5,48.5" sw={1.8} />
      <Line d="M40,44 q4,-3 8,0 M52,44 q4,-3 8,0" sw={2.4} c="#cfcac4" />
      <Cheek x={39} y={53} r={3} />
      <Cheek x={61} y={53} r={3} />
      {/* hat */}
      <Shape d="M33,44 L53,7 Q57,3 59,9 L67,44 Q50,40 33,44 Z" c="#6fa8dc" shine />
      <Shape d={ell(50, 44.5, 23, 5)} c="#5b93c7" />
      <Shape d={handStar(52, 26, 4, 41)} c="#ffe066" sw={1.2} hatch={false} />
      <Shape d="M58,35 a3,3 0 1,0 3,-4 a2.4,2.4 0 1,1 -3,4 Z" c="#fff3a8" sw={1} hatch={false} />
      <circle cx={44} cy={36} r={1.2} fill="#fff3a8" />
    </g>
  )
}

/** Knight: "Biscuit", a goofy pony with a fluffy orange mane. */
export function WhiteKnight() {
  return (
    <g>
      <GroundShadow w={28} />
      <Shape d="M62,30 C76,36 76,58 70,72 L73,91 L35,91 C37,80 43,74 45,67 C37,67 23,64 19,56 C15,48 21,40 29,38 C35,30 48,26 62,30 Z" c="#f2b880" shine />
      <Shape d="M60,28 Q78,28 79,44 Q86,52 79,60 Q86,70 77,78 Q80,86 73,91 L70,72 C76,58 76,36 60,28 Z" c="#ff8a5b" />
      <Line d="M72,40 q4,4 3,9 M74,62 q3,4 1,9" sw={1.2} c="#c95a32" />
      <Shape d="M53,29 Q49,18 58,16 Q61,23 63,30 Z" c="#ff8a5b" sw={1.8} />
      <Shape d="M55,30 L57,12 L66,29 Z" c="#f2b880" sw={1.8} />
      <path d="M57.5,26 L58.5,17 L63,26 Z" fill="#ffb3c1" />
      <Shape d="M33,45 Q22,42 17,48 Q13,56 19,61 Q27,64 35,60 Z" c="#ffd9b3" sw={1.9} />
      <Shape d={ell(19.5, 51, 1.1, 1.6)} c={INK} stroke={false} hatch={false} />
      
      <Line d="M21,59 Q27,64 33,59" sw={1.6} />
      <Eye x={46} y={43} rx={3.8} ry={5} look={-0.8} />
      <Line d="M41,36 Q46,33 51,36" sw={1.5} />
      <Cheek x={41} y={53} r={3.6} />
      {/* bandana */}
      <Shape d="M44,68 Q58,74 72,68 L72,74 Q58,80 44,74 Z" c="#6ec6e6" sw={1.6} />
      <circle cx={52} cy={72} r={1} fill="#fff" />
      <circle cx={63} cy={73} r={1} fill="#fff" />
    </g>
  )
}

/** Pawn: "Sprouts", little round seedlings with a leaf on top. */
export function WhitePawn() {
  return (
    <g>
      <GroundShadow w={24} />
      <Shape d="M38,86 Q34,93 42,93 Q48,93 46,87 Z" c="#7cc47a" sw={1.6} />
      <Shape d="M54,87 Q52,93 58,93 Q66,93 62,86 Z" c="#7cc47a" sw={1.6} />
      <Shape d={ell(50, 69, 23, 20)} c="#b5eaa9" shine />
      <Line d="M50,49 Q49,42 51,36" sw={2.2} c="#4f8f3a" />
      <Shape d="M51,38 Q40,24 30,33 Q40,42 51,38 Z" c="#6cc04a" sw={1.8} />
      <Shape d="M51,38 Q62,22 72,29 Q63,41 51,38 Z" c="#88d266" sw={1.8} />
      <Line d="M50,38 Q40,33 35,33 M52,37 Q62,30 67,30" sw={1} c="#3f7a2c" />
      <Eye x={42.5} y={66} rx={3.4} ry={4.4} />
      <Eye x={57.5} y={66} rx={3.4} ry={4.4} />
      <Line d="M45.5,75 Q47.8,78 50,75 Q52.2,78 54.5,75" sw={1.6} />
      <Cheek x={35} y={73} r={3.6} />
      <Cheek x={65} y={73} r={3.6} />
    </g>
  )
}
