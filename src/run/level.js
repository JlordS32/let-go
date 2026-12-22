Object.assign(swing, {
  kind(h) {
    const R = (a, b) => a + this.rand() * (b - a)
    if (--this.toGold <= 0) {
      this.toGold = Math.round(this.twist === 'gold' ? R(2, 5) : R(30, 60))
      return 'gold'
    }
    if (--this.toBoost <= 0) {
      this.toBoost = Math.round(this.twist === 'boost' ? R(2, 3) : R(6, 9))
      return 'boost'
    }
    if (--this.toIce <= 0 && h > 60) {
      this.toIce = Math.round(R(15, 24))
      return 'freeze'
    }
    const u = this.rand()
    const w = worlds[worldAt(h)]
    if (h > 400 && --this.toGift <= 0) {
      this.toGift = Math.round(R(7, 11) * (1 - this.lv('charm') * 0.18))
      const known = [...worlds.slice(1, worldAt(h) + 1).map((q) => q.buff)]
      if (this.rand() < 0.01) return 'comet'
      if (!known.length) return 'plain'
      return this.rand() < 0.55 && w.buff ? w.buff : known[Math.floor(this.rand() * known.length)]
    }
    if (u < (obOf(h).crack || 0)) return 'crumble'
    return 'plain'
  },
  grow() {
    const rnd = (a, b) => a + this.rand() * (b - a)
    while (this.pegs.at(-1).y > this.cam - 300) {
      const l = this.pegs.at(-1),
        h = -l.by / 10,
        leg = this.stretch(h),
        q = leg && STRETCHES[leg.k],
        y =
          l.by -
          rnd(120, 165) -
          Math.min(20, h * 0.005) -
          (q?.gap || 0) -
          (l.way === 'giant' && !q ? 40 : 0) -
          (l.way === 'lift' ? RIDE : 0)
      let nx
      do nx = rnd(q?.lo || 148, q?.hi || 452)
      while (Math.abs(nx - l.bx) < (leg?.k === 'giant' || leg?.k === 'glide' ? 45 : 70))
      const kind = leg ? 'plain' : this.kind(h),
        ob = leg ? {} : obOf(h),
        g = {
          x: nx,
          bx: nx,
          y,
          by: y,
          seen: 0,
          kind,
          n: l.n + 1,
          hold: 0,
          slide: ob.slide && this.rand() < 0.6 ? ob.slide * 46 : 0,
          lift: ob.lift && this.rand() < 0.5 ? 34 : 0,
        }
      if (leg) {
        g.way = leg.k
        g.open = leg.left === q.n
        g.shut = leg.left === 1
        if (leg.k === 'lift') g.ride = RIDE
        if (leg.k === 'glide') g.slide = 105
        leg.left--
      }
      this.pegs.push(g)
      this.furnish(g, l, h, ob)
    }
  },
  furnish(g, l, h, ob) {
    this.plant(g, l, h)
    const R = (a, b) => a + this.rand() * (b - a),
      k = this.pegs.at(-3)
    if ((ob.bump && this.rand() < 0.34) || (ob.planet && this.rand() < 0.3)) {
      const y = l.y + R(-20, 20)
      let at = 0,
        room = 0
      for (const u of [92, 190, 300, 410, 508]) {
        const m = Math.min(...[g, l, k].filter(Boolean).map((q) => Math.hypot(q.bx - u, q.y - y)))
        if (m > room) {
          room = m
          at = u
        }
      }
      const planet = ob.planet && (!ob.bump || this.rand() < 0.5)
      if (room > 150)
        this.things.push({
          x: at,
          y,
          r: planet ? 30 : 25,
          s: planet ? 'planet' : ob.bump,
          k: planet ? 'planet' : 'bump',
          n: g.n,
          hitAt: -9,
        })
    }
    if (ob.drift && g.n % 5 === 0) {
      const v = ob.drift === 'jelly' ? 46 : ob.drift === 'ghost' ? 58 : ob.drift === 'drone' ? 88 : 78
      this.things.push({
        x: R(60, 540),
        y: (g.y + l.y) / 2,
        by: (g.y + l.y) / 2,
        vx: (this.rand() < 0.5 ? -1 : 1) * v,
        r: 17,
        s: ob.drift,
        k: 'drift',
        n: g.n,
        hitAt: -9,
      })
    }
  },
  where(g, t) {
    const go = g !== this.hook
    return [
      g.bx +
        (go && g.slide ? g.slide * Math.sin(t * 0.9 + g.n * 2) : 0) +
        (this.wind / 720) * 26 * Math.sin(t * 3.2 + g.n),
      g.by + (go && g.lift ? g.lift * Math.sin(t * 1.1 + g.n * 2) : 0),
    ]
  },
  field(px, py) {
    let ax = this.wind,
      ay = 0
    for (const q of this.things)
      if (q.k === 'planet') {
        const u = q.x - px,
          v = q.y - py,
          m = Math.hypot(u, v) || 1
        if (m < 210) {
          const a = 560 * (1 - m / 210)
          ax += (u / m) * a
          ay += (v / m) * a
        }
      }
    return [ax, ay]
  },
  arrive(st) {
    this.from = this.turn < 1 ? this.from : this.stage
    this.stage = st
    track('place.arrive', { place: st, score: this.score, secs: Math.round(this.time) })
    this.w = worlds[st]
    this.turn = 0
    this.nextRock = 6.5
    this.nextBolt = 6.5
    this.gust = 5
    this.surge = -3
    this.tide += 100
    this.bolts = []
    this.rocks = []
    this.rest = 2.5
    this.party = 2.4
    this.torn = { y: -this.w.at * 10, t: 0 }
    const first = (mem.far || 0) < st
    this.paid += 10
    this.chests++
    this.chestPop = 1
    this.due = 1.2
    this.ask()
    for (const k of obsOf(this.w.ob)) meet('d:' + k)
    if (first) {
      mem.far = st
      this.prizes.push(...trophies.filter((q) => q.need[1] === st))
    }
    soon()
    const card = first && Object.values(BUILD).find((q) => q.from === st)
    if (card) this.say('New card: ' + card.name, true, '#ffdf3d')
    if (first) this.banner = { ball: trophies[st - 1], t: 0 }
    slow = calm ? 0.75 : 0.45
    shake = calm ? 0 : 16
    this.punch(1.8)
    this.rays = 1
    const p = this.p
    ring(p.x, p.y, 40, '#ffffff')
    for (let i = 0; i < 40; i++)
      burst(rnd(20, 580), -this.w.at * 10, 1, [this.w.sea[0], '#ffffff', '#ffdf3d'][i % 3], 640, 13)
    tone(65, 33, 1.1, 'sine', 0.5)
    tone(98, 98, 1.2, 'triangle', 0.3)
    ;[0, 7, 12, 16, 19, 24, 28].forEach((n, i) => {
      tone(392 * 2 ** (n / 12), 392 * 2 ** (n / 12), 0.8, 'triangle', 0.13, i * 0.08)
      tone(784 * 2 ** (n / 12), 784 * 2 ** (n / 12), 0.5, 'sine', 0.04, i * 0.08 + 0.03)
    })
    whoosh(200, 3800, 1.2, 0.4)
    buzz([40, 30, 40, 30, 40, 30, 140])
  },
  roam(d) {
    const p = this.p,
      ob = this.w.ob
    for (const q of this.things) {
      if (q.k === 'spike') {
        this.stalk(q, d)
        continue
      }
      const m = dist(q, p),
        big = this.on.giant > 0,
        near = m < q.r + (big ? 46 : 20)
      if (q.k === 'drift') {
        q.x += q.vx * d * (this.ice > 0 ? 0.35 : 1)
        if (q.x < 40 || q.x > 560) {
          q.x = clamp(q.x, 40, 560)
          q.vx *= -1
        }
        q.y = q.by + Math.sin(this.time * (q.s === 'bee' ? 3 : 1.6) + q.n) * (q.s === 'bee' ? 20 : 28)
        if (near && this.time - q.hitAt > 1) {
          q.hitAt = this.time
          if (this.comet > 0 || big) {
            q.dead = 1
            this.smash(q)
            continue
          }
          burst(q.x, q.y, 12, '#ffffff', 380, 8)
          q.vx = Math.abs(q.vx) * (q.x < p.x ? -1 : 1)
          this.knock(q.x, !this.hook)
        }
      } else if (near && !this.hook) {
        if (this.comet > 0) {
          if (q.k === 'bump') {
            q.dead = 1
            burst(q.x, q.y, 14, '#ffffff', 500, 9)
          }
        } else if (this.on.giant > 0) {
          q.dead = 1
          this.smash(q)
        } else this.bounceOff(q, p)
      }
    }
    this.things = this.things.filter((q) => !q.dead && (q.by ?? q.y) < this.tide + 80)
    if (ob.bolt) {
      this.nextBolt -= d
      if (this.nextBolt <= 0) {
        this.nextBolt = lerp(4.4, 3, rushOf(this.score)) * rnd(0.9, 1.2)
        this.bolts.push({ x: clamp(p.x + rnd(-150, 150), 50, 550), t: -1.35, s: ob.bolt })
        tone(ob.bolt === 'laser' ? 1400 : 500, ob.bolt === 'laser' ? 1500 : 420, 0.14, 'square', 0.03)
      }
    }
    for (const q of this.bolts) {
      const was = q.t
      q.t += d
      if (was < 0 && q.t >= 0) {
        if (ob.bolt === 'laser') tone(900, 200, 0.3, 'sawtooth', 0.07)
        else {
          whoosh(3000, 120, 0.7, 0.45)
          tone(90, 40, 0.5, 'square', 0.1)
        }
        shake = Math.max(shake, calm ? 0 : 7)
      }
      if (
        q.t >= 0 &&
        q.t < 0.16 &&
        !q.hit &&
        this.comet <= 0 &&
        !(this.on.giant > 0) &&
        Math.abs(p.x - q.x) < 32
      ) {
        q.hit = 1
        this.knock(q.x, true)
      }
    }
    this.bolts = this.bolts.filter((q) => q.t < 0.35)
    for (const k in this.on) if ((this.on[k] -= d) <= 0) delete this.on[k]
    this.turn = Math.min(1, this.turn + d * 0.95)
    this.rest -= d
    this.beatHp *= Math.exp(-5 * d)
    this.pain = Math.max(0, this.pain - d * 1.25)
    this.comboPop *= Math.exp(-7 * d)
    if (this.quest) this.quest.pop *= Math.exp(-6 * d)
    if (this.quest?.done) this.quest.t += d
    if (this.torn && (this.torn.t += d) > 2.5) this.torn = null
    if (this.party > 0) {
      const was = this.party
      this.party -= d
      if (Math.floor(was * 4) !== Math.floor(this.party * 4)) {
        const u = rnd(70, 530),
          v = this.cam + rnd(H * 0.1, H * 0.55),
          c = [this.w.sea[0], '#ffdf3d', '#ff8fc4', '#ffffff'][Math.floor(rnd(0, 4))]
        burst(u, v, 20, c, 460, 9)
        ring(u, v, 10, c)
        tone(rnd(700, 1300), 300, 0.18, 'sine', 0.05)
      }
    }
  },
  bounceOff(q, p) {
    const dx = p.x - q.x,
      dy = p.y - q.y,
      m = Math.hypot(dx, dy) || 1,
      v = Math.max(500, Math.hypot(p.vx, p.vy) * 0.95)
    q.hitAt = this.time
    if (q.s === 'shroom' || q.s === 'cloud') {
      p.vx = (dx / m) * 190
      p.vy = -Math.max(720, v)
    } else {
      p.vx = (dx / m) * v
      p.vy = (dy / m) * v - 190
    }
    p.x = q.x + (dx / m) * (q.r + 21)
    p.y = q.y + (dy / m) * (q.r + 21)
    this.squashV = -12
    this.aim = null
    this.glide = 0
    tone(240, 620, 0.18, 'sine', 0.22)
    tone(480, 900, 0.12, 'triangle', 0.1, 0.04)
    buzz(20)
    ring(q.x, q.y, q.r, '#ffffff')
  },
  smash(q) {
    burst(q.x, q.y, 18, '#ffffff', 620, 11)
    ring(q.x, q.y, 24, '#ffdf3d')
    shake = calm ? 0 : Math.max(shake, 9)
    tone(150, 60, 0.25, 'square', 0.12)
    buzz(25)
  },
})
