const RATE = 32000

const kit = {}

const halls = {}

const bake = (name, seconds, f) => {
  const b = new AudioBuffer({ length: Math.round(RATE * seconds), sampleRate: RATE }),
    a = b.getChannelData(0)
  let top = 0,
    i = 0
  return () => {
    for (const end = Math.min(a.length, i + 400); i < end; i++) {
      const t = i / RATE
      a[i] = f(t) * Math.min(1, (seconds - t) * 12)
      top = Math.max(top, Math.abs(a[i]))
    }
    if (i < a.length) return true
    for (let j = 0; j < a.length; j++) a[j] /= top
    kit[name] = b
    hall(name, b)
  }
}

const hall = async (name, b) => {
  const o = new OfflineAudioContext(2, b.length + RATE, RATE),
    n = o.createBufferSource(),
    c = o.createConvolver()
  n.buffer = b
  c.buffer = kit.room
  n.connect(c).connect(o.destination)
  n.start()
  halls[name] = await o.startRendering()
}

const room = () => {
  const n = Math.round(RATE * 1.5),
    b = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate: RATE }),
    two = [b.getChannelData(0), b.getChannelData(1)]
  let i = 0
  return () => {
    for (const end = Math.min(n, i + 1500); i < end; i++) {
      const fade = Math.exp((-i / RATE) * 4.6)
      for (const a of two) a[i] = (Math.random() - 0.5) * fade
    }
    if (i < n) return true
    kit.room = b
  }
}

const hiss = () => {
  const b = new AudioBuffer({ length: RATE, sampleRate: RATE }),
    a = b.getChannelData(0)
  let i = 0
  return () => {
    for (const end = Math.min(RATE, i + 3000); i < end; i++) a[i] = Math.random() * 2 - 1
    if (i < RATE) return true
    whoosh.b = b
  }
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
    return bake('mallet', 1.1, (t) => f(t) + (Math.random() - 0.5) * 0.35 * Math.exp(-t * 320))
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
    return bake('choir', 2.6, (t) => {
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
    return bake('boom', 1.8, (t) => {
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
  for (const f of [hiss, room, ...recipes]) {
    let job = null
    chore(() => (job ??= f())())
  }
}

const bus = () => {
  if (bus.squeeze) return bus
  const squeeze = ac.createDynamicsCompressor()
  squeeze.threshold.value = -18
  squeeze.ratio.value = 5
  squeeze.attack.value = 0.003
  squeeze.release.value = 0.18
  squeeze.connect(ac.destination)
  bus.squeeze = squeeze
  return bus
}

const strike = (name, f, v, at = 0, wet = 0.35, pan = 0) => {
  if (!ac || mem.mute || ac.state !== 'running' || !kit[name]) return false
  bus()
  const t = ac.currentTime + at,
    p = ac.createStereoPanner()
  p.pan.value = clamp(pan, -0.8, 0.8)
  p.connect(bus.squeeze)
  for (const [b, k] of [
    [kit[name], v * 0.8],
    [halls[name], v * wet * 0.5],
  ]) {
    if (!b) continue
    const o = ac.createBufferSource(),
      g = ac.createGain()
    o.buffer = b
    o.playbackRate.value = name === 'boom' ? f : f / ROOT
    g.gain.value = k
    o.connect(g).connect(p)
    o.start(t)
  }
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

const chime = (f, v, at = 0, d = 0.45) => {
  tone(f, f, d, 'triangle', v * 0.3, at)
  tone(f * 2, f * 2, d * 0.65, 'sine', v * 0.08, at)
}

const chord = (f, v, at = 0) => tone(f, f, 1.5, 'triangle', v * 0.35, at)

const thud = (k, v, at = 0) => {
  tone(120 * k, 42 * k, 0.4 / k, 'sine', v * 0.4, at)
}

const climb5 = (from, count, v, every = 1) => {
  for (let i = 0; i < count; i++) chime(step5(from + i), v * (0.75 + (0.25 * i) / count), i * 0.09 * every)
}

cook()
