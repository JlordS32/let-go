const PAUSE_GAP = 5 * 6e4

const opened = Date.now()

let watching = null

const canAd = (kind) => MONEY && !!window.Phone?.hasAd?.(kind)

const watch = (kind, f) => {
  if (watching || !canAd(kind)) return false
  watching = f
  track('ad.show', { kind })
  ac?.suspend()
  window.Phone.showAd(kind)
  return true
}

window.adDone = (won) => {
  const f = watching
  track(won ? 'ad.done' : 'ad.skip')
  watching = null
  mem.ads.last = Date.now()
  save()
  ac?.resume()
  f?.(won)
}

window.adReady = () => {
  if (state === 'dead') dress()
}

const breather = () =>
  state === 'dead' &&
  !mem.buys.calm &&
  !fresh &&
  mem.ads.born < span() &&
  Date.now() - Math.max(opened, mem.ads.last) > PAUSE_GAP &&
  canAd('pause')

const leave = (next) => {
  if (!breather() || !watch('pause', reset)) next()
}

const doubled = () =>
  watch('gift', (won) => {
    if (!won || haul.twice || state !== 'dead') return
    haul.twice = 1
    mem.bank += haul.gain
    haul.to = mem.bank
    save()
    climb5(5, 8, 0.2)
    buzz([20, 30, 60])
    dress()
  })

const again = () =>
  watch('gift', (won) => {
    if (won && state === 'dead' && !G.second) revive()
  })

const revive = () => {
  if (!G.pegs.length) {
    const y = G.cam + H * 0.4
    G.pegs.push({ x: 300, bx: 300, y, by: y, seen: 0, kind: 'plain', n: 1, hold: 0 })
  }
  const p = G.p,
    g =
      G.pegs.filter((q) => q.y < p.y - 160 && q.kind !== 'crumble').sort((a, b) => b.y - a.y)[0] ||
      G.pegs[G.pegs.length - 1]
  G.second = {
    gain: earned(),
    lit: G.lit.length,
    paid: G.paid,
    chests: G.chests,
    blazes: G.blazes,
    marks: G.marks[0],
  }
  G.safe = 1
  G.on = {}
  G.rocks = []
  G.bolts = []
  G.things = G.things.filter((q) => Math.abs(q.y - g.y) > 320)
  G.cine = null
  G.comet = G.ice = G.pain = G.hunt = G.idle = G.slop = G.surge = G.crash = G.close = 0
  G.loot = null
  G.trail = []
  G.hook = G.plan = G.gate = G.gone = G.aim = G.last = null
  p.x = g.x + (g.x > 300 ? -70 : 70)
  p.y = g.y + 85
  p.vx = g.x > 300 ? 420 : -420
  p.vy = 0
  G.tide = G.sea = g.y + H * 0.8
  G.cam = p.y - H * 0.5
  state = 'play'
  track('run.revive')
  news = []
  G.grab()
  dress()
  resume()
}

const freePull = () => mem.ads.free !== span() && canAd('gift')

const takeFree = () =>
  watch('gift', (won) => {
    if (!won || mem.ads.free === span()) return
    mem.ads.free = span()
    pull(1, true)
  })
