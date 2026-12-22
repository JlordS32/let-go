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
    const field = (s) => {
      begin()
      g.things = []
      const one = { k: 'spike', s, i: 0, mx: 300, by: -300, r: 19, n: 1, t: 0, hitAt: -9 }
      g.things.push(one)
      g.hook = null
      g.held = false
      return one
    }
    for (const s of ['pace', 'jaws', 'wheel', 'lunge']) {
      const q = field(s)
      const seen = []
      for (let i = 0; i < 400; i++) {
        g.stalk(q, 0.02)
        seen.push([q.x, q.y])
      }
      r[s + ' spikes move and stay in the field'] =
        new Set(seen.map(String)).size > 50 &&
        seen.every(([u, v]) => u > 20 && u < 580 && Math.abs(v + 300) < 120)
    }
    {
      const q = field('pace')
      g.combo = 9
      Object.assign(g.p, { x: q.mx, y: q.by })
      g.stalk(q, 0)
      Object.assign(g.p, { x: q.x, y: q.y })
      g.stalk(q, 0)
      r['a spike breaks the combo and costs no heart'] = g.combo === 0 && g.safe === 3
      g.hook = g.pegs[0]
      q.hitAt = -9
      g.combo = 9
      g.stalk(q, 0)
      r['a spike cannot hit while swinging'] = g.combo === 9
      r['the gold sees a spike in the way'] =
        g.blocked([q], q.x, q.y, 0) && !g.blocked([q], q.x, q.y + 200, 0)
    }
    begin()
    g.toSpike = 1
    g.plant(g.pegs[2], g.pegs[1], 100)
    r['no spikes on the beach'] = !g.things.some((q) => q.k === 'spike')
    begin()
    g.hurt(1)
    g.pegs.push({ x: 300, bx: 300, y: g.p.y - 400, by: g.p.y - 400, seen: 0, kind: 'plain', n: 99, hold: 0 })
    g.pegs = g.pegs.filter((q) => q.n === 99)
    g.rescue()
    r['a fall turns the next star into a boost'] = g.pegs[0].kind === 'boost'
    for (const q of lab.TWISTS) {
      lab.reset()
      lab.twist = q
      const runs = lab.mem.runs.length
      const top = lab.mem.swing
      lab.press(g.p)
      for (let i = 0; i < 1500 && lab.state === 'play'; i++) lab.tick(lab.STEP)
      g.score = 5000
      g.tide = g.p.y - 900
      for (let i = 0; i < 1500 && lab.state === 'play'; i++) lab.tick(lab.STEP)
      r[q.name + ' stays off the main best list'] =
        lab.state === 'dead' && lab.mem.runs.length === runs && lab.mem.swing === top
    }
    lab.twist = null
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
