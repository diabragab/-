import { useState } from 'react'
import { Sheet } from './Sheet'
import { useLang } from '../i18n/LangContext'
import type { OnlineApi } from '../game/online'

export function OnlinePanel({ online, onClose }: { online: OnlineApi; onClose: () => void }) {
  const { t } = useLang()
  const [code, setCode] = useState('')
  const { status } = online
  return (
    <Sheet title={t.onlineTitle} onClose={onClose}>
      {status === 'unavailable' && <p className="text-lg text-pencilRed mb-3">{t.onlineUnavailable}</p>}
      {(status === 'waiting' || status === 'connected' || status === 'left') ? (
        <div className="flex flex-col gap-3">
          <p className="text-lg">{t.onlineShare(online.code.toUpperCase())}</p>
          <p className="font-title text-5xl tracking-[0.2em] text-center doodle-box bg-[#fff3a6] text-ink py-2 ltr" aria-label={t.onlineCodeLabel}>{online.code.toUpperCase()}</p>
          <p className="text-xl font-title" role="status">
            {status === 'connected' ? t.onlineConnected : status === 'left' ? t.onlineFriendLeft : <>{t.onlineWaiting}<span className="thinking-dots"><span>.</span><span>.</span><span>.</span></span></>}
          </p>
          <p className="text-lg">{t.onlineYouAre(t.team[online.myColor])}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="doodle-btn green" onClick={onClose}>{t.backToGame}</button>
            <button type="button" className="doodle-btn pink" onClick={() => { void online.leave(); onClose() }}>{t.onlineLeave}</button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <button type="button" className="doodle-btn yellow text-xl self-start" disabled={status === 'connecting'} onClick={() => void online.host()}>{t.onlineCreate}</button>
          <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); online.join(code) }}>
            <label className="flex flex-col text-lg" htmlFor="online-code">
              {t.onlineJoin}
              <input id="online-code" value={code} onChange={(e) => setCode(e.target.value)} maxLength={12} autoComplete="off"
                dir="ltr" placeholder="ABCDE"
                className="doodle-box bg-[#fffdf5] text-ink px-3 py-1 text-2xl font-title tracking-widest uppercase w-44" />
            </label>
            <button type="submit" className="doodle-btn blue" disabled={status === 'connecting' || !code.trim()}>{t.onlineJoinBtn}</button>
          </form>
          {status === 'connecting' && <p className="text-lg">…</p>}
        </div>
      )}
    </Sheet>
  )
}
