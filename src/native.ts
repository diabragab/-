// Small bridge to the Android app (Capacitor). On the web every call is a no-op.
import { Capacitor } from '@capacitor/core'

export const isNative = Capacitor.isNativePlatform()

/** Save/share a file from the app: write it to the cache, then open the share sheet. */
export async function shareFileNative(blob: Blob, filename: string, title: string): Promise<boolean> {
  const [{ Filesystem, Directory }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')])
  const base64 = await new Promise<string>((res, rej) => {
    const r = new FileReader()
    r.onload = () => res(String(r.result).split(',')[1] ?? '')
    r.onerror = rej
    r.readAsDataURL(blob)
  })
  const written = await Filesystem.writeFile({ path: filename, data: base64, directory: Directory.Cache })
  await Share.share({ title, files: [written.uri] })
  return true
}

/** Android back button: close the top panel first, otherwise leave the app. */
export async function onBackButton(handler: () => boolean) {
  if (!isNative) return () => {}
  const { App } = await import('@capacitor/app')
  const sub = await App.addListener('backButton', () => {
    if (!handler()) void App.minimizeApp()
  })
  return () => { void sub.remove() }
}

export async function hideSplash() {
  if (!isNative) return
  const { SplashScreen } = await import('@capacitor/splash-screen')
  await SplashScreen.hide()
}
