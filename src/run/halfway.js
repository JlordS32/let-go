const middle = (k) => (worlds[k + 1] ? Math.round((worlds[k].at + worlds[k + 1].at) / 100) * 50 : Infinity)

const chestAhead = (k) => !!worlds[k + 1] && !mem.half.includes(k)

const hint = (k, words) => {
  const n = mem.told[k] || 0
  if (n > 1) return ''
  mem.told[k] = n + 1
  return words
}

const TELL = {
  drift: ['Breaks your combo', 1],
  spike: ['Breaks your combo', 1],
  bump: ['Bounces you'],
  planet: ['Pulls you in'],
  crumble: ['Breaks if you hold on'],
  blink: ['Comes and goes'],
  lift: ['Carries you up'],
  glide: ['Slides sideways'],
}

const tag = (words, px, py, bad) => {
  x.font = face(20)
  const w = x.measureText(words).width + 28
  box(bad ? DANGER : '#ffffff', px - w / 2, py - 17, w, 34, 17)
  text(words, px, py + 1, 19.9, bad ? '#ffffff' : INK)
}

Object.assign(swing, {
  halfway() {
    if (this.half === this.stage || this.score < middle(this.stage)) return
    this.half = this.stage
    if (chestAhead(this.stage)) {
      mem.half.push(this.stage)
      this.chests++
      this.chestPop = 1
      this.say('Halfway: a chest!', true, '#ffdf3d')
    } else {
      this.paid += 10
      this.say('Halfway, +10 stars', true, '#ffdf3d')
    }
    this.rays = Math.max(this.rays, 0.8)
    if (this.stage) this.due = 1
    climb5(4, 5, 0.2)
    buzz([20, 30, 50])
  },
  point(q, k) {
    if (q.told != null || !TELL[k] || q.y < this.cam + 190 || q.y > this.cam + H * 0.7) return
    q.told = hint(k, TELL[k][0])
  },
  explain() {
    for (const q of this.things) if (!q.i) this.point(q, q.k)
    for (const g of this.pegs) if (!g.lit) this.point(g, g.way || g.kind)
  },
  labels() {
    for (const q of [...this.things, ...this.pegs]) {
      if (!q.told || q.lit || q.y < this.cam + 150 || q.y > this.sea) continue
      const k = q.k || q.way || q.kind
      tag(q.told, clamp(q.x, 120, 480), q.y + 62, TELL[k][1])
    }
  },
})
