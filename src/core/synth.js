const RATE = 32000

const kit = {}

const bake = (name, seconds, f) => {
  const b = new AudioBuffer({ length: Math.round(RATE * seconds), sampleRate: RATE }),
    a = b.getChannelData(0)
  let top = 0
  for (let i = 0; i < a.length; i++) {
    const t = i / RATE
    a[i] = f(t) * Math.min(1, (seconds - t) * 12)
    top = Math.max(top, Math.abs(a[i]))
  }
  for (let i = 0; i < a.length; i++) a[i] /= top
  kit[name] = b
}

const ROOT = 523.25

const partials = (list) => (t) => {
  let s = 0
  for (const [k, v, d] of list) s += Math.sin(TAU * ROOT * k * t) * v * Math.exp(-t * d)
  return s * Math.min(1, t * 700)
}

const recipes = [
  () => {
    const f = partials([
      [1, 1, 5.5],
      [2, 0.22, 8],
      [3.93, 0.34, 22],
      [9.5, 0.12, 60],
    ])
    bake('mallet', 1.1, (t) => f(t) + (Math.random() - 0.5) * 0.35 * Math.exp(-t * 320))
  },
  () =>
    bake(
      'bell',
      2.2,
      partials([
        [1, 0.8, 2.4],
        [1.003, 0.5, 2.2],
        [2, 0.42, 3.4],
        [3.01, 0.26, 5],
        [4.2, 0.18, 7],
        [6.8, 0.1, 12],
      ]),
    ),
  () => {
    const v = [0.994, 1, 1.0065, 1.997, 2.006]
    bake('choir', 2.6, (t) => {
      let s = 0
      for (const k of v) {
        const p = ROOT * k * t + 0.004 * Math.sin(TAU * 5.1 * t) * k
        s += Math.sin(TAU * p) + 0.42 * Math.sin(TAU * p * 2) + 0.2 * Math.sin(TAU * p * 3)
      }
      return s * Math.min(1, t * 5) * Math.exp(-Math.max(0, t - 0.7) * 1.7)
    })
  },
  () => {
    let low = 0
    bake('boom', 1.8, (t) => {
      low += ((Math.random() - 0.5) * 2 - low) * 0.09
      return (
        Math.sin(TAU * (38 * t + 14 * (1 - Math.exp(-t * 16)))) * Math.exp(-t * 3.2) +
        low * 1.5 * Math.exp(-t * 4.5) +
        (Math.random() - 0.5) * 0.6 * Math.exp(-t * 60)
      )
    })
  },
]

const cook = () => {
  const f = recipes.shift()
  if (!f) return
  try {
    f()
  } catch {}
  setTimeout(cook, 30)
}

const bus = () => {
  if (bus.dry) return bus
  bus.dry = ac.createGain()
  bus.wet = ac.createGain()
  const squeeze = ac.createDynamicsCompressor()
  squeeze.threshold.value = -18
  squeeze.ratio.value = 5
  squeeze.attack.value = 0.003
  squeeze.release.value = 0.18
  bus.dry.gain.value = 0.8
  bus.dry.connect(squeeze).connect(ac.destination)
  bus.squeeze = squeeze
  return bus
}

const echo = () => {
  if (bus.room) return
  const n = Math.round(ac.sampleRate * 1.5),
    b = ac.createBuffer(2, n, ac.sampleRate)
  for (const k of [0, 1]) {
    const a = b.getChannelData(k)
    for (let i = 0; i < n; i++) a[i] = (Math.random() - 0.5) * Math.exp((-i / ac.sampleRate) * 4.6)
  }
  bus.room = ac.createConvolver()
  bus.room.buffer = b
  const g = ac.createGain()
  g.gain.value = 0.5
  bus.wet.connect(bus.room).connect(g).connect(bus.squeeze)
}

const strike = (name, f, v, at = 0, wet = 0.35, pan = 0) => {
  if (!ac || mem.mute || ac.state !== 'running' || !kit[name]) return false
  bus()
  echo()
  const t = ac.currentTime + at,
    o = ac.createBufferSource(),
    g = ac.createGain(),
    p = ac.createStereoPanner(),
    s = ac.createGain()
  o.buffer = kit[name]
  o.playbackRate.value = name === 'boom' ? f : f / ROOT
  g.gain.value = v
  p.pan.value = clamp(pan, -0.8, 0.8)
  s.gain.value = wet
  o.connect(g).connect(p)
  p.connect(bus.dry)
  p.connect(s).connect(bus.wet)
  o.start(t)
  return true
}

const PENTA = [0, 2, 4, 7, 9]

const step5 = (n) => 261.63 * 2 ** (Math.floor(n / 5) + PENTA[((n % 5) + 5) % 5] / 12)

const inKey = (f) => {
  let best = f,
    gap = 9
  const n = Math.round(12 * Math.log2(f / 261.63))
  for (let i = n - 2; i <= n + 2; i++)
    if (PENTA.includes(((i % 12) + 12) % 12) && Math.abs(i - n) < gap) {
      gap = Math.abs(i - n)
      best = 261.63 * 2 ** (i / 12)
    }
  return best
}

const GRID = 60 / 92 / 4

const onGrid = (n = 0) => {
  if (!loop1?.on) return n * GRID
  const p = (ac.currentTime - loop1.from) % GRID
  return GRID - p + n * GRID
}

const run5 = (from, count, v, name = 'bell', every = 1) => {
  for (let i = 0; i < count; i++)
    strike(
      name,
      step5(from + i),
      v * (0.75 + (0.25 * i) / count),
      onGrid(i * every),
      0.6,
      (i % 2 ? 1 : -1) * 0.35,
    )
}

setTimeout(cook, 60)
