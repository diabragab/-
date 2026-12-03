import { useEffect, type ReactNode } from 'react'
import { useLang } from '../i18n/LangContext'

/** A page torn from the notebook, taped over the game. Used for every pop-up panel. */
export function Sheet({ title, onClose, children, wide = false }: { title: ReactNode; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const { t } = useLang()
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-40 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-[rgba(60,45,25,0.3)] overflow-y-auto"
      role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`notebook sheet relative pop-in w-full ${wide ? 'max-w-[880px]' : 'max-w-[520px]'} ps-8 pe-5 sm:ps-[84px] sm:pe-8 pt-8 pb-6 my-4`} style={{ borderRadius: 4 }}>
        <div className="tape" />
        <button type="button" onClick={onClose} aria-label={t.close} className="absolute end-3 top-2 text-3xl font-title leading-none text-graphite hover:text-ink z-10">×</button>
        <h2 className="font-title text-3xl sm:text-4xl -rotate-1 mb-3"><span className="highlighter">{title}</span></h2>
        <div className="relative">{children}</div>
      </div>
    </div>
  )
}
