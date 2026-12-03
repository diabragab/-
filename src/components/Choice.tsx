import type { ReactNode } from 'react'
import { handCircle } from '../lib/rough'

/** An option that gets circled in red pencil when chosen. */
export function Choice({ active, onClick, children, seed = 1, label }: { active: boolean; onClick: () => void; children: ReactNode; seed?: number; label?: string }) {
  return (
    <button type="button" className="doodle-choice" onClick={onClick} aria-pressed={active} aria-label={label}>
      {children}
      {active && (
        <svg className="circle" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          <path className="draw-on" pathLength={1} d={handCircle(50, 20, 45, 13, seed, 0.3)} fill="none" stroke="#e0453a" strokeWidth="2.4" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}

/** A hand-drawn checkbox with a pencil tick. */
export function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer text-lg">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <svg width="26" height="26" viewBox="0 0 30 30" aria-hidden="true" className="peer-focus-visible:outline-dashed peer-focus-visible:outline-2 peer-focus-visible:outline-orange-400">
        <path d="M4,5 Q15,3 26,4 Q27,15 26,26 Q15,27 4,26 Q3,15 4,5 Z" fill="#fffdf5" stroke="#3b2f2f" strokeWidth="2.2" strokeLinejoin="round" />
        {checked && <path className="draw-on" pathLength={1} d="M7,15 L13,22 L28,2" fill="none" stroke="#2f8f4e" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <span>{children}</span>
    </label>
  )
}
