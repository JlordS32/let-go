const voices = [
  { id: 'marimba', name: 'Marimba', lead: 'mallet', shine: 'bell', c: '#ff9a5c', need: [], rare: 0 },
  { id: 'musicbox', name: 'Music box', lead: 'bell', shine: 'bell', c: '#ff8fc4', need: [], rare: 0 },
  {
    id: 'guitar',
    name: 'Guitar',
    lead: 'pluck',
    shine: 'bell',
    c: '#e0803c',
    need: ['perfects', 150],
    rare: 1,
  },
  {
    id: 'steel',
    name: 'Steel drum',
    lead: 'steel',
    shine: 'steel',
    c: '#5cc4ff',
    need: ['world', 3],
    rare: 1,
  },
  { id: 'choir', name: 'Choir', lead: 'ooh', shine: 'bell', c: '#b48cff', need: ['best', 4000], rare: 2 },
  { id: 'bubbles', name: 'Bubbles', lead: 'blub', shine: 'blub', c: '#4fd8e0', rare: 0 },
  { id: 'chip', name: 'Arcade beeps', lead: 'chip', shine: 'chip', c: '#5f5bff', rare: 1 },
  { id: 'glass', name: 'Glass', lead: 'glass', shine: 'glass', c: '#8fe9ff', rare: 2 },
  { id: 'duck', name: 'Duck', lead: 'quack', shine: 'bell', c: '#ffd23d', rare: 2 },
  { id: 'cat', name: 'Cat choir', lead: 'meow', shine: 'bell', c: '#ff7a9c', rare: 3 },
]

for (const q of voices) q.need ??= ['pull', 1]

const formant = (path, fall) => {
  let turn = 0
  return (t) => {
    const [bend, peak] = path(t)
    turn += (ROOT * bend) / RATE
    let s = 0
    for (let k = 1; k < 9; k++) {
      const far = (ROOT * bend * k - peak) / 520
      s += Math.sin(TAU * turn * k) * (Math.exp(-far * far) + 0.12 / k)
    }
    return s * Math.min(1, t * 60) * fall(t)
  }
}

const VOICES = {
  pluck: () => {
    const n = Math.round(RATE / ROOT),
      a = Array.from({ length: n }, () => Math.random() * 2 - 1)
    let i = 0
    return bake('pluck', 1.3, () => {
      const v = a[i],
        j = (i + 1) % n
      a[i] = (v + a[j]) * 0.4975
      i = j
      return v
    })
  },
  steel: () =>
    bake('steel', 1.2, (t) => {
      const k = 1 + 0.004 * Math.exp(-t * 9),
        w = TAU * ROOT * k * t
      return (
        (Math.sin(w) + 0.55 * Math.sin(w * 2.01) + 0.32 * Math.sin(w * 3.02) * (1 + Math.sin(TAU * 7 * t))) *
        Math.min(1, t * 300) *
        Math.exp(-t * 4.2)
      )
    }),
  ooh: () =>
    bake(
      'ooh',
      1,
      formant(
        (t) => [1 + 0.006 * Math.sin(TAU * 5.5 * t), 620],
        (t) => Math.exp(-t * 3.2),
      ),
    ),
  blub: () => {
    let turn = 0
    return bake('blub', 0.3, (t) => {
      turn += (ROOT * (0.7 + 3.4 * t)) / RATE
      return Math.sin(TAU * turn) * Math.min(1, t * 200) * Math.exp(-t * 12)
    })
  },
  chip: () =>
    bake('chip', 0.4, (t) => {
      const w = ROOT * (t < 0.045 ? 1 : 2) * t
      return (w % 1 < 0.5 ? 0.6 : -0.6) * Math.exp(-t * 9)
    }),
  glass: () =>
    bake(
      'glass',
      1.6,
      partials([
        [1, 0.7, 3],
        [2.76, 0.5, 5],
        [5.4, 0.3, 9],
        [8.9, 0.14, 16],
      ]),
    ),
  quack: () =>
    bake(
      'quack',
      0.34,
      formant(
        (t) => [0.62 - t * 0.35, 1500 - t * 1500],
        (t) => Math.exp(-t * 6),
      ),
    ),
  meow: () =>
    bake(
      'meow',
      0.62,
      formant(
        (t) => [
          0.92 + 0.3 * Math.sin(Math.min(1, t / 0.5) * Math.PI),
          700 + 1500 * Math.sin(Math.min(1, t / 0.5) * Math.PI),
        ],
        (t) => Math.exp(-Math.max(0, t - 0.22) * 6),
      ),
    ),
}

