Object.assign(swing, {
  grab() {
    if (this.comet > 0) return
    const g = this.near()
    if (!g) return
    if (g.kind === 'gold' && !g.seen) {
      g.seen = 1
      g.hitAt = this.time
      this.light(g)
      this.rays = 1
      this.punch(2.2)
      this.orb(g.x, g.y, 16, '#ffd21f')
      for (let i = 0; i < 4; i++)
        burst(
          g.x + rnd(-30, 30),
          g.y + rnd(-30, 30),
          12,
          ['#ffffff', '#ffd21f', '#ff8a3d', '#fff3a8'][i],
          760,
          12,
        )
      ;[0, 4, 7, 12, 16, 19, 24].forEach((n, i) => {
        tone(523 * 2 ** (n / 12), 523 * 2 ** (n / 12), 0.7, 'triangle', 0.11, i * 0.055)
        tone(1046 * 2 ** (n / 12), 1046 * 2 ** (n / 12), 0.4, 'sine', 0.04, i * 0.055 + 0.02)
      })
      this.ignite('Golden star!')
      return
    }
    if (g.kind === 'freeze' && !g.seen) {
      this.ices++
      this.ice = 5.5
      const safe = hint('ice', 'Frozen, safe to touch')
      if (safe) this.say(safe, true)
      this.frost = 1
      this.punch(0.9)
      slow = calm ? 0.8 : 0.6
      buzz([20, 20, 20, 20, 60])
      for (let i = 0; i < 9; i++)
        tone(
          2637 * 2 ** (-[0, 3, 5, 7, 10, 12, 15, 17, 19][i] / 12),
          2637 * 2 ** (-[0, 3, 5, 7, 10, 12, 15, 17, 19][i] / 12),
          0.5,
          'sine',
          0.055,
          i * 0.045,
        )
      tone(1568, 1568, 0.7, 'sine', 0.1)
      tone(2093, 2093, 0.8, 'sine', 0.07, 0.08)
      whoosh(7000, 2500, 0.6, 0.22)
      for (let i = 0; i < 18; i++) burst(rnd(0, W), this.sea, 1, '#ffffff', 260, 9)
    }
    if (!g.seen && this.on.double > 0) {
      this.paid++
      this.orb(g.x, g.y, 3, '#ffd21f')
    }
    if (!g.seen && GIFTS[g.kind]) {
      g.hitAt = this.time
      if (this.gift(g)) {
        g.seen = 1
        return
      }
    }
    this.squashV = -9
    g.bx = g.x
    g.by = g.y
    g.slide = g.lift = 0
    g.hitAt = this.time
    this.full = 0
    this.scan = 0.03
    this.lastT = -9
    this.punch(0.25)
    tone(210, 330, 0.13, 'sine', 0.16)
    tone(330, 240, 0.16, 'sine', 0.1, 0.09)
    if (g.kind === 'boost') this.dry ??= this.score
    this.hook = g
    this.perch = 0
    g.hold = 0
    this.charge = 0
    this.glide = 0
    const p = this.p,
      rx = p.x - g.x,
      ry = p.y - g.y
    this.sense = rx * p.vy - ry * p.vx >= 0 ? 1 : -1
    const arm = g.way ? STRETCHES[g.way].arm : this.law('arm')
    this.L = clamp(Math.hypot(rx, ry), 84 * arm, (112 + this.lv('rope') * 10) * arm)
    this.hopped = 0
    this.enter(g)
    if (!g.seen) {
      g.seen = 1
      const f = this.light(g)
      this.got++
      flourish(g.x, g.y, 7)
      setOn()?.accent(f)
      this.orb(g.x, g.y, g.kind === 'plain' ? 3 : 7, g.color)
      const pan = (g.x - 300) / 420
      strike(lead(), inKey(f), 0.5, 0, 0.35, pan)
      strike(shine(), inKey(f * 2), 0.09 + this.lvl * 0.02, 0, 0.6, pan)
      if (this.chain > 2) strike(lead(), inKey(f * 1.5), 0.17, onGrid(), 0.5, -pan)
      if (this.chain > 5) strike(lead(), inKey(f / 2), 0.3, 0, 0.3)
    } else tone(196, 190, 0.2, 'triangle', 0.1)
    buzz(12)
  },
  move() {},
  down() {
    this.held = true
    if (!this.hook) this.grab()
    if (!this.hook && this.lv('hop') && !this.hopped && this.comet <= 0 && state === 'play') {
      const p = this.p
      this.hopped = 1
      p.vy = Math.min(p.vy, -this.speed() * 0.7)
      this.squashV = -12
      this.aim = null
      ring(p.x, p.y + 14, 22, '#ffffff')
      burst(p.x, p.y + 14, 10, '#ff7a3c', 320, 8)
      strike(lead(), step5(7), 0.3, 0, 0.3)
      whoosh(500, 2000, 0.2, 0.2)
      buzz(15)
    }
  },
  up() {
    this.held = false
    if (!this.hook || state === 'ready') return
    const p = this.p,
      echo = this.lv('echo') && this.plan && ++this.beats % 5 === 0,
      rated = echo ? 0 : this.rate(),
      wild = this.charge >= 1 && this.hook.kind !== 'boost',
      mark = wild && rated !== 0 ? 1 : rated,
      plan = this.plan,
      hit = mark === 0,
      l = this.launch(p, this.charge, hit ? undefined : [0, 1.09, 1.05, 1][mark < 0 ? 2 : mark]),
      boost = this.charge > 0.35,
      sprung = this.hook.kind === 'boost',
      rushed = !hit && this.hook.hold < HASTE
    this.slop = clamp(this.slop + (rushed ? 2 : [-2, -2, -1, MISS][mark] || 0), 0, 6)
    if (wild && mark && l.vy > -this.speed()) {
      l.vx *= 0.45
      l.vy = -this.speed()
    }
    if (rushed || mark === 3) {
      const k = slack(this.slop)
      l.vx *= k
      l.vy *= k
    }
    if (mark >= 0) {
      if (mark) {
        if (this.run) this.spill = { n: this.run % COMET || COMET, t: 0 }
        if (this.run > 2) {
          this.crash = 1
          this.lost = this.run
          tone(220 + this.run * 6, 55, 0.7, 'sawtooth', 0.09)
          tone(330, 82, 0.6, 'triangle', 0.16)
          buzz([60, 40, 60])
          shake = calm ? 0 : Math.max(shake, 6 + this.lvl * 3)
        }
        this.run = this.nitros = this.lvl = 0
      }
      this.marks[mark]++
      if (!mark) this.pass('perf')
      this.log.push(mark)
      if (hit) this.chain++
      this.judge(mark)
      if (wild && mark) this.hit.big = 'Full swing!'
      if (hit) this.chain--
    }
    if (setOn()) flourish(p.x, p.y, hit ? 10 : 5)
    else burst(p.x, p.y, 6, pickOf('wing').a, 230, 6)
    const fair = !plan?.q.seen
    if (hit && fair) this.paid += 1 + this.lv('rich')
    this.snaps.push({ g: this.hook, x: p.x, y: p.y, t: 0 })
    this.hook.freeAt = this.time
    tone(520, 190, 0.09, 'triangle', 0.1)
    this.last = this.hook
    this.left = this.time
    this.aim = mark >= 0 && mark < 3 && plan ? plan.q : null
    this.aimEnd = this.time + (plan?.T || 0) + 0.12
    this.hook = null
    this.plan = null
    this.lastT = -9
    p.vx = l.vx
    p.vy = l.vy
    if (hit) {
      if (
        plan &&
        Math.abs(plan.t - this.time) <
          0.06 * (this.on.focus > 0 ? 1.7 : 1) * (1 + this.lv('quick') * 0.18) + Math.abs(mem.set.lag) / 1000
      ) {
        p.vx = plan.vx
        p.vy = plan.vy
      } else if (this.on.touch > 0 || echo) {
        const up = this.pegs
          .filter((q) => q !== this.last && !q.seen && q.y < p.y - 60 && q.y > p.y - 420)
          .sort((a, b) => dist(a, p) - dist(b, p))[0]
        if (up) {
          const S = this.speed() * 1.15,
            T = dist(up, p) / S
          p.vx = (up.x - p.x) / T
          p.vy = (up.y - p.y) / T - (this.pull() * T) / 2
          this.aim = up
          this.aimEnd = this.time + T + 0.2
        }
      }
      this.orb(p.x, p.y, 1, '#ffd21f', this.run % COMET)
      this.punch(0.55 + Math.min(6, this.chain) * 0.08)
      this.chain++
      if (fair) this.tide += 34 * (1 - rushOf(this.score) * 0.4) + Math.min(8, this.chain) * 3
      this.bestChain = Math.max(this.bestChain, this.chain)
      this.squashV = 11
      slow = calm ? 1 : 0.8
      buzz(25)
      tone(120, 48, 0.3, 'sine', 0.45)
      {
        const n = Math.min(9, this.run),
          pan = (p.x - 300) / 420
        for (const [k, v] of [
          [0, 0.4],
          [2, 0.3],
          [4, 0.24],
        ])
          strike(lead(), step5(n + k), v, 0, 0.4, pan)
        strike(shine(), step5(n + 5), 0.2, 0, 0.7, pan)
        strike('boom', 1.7, 0.34, 0, 0.1)
        run5(n + 5, 2 + this.lvl, 0.1 + this.lvl * 0.012)
        if (this.lvl > 1) strike('choir', step5(this.lvl > 3 ? 5 : 3), 0.08 + this.lvl * 0.015, 0, 0.6)
      }
      whoosh(500, 2200, 0.32, 0.22)
    } else if (mark === 1) {
      if (fair) this.tide += 14
      this.squashV = 7
      strike(lead(), step5(6), 0.32, 0, 0.35)
      strike(lead(), step5(8), 0.22, onGrid(), 0.45)
      tone(110, 55, 0.2, 'sine', 0.25)
      whoosh(600, 1700, 0.22, 0.14)
      buzz(12)
    } else if (mark === 2) {
      strike(lead(), step5(5), 0.24, 0, 0.3)
      whoosh(700, 1200, 0.14, 0.08)
    } else if (mark === 3) {
      const late = this.hit.off > 0
      this.chain = Math.floor(this.chain / 2)
      strike(lead(), late ? 98 : 131, 0.3, 0, 0.15)
      tone(late ? 230 : 330, late ? 120 : 250, 0.18, 'triangle', 0.07)
      buzz(late ? [30] : [12, 30, 12])
    } else whoosh(700, 1200, 0.14, 0.08)
    if (boost) {
      if (this.charge >= 1 && sprung) {
        this.fulls++
        this.pass('boost')
      }
      this.lines = 1
      this.punch(1.1 + this.charge)
      ;[0, 7, 12, 19].forEach((n, i) =>
        tone(262 * 2 ** (n / 12), 262 * 2 ** (n / 12) * 1.02, 0.4, 'triangle', 0.12, i * 0.04),
      )
      shake = Math.max(shake, calm ? 0 : 10)
      burst(p.x, p.y, 12, '#ff8a3d', 520, 9)
      tone(180, 900, 0.45, 'sawtooth', 0.07)
      tone(90, 40, 0.4, 'sine', 0.5)
      whoosh(300, 4200, 0.6, 0.4)
      buzz([30, 20, 50])
    }
    this.glide = Math.max(this.glide, l.glide)
    this.charge = 0
    if (!this.shot++ && mem.stat.runs > 2 && !twist) this.liftoff(mark)
    if (hit) {
      this.streakUp()
      if (this.lv('fast') && this.comet <= 0) this.streakUp()
      if (this.lv('spark'))
        this.pegs
          .filter((q) => !q.seen && !q.lit && q.y < p.y)
          .sort((a, b) => b.y - a.y)
          .slice(0, 2)
          .forEach((q) => {
            this.light(q)
            ring(q.x, q.y, 24, '#ffdf3d')
            burst(q.x, q.y, 8, '#ffdf3d', 300, 8)
            this.snaps.push({ g: q, x: p.x, y: p.y, t: 0 })
          })
    }
  },
  liftoff(mark) {
    if (mark === 0) {
      this.fly('', LIFT)
      this.say('Lift-off!', true, '#ffdf3d')
    } else if (mark === 1) {
      this.p.vy *= 1.3
      this.glide = Math.max(this.glide, 0.6)
    }
  },
  chase(d) {
    const calmed = this.learning() || this.ice > 0 || this.on.drain > 0 || this.comet > 0
    this.idle = calmed ? 0 : this.rest > 0 ? this.idle : this.idle + d
    this.perch = calmed || !this.hook ? 0 : this.rest > 0 ? this.perch : this.perch + d
    const was = this.hunt,
      late = Math.max(this.perch - GRACE * clamp(this.L / 112, 1, 1.5), this.idle - DRY)
    this.hunt = late > 0 ? Math.min(1, late / 2.2) : Math.max(0, was - d * 4)
    if (this.hunt && !was) {
      this.warn = 1
      whoosh(120, 900, 1.8, 0.34)
      tone(70, 46, 0.9, 'sawtooth', 0.1)
      buzz([25, 40, 25])
    }
    if (this.hunt && Math.random() < this.hunt * 0.35)
      burst(clamp(this.p.x + rnd(-170, 170), 0, W), this.sea, 1, '#ffffff', 420, 10)
  },
  step(d) {
    const p = this.p,
      rush = rushOf(this.score)
    this.time += d
    const st = worldAt(this.score),
      ob = this.w.ob
    if (st > this.stage) this.arrive(st)
    this.roam(d)
    if (this.banner && (this.banner.t += d * 0.55) >= 1) this.banner = null
    if (!ob.wind) this.wind = lerp(this.wind, 0, 1 - Math.exp(-3 * d))
    else {
      this.gust -= d
      if (this.gust <= -lerp(2.2, 3, rush)) {
        this.gust = lerp(3.4, 1.5, rush)
        this.dir = Math.random() < 0.5 ? -1 : 1
      }
      const blow = this.gust < 0 ? this.dir * lerp(160, 460, rush) * ob.wind : 0
      if (blow && !this.wind && !this.blown) {
        this.blown = 1
        whoosh(300, 900, 1.6, 0.12)
      }
      if (!blow) this.blown = 0
      this.wind = lerp(this.wind, blow, 1 - Math.exp(-5 * d))
    }
    if (ob.rock || this.rocks.length) {
      if (ob.rock) this.nextRock -= d
      if (this.nextRock <= 0 && !this.rocks.length && !(ob.wave && this.surge > lerp(7, 4.2, rush) - 2)) {
        this.nextRock = lerp(4.6, 2.8, rush) * rnd(0.9, 1.2)
        const tx = Math.random() < 0.35 ? clamp(p.x + rnd(-120, 120), 50, 550) : rnd(50, 550)
        this.rocks.push({
          x: tx,
          y: this.cam - 60,
          vx: rnd(-50, 50),
          vy: lerp(360, 500, rush),
          wait: 1.1,
          s: ob.rock,
          r: rnd(17, 25),
          spin: rnd(-5, 5),
        })
        tone(880, 700, 0.12, 'square', 0.03)
      }
      for (const q of this.rocks) {
        if (q.wait > 0) {
          q.wait -= d
          q.y = this.cam - 60
          continue
        }
        if (this.comet > 0) {
          q.x += q.vx * d
          q.y += q.vy * d
          continue
        }
        q.x += q.vx * d
        q.y += q.vy * d
        if (!q.hit && dist(q, p) < q.r + (this.on.giant > 0 ? 44 : 17)) {
          q.hit = 1
          if (this.on.giant > 0) {
            this.smash(q)
            continue
          }
          burst(q.x, q.y, 20, '#bfeeff', 480, 11)
          this.knock(q.x, true)
        }
      }
      this.rocks = this.rocks.filter((q) => !q.hit && q.y < this.sea + 60)
    }
    this.ice -= d
    this.comet -= d
    this.dust = this.dust.filter((q) => {
      if (q.t > this.time) return true
      q.g.hold = 0
      q.g.freeAt = this.time
      this.pegs.unshift(q.g)
      return false
    })
    this.squashV += (-this.squash * 420 - this.squashV * 14) * d
    this.squash += this.squashV * d
    if (this.path.length < this.time * 10 && this.path.length < 3000)
      this.path.push([Math.round(p.x), Math.round(p.y)])
    let lift = 0
    if (ob.wave || (this.stage && this.comet <= 0)) {
      this.surge +=
        this.ice > 0 || (this.surge < 1 && this.tide - p.y < 260) || this.leg?.k === 'giant' ? 0 : d
      const every = ob.wave ? lerp(7, 4.2, rush) : lerp(30, 20, clamp(this.score / 20000, 0, 1)),
        w = this.surge - every + 1.5
      if (w > 0 && !this.told) {
        this.told = 1
        this.warn = 1
        whoosh(150, 700, 1.4, 0.3)
        buzz([25, 40, 25])
        const words = hint('wave', 'Big wave!')
        if (words) this.say(words, true, '#8fe6ff')
      }
      if (w > 0.6)
        lift =
          Math.sin(clamp((w - 0.6) / 2.4, 0, 1) * Math.PI) *
          (ob.wave ? lerp(50, 130, rush) : lerp(60, 120, clamp(this.score / 20000, 0, 1)))
      if (w > 3) {
        this.surge = 0
        this.told = 0
      }
    }
    this.sea = this.tide - (this.ice > 0 ? 0 : lift)
    if (this.ice > 0 && p.y > this.sea - 20) {
      p.y = this.sea - 20
      if (p.vy > 0) {
        p.vy = -Math.max(560, p.vy * 0.8)
        this.squashV = -14
        burst(p.x, this.sea, 10, '#ffffff', 320, 7)
        tone(1200, 500, 0.12, 'triangle', 0.14)
        buzz(20)
      }
    }
    this.beat -= d
    if (this.beat <= 0) {
      const n = this.note8++,
        bar = Math.floor(n / 8) % 4,
        root = roots[bar],
        hot = this.comet > 0,
        st = this.stage
      const pace = 30 / lerp(92, 172, hot ? 1 : rush),
        lead = this.hook && this.plan ? this.plan.t - this.time : 0,
        left = Math.max(1, Math.round(lead / pace))
      this.beat = lead > 0.06 ? clamp(lead / left, pace * 0.65, pace * 1.45) : pace
      if (this.plan && !hot) {
        if (Math.abs(lead) < 0.05) tone(1568, 1568, 0.12, 'sine', 0.1)
        else if (lead > 0 && left < 4) tone(1047, 1047, 0.05, 'sine', 0.06)
      }
      if (n % 8 === 0) tune1(root, root, 1.4, 'triangle', 0.07)
      if (st >= 1 || hot) {
        if (n % 4 === 0) tune1(105, 40, 0.18, 'sine', lerp(0.2, 0.45, rush))
        if (n % 2 === 0) tune1((root / 2) * (n % 8 === 6 ? 1.5 : 1), root / 2, 0.16, 'triangle', 0.16)
      }
      if ((st >= 2 || hot) && n % 4 === 2) wind1(2400, 1500, 0.1, 0.12)
      if ((st >= 3 || hot) && n % 2 === 1) wind1(7000, 9000, 0.04, 0.07)
      if (this.chain >= 2 || hot) {
        const f = root * 2 * [1, 1.5, 2, 3][n % 4]
        tune1(f, f, 0.16, 'triangle', 0.05 + Math.min(6, this.chain) * 0.008)
      }
    }
    for (const g of this.pegs) {
      g.by ??= g.y
      const o = this.where(g, this.time)
      g.x = o[0]
      g.y = o[1]
    }
    this.shine = lerp(
      this.shine,
      this.comet > 0 ? 1 : clamp(0.08 + (this.chain / 8) * 0.92, 0, 1),
      1 - Math.exp(-(this.chain ? 3 : 1.6) * d),
    )
    if (this.held && !this.hook) this.grab()
    if (this.comet > 0) {
      let t = null
      for (const q of this.pegs) if (!q.seen && q.y < p.y - 20 && q.y > p.y - 420 && (!t || q.y > t.y)) t = q
      p.vx = lerp(p.vx, t ? clamp((t.x - p.x) * 9, -900, 900) : 0, 1 - Math.exp(-9 * d))
      p.vy = lerp(p.vy, this.big ? -1500 : -1050, 1 - Math.exp(-7 * d))
      const boom = (q, f) => {
        burst(q.x, q.y, 14, '#ffdf3d', 560, 10)
        ring(q.x, q.y, 18, '#ffffff')
        tone(f, f, 0.4, 'triangle', 0.18)
        tone(f * 2, f * 2, 0.3, 'sine', 0.08)
        shake = calm ? 0 : Math.max(shake, 8)
        buzz(15)
      }
      for (const q of this.pegs)
        if (!q.seen && dist(q, p) < 95) {
          q.seen = 1
          q.hitAt = this.time
          boom(q, this.light(q))
        }
      this.rocks = this.rocks.filter((q) => {
        if (q.wait > 0 || dist(q, p) > 65) return true
        boom(q, 1047)
        return false
      })
      if (this.comet < d * 2) {
        if (this.big) {
          shake = calm ? 0 : 20
          for (const q of ['#7fe9ff', '#ffd21f', '#ffffff']) burst(p.x, p.y, 18, q, 800, 11)
          ring(p.x, p.y, 40, '#7fe9ff')
          tone(90, 40, 0.7, 'sine', 0.4)
        }
        this.comet = 0
        this.big = 0
        this.glide = 0.8
        p.vy = -this.speed() * 1.05
        slow = calm ? 0.8 : 0.6
      }
    } else if (this.hook) {
      const g = this.hook
      g.hold += d
      {
        const was = this.charge
        this.charge = this.wound(g, was, g.hold, d)
        if (Math.floor(was * 6) !== Math.floor(this.charge * 6)) {
          tone(300 + this.charge * 500, 330 + this.charge * 560, 0.12, 'triangle', 0.13)
          buzz(6)
        }
        if (this.charge >= 1 && !this.full) {
          this.full = 1
          if (g.kind !== 'boost' && (mem.wound || 0) < 3) {
            mem.wound = (mem.wound || 0) + 1
            this.say('Full swing! Fly higher', true, '#ffdf3d')
            Object.assign(this.words.at(-1), { x: 300, y: g.y - 160 })
          }
          ring(g.x, g.y, 40, '#ffffff')
          this.punch(0.7)
          tone(1318, 1318, 0.6, 'triangle', 0.18)
          tone(1976, 1976, 0.7, 'sine', 0.1, 0.05)
          buzz([15, 15, 40])
        }
      }
      this.orbit(p, g, g.hold, this.charge, d)
      const riding = this.ride(g, d)
      if (this.lv('slow') && this.plan && Math.abs(this.plan.t - this.time) < 0.12)
        slow = Math.min(slow, 0.55)
      if (this.learning() && this.plan && Math.abs(this.plan.t - this.time) < 0.1)
        slow = Math.min(slow, this.lit.length < 3 ? 0.1 : 0.45)
      if (this.plan && this.time >= this.plan.t && !this.plan.rung) this.plan.rung = 1
      if (this.plan && this.time > this.plan.t + 0.16 + Math.max(0, mem.set.lag / 1000)) {
        this.lastT = this.plan.t
        this.gone = this.gate
        this.gate = null
        this.plan = null
        this.scan = 0
      }
      this.scan -= d
      if (!riding && this.scan <= 0 && (!this.plan || this.plan.t - this.time > 0.45)) {
        this.scan = 0.1
        this.plan = this.foresee()
        this.gate = this.plan ? this.trace() : null
      }
      if (g.kind === 'crumble' && g.hold > lerp(1.2, 0.7, rush)) {
        burst(g.x, g.y, 18, looks.crumble, 330, 9)
        tone(200, 70, 0.25, 'square', 0.06)
        whoosh(1800, 300, 0.25, 0.2)
        buzz(40)
        this.pegs = this.pegs.filter((q) => q !== g)
        this.dust.push({ g, t: this.time + 1.8 })
        this.hook = null
        this.plan = null
        this.chain = Math.floor(this.chain / 2)
      }
    } else {
      p.vy += this.pull() * (this.glide > 0 ? 0.35 : 1) * d
      {
        const f = this.field(p.x, p.y)
        p.vx += f[0] * d
        p.vy += f[1] * d
      }
      this.glide -= d
    }
    p.x += p.vx * d
    p.y += p.vy * d
    this.jelly(d)
    if (p.x < 20 || p.x > W - 20) {
      p.x = clamp(p.x, 20, W - 20)
      p.vx *= -0.9
      if ((this.lv('wall') || this.law('wall', 0)) && !this.hook && this.comet <= 0) {
        p.vy = Math.min(p.vy, -this.speed() * 0.78)
        p.vx = clamp(p.vx * 1.1, -420, 420)
        this.squashV = -12
        ring(p.x, p.y, 26, '#7ff5ff')
        burst(p.x, p.y, 10, '#7ff5ff', 380, 9)
        strike(lead(), step5(6), 0.3, 0, 0.3)
        buzz(15)
      }
      this.sense *= -1
      tone(180, 130, 0.06, 'sine', 0.1)
    }
    if (this.hook) this.thrown = false
    else if (this.lv('sweep'))
      for (const q of this.pegs)
        if (!q.lit && dist(q, p) < 115) {
          this.light(q)
          ring(q.x, q.y, 24, '#e3a0ff')
          strike(shine(), inKey(q.tone * 2), 0.14, 0, 0.5)
        }
    if (!this.early && climbed() >= FIRST && mem.stat.runs > 0) {
      this.early++
      this.due = 0.4
    }
    if (this.twist === 'cards' && climbed() >= 400 + this.storm * 400) {
      this.storm++
      this.due = 0.4
    }
    this.halfway()
    this.duel(d)
    this.explain()
    if (p.y < this.top && !this.thrown) this.top = p.y
    this.airT -= d
    if (this.airT <= 0) {
      this.airT = 0.033
      const v = Math.hypot(p.vx, p.vy)
      air(clamp((v - 250) / 1100, 0, 1) * (this.hook ? 0.17 : 0.1), 260 + v * 1.15, (p.x - 300) / 300)
    }
    this.heat = lerp(this.heat, this.lvl, 1 - Math.exp(-4 * d))
    this.crash = Math.max(0, this.crash - d * 1.3)
    this.chestPop = Math.max(0, this.chestPop - d * 0.8)
    this.coin(d)
    this.zoomV += (-this.zoom * 170 - this.zoomV * 17) * d
    this.zoom += this.zoomV * d
    this.lean = lerp(this.lean, calm ? 0 : clamp(p.vx / 900, -1, 1) * 0.013, 1 - Math.exp(-6 * d))
    this.rays = Math.max(0, this.rays - d * 0.75)
    this.lines = Math.max(0, this.lines - d * 1.1)
    this.frost = this.ice > 0 ? Math.min(1, this.ice) : 0
    this.bump *= Math.exp(-7 * d)
    this.pips = this.pips.map((q) => q * Math.exp(-6 * d))
    for (const q of this.snaps) q.t += d * 5
    if (this.hit && (this.hit.t += d * (this.gate ? 2.6 : 1.5)) >= 1) this.hit = null
    this.snaps = this.snaps.filter((q) => q.t < 1)
    for (const q of this.orbs) {
      q.t += d * 2.1
      if (q.t >= 1) {
        if (q.pip >= 0) {
          this.pips[q.pip] = 1
          const f = 784 * 2 ** (scale[q.pip % 5] / 12) * (q.pip > 4 ? 2 : 1)
          tone(f, f, 0.25, 'triangle', 0.12)
          buzz(8)
        } else this.bump = Math.min(1, this.bump + 0.4)
      }
    }
    this.orbs = this.orbs.filter((q) => q.t < 1)
    if (-this.top / 1000 >= this.hundred) {
      this.bump = 1.5
      tone(659, 659, 0.4, 'triangle', 0.1)
      tone(988, 988, 0.5, 'triangle', 0.1, 0.08)
      this.hundred = Math.floor(-this.top / 1000) + 1
    }
    this.score = Math.floor(-this.top / 10)
    if (this.mark > 20 && !this.passed && this.score > this.mark) {
      this.passed = true
      this.rays = 1
      burst(p.x, p.y, 30, '#ffe14d', 520, 10)
      buzz([20, 40, 20])
      ;[0, 2, 4].forEach((n, i) => tone(note(n + 5), note(n + 5), 0.3, 'triangle', 0.16, i * 0.08))
    }
    this.cam = Math.min(
      this.cam,
      lerp(this.cam, p.y - H * 0.5, 1 - Math.exp(-(this.comet > 0 ? 11 : this.glide > 0 ? 8 : 5) * d)),
    )
    this.chase(d)
    this.tide -= (this.ice > 0 ? 0 : 1) * WET(this) * d
    {
      const lim = this.cam + H * lerp(0.93, 0.86, clamp(this.score / 12000, 0, 1))
      if (this.tide > lim)
        this.tide = Math.min(
          lerp(this.tide, lim, 1 - Math.exp(-(this.on.drain > 0 || this.comet > 0 ? 0.5 : 9) * d)),
          this.cam + H + 260,
        )
    }
    const gap = this.sea - p.y
    if (this.ice <= 0 && gap < 46 && !this.close && p.vy > 0) {
      this.close = 1
      slow = calm ? 0.8 : 0.65
      whoosh(2600, 700, 0.4, 0.2)
    }
    if (this.ice <= 0 && gap < 30 && Math.random() < 0.2) burst(p.x, this.sea, 1, '#d9f6ff', 300, 8)
    if (gap > 120 && this.close) {
      this.close = 0
      if (this.lit.length > this.savedAt) {
        this.savedAt = this.lit.length
        this.nears++
        this.paid += 3
        this.orb(p.x, p.y, 3, '#ffd21f')
        this.say('Saved!', true, '#8fe6ff')
      }
      if (!this.hook) {
        p.vy *= 1.12
      }
      burst(p.x, p.y + 20, 16, '#9fe8ff', 420, 10)
      whoosh(600, 3200, 0.35, 0.25)
      tone(262, 523, 0.25, 'triangle', 0.18)
      buzz([15, 30, 30])
    }
    this.grow()
    this.pegs = this.pegs.filter((g, i, l) => g.y < this.tide + 60 || g === this.hook || i === l.length - 1)
    this.steps++
    this.trail.push({ x: p.x, y: p.y, hot: this.glide > 0 || this.charge > 0.3 || this.comet > 0 })
    if (this.trail.length > 38 + Math.min(8, this.chain) * 4) this.trail.shift()
    this.warn = Math.max(0, (this.warn || 0) - d * 0.7)
    for (const k of ['fell', 'spill']) if (this[k] && (this[k].t += d * 1.6) > 1) this[k] = null
    for (const q of this.words) q.t += d * 1.2 * (q.rate || 1)
    this.words = this.words.filter((q) => q.t < 1 && !(q.air && this.hook))
    this.popped = Math.max(0, this.popped - d * 2)
    if (p.y > this.sea && this.on.spring > 0) {
      this.hook = null
      this.plan = null
      this.held = false
      this.charge = 0
      p.y = this.sea - 6
      this.close = 0
      p.vy = -this.speed() * 1.75
      p.vx = (300 - p.x) * 0.6
      this.glide = 0.5
      this.tide += 120
      this.squashV = -16
      ring(p.x, p.y, 34, '#7ff5e4')
      tone(220, 880, 0.3, 'sine', 0.25)
      buzz(25)
    }
    const swept = this.hunt > 0.6
    if (p.y > this.sea + (this.hook ? 10 : 0) && !swept && this.learning()) {
      this.hook = null
      this.plan = null
      this.held = false
      this.charge = 0
      p.y = this.sea - 6
      p.vy = -this.speed() * 1.5
      p.vx = (300 - p.x) * 0.7
      this.glide = 0.5
      this.tide += 60
      this.squashV = -14
      this.thrown = true
      burst(p.x, this.sea, 16, '#ffffff', 420, 8)
      tone(260, 620, 0.24, 'sine', 0.2)
      buzz(15)
    }
    if (
      p.y > this.sea + (this.hook ? 10 : 0) &&
      !swept &&
      (this.safe > 1 || (this.lv('surf') && this.surfed !== this.stage))
    ) {
      if (this.lv('surf') && this.surfed !== this.stage) this.surfed = this.stage
      else {
        this.safe--
        track('heart.lost', { left: this.safe, score: this.score })
      }
      this.beatHp = 1
      this.popped = 1
      this.hook = null
      this.plan = null
      this.held = false
      this.charge = 0
      p.y = this.sea - 6
      this.thrown = true
      this.rest = Math.max(this.rest, 2.2)
      p.vy = -this.speed() * 1.95
      p.vx = (300 - p.x) * 0.7
      this.glide = 0.7
      this.tide += 260
      this.rescue()
      slow = calm ? 0.7 : 0.45
      this.hurt(1)
      {
        const n = this.safe
        if (mem.stat.runs < 2) this.say(n > 1 ? n + ' hearts left' : 'Last heart', true, '#ffffff')
        this.show(
          (t) => {
            for (let i = 0; i < 3; i++) {
              x.save()
              x.translate((i - 1) * 46, 0)
              if (i < n) {
                heart('#ffffff', 21)
                heart('#ff4f7d', 16)
              } else if (i === n)
                for (const e of [-1, 1]) {
                  x.save()
                  x.translate(e * t * 46, t * t * 90)
                  x.rotate(e * t * 1.3)
                  x.beginPath()
                  x.rect(e < 0 ? -40 : 0, -40, 40, 80)
                  x.clip()
                  heart('#ffffff', 21)
                  heart('#ff4f7d', 16)
                  x.restore()
                }
              else heart('#1c206070', 18)
              x.restore()
            }
          },
          0.75,
          true,
        )
      }
      burst(p.x, this.sea, 24, '#ffffff', 520, 9)
    }
    if (p.y > this.sea + (this.hook ? 10 : 0)) {
      if (swept) {
        this.safe = 0
        this.popped = 1
      }
      this.drowned = swept
      this.cause = swept ? 'The wave caught you' : 'Out of hearts'
      burst(p.x, this.sea, 26, '#9fe8ff', 520, 11)
      whoosh(1600, 200, 0.6, 0.4)
      die()
    }
  },
})
