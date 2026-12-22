const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(412, 915)
  let failed = 0
  const list = await tab.evaluate(() => {
    window.bot = 1
    const r = {}
    const g = lab.G
    lab.mem.stat.runs = 9
    lab.mem.far = 6
    const begin = (build = {}) => {
      lab.reset()
      lab.press(g.p)
      g.build = build
    }
    begin()
    const hands = Array.from({ length: 60 }, () => lab.offer())
    r['every hand holds two rule changers'] = hands.every(
      (h) => h.filter((k) => lab.BUILD[k].wild).length === 2,
    )
    r['a hand has no repeats'] = hands.every((h) => new Set(h).size === 3)
    g.build = Object.fromEntries(Object.keys(lab.BUILD).map((k) => [k, lab.BUILD[k].wild ? 1 : 3]))
    r['no hand when every card is full'] = lab.offer().length === 0

    begin({ wall: 1 })
    g.hook = null
    g.held = false
    g.pegs = [{ x: 300, bx: 300, y: -2000, by: -2000, seen: 0, kind: 'plain', n: 1, hold: 0 }]
    Object.assign(g.p, { x: 30, vx: -900, vy: 200 })
    lab.tick(lab.STEP * 4)
    r['bouncy walls throw you up'] = g.p.vy < -300

    begin({ hop: 1 })
    g.hook = null
    g.pegs = [{ x: 300, bx: 300, y: -2000, by: -2000, seen: 0, kind: 'plain', n: 1, hold: 0 }]
    g.p.vy = 300
    g.down()
    const first = g.p.vy
    g.p.vy = 300
    g.down()
    r['second jump works once a flight'] = first < -300 && g.p.vy === 300

    begin()
    g.safe = 3
    lab.take('glass')
    g.heal()
    r['glass heart leaves one heart and blocks more'] = g.safe === 1
    g.lit = [{}, {}, {}]
    g.paid = 7
    r['glass heart doubles the stars'] = lab.earned() === 20

    begin()
    const slowly = g.speed()
    g.build.fast = 1
    r['speed demon is faster'] = g.speed() > slowly * 1.1

    begin({ spite: 1 })
    g.hurt()
    r['revenge sets off nitro'] = g.comet > 0

    for (const k of Object.keys(lab.STRETCHES)) {
      begin()
      const real = g.rand
      g.toLeg = 1
      g.lastLeg = null
      const keys = Object.keys(lab.STRETCHES)
      let once = true
      g.rand = () => {
        if (once) {
          once = false
          return (keys.indexOf(k) + 0.5) / keys.length
        }
        return Math.random()
      }
      g.w = lab.worlds[6]
      const leg = g.stretch(lab.worlds[6].at + 100)
      g.rand = real
      r[k + ' stretch can be drawn'] = leg.k === k && leg.left === lab.STRETCHES[k].n
    }
    begin({ sweep: 1 })
    g.hook = null
    g.held = false
    g.pegs = [{ x: 300, bx: 300, y: -100, by: -100, seen: 0, kind: 'plain', n: 1, hold: 0 }]
    Object.assign(g.p, { x: 220, y: -100, vx: 0, vy: 0 })
    lab.tick(lab.STEP * 2)
    r['star sweeper lights a star in passing'] = g.lit.length === 1

    begin({ snow: 1 })
    g.combo = 19
    g.light({ x: 0, y: 0, kind: 'plain' })
    r['snowball sets off nitro at 20'] = g.comet > 0

    begin({ surf: 1 })
    g.hook = null
    g.held = false
    g.safe = 2
    g.tide = g.sea = g.p.y - 5
    g.p.vy = 400
    lab.tick(lab.STEP * 2)
    r['surfer saves a heart'] = g.safe === 2 && g.surfed === g.stage

    begin()
    g.paid = 12
    g.hand = ['rope']
    g.swapped = false
    lab.swapCards()
    lab.swapCards()
    r['new cards cost 10 stars, once'] = g.paid === 2 && g.hand.length === 3

    lab.mem.far = 0
    r['later cards wait for their biome'] = Array.from({ length: 40 }, () => lab.offer()).every((h) =>
      h.every((k) => !lab.BUILD[k].from),
    )
    begin()
    lab.mem.far = 6
    begin()
    r['the first biome keeps to its own stretch'] = Array.from({ length: 30 }, () => {
      g.toLeg = 1
      return g.stretch(500)
    }).every((q) => q && q.k === 'road')
    const quick = (n) => {
      begin({ quick: n })
      return Math.hypot(...swingFor(0.8))
    }
    const swingFor = (t) => {
      const s = { x: 300, bx: 300, y: 0, by: 0, seen: 0, kind: 'plain', n: 1, hold: 0 }
      g.L = 110
      g.sense = 1
      const p = { x: 300, y: 110, vx: 0, vy: 0 }
      for (let i = 0; i * lab.STEP < t; i++) {
        g.orbit(p, s, i * lab.STEP, 0, lab.STEP)
        p.x += p.vx * lab.STEP
        p.y += p.vy * lab.STEP
      }
      return [p.vx, p.vy]
    }
    r['quick swing spins faster'] = quick(3) > quick(0) * 1.3
    begin()
    const plain = { kind: 'plain', ride: 0 }
    let c = 0
    for (let h = 0; h < 0.6; h += lab.STEP) c = g.wound(plain, c, h, lab.STEP)
    r['a short swing builds no momentum'] = c === 0
    for (let h = 0.6; h < 4; h += lab.STEP) c = g.wound(plain, c, h, lab.STEP)
    r['a long swing builds full momentum'] = c === 1
    r['momentum throws you higher'] =
      g.launch({ vx: 0, vy: -500 }, 1).glide > g.launch({ vx: 0, vy: -500 }, 0).glide
    lab.mem.half = []
    begin()
    g.score = lab.middle(0)
    const boxes = g.chests
    g.halfway()
    g.halfway()
    r['halfway gives one chest the first time'] = g.chests === boxes + 1
    begin()
    g.score = lab.middle(0)
    const had = g.paid
    g.halfway()
    r['halfway pays stars after that'] = g.paid === had + 10 && g.chests === 0
    begin()
    g.hook = g.pegs[0]
    g.L = 112
    g.perch = 2.9
    g.chase(lab.STEP)
    const calmly = g.hunt
    g.perch = 3.1
    g.chase(lab.STEP)
    r['the water hunts after 3 seconds on one star'] = calmly === 0 && g.hunt > 0
    r['no stretch at the very start'] = Array.from({ length: 50 }, () => g.stretch(200)).every((q) => !q)
    return r
  })
  for (const [name, ok] of Object.entries(list)) {
    if (!ok) failed++
    console.log(ok ? 'ok  ' : 'FAIL', name)
  }
  if (errors.length) {
    failed++
    console.log('FAIL page errors', errors)
  }
  await browser.close()
  console.log(failed ? failed + ' failed' : 'All passed')
  process.exit(failed ? 1 : 0)
}

main()
