Object.assign(swing, {
  heal() {
    if (this.safe < 3 && !this.lv('glass')) {
      this.safe++
      this.beatHp = 1
      return
    }
    this.paid += 5
  },
  rescue() {
    const g = this.pegs
      .filter((q) => !q.lit && !q.seen && q.kind === 'plain' && !q.way && q.y < this.p.y - 220)
      .sort((a, b) => b.y - a.y)[0]
    if (!g) return
    g.kind = 'boost'
    ring(g.x, g.y, 40, '#ff9a3d')
  },
  hurt(deep) {
    const p = this.p
    if (this.lv('spite') && this.comet <= 0) this.fly('', 1.2)
    this.pain = Math.max(this.pain, deep ? 1 : 0.55)
    this.squash = deep ? -2.2 : -1.4
    this.squashV = 0
    for (const q of this.goo || []) q.v += rnd(-1, 1) * (deep ? 9 : 5)
    burst(p.x, p.y, deep ? 26 : 12, '#ff4f7d', deep ? 640 : 420, 10)
    burst(p.x, p.y, deep ? 10 : 5, '#ffffff', 520, 7)
    ring(p.x, p.y, 26, '#ff4f7d')
    shake = Math.max(shake, calm ? 0 : deep ? 30 : 16)
    if (!calm) stop = deep ? 0.05 : 0.025
    this.punch(deep ? 2.4 : 1.2)
    tone(210, 46, 0.5, 'sawtooth', deep ? 0.2 : 0.12)
    tone(95, 34, 0.45, 'sine', deep ? 0.6 : 0.4)
    whoosh(900, 180, 0.22, deep ? 0.4 : 0.25)
    if (deep) {
      ;[7, 3, 0].forEach((n, i) =>
        tone(247 * 2 ** (n / 12), 233 * 2 ** (n / 12), 0.34, 'triangle', 0.17, 0.12 + i * 0.13),
      )
      buzz([90, 40, 160])
    }
    if (this.combo > 1) this.fell = { n: this.combo, t: 0 }
    this.combo = 0
    const q = this.quest
    if (q && !q.done && q.k === 'clean' && q.v) {
      q.v = 0
      q.pop = 1
    }
  },
  knock(x0, free) {
    const p = this.p
    this.hurt()
    tone(140, 50, 0.35, 'square', 0.12)
    whoosh(1400, 200, 0.35, 0.35)
    shake = Math.max(shake, free ? 18 : 10)
    slow = calm ? 0.8 : 0.6
    buzz(free ? 80 : 35)
    this.chain = Math.floor(this.chain / 2)
    if (free) {
      this.hook = null
      this.plan = null
      this.held = false
      this.charge = 0
      this.glide = 0
      p.vx = (p.x < x0 ? -1 : 1) * 220
      p.vy = -420
    }
  },
})
