Object.assign(swing, {
  heal() {
    if (this.safe < 3) {
      this.safe++
      this.beatHp = 1
      return
    }
    this.paid += 5
  },
  hurt() {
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
    slow = calm ? 0.6 : 0.3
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
