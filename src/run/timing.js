Object.assign(swing, {
  band(g, hot, after, pop = 1) {
    const P = g.pts
    if (P.length < 3) return
    const k = this.tight(),
      at = (t) => P.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a)),
      bar = (w, c, dy = 0) => {
        x.strokeStyle = c
        x.lineWidth = w
        x.lineCap = x.lineJoin = 'round'
        x.beginPath()
        for (const [t, px, py] of P) if (Math.abs(t) <= k * 0.8) x.lineTo(px, py + dy)
        x.stroke()
      }
    for (const e of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const t = e * (k + 0.03 + i * 0.026)
        if (Math.abs(t) > 0.166) break
        const q = at(t),
          z = 6.4 - i * 1.1
        disc(q[1], q[2] + 1.5, z, 'rgba(28,32,96,.18)')
        disc(q[1], q[2], z, after ? (e < 0 ? EARLY : LATE) : '#ffffff')
      }
    const w = (hot ? 30 : 25) * pop,
      m = at(0)
    bar(w + 9, 'rgba(28,32,96,.18)', 4)
    bar(w + 9, '#ffffff')
    bar(w, '#eeb30f', 1.5)
    bar(w - 3, hot ? '#fff3a0' : '#ffdf3d', -1)
    x.save()
    x.translate(m[1], m[2])
    x.scale(pop * (hot ? 1.25 : 1), pop * (hot ? 1.25 : 1))
    paper(x, 8.5, 'plain', false, hot ? '#ffb400' : '#ffffff', false)
    x.restore()
  },
  judge(mark) {
    const now = this.time - mem.set.lag / 1000,
      a = this.plan ? this.plan.t - now : 9,
      b = now - this.lastT,
      past = Math.abs(b) < Math.abs(a),
      off = past ? b : -a,
      g = (past ? this.gone : this.gate) || null,
      p = this.p
    const hx = g?.gx ?? this.hook.x,
      hy = g?.gy ?? this.hook.y,
      m = Math.hypot(p.x - hx, p.y - hy) || 1,
      side = off < 0 ? 'early' : 'late'
    this.hit = {
      g,
      mark,
      off,
      x: p.x,
      y: p.y,
      ux: (p.x - hx) / m,
      uy: (p.y - hy) / m,
      vx: p.vx,
      vy: p.vy,
      t: 0,
      color: mark === 0 ? '#ffdf3d' : off < 0 ? EARLY : LATE,
      big: mark === 0 ? 'Perfect' : mark === 1 ? 'Great' : off < 0 ? 'Early' : 'Late',
    }
  },
  verdict() {
    const h = this.hit
    if (!h || state !== 'play') return
    const t = h.t,
      fade = clamp((1 - t) * 2.6, 0, 1),
      pop = Math.min(1, t * 9),
      k = pop + 0.35 * Math.sin(pop * Math.PI),
      out = 1 - (1 - clamp(t * 1.5, 0, 1)) ** 3
    if (h.mark < 2) {
      const n = h.mark ? 6 : 10,
        far = h.mark ? 56 : 112
      x.globalAlpha = clamp((0.75 - t) * 3, 0, 1)
      for (let i = 0; i < n; i++) {
        const a = (i * TAU) / n + 0.2,
          l = far * (i % 2 ? 0.7 : 1) * out
        x.save()
        x.translate(h.x + Math.cos(a) * l, h.y + Math.sin(a) * l)
        x.rotate(a + t * 4)
        if (h.mark || i % 2) disc(0, 0, (h.mark ? 6 : 7) * (1 - out * 0.4), h.mark ? h.color : '#ffffff')
        else {
          const z = 1.25 - out * 0.5
          x.scale(z, z)
          paper(x, 13, 'plain', true, looks.plain, false)
        }
        x.restore()
      }
    }
    x.globalAlpha = clamp((0.7 - t) * 4, 0, 1)
    if (h.g && !this.gate) this.band(h.g, false, true)
    x.globalAlpha = fade
    disc(h.x, h.y + 3, 17 * k, 'rgba(28,32,96,.2)')
    disc(h.x, h.y, 17 * k, '#ffffff')
    disc(h.x, h.y, 11 * k, h.color)
    const size = (h.mark === 0 ? 40 : 33) * k,
      half = ((x.font = face(size, 700)), x.measureText(h.big).width / 2 + size * 0.55),
      tx = clamp(h.x + h.ux * (62 + half * 0.6), half + 8, W - half - 8),
      wall = h.x + h.ux * (62 + half * 0.6) !== tx,
      ty = clamp(h.y + (wall ? 74 : h.uy * 84), this.cam + 170, this.cam + H - 120),
      tall = size * 0.78
    x.save()
    x.translate(tx, ty)
    x.rotate(-0.05)
    for (const [dy, c] of [
      [5, 'rgba(28,32,96,.25)'],
      [0, h.mark === 1 ? '#ffffff' : h.color],
    ]) {
      x.fillStyle = c
      x.beginPath()
      x.roundRect(-half, dy - tall, half * 2, tall * 2, tall)
      x.fill()
    }
    say(x, h.big, 0, size * 0.05, size, INK)
    x.restore()
    x.globalAlpha = 1
  },
  rate() {
    if (this.on.touch > 0) return 0
    const lag = mem.set.lag / 1000,
      now = this.time - lag,
      a = this.plan ? this.plan.t - now : 9,
      b = now - this.lastT,
      e = Math.min(Math.abs(a), Math.abs(b)),
      tight = this.tight()
    if (!this.plan && b > 0.4) return -1
    if (e < 0.2)
      mem.stat.off = lerp(mem.stat.off, (Math.abs(a) < Math.abs(b) ? -a : b) * 1000 + mem.set.lag, 0.12)
    return e <= tight ? 0 : e <= Math.max(0.1, tight + 0.02) ? 1 : e <= 0.16 ? 2 : 3
  },
  ignite(why) {
    this.blazes++
    this.rays = 1
    this.fly(why, 2.8)
    buzz([40, 30, 40, 30, 120])
    ;[0, 4, 7, 12, 16].forEach((n, i) =>
      tone(262 * 2 ** (n / 12), 262 * 2 ** (n / 12), 0.6, 'triangle', 0.13, i * 0.06),
    )
  },
  streakUp() {
    this.run++
    {
      const l = [3, 6, 10, 15].filter((n) => this.run >= n).length
      if (l > this.lvl) {
        this.lvl = l
        const p = this.p,
          c = HEAT[l]
        ring(p.x, p.y, 40, c)
        ring(p.x, p.y, 70, '#ffffff')
        burst(p.x, p.y, 14 + l * 6, c, 560 + l * 90, 10)
        this.punch(0.8 + l * 0.25)
        ;[0, 7, 12].forEach((n, i) =>
          tone(392 * 2 ** ((n + l * 2) / 12), 392 * 2 ** ((n + l * 2) / 12), 0.4, 'triangle', 0.12, i * 0.05),
        )
        whoosh(400, 2600 + l * 700, 0.4, 0.22)
      }
    }
    this.runTop = Math.max(this.runTop, this.run)
    this.pass('row', this.run)
    if (this.run % COMET) return
    this.nitros++
    this.blazes++
    meet(this.nitros % TRIO ? 'b:nitro' : 'b:comet')
    if (this.nitros % TRIO) {
      this.fly('Nitro!', 1.2)
    } else this.soar()
  },
})