const tuneUp = (q) => {
  for (const name of new Set([q.lead, q.shine])) {
    if (!VOICES[name] || kit[name] || tuneUp[name]) continue
    tuneUp[name] = 1
    let job = null
    chore(() => (job ??= VOICES[name]())())
  }
}

const lead = () => {
  const v = pickOf('voice'),
    q = v.lead
  tuneUp(v)
  return kit[q] ? q : 'mallet'
}

const shine = () => {
  const q = pickOf('voice').shine
  return kit[q] ? q : 'bell'
}

const listen = (q) => {
  tuneUp(q)
  chore(() => {
    ;[5, 7, 9].forEach((n, i) => strike(q.lead, step5(n), 0.42, i * 0.16, 0.35))
    strike(q.shine, step5(12), 0.16, 0.48, 0.6)
  })
}

const signs = {
  marimba() {
    ;[17, 14, 11, 8].forEach((h, i) => box('#ffffff', -17 + i * 9, -h, 7, h * 2, 3))
  },
  musicbox() {
    ln(4, '#ffffff', -7, 11, -7, -12, 11, -16, 11, 7)
    el(-11, 11, 6, 4.6, '#ffffff', -0.3)
    el(7, 7, 6, 4.6, '#ffffff', -0.3)
  },
  guitar() {
    x.rotate(0.7)
    disc(0, 9, 11, '#ffffff')
    disc(0, -3, 8, '#ffffff')
    box('#ffffff', -2.6, -25, 5.2, 24, 2)
    disc(0, 6, 4, '#a8541c')
  },
  steel() {
    el(0, -6, 18, 8, '#ffffff')
    poly('#ffffff', -18, -6, 18, -6, 12, 14, -12, 14)
    el(0, -6, 13, 5, '#3a94d0')
    ln(3, '#ffffff', -4, -8, -14, -20)
  },
  choir() {
    for (const [u, v, k] of [
      [-13, 3, 0.8],
      [13, 3, 0.8],
      [0, 0, 1.1],
    ]) {
      disc(u, v, 10 * k, '#ffffff')
      el(u, v + 3 * k, 2.6 * k, 4 * k, '#6a48c8')
      spots('#6a48c8', [u - 3.4 * k, v - 3 * k, 1.4], [u + 3.4 * k, v - 3 * k, 1.4])
    }
  },
  bubbles() {
    arcs(3.4, '#ffffff', [-5, 4, 11], [11, -9, 7], [12, 10, 4])
  },
  chip() {
    pixels(INVADER, 4.4, { 1: '#ffffff' })
  },
  glass() {
    poly('#ffffff', -12, -17, 12, -17, 7, 2, -7, 2)
    ln(3.4, '#ffffff', 0, 0, 0, 15)
    ln(3.4, '#ffffff', -8, 16, 8, 16)
  },
  duck() {
    el(-3, 8, 14, 9, '#ffffff')
    disc(7, -6, 9, '#ffffff')
    poly('#ff8a2e', 13, -9, 23, -5, 13, -1)
    disc(8, -8, 2, '#1c2060')
  },
  cat() {
    disc(0, 3, 14, '#ffffff')
    both(() => {
      poly('#ffffff', 3, -8, 13, -19, 14, 0)
      disc(5.5, 1, 2.2, '#1c2060')
      ln(1.8, '#1c2060', 9, 7, 17, 6)
    })
    poly('#ff7a9c', -2.4, 6, 2.4, 6, 0, 9)
  },
}

const speaker = (q) => {
  disc(0, 0, 34, shade(q.c, -0.25))
  disc(0, 0, 29, q.c)
  x.save()
  signs[q.id]()
  x.restore()
}
