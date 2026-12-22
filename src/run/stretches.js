const STRETCHES = {
  road: { name: 'Gold road', n: 12, gap: -10, arm: 1, lo: 145, hi: 455, size: 1 },
  tiny: { name: 'Tiny stars', n: 10, gap: -18, arm: 0.68, lo: 150, hi: 450, size: 0.72 },
  giant: { name: 'Giant stars', n: 7, gap: 62, arm: 1.7, lo: 245, hi: 355, size: 1.7 },
  glide: { name: 'Sliding stars', n: 9, gap: 0, arm: 1, lo: 240, hi: 360, size: 1 },
  blink: { name: 'Blinking stars', n: 9, gap: 0, arm: 1, lo: 145, hi: 455, size: 1 },
  lift: { name: 'Lifts', n: 6, gap: 20, arm: 1, lo: 160, hi: 440, size: 1.15 },
}

const RIDE = 460

const awake = (g, t) => g.way !== 'blink' || g.seen || (t * 0.7 + (g.n % 2) * 0.5) % 1 < 0.62

const bigness = (g) => (g.way ? STRETCHES[g.way].size : 1)

Object.assign(swing, {
  stretch(h) {
    if (this.leg?.left > 0) return this.leg
    this.leg = null
    const party = this.twist === 'party'
    if ((!party && h < (mem.stat.runs < 3 ? 1000 : 250)) || --this.toLeg > 0) return null
    const at = worldAt(h),
      met = Object.keys(STRETCHES).slice(0, party ? 6 : at + 1),
      l = met.length > 1 ? met.filter((k) => k !== this.lastLeg) : met,
      own = met[at],
      k = own && l.includes(own) && this.rand() < 0.6 ? own : l[Math.floor(this.rand() * l.length)]
    this.lastLeg = k
    this.toLeg = Math.round((party ? 2 : 16 + this.rand() * 12) / (1 + this.lv('feast')))
    return (this.leg = { k, left: STRETCHES[k].n })
  },
  enter(g) {
    if (!g.way || g.lit) return
    const q = STRETCHES[g.way],
      more = 1 + this.lv('feast')
    if (g.open) {
      this.say(q.name, true, '#ffffff')
      this.rays = Math.max(this.rays, 0.5)
      ;[2, 5, 7].forEach((n, i) => strike('bell', step5(n), 0.2, i * 0.07, 0.6))
    }
    if (g.way === 'road') {
      this.paid += 2 * more
      this.orb(g.x, g.y, 4, '#ffd21f')
    }
    if (g.shut) {
      this.paid += 10 * more
      this.orb(g.x, g.y, 12, '#ffd21f')
      this.rays = 1
      this.punch(1.4)
      climb5(4, 6, 0.2)
      burst(g.x, g.y, 24, '#ffdf3d', 620, 11)
    }
  },
  ride(g, d) {
    if (g.way !== 'lift' || !(g.ride > 0)) return false
    const v = Math.min(g.ride, 640 * d * clamp(g.hold * 4, 0.15, 1))
    g.ride -= v
    g.y -= v
    g.by -= v
    this.p.y -= v
    this.plan = this.gate = null
    this.scan = 0
    this.idle = 0
    if (Math.random() < 0.5) burst(g.x + rnd(-14, 14), g.y + 24, 1, '#ffffff', 160, 7)
    return true
  },
})
