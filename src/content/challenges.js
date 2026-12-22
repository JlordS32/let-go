const span = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5)

const today = () => {
  const d = new Date()
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()
}

const seeded = (a) => () => {
  a = (a + 0x6d2b79f5) | 0
  let t = Math.imul(a ^ (a >>> 15), 1 | a)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const kinds = {
  runs: { sum: 1, say: (n) => 'Play ' + n + ' runs', of: () => 1 },
  lit: { sum: 1, say: (n) => 'Grab ' + n + ' stars in total', of: () => G.lit.length },
  ice: { sum: 1, say: (n) => 'Grab ' + n + ' freeze stars', of: () => G.ices },
  full: { sum: 1, say: (n) => 'Fully charge ' + n + ' boost stars', of: () => G.fulls },
  perf: { sum: 0, say: (n) => 'Get ' + n + ' Perfects in one run', of: () => G.marks[0] },
  star: { sum: 0, say: (n) => 'Grab ' + n + ' stars in one run', of: () => G.lit.length },
  high: { sum: 0, say: (n) => 'Climb ' + n + ' in one run', of: () => climbed() },
  row: { sum: 0, say: (n) => 'Get ' + n + ' Perfects in a row', of: () => G.runTop },
  clean: { sum: 0, say: (n) => 'Grab ' + n + ' stars without getting hit', of: () => G.comboTop },
  loot: {
    sum: 1,
    say: (n) => (n > 1 ? 'Snatch ' + n + ' water coins' : 'Snatch a water coin'),
    of: () => G.loots,
  },
  perfs: { sum: 1, say: (n) => 'Get ' + n + ' Perfects in total', of: () => G.marks[0] },
  climb: { sum: 1, say: (n) => 'Climb ' + n + ' in total', of: () => climbed() },
  fire: { sum: 1, say: (n) => 'Set off nitro ' + n + ' times', of: () => G.blazes },
  gates: { sum: 1, say: (n) => 'Enter ' + n + ' new biomes', of: () => G.stage - G.first },
  days: {
    sum: 0,
    say: (n) => 'Finish all three daily challenges on ' + n + ' days',
    of: () => mem.week?.full || 0,
  },
}

const DAILY = [
  (t) => [
    ['runs', 4],
    ['lit', 60 + 20 * t],
    ['ice', 2 + (t >> 1)],
    ['full', 3 + (t >> 1)],
  ],
  (t) => [
    ['perf', 5 + 3 * t],
    ['star', 25 + 8 * t],
    ['high', Math.max(200, Math.min(8000, Math.round(have('best') * 0.06) * 10))],
  ],
  (t) => [
    ['row', 4 + (t >> 1)],
    ['clean', 12 + 5 * t],
    ['loot', 1 + (t >> 2)],
  ],
]

const WEEKLY = [
  (t) => [
    ['lit', 700 + 150 * t],
    ['runs', 35],
  ],
  (t) => [
    ['perfs', 150 + 40 * t],
    ['climb', 15000 + 5000 * t],
    ['gates', 14 + 5 * t],
  ],
  (t) => [
    ['fire', 8 + 3 * t],
    ['loot', 12 + 2 * t],
    ['days', 4],
  ],
]

const PAY = { day: [40, 60, 90], week: [150, 220, 350] },
  weekOf = () => Math.floor((span() + 3) / 7)
