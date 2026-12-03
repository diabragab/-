import { memo } from 'react'
import type { Color, PieceSymbol } from 'chess.js'
import { CHARACTERS } from './characters'
import { useLang } from '../i18n/LangContext'

type Props = {
  color: Color
  type: PieceSymbol
  /** Use the pencil-grain filter (turn off for tiny icons to save work). */
  textured?: boolean
  className?: string
  title?: string
}

/** One doodle character as a standalone SVG. */
function CharacterImpl({ color, type, textured = true, className, title }: Props) {
  const { Art } = CHARACTERS[color][type]
  const name = useLang().t.names[color][type]
  // Pawns are drawn smaller so the back rank stands taller, like real chess.
  const t = type === 'p' ? 'translate(50 94) scale(0.86) translate(-50 -94)' : undefined
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title ?? name} overflow="visible">
      <g filter={textured ? 'url(#dc-pencil)' : undefined} transform={t}>
        <Art />
      </g>
    </svg>
  )
}

export const Character = memo(CharacterImpl)
