Object.assign(swing, {
  law(k, plain = 1) {
    return this.w?.law?.[k] ?? plain
  },
  pull() {
    return (
      560 *
      (this.speed() / 510) ** 2 *
      (this.on.feather > 0 ? 0.6 : 1) *
      (this.twist === 'moon' ? 0.6 : 1) *
      (1 - this.lv('light') * 0.12) *
      this.law('pull')
    )
  },
  speed() {
    return (
      Math.min(820, 500 + this.score * 0.014) *
      (this.on.turbo > 0 ? 1.22 : 1) *
      (1 + this.lv('fast') * 0.16) *
      this.law('speed')
    )
  },
  launch(
    p = this.p,
    charge = this.charge,
    lift = (1.12 + Math.min(8, this.chain) * 0.012) / (1 + this.lv('quick') * 0.14 * (1 - charge)),
  ) {
    return { vx: p.vx * lift, vy: p.vy * lift, glide: charge * 0.9 }
  },
  wound(g, charge, hold, d) {
    if (g.kind === 'boost') return Math.min(1, charge + d / 1.05)
    const k = (1 + this.lv('quick') * 0.2) * this.law('wind')
    return hold > 0.65 / k && !(g.ride > 0) ? Math.min(1, charge + (d * k) / 1.6) : charge
  },
  orbit(p, g, hold, charge, d) {
    const S =
        this.speed() *
        (1 + this.lv('quick') * 0.2 * (1 - charge)) *
        (1 + charge * 0.75 + Math.min(8, this.chain) * 0.015 + this.lv('rope') * 0.02) *
        (1 + 0.15 * clamp((p.y - g.y) / 90, -1, 1)),
      rx = p.x - g.x,
      ry = p.y - g.y,
      m = Math.hypot(rx, ry) || 1,
      ux = rx / m,
      uy = ry / m,
      k = 1 - Math.exp(-16 * d),
      pull = clamp((this.L + 30 * Math.exp(-5.5 * hold) * Math.cos(15 * hold) - m) * 11, -S, S),
      inward = (S * S) / m
    p.vx = lerp(p.vx, -uy * this.sense * S + ux * pull, k) - ux * inward * d
    p.vy = lerp(p.vy, ux * this.sense * S + uy * pull, k) - uy * inward * d
  },
  aimed(p, charge, up, near, t0 = 0, foes = []) {
    const l = this.launch(p, charge)
    if (l.vy > -120) return null
    let px = p.x,
      py = p.y,
      vy = l.vy,
      vx = l.vx,
      g = l.glide,
      G0 = this.pull(),
      q = null,
      miss = near,
      at = null
    for (let i = 0; i < 48; i++) {
      vy += G0 * (g > 0 ? 0.35 : 1) * 0.02
      g -= 0.02
      {
        const f = this.field(px, py)
        vx += f[0] * 0.02
        vy += f[1] * 0.02
      }
      px += vx * 0.02
      py += vy * 0.02
      const tt = this.time + t0 + i * 0.02
      if (px < 20 || px > W - 20) break
      if (foes.length && this.blocked(foes, px, py, t0 + i * 0.02)) return null
      if (q) {
        const o = this.where(q, tt),
          e = Math.hypot(o[0] - px, o[1] - py)
        if (e >= miss) break
        miss = e
        at = [px, py, i]
        continue
      }
      for (const o of up) {
        if (charge > 0.2 && o.y > this.p.y - 330 * charge) continue
        if (Math.abs(o.y - py) > near + 40) continue
        const z = this.where(o, tt),
          e = Math.hypot(z[0] - px, z[1] - py)
        if (e < miss) {
          q = o
          miss = e
          at = [px, py, i]
        }
      }
    }
    if (!q) return null
    const T = (at[2] + 1) * 0.02,
      o = this.where(q, this.time + t0 + T)
    return { q, miss, T, vx: l.vx + (o[0] - at[0]) / T, vy: l.vy + (o[1] - at[1]) / T }
  },
  foresee(near = 90, again = false) {
    const g = this.hook,
      p = { ...this.p },
      up = this.pegs.filter((q) => q !== g && (again || !q.seen) && q.y < g.y - 50 && q.y > g.y - 1150),
      foes = this.lurking(),
      d = 1 / 60,
      out = []
    let c = this.charge,
      h = g.hold,
      run = null
    for (let t = 0; t < 2; t += d) {
      const a = this.aimed(p, c, up, near, t, foes)
      if (run && (!a || a.q !== run.q)) {
        if (run.t > 0.28 / (1 + this.lv('quick') * 0.25)) out.push(run)
        run = null
        if (out.length > 1) break
      }
      if (a && (!run || a.miss < run.miss)) run = { ...a, t }
      c = this.wound(g, c, h, d)
      h += d
      this.orbit(p, g, h, c, d)
      p.x += p.vx * d
      p.y += p.vy * d
    }
    const now = this.time,
      o = this.plan
    for (const q of out) q.t += now
    if (o) {
      const same = out.find((q) => q.q === o.q && Math.abs(q.t - o.t) < 0.2)
      if (same) return same
    }
    if (!out[0]) return near < 200 ? this.foresee(260, again) : again ? null : this.foresee(90, true)
    return out[0] || null
  },
  trace() {
    const g = this.hook,
      f = this.plan,
      p = { ...this.p },
      pts = []
    let h = g.hold,
      c = this.charge
    for (let t = this.time - f.t; t <= 0.165; t += STEP) {
      if (t >= -0.165) pts.push([t, p.x, p.y])
      c = this.wound(g, c, h, STEP)
      h += STEP
      this.orbit(p, g, h, c, STEP)
      p.x += p.vx * STEP
      p.y += p.vy * STEP
    }
    return { t: f.t, pts, q: f.q, gx: g.x, gy: g.y }
  },
  learning() {
    return mem.stat.runs < 2 && this.lit.length < 6 && this.time < 30
  },
  tight() {
    return (
      lerp(0.055, 0.042, rushOf(this.score)) *
      (1 + this.lv('hands') * 0.2 + this.lv('quick') * 0.18) *
      (this.learning() ? 1.7 : 1) *
      (this.on.focus > 0 ? 1.7 : 1)
    )
  },
})
