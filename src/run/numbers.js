const COMET = 5,
  TRIO = 3,
  roots = [130.8, 110, 87.3, 98]

const rushOf = (h) => clamp(h / 20000, 0, 1)

const HUNT = 230

const wilds = (g) => Object.keys(g.build).filter((k) => BUILD[k].wild).length

const WET = (g) =>
  g.on.drain > 0 || g.rest > 0 || g.learning()
    ? 0
    : (22 + Math.min(g.score, 5000) * 0.0072 + clamp(g.score - 5000, 0, 55000) * 0.0024) *
        (1 - g.lv('light') * 0.12) *
        (1 + g.lv('gold') * 0.12) *
        (1 + wilds(g) * 0.1) *
        (1 + clamp((g.combo - 40) / 160, 0, 0.6)) *
        (1 + clamp(g.charge - 0.5, 0, 0.5) * (g.hook?.kind === 'boost' ? 0 : 0.4)) *
        Math.max(
          g.hunt * 0.8,
          clamp((g.tide - g.p.y - 120) / 420, lerp(0.2, 0.8, clamp(g.score / 25000, 0, 1)), 1),
        ) +
      g.hunt * lerp(HUNT / 2, HUNT, clamp(g.score / 6000, 0, 1))

const HASTE = 0.24,
  MISS = 2,
  GRACE = 3,
  DRY = 12,
  GRIP = 40,
  EASE = 2,
  LIFT = 1.5

const slack = (n) => Math.max(0.45, 1 - 0.12 * Math.max(0, n - EASE))

const HEAT = ['#ffffff', '#ffdf3d', '#ff9a3d', '#ff5fa8', '#a46bff']

const SHORE = [
  [520, { crack: 0.16, bump: 'ball', slide: 1 }],
  [320, { bump: 'ball', slide: 1, lift: 1 }],
  [160, { slide: 1, lift: 1 }],
  [60, { lift: 1 }],
]

const obOf = (h) => {
  const i = worldAt(h)
  return i ? worlds[i].ob : SHORE.find((q) => h >= q[0])?.[1] || worlds[0].ob
}
