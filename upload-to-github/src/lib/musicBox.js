/**
 * A tiny, gentle music box generated live with the Web Audio API —
 * no audio file to download and no licensing worries.
 */

// Chord progression (MIDI notes): Fmaj7 – Em7 – Dm7 – Cmaj7(add9)
const CHORDS = [
  [53, 60, 64, 69, 72],
  [52, 59, 62, 67, 71],
  [50, 57, 60, 65, 69],
  [48, 55, 62, 64, 67],
]
// Arpeggio pattern per bar (indices into the chord, played as eighth notes).
const PATTERN = [1, 2, 3, 4, 3, 2, 3, 2]
const BPM = 66
const EIGHTH = 60 / BPM / 2

const freq = (midi) => 440 * 2 ** ((midi - 69) / 12)

export class MusicBox {
  constructor() {
    this.ctx = null
    this.timer = null
    this.step = 0
    this.nextTime = 0
  }

  #setup() {
    const Ctx = window.AudioContext || window.webkitAudioContext
    const ctx = new Ctx()
    const master = ctx.createGain()
    master.gain.value = 0

    // soft echo for a sense of space
    const delay = ctx.createDelay(1)
    delay.delayTime.value = EIGHTH * 3
    const feedback = ctx.createGain()
    feedback.gain.value = 0.32
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 2200
    const wet = ctx.createGain()
    wet.gain.value = 0.3

    const dry = ctx.createGain()
    dry.connect(master)
    dry.connect(delay)
    delay.connect(tone)
    tone.connect(feedback)
    feedback.connect(delay)
    tone.connect(wet)
    wet.connect(master)
    master.connect(ctx.destination)

    Object.assign(this, { ctx, master, bus: dry })
  }

  #note(midi, time, { gain = 0.16, decay = 1.8 } = {}) {
    const { ctx, bus } = this
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, time)
    env.gain.linearRampToValueAtTime(gain, time + 0.008)
    env.gain.exponentialRampToValueAtTime(0.0001, time + decay)
    env.connect(bus)
    // fundamental + quiet bell-like partial
    for (const [mult, level, type] of [
      [1, 1, 'sine'],
      [2, 0.18, 'sine'],
      [3.01, 0.05, 'triangle'],
    ]) {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = type
      osc.frequency.value = freq(midi) * mult
      g.gain.value = level
      osc.connect(g).connect(env)
      osc.start(time)
      osc.stop(time + decay + 0.05)
    }
  }

  #schedule() {
    const { ctx } = this
    while (this.nextTime < ctx.currentTime + 0.25) {
      const bar = Math.floor(this.step / PATTERN.length) % CHORDS.length
      const pos = this.step % PATTERN.length
      const chord = CHORDS[bar]
      if (pos === 0) this.#note(chord[0] - 12, this.nextTime, { gain: 0.1, decay: 3.5 })
      const humanize = 0.85 + Math.random() * 0.3
      this.#note(chord[PATTERN[pos]], this.nextTime, { gain: 0.11 * humanize })
      this.nextTime += EIGHTH
      this.step++
    }
  }

  async start() {
    if (!this.ctx) this.#setup()
    await this.ctx.resume()
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0.55, now + 1.5)
    this.nextTime = now + 0.1
    clearInterval(this.timer)
    this.timer = setInterval(() => this.#schedule(), 80)
    this.#schedule()
  }

  stop() {
    if (!this.ctx) return
    clearInterval(this.timer)
    this.timer = null
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0, now + 0.5)
    const ctx = this.ctx
    setTimeout(() => {
      if (!this.timer) ctx.suspend()
    }, 600)
  }
}
