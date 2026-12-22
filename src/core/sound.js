let ac = null

let loop1 = null

const wake = () => {
  try {
    ac = ac || new AudioContext()
    if (ac.state === 'suspended') ac.resume()
    if ((window.LOOP || tape.p) && !loop1) band()
  } catch (e) {
    track('sound.fail', { words: String(e.message).slice(0, 80) })
  }
}

const tape = () => {
  if (!window.LOOP) return
  const b = atob(window.LOOP),
    u = new Uint8Array(b.length)
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i)
  window.LOOP = ''
  tape.p = new OfflineAudioContext(2, 1, 48000).decodeAudioData(u.buffer)
}

chore(tape)

const band = async () => {
  const f = ac.createBiquadFilter(),
    g = ac.createGain()
  loop1 = { f, g }
  f.type = 'lowpass'
  f.frequency.value = 900
  g.gain.value = 0
  f.connect(g).connect(ac.destination)
  tape()
  try {
    const n = ac.createBufferSource()
    n.buffer = await tape.p
    n.loop = true
    n.loopStart = window.LOOPAT[0]
    n.loopEnd = window.LOOPAT[1]
    n.connect(f)
    n.start(0, n.loopStart)
    loop1.from = ac.currentTime
    loop1.on = true
  } catch (e) {
    track('sound.fail', { words: String(e.message).slice(0, 80) })
  }
}

const tone = (f, to, d, type = 'sine', v = 0.15, at = 0) => {
  if (!ac || mem.mute || ac.state !== 'running') return
  const t = ac.currentTime + at,
    o = ac.createOscillator(),
    g = ac.createGain()
  o.type = type
  o.frequency.setValueAtTime(f, t)
  o.frequency.exponentialRampToValueAtTime(to, t + d)
  g.gain.setValueAtTime(v, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + d)
  o.connect(g).connect(ac.destination)
  o.start(t)
  o.stop(t + d)
}

const scale = [0, 2, 4, 7, 9]

const note = (n) => 262 * 2 ** ((scale[n % 5] + 12 * Math.min(2, Math.floor(n / 5))) / 12)

const tune = [
  0, 4, 7, 9, 7, 4, 7, 12, 9, 7, 4, 2, 4, 7, 9, 12, 14, 12, 9, 7, 9, 12, 16, 14, 12, 9, 7, 4, 2, 4, 2, 0,
].map((n) => 262 * 2 ** (n / 12))

const whoosh = (from, to, d, v) => {
  if (!ac || mem.mute || ac.state !== 'running') return
  if (!whoosh.b) return
  const t = ac.currentTime,
    o = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain()
  o.buffer = whoosh.b
  f.type = 'bandpass'
  f.Q.value = 0.9
  f.frequency.setValueAtTime(from, t)
  f.frequency.exponentialRampToValueAtTime(to, t + d)
  g.gain.setValueAtTime(0.001, t)
  g.gain.linearRampToValueAtTime(v, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.001, t + d)
  o.connect(f).connect(g).connect(ac.destination)
  o.start(t, Math.random() * 0.4)
  o.stop(t + d)
}

const wind = { g: null }

const air = (v, f, pan) => {
  if (!ac) return
  if (!wind.g) {
    if (!whoosh.b || ac.state !== 'running') return
    const o = ac.createBufferSource()
    wind.f = ac.createBiquadFilter()
    wind.g = ac.createGain()
    wind.p = ac.createStereoPanner()
    o.buffer = whoosh.b
    o.loop = true
    wind.f.type = 'bandpass'
    wind.f.Q.value = 2.2
    wind.g.gain.value = 0
    o.connect(wind.f).connect(wind.g).connect(wind.p).connect(ac.destination)
    o.start()
  }
  const t = ac.currentTime
  if (v && t - (wind.at || 0) < 0.06) return
  wind.at = t
  wind.g.gain.setTargetAtTime(mem.mute ? 0 : v, t, 0.05)
  wind.f.frequency.setTargetAtTime(f, t, 0.05)
  wind.p.pan.setTargetAtTime(clamp(pan, -0.7, 0.7), t, 0.05)
}

const tune1 = (...a) => {
    if (mem.set.music && !loop1?.on) tone(...a)
  },
  wind1 = (...a) => {
    if (mem.set.music && !loop1?.on) whoosh(...a)
  }

const mixer = () => {
  if (!loop1 || ac.currentTime - (mixer.at || 0) < 0.06) return
  const t = (mixer.at = ac.currentTime),
    live = state === 'play' && !paused
  const h = live ? G.heat : 0,
    low = live && G.crash > 0.3
  loop1.g.gain.setTargetAtTime(
    mem.mute || !mem.set.music
      ? 0
      : paused
        ? 0.12
        : state === 'dead'
          ? 0.1
          : live
            ? low
              ? 0.14
              : 0.27 + h * 0.045
            : 0.26,
    t,
    low ? 0.03 : 0.25,
  )
  loop1.f.frequency.setTargetAtTime(
    live ? (low ? 260 : 1100 + G.shine * 2500 + h * 2600) : state === 'dead' ? 500 : 1100,
    t,
    low ? 0.03 : 0.3,
  )
}
