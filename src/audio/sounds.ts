// All sounds are synthesised with the Web Audio API: little pencil taps,
// boings and kazoo-ish fanfares. No audio files needed.

let ctx: AudioContext | null = null
let enabled = true

export function setSoundEnabled(on: boolean) { enabled = on }

function ac(): AudioContext | null {
  if (!enabled) return null
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'triangle', vol = 0.18, endFreq?: number) {
  const c = ac(); if (!c) return
  const t = c.currentTime + start
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination)
  o.start(t); o.stop(t + dur + 0.02)
}

function noise(start: number, dur: number, freq: number, vol = 0.2, q = 1.2) {
  const c = ac(); if (!c) return
  const t = c.currentTime + start
  const len = Math.max(1, Math.floor(c.sampleRate * dur))
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const src = c.createBufferSource(); src.buffer = buf
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q
  const g = c.createGain(); g.gain.value = vol
  src.connect(f).connect(g).connect(c.destination)
  src.start(t)
}

export const sfx = {
  select() { noise(0, 0.05, 3500, 0.08, 2) },
  move() { noise(0, 0.07, 1800, 0.22); tone(330, 0, 0.09, 'sine', 0.12, 220) },
  capture() { noise(0, 0.12, 900, 0.25); tone(620, 0.02, 0.32, 'sine', 0.2, 130); tone(900, 0.05, 0.1, 'square', 0.04) },
  castle() { noise(0, 0.06, 1800, 0.2); noise(0.12, 0.06, 1600, 0.2); tone(392, 0.12, 0.15, 'triangle', 0.12) },
  check() { tone(880, 0, 0.12, 'square', 0.07); tone(660, 0.13, 0.2, 'square', 0.07) },
  promote() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.22, 'triangle', 0.15)); noise(0.3, 0.3, 6000, 0.08, 0.6) },
  illegal() { tone(150, 0, 0.16, 'sawtooth', 0.06, 110) },
  win() { [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.24, 'triangle', 0.16)) },
  lose() { [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.2, 0.34, 'triangle', 0.14)) },
  draw() { [440, 440, 392].forEach((f, i) => tone(f, i * 0.18, 0.25, 'triangle', 0.12)) },
  tick() { noise(0, 0.03, 5000, 0.05, 3) },
}
