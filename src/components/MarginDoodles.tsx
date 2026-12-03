// Little things someone drew in the margins while thinking about their move.
import { handCircle, handStar, scribble } from '../lib/rough'
import { useLang } from '../i18n/LangContext'

const INK = '#4a3b33'

export function Rainbow({ className }: { className?: string }) {
  const colors = ['#f26d6d', '#f7a24b', '#f6d34a', '#8fd16a', '#6ec3ea', '#a98be6']
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        {colors.map((c, i) => (
          <path key={c} d={`M${18 + i * 7},92 A${62 - i * 7},${62 - i * 7} 0 0 1 ${142 - i * 7},92`} fill="none" stroke={c} strokeWidth="7.5" strokeLinecap="round" />
        ))}
        <path d="M6,92 q6,-14 18,-8 q4,-12 16,-4 q10,-2 8,12 Z" fill="#fff" stroke={INK} strokeWidth="2" />
        <path d="M112,92 q2,-14 16,-10 q6,-10 16,-2 q12,0 10,12 Z" fill="#fff" stroke={INK} strokeWidth="2" />
      </g>
    </svg>
  )
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        <path d="M20,55 Q4,54 8,40 Q10,28 26,30 Q28,12 50,14 Q64,4 78,18 Q98,14 100,32 Q116,36 110,50 Q106,58 92,56 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M44,38 q3,3 6,0 M66,38 q3,3 6,0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M54,46 q4,4 8,0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M30,64 l-3,6 M50,63 l-3,6 M70,63 l-3,6 M90,62 l-3,6" stroke="#6ec3ea" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function Sun({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2
          return <path key={i} d={`M${50 + Math.cos(a) * 28},${50 + Math.sin(a) * 28} L${50 + Math.cos(a) * 44},${50 + Math.sin(a) * 44}`} stroke="#f7a24b" strokeWidth="4" strokeLinecap="round" />
        })}
        <circle cx="50" cy="50" r="22" fill="#ffd84a" stroke={INK} strokeWidth="2.2" />
        <path d="M38,44 l6,0 M56,44 l6,0" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M40,56 q10,10 20,0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M33,40 q11,-6 34,0 l-2,6 q-15,-3 -30,0 Z" fill="#3b3b4a" stroke={INK} strokeWidth="1.6" />
      </g>
    </svg>
  )
}

export function Ants({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        <path d="M2,30 Q50,24 100,30 T198,28" stroke="#b9ab9a" strokeWidth="1.5" strokeDasharray="3 5" fill="none" />
        {[20, 62, 104, 146].map((x, i) => (
          <g key={x} transform={`translate(${x} ${18 + (i % 2) * 2})`}>
            <circle cx="0" cy="6" r="4" fill="#3b2f2f" />
            <circle cx="8" cy="6" r="3.2" fill="#3b2f2f" />
            <circle cx="15" cy="4" r="3.6" fill="#3b2f2f" />
            <path d="M15,1 q2,-6 6,-6 M16,1 q4,-4 8,-2 M-2,10 l-3,5 M4,10 l-1,5 M8,10 l2,5" stroke="#3b2f2f" strokeWidth="1.3" fill="none" />
            {i === 1 && <path d="M14,-2 l6,-14 l10,4 Z" fill="#ff8a65" stroke={INK} strokeWidth="1.2" />}
          </g>
        ))}
      </g>
    </svg>
  )
}

export function Flower({ className, color = '#ff8fb1' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 90" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        <path d="M30,40 Q26,64 30,88" stroke="#6cb04a" strokeWidth="3" fill="none" />
        <path d="M29,66 q-14,-10 -20,0 q10,8 20,0 Z" fill="#8fd16a" stroke={INK} strokeWidth="1.6" />
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2
          return <circle key={i} cx={30 + Math.cos(a) * 11} cy={28 + Math.sin(a) * 11} r="8" fill={color} stroke={INK} strokeWidth="1.6" />
        })}
        <circle cx="30" cy="28" r="7" fill="#ffd84a" stroke={INK} strokeWidth="1.6" />
      </g>
    </svg>
  )
}

export function Rocket({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 110" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)" transform="rotate(25 40 55)">
        <path d="M30,80 q10,30 20,0" fill="#ffa45c" stroke={INK} strokeWidth="1.8" />
        <path d="M34,80 q6,16 12,0" fill="#ffd84a" />
        <path d="M24,62 L14,82 L28,78 Z M56,62 L66,82 L52,78 Z" fill="#f26d6d" stroke={INK} strokeWidth="1.8" />
        <path d="M40,8 Q60,30 56,80 L24,80 Q20,30 40,8 Z" fill="#e8eef8" stroke={INK} strokeWidth="2.2" />
        <circle cx="40" cy="44" r="8" fill="#6ec3ea" stroke={INK} strokeWidth="2" />
      </g>
    </svg>
  )
}

