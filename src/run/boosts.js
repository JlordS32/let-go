Object.assign(swing, {
  gift(g) {
    const k = g.kind,
      q = GIFTS[k]
    if (!q) return false
    this.show(() => {
      x.scale(1.7, 1.7)
      disc(0, 0, 21, '#ffffff')
      disc(0, 0, 18, q.color)
      x.scale(0.8, 0.8)
      x.strokeStyle = x.fillStyle = '#ffffff'
      x.lineCap = x.lineJoin = 'round'
      q.icon()
    })
    this.punch(0.8)
    this.rays = Math.max(this.rays, 0.45)
    buzz([15, 25, 40])
    ;[0, 4, 7, 11, 14].forEach((n, i) =>
      tone(523 * 2 ** (n / 12), 523 * 2 ** (n / 12), 0.35, 'triangle', 0.1, i * 0.045),
    )
    burst(g.x, g.y, 16, q.color, 480, 10)
    ring(g.x, g.y, 30, q.color)
    if (q.t) this.on[k] = q.t
    if (k === 'shield') this.heal()
    this.pass('gift')
    if (k === 'jackpot') {
      const n = 5 + Math.floor(this.rand() ** 2 * 26)
      this.paid += n
      this.say('+' + n, true, '#ffdf3d')
      this.orb(g.x, g.y, Math.min(18, n), '#ffd21f')
    }
    if (k === 'wish') {
      this.light(g)
      this.hook = null
      for (let i = 0; i < 3; i++) {
        this.pips[this.run % COMET] = 1
        this.streakUp()
      }
      if (this.comet > 0) return true
    }
    if (k === 'treasure') {
      this.paid += 10
      this.orb(g.x, g.y, 10, '#ffd21f')
    }
    if (k === 'drain') {
      this.tide += 520
      whoosh(1800, 160, 0.9, 0.3)
    }
    if (k === 'comet') {
      this.light(g)
      this.soar()
      return true
    }
    if (k === 'rocket') {
      this.light(g)
      this.fly('', 1.3)
      return true
    }
    if (k === 'portal') {
      this.light(g)
      const p = this.p
      p.y -= 560
      p.vy = -this.speed() * 1.1
      p.vx = (300 - p.x) * 0.8
      this.trail = []
      this.hook = null
      this.plan = null
      this.charge = 0
      this.glide = 0.6
      this.held = false
      ring(p.x, p.y, 40, '#ffffff')
      burst(p.x, p.y, 26, '#c9a0ff', 560, 10)
      whoosh(300, 5000, 0.5, 0.4)
      tone(200, 1400, 0.4, 'sine', 0.2)
      return true
    }
    return false
  },
  fly(why, t, big) {
    this.cine = { t: 0, wind: calm ? 0.12 : big ? 0.85 : 0.24, big: big ? 1 : 0, boom: 0 }
    this.hook = null
    this.plan = null
    this.comet = t * (1 + this.lv('burn') * 0.15)
    this.big = big ? 1 : 0
    this.charge = 0
    this.glide = 0
    const w = this.cine.wind
    whoosh(120, big ? 4200 : 2600, w, 0.3)
    tone(big ? 70 : 140, big ? 560 : 420, w, 'sawtooth', 0.06)
    if (big)
      for (let i = 0; i < 10; i++)
        tone(
          262 * 2 ** ((i * 2) / 12),
          262 * 2 ** ((i * 2) / 12),
          0.16,
          'triangle',
          0.05 + i * 0.008,
          w * (1 - 0.86 ** i) * 1.25,
        )
  },
  blast() {
    const c = this.cine,
      p = this.p,
      big = c.big
    c.boom = 1
    slow = 1
    shake = calm ? 0 : big ? 34 : 18
    this.lines = big ? 1.6 : 1.2
    if (big) this.rays = 1
    for (const q of big ? ['#7fe9ff', '#ffffff', '#ffd21f', '#ff8fe0'] : ['#ffd21f', '#ffffff'])
      burst(p.x, p.y, big ? 26 : 20, q, big ? 1150 : 760, big ? 14 : 12)
    flourish(p.x, p.y, big ? 34 : 20)
    whoosh(5200, 150, big ? 1.8 : 0.9, 0.5)
    tone(big ? 58 : 70, 28, big ? 1.5 : 0.8, 'sine', 0.6)
    tone(big ? 120 : 160, 40, 0.3, 'square', 0.12)
    buzz(big ? [120, 30, 60, 30, 200] : [60, 20, 60])
    const f = big ? [0, 7, 12, 16, 19, 24, 28, 31] : [0, 7, 12, 16]
    f.forEach((n, i) =>
      tone(262 * 2 ** (n / 12), 262 * 2 ** (n / 12), big ? 1.4 : 0.6, 'triangle', 0.11, i * 0.035),
    )
  },
  soar() {
    this.rays = 1
    this.paid += 10
    this.fly('', 5, true)
  },
  coin(d) {
    const p = this.p,
      l = this.loot
    if (!l) {
      if (
        this.score > 150 &&
        this.ice <= 0 &&
        this.comet <= 0 &&
        this.sea < this.cam + H - 20 &&
        (this.nextLoot -= d * (1 + this.lv('gold'))) <= 0
      ) {
        this.loot = { x: p.x < 300 ? rnd(330, 500) : rnd(100, 270), t: 0, y: this.sea + 40 }
        tone(1319, 1319, 0.2, 'sine', 0.08)
        tone(1760, 1760, 0.35, 'sine', 0.08, 0.1)
      }
      return
    }
    l.t += d
    const up = clamp(l.t * 2, 0, 1) * clamp((9 - l.t) * 2, 0, 1)
    l.y = this.sea + 40 - (125 + 8 * Math.sin(l.t * 3)) * up
    if (dist(l, p) < (this.on.magnet > 0 ? 150 : 62) && up > 0.4) {
      const n = 10 + this.stage * 2
      this.paid += n
      this.loots++
      meet('b:loot')
      this.loot = null
      this.nextLoot = rnd(16, 28)
      this.rays = Math.max(this.rays, 0.7)
      this.orb(l.x, l.y, 14, '#ffd21f')
      for (const c of ['#ffd21f', '#ffffff', '#ff9a3d']) burst(l.x, l.y, 14, c, 720, 11)
      ring(l.x, l.y, 34, '#ffd21f')
      slow = calm ? 0.8 : 0.6
      this.punch(1.3)
      buzz([20, 20, 60])
      ;[0, 4, 7, 12, 16].forEach((n, i) =>
        tone(784 * 2 ** (n / 12), 784 * 2 ** (n / 12), 0.4, 'triangle', 0.12, i * 0.045),
      )
      whoosh(500, 3400, 0.4, 0.25)
      if (!this.hook) {
        p.vy = Math.min(p.vy, -this.speed() * 0.8)
        this.squashV = -10
      }
      return
    }
    if (l.t > 9 || l.y < this.cam - 200 || l.y > this.cam + H + 120) {
      this.loot = null
      this.nextLoot = rnd(10, 18)
    }
  },
  fx(front) {
    const c = this.cine
    if (!c) return
    const p = this.p,
      big = c.big,
      u = clamp(c.t / c.wind, 0, 1),
      a = c.t - c.wind,
      live = this.comet > 0,
      ease = u * u * (3 - 2 * u),
      hues = big ? ['#7fe9ff', '#ffffff', '#ffd21f', '#ff8fe0'] : ['#ffd21f', '#ffffff', '#ff9a3d']
    if (live) c.out = c.t
    const fade = live ? 1 : clamp(1 - (c.t - c.out) * 2.2, 0, 1)
    x.save()
    if (!front) {
      x.fillStyle = 'rgba(8,5,38,' + (a < 0 ? ease * (big ? 0.84 : 0.5) : fade * (big ? 0.6 : 0.28)) + ')'
      x.fillRect(-300, this.cam - 300, W + 600, H + 600)
      x.translate(p.x, p.y)
      const g = a < 0 ? ease * 0.5 : fade
      x.save()
      x.globalCompositeOperation = 'lighter'
      x.rotate(clock * (big ? 0.9 : 0.6))
      for (let i = 0; i < 14; i++) {
        x.rotate(TAU / 14)
        x.globalAlpha = g * (big ? 0.34 : 0.16)
        x.fillStyle = big ? ['#2a6cff', '#c23cff', '#ff9a2a', '#12b7c9'][i % 4] : '#ff9a1f'
        x.beginPath()
        x.moveTo(0, 0)
        x.lineTo(1500, i % 2 ? -90 : -190)
        x.lineTo(1500, i % 2 ? 90 : 190)
        x.fill()
      }
      x.restore()
      if (a > 0) {
        x.lineCap = 'round'
        const n = big ? 44 : 18
        for (let i = 0; i < n; i++) {
          const v = (clock * (big ? 1.9 : 1.6) + i * 0.618) % 1,
            r = 70 + v * v * 1000,
            l = (big ? 210 : 130) * v,
            t = i * 2.4
          x.globalAlpha = fade * Math.min(1, v * 3) * (big ? 0.9 : 0.6)
          x.strokeStyle = hues[i % hues.length]
          x.lineWidth = 2 + v * 7
          x.beginPath()
          x.moveTo(Math.cos(t) * r, Math.sin(t) * r)
          x.lineTo(Math.cos(t) * (r + l), Math.sin(t) * (r + l))
          x.stroke()
        }
      }
    } else {
      x.translate(p.x, p.y)
      if (a < 0) {
        const n = big ? 34 : 16
        for (let i = 0; i < n; i++) {
          const k = clamp(u * 1.5 - (i / n) * 0.5, 0, 1),
            e = k * k,
            r = (big ? 430 : 270) * (1 - e),
            t = i * 2.4 + e * (big ? 7 : 4)
          if (k <= 0 || k >= 1) continue
          x.globalAlpha = Math.min(1, k * 4)
          x.save()
          x.translate(Math.cos(t) * r, Math.sin(t) * r)
          x.rotate(t * 2)
          x.scale(0.36 + 0.2 * (i % 3), 0.36 + 0.2 * (i % 3))
          starPath(x, 27)
          x.fillStyle = hues[i % hues.length]
          x.fill()
          x.restore()
        }
        for (let j = 0; j < (big ? 3 : 1); j++) {
          const k = big ? u * 3 - j : u
          if (k < 0 || k > 1) continue
          x.globalAlpha = k
          x.strokeStyle = hues[j % hues.length]
          x.lineWidth = 3 + k * 8
          x.beginPath()
          x.arc(0, 0, (big ? 380 : 240) * (1 - k) + 30, 0, TAU)
          x.stroke()
        }
      } else {
        for (let j = 0; j < (big ? 5 : 2); j++) {
          const w = a * (big ? 1.5 : 2) - j * 0.17
          if (w <= 0 || w >= 1) continue
          x.globalAlpha = 1 - w
          x.strokeStyle = hues[j % hues.length]
          x.lineWidth = (big ? 56 : 34) * (1 - w) + 2
          x.beginPath()
          x.arc(0, 0, 30 + (1 - (1 - w) ** 2) * (big ? 1100 : 700), 0, TAU)
          x.stroke()
        }
        const f = 1 - a / (big ? 0.6 : 0.35)
        if (f > 0) {
          x.globalAlpha = f
          x.fillStyle = '#ffffff'
          x.rotate(a * 3)
          for (let i = 0; i < 8; i++) {
            x.rotate(TAU / 8)
            poly('#ffffff', -16 * f, 0, 16 * f, 0, 0, (i % 2 ? 200 : 380) * (big ? 1.5 : 1) * (1.2 - f * 0.4))
          }
        }
      }
    }
    x.restore()
    x.globalAlpha = 1
  },
})
