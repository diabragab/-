import type { ComponentType } from 'react'
import type { Color, PieceSymbol } from 'chess.js'
import { WhiteBishop, WhiteKing, WhiteKnight, WhitePawn, WhiteQueen, WhiteRook } from './whiteTeam'
import { BlackBishop, BlackKing, BlackKnight, BlackPawn, BlackQueen, BlackRook } from './blackTeam'

type CharacterInfo = { Art: ComponentType; name: string; blurb: string }

export const CHARACTERS: Record<Color, Record<PieceSymbol, CharacterInfo>> = {
  w: {
    k: { Art: WhiteKing, name: 'Sir Bun', blurb: 'Round little king with a very big crown' },
    q: { Art: WhiteQueen, name: 'Princess Petal', blurb: 'Twirly princess with a star wand' },
    r: { Art: WhiteRook, name: 'Tower Tom', blurb: 'A castle that waves at everyone' },
    b: { Art: WhiteBishop, name: 'Wizzle', blurb: 'Sleepy old wizard, very wise' },
    n: { Art: WhiteKnight, name: 'Biscuit', blurb: 'Goofy pony in a bandana' },
    p: { Art: WhitePawn, name: 'Sprout', blurb: 'Tiny seedling, big dreams' },
  },
  b: {
    k: { Art: BlackKing, name: 'Grumblor', blurb: 'Horned grump in a wonky crown' },
    q: { Art: BlackQueen, name: 'Lady Nyx', blurb: 'Moon witch with a glowing orb' },
    r: { Art: BlackRook, name: 'Chompers', blurb: 'A tower that bites' },
    b: { Art: BlackBishop, name: 'Boo-dini', blurb: 'Ghost in a borrowed wizard hat' },
    n: { Art: BlackKnight, name: 'Starmare', blurb: 'Midnight unicorn with bat wings' },
    p: { Art: BlackPawn, name: 'Blobbit', blurb: 'One-eyed jelly monster' },
  },
}

export const TEAM_NAME: Record<Color, string> = { w: 'Sunshine Club', b: 'Midnight Scribbles' }
