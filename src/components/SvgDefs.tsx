// Shared SVG filters and patterns for the whole page: pencil grain,
// wobbly lines and colored-pencil hatching. Rendered once, referenced by id.
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <DefsContent />
    </svg>
  )
}

export function DefsContent() {
  return (
      <defs>
        {/* Wobble + paper grain: the main "drawn with colored pencils" look */}
        <filter id="dc-pencil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="wob" />
          <feDisplacementMap in="SourceGraphic" in2="wob" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="drawn" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 2.15" result="grainAlpha" />
          <feComposite in="drawn" in2="grainAlpha" operator="in" />
        </filter>
        {/* Only the wobble, for lines on the board */}
        <filter id="dc-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* Graphite grain for board strokes */}
        <filter id="dc-graphite" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.85" result="ga" />
          <feComposite in="d" in2="ga" operator="in" />
        </filter>
        {/* Colored-pencil hatching laid over fills */}
        <pattern id="dc-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#2b1d14" strokeWidth="0.9" strokeOpacity="0.13" />
        </pattern>
        <pattern id="dc-hatch-light" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.35" />
        </pattern>
        {/* Green pencil shading for the dark squares, a few angles for variety */}
        {[52, 58, 47, 63].map((a, i) => (
          <pattern key={a} id={`dc-green-${i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}>
            <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: 'var(--sq-line)' }} strokeWidth={1.9 - i * 0.15} strokeOpacity="0.75" />
            <line x1="3.6" y1="0" x2="3.6" y2="7" style={{ stroke: 'var(--sq-line2)' }} strokeWidth="0.9" strokeOpacity="0.55" />
          </pattern>
        ))}
        {/* Yellow highlighter for the last move */}
        <pattern id="dc-highlighter" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="6" height="6" fill="#fff07a" fillOpacity="0.45" />
          <line x1="0" y1="0" x2="6" y2="0" stroke="#ffe23d" strokeWidth="2.4" strokeOpacity="0.5" />
        </pattern>
      </defs>
  )
}
