import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { STRINGS, type Lang, type Strings } from './strings'

type Ctx = { lang: Lang; t: Strings; setLang: (l: Lang) => void }

const LangCtx = createContext<Ctx>({ lang: 'en', t: STRINGS.en, setLang: () => {} })

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('doodle-chess-lang')
    if (saved === 'ar' || saved === 'en') return saved
  } catch { /* private mode */ }
  if (typeof location !== 'undefined' && location.hash === '#ar') return 'ar'
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = STRINGS[lang]
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    document.title = lang === 'ar' ? 'شطرنج الكشكول' : 'Doodle Chess'
    try { localStorage.setItem('doodle-chess-lang', lang) } catch { /* private mode */ }
  }, [lang, t.dir])
  return <LangCtx.Provider value={{ lang, t, setLang }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)

/** "English / العربية" switch, drawn like a little paper tab. */
export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, t, setLang } = useLang()
  return (
    <button type="button" className={`doodle-btn !text-base !py-0.5 !px-3 ${className}`} lang={lang === 'ar' ? 'en' : 'ar'}
      aria-label={t.switchLabel} onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
      {t.switchTo}
    </button>
  )
}
