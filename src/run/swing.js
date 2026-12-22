const swing = {
  id: 'swing',
  name: 'Let Go',
  how: ['Hold to grab a star.', 'Let go on the gold.'],
  bg: '#3353f0',
  ink: INK,
  init() {
    this.p = { x: 190, y: 0, vx: 0, vy: -480 }
    this.pegs = [{ x: 300, bx: 300, y: 0, by: 0, seen: 1, kind: 'plain', n: 0, hold: 0 }]
    this.top = 0
    this.begin = this.first = 0
    this.leg = this.lastLeg = null
    this.toLeg = 6
    this.toSpike = 3
    this.planted = 0
    this.twist = null
    this.storm = 0
    this.hopped = this.early = this.beats = 0
    this.surfed = -1
    this.cam = -H * 0.5
    this.tide = H * 0.4 + 240
    this.mark = best()
    this.old = mem.ghost || []
    this.blazes = 0
    this.safe = 3
    this.thrown = false
    this.second = null
    this.popped = 0
    this.steps = 0
    this.combo = 0
    this.slop = 0
    this.idle = this.perch = 0
    this.hunt = 0
    this.comboTop = 0
    this.runTop = 0
    this.comboPop = 0
    this.fell = this.spill = null
    this.warn = 0
    this.rest = 0
    this.party = 0
    this.beatHp = 0
    this.pain = 0
    this.torn = null
    this.cause = ''
    this.drowned = false
    this.loser = null
    this.savedAt = 0
    this.wins = []
    this.shot = 0
    this.w = worlds[0]
    this.from = 0
    this.turn = 1
    this.on = {}
    this.things = []
    this.bolts = []
    this.nextBolt = 2
    this.run = 0
    this.nitros = 0
    this.heat = 0
    this.lvl = 0
    this.crash = 0
    this.loot = null
    this.loots = 0
    this.nextLoot = rnd(9, 14)
    this.chests = 0
    this.boxes = []
    this.chestPop = 0
    this.build = {}
    this.due = 0
    this.half = -1
    this.hand = []
    this.big = 0
    this.prizes = []
    this.toGift = 5
    this.dust = []
    this.paid = this.fulls = this.ices = this.nears = 0
    this.dry = null
    if (!mem.set.ghost) this.old = []
    this.path = []
    this.rand = Math.random
    this.comet = 0
    this.ice = 0
    this.snaps = []
    this.orbs = []
    this.rays = 0
    this.lines = 0
    this.frost = 0
    this.zoom = 0
    this.zoomV = 0
    this.lean = 0
    this.bump = 0
    this.pips = Array(COMET).fill(0)
    this.full = 0
    this.hundred = 1
    this.airT = 0
    this.lit = []
    this.shine = 0.08
    this.squash = 0
    this.squashV = 0
    this.note8 = 0
    this.toGold = Math.round(9 + this.rand() * 9)
    this.toIce = 11
    this.passed = false
    this.time = 0
    this.score = 0
    this.held = true
    this.got = 0
    this.hook = this.pegs[0]
    this.L = 110
    this.sense = 1
    this.trail = []
    this.chain = 0
    this.charge = 0
    this.glide = 0
    this.plan = null
    this.aim = null
    this.aimEnd = 0
    this.lastT = -9
    this.scan = 0
    this.marks = [0, 0, 0, 0]
    this.log = []
    this.gate = null
    this.gone = null
    this.hit = null
    this.words = []
    this.close = 0
    this.bestChain = 0
    this.toBoost = 4
    this.last = null
    this.left = -9
    this.stage = 0
    this.rocks = []
    this.nextRock = 1
    this.wind = 0
    this.gust = 0
    this.dir = 1
    this.sea = this.tide
    this.surge = 0
    this.beat = 0
    this.banner = null
    this.ask()
    this.grow()
  },
  lv(k) {
    return this.build[k] || 0
  },
  light(g) {
    if (!g.lit) {
      g.lit = 1
      this.tide += this.hunt * 90
      this.idle = 0
      if (g.kind !== 'plain' && g.kind !== 'crumble') meet('b:' + g.kind)
      this.combo++
      this.comboTop = Math.max(this.comboTop, this.combo)
      this.comboPop = 1
      this.pass('clean')
      if (this.lv('snow') && this.combo % 20 === 0 && this.comet <= 0) this.fly('', 1.2)
      if (this.combo % 25 === 0) {
        const n = this.combo / 5
        this.paid += n
        this.orb(g.x, g.y, Math.min(12, n), '#ffd21f')
        ;[0, 5, 9, 12].forEach((n, i) =>
          tone(698 * 2 ** (n / 12), 698 * 2 ** (n / 12), 0.3, 'triangle', 0.1, i * 0.05),
        )
      }
      const n = tune[this.lit.length % tune.length]
      g.tone = n
      g.color = warm(n, g.kind)
      this.lit.push({ x: g.x, y: g.y, f: n, c: g.color, k: g.kind })
    }
    return g.tone
  },
  near() {
    const a = this.aim
    if (a && this.time < this.aimEnd) return dist(a, this.p) < 165 ? a : null
    const reach =
      (this.on.magnet > 0 ? 400 : 250 - Math.max(0, this.slop - EASE) * GRIP) + this.lv('hands') * 60
    let b = null,
      m = 1200
    for (const g of this.pegs) {
      if (!awake(g, this.time)) continue
      const e = dist(g, this.p),
        k = e * (g === this.last && this.time - this.left < 0.6 ? 3 : g.seen ? 1.5 : 1)
      if (e < reach && k < m) {
        m = k
        b = g
      }
    }
    return b
  },
  orb(px, py, n, color, pip = -1) {
    for (let i = 0; i < n; i++)
      this.orbs.push({
        x: px + rnd(-14, 14),
        y: py - this.cam + rnd(-14, 14),
        bx: rnd(-130, 130),
        by: rnd(20, 120),
        t: -i * 0.05,
        color,
        pip,
        tx: pip < 0 ? 70 + rnd(-20, 20) : pipX(pip),
        ty: pip < 0 ? 56 : PIPY,
      })
  },
  punch(v) {
    if (!calm) this.zoomV += v
  },
  show(draw, rate = 1, ride) {
    this.words = this.words.filter((q) => !q.draw)
    this.words.push({ x: clamp(this.p.x, 110, 490), y: this.p.y - 76, draw, rate, ride, t: 0 })
  },
  crate(least) {
    this.chests++
    this.boxes.push(rollBox(least))
    this.chestPop = 1
  },
  say(s, big, color = '#ffffff') {
    const up = this.words.filter((q) => q.t < 0.2).length * 36
    this.words.push({ x: clamp(this.p.x, 110, 490), y: this.p.y - 46 - up, s, t: 0, big, color })
  },
}