export function Heart({ className, color = '#f26d6d' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path filter="url(#dc-pencil)" d="M20,34 C4,22 6,8 14,8 C18,8 20,12 20,14 C20,12 22,8 26,8 C34,8 36,22 20,34 Z" fill={color} stroke={INK} strokeWidth="2" />
    </svg>
  )
}

export function Star({ className, color = '#ffd23f', seed = 1 }: { className?: string; color?: string; seed?: number }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path filter="url(#dc-pencil)" d={handStar(20, 20, 17, seed)} fill={color} stroke={INK} strokeWidth="2" />
    </svg>
  )
}

export function Spiral({ className }: { className?: string }) {
  let d = 'M50,50'
  for (let i = 0; i < 60; i++) {
    const a = i * 0.42
    const r = 2 + i * 0.7
    d += ` L${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d={d} fill="none" stroke="#8a7fd6" strokeWidth="2.4" strokeLinecap="round" filter="url(#dc-pencil)" />
    </svg>
  )
}

export function Scribble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" className={className} aria-hidden="true">
      <path d={scribble(6, 6, 68, 28, 9, 9)} fill="none" stroke="#9a938c" strokeWidth="1.6" strokeOpacity="0.6" />
      <path d={handCircle(40, 20, 36, 16, 12)} fill="none" stroke="#9a938c" strokeWidth="1.2" strokeOpacity="0.5" />
    </svg>
  )
}

/** Tall left-margin strip shown on wide screens. */
export function LeftMargin() {
  const { t } = useLang()
  return (
    <div className="relative h-full flex flex-col items-center gap-6 pt-4 pointer-events-none">
      <Sun className="w-20 h-20 -rotate-6" />
      <p className="font-scrawl text-2xl text-[#5b78b8] -rotate-6 leading-7 text-center">{t.marginNote[0]}<br />{t.marginNote[1]}</p>
      <Cloud className="w-32" />
      <Flower className="w-12 h-16 self-start ml-6" />
      <Rocket className="w-14 h-20 self-end mr-4" />
      <Spiral className="w-14 h-14" />
      <Heart className="w-8 h-8 self-start ml-10" />
      <Rainbow className="w-40" />
    </div>
  )
}

export function Lantern({ className, glow = '#ffd36b' }: { className?: string; glow?: string }) {
  return (
    <svg viewBox="0 0 60 110" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        <path d="M30,0 V14" stroke="#e7b84a" strokeWidth="2" />
        <path d="M22,14 h16 l4,8 h-24 Z" fill="#c9902c" stroke="#5a3d10" strokeWidth="1.6" />
        <path d="M18,22 h24 l6,30 l-6,30 h-24 l-6,-30 Z" fill={glow} stroke="#5a3d10" strokeWidth="2" />
        <path d="M18,22 l12,30 l-12,30 M42,22 l-12,30 l12,30 M12,52 h36" stroke="#a8701e" strokeWidth="1.4" fill="none" />
        <path d="M18,82 h24 l-4,8 h-16 Z" fill="#c9902c" stroke="#5a3d10" strokeWidth="1.6" />
        <path d="M30,90 v12" stroke="#e7b84a" strokeWidth="2" />
        <circle cx="30" cy="104" r="3" fill="#e7b84a" />
      </g>
    </svg>
  )
}

export function Crescent({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g filter="url(#dc-pencil)">
        <path d="M58,8 A42,42 0 1,0 92,72 A34,34 0 1,1 58,8 Z" fill="#f6d36b" stroke="#a8701e" strokeWidth="2" />
        <path d={handStar(78, 30, 9, 4)} fill="#fff3c4" stroke="#a8701e" strokeWidth="1.4" />
      </g>
    </svg>
  )
}

/** Margin for the Ramadan theme: lanterns, a crescent and a string of stars. */
export function RamadanMargin() {
  const { t } = useLang()
  return (
    <div className="relative h-full flex flex-col items-center gap-5 pt-2 pointer-events-none">
      <Crescent className="w-24 h-24" />
      <p className="font-scrawl text-3xl text-[#f6d36b] -rotate-3">{t.dir === 'rtl' ? 'رمضان كريم' : 'Ramadan Kareem'}</p>
      <div className="flex gap-4">
        <Lantern className="w-10 h-20" />
        <Lantern className="w-12 h-24 mt-6" glow="#ff9f6b" />
        <Lantern className="w-9 h-16" glow="#b9f0ff" />
      </div>
      <svg viewBox="0 0 140 60" className="w-36" aria-hidden="true">
        <path d="M4,10 Q70,50 136,10" stroke="#e7b84a" strokeWidth="1.5" fill="none" />
        {[20, 45, 70, 95, 120].map((x, i) => (
          <path key={x} d={handStar(x, 22 + Math.sin((x / 140) * Math.PI) * 16, 7, i + 2)} fill={i % 2 ? '#f6d36b' : '#fff3c4'} stroke="#a8701e" strokeWidth="1.2" />
        ))}
      </svg>
      <Lantern className="w-12 h-24 self-end me-6" />
      <Crescent className="w-14 h-14 self-start ms-8 rotate-12" />
    </div>
  )
}
