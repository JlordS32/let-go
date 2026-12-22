Object.assign(swing, {
  ask() {
    const [k, n] = this.w.quest
    this.quest = { k, n, v: 0, done: 0, pop: 0 }
  },
  pass(k, n = 1) {
    const q = this.quest
    if (!q || q.done || q.k !== k) return
    q.v = k === 'row' ? Math.max(q.v, n) : q.v + n
    q.pop = 1
    if (q.v < q.n) return
    q.done = 1
    q.t = 0
    const pay = 10 + this.stage * 2
    this.paid += pay
    this.orb(this.p.x, this.p.y, 14, '#ffd21f')
    this.rays = Math.max(this.rays, 0.6)
    buzz([20, 30, 60])
    ;[0, 4, 7, 12, 16].forEach((n, i) =>
      tone(587 * 2 ** (n / 12), 587 * 2 ** (n / 12), 0.4, 'triangle', 0.12, i * 0.06),
    )
  },
})
