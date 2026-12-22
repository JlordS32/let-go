const SPIKES = {
  pace: { n: 1, r: 19, at: (t) => [[Math.sin(t * 1.15) * 170, 0]] },
  jaws: {
    n: 2,
    r: 19,
    at: (t) => {
      const u = 172 + 78 * Math.sin(t * 1.5)
      return [
        [-u, 0],
        [u, 0],
      ]
    },
  },
  wheel: {
    n: 2,
    r: 17,
    at: (t) => [0, Math.PI].map((a) => [Math.cos(t * 1.5 + a) * 74, Math.sin(t * 1.5 + a) * 74]),
  },
  lunge: { n: 1, r: 21, at: (t) => [[0, Math.sin(t * 1.7) * 105]] },
}

const KINDS = Object.keys(SPIKES)

const paces = (q, t) => SPIKES[q.s].at(t + q.n * 1.7)[q.i]

const spot2 = (q, t) => {
  const [u, v] = paces(q, t)
  return [q.mx + u, q.by + v]
}

const ELBOW = 52

const crowds = (s, mx, by, g) => {
  for (let i = 0; i < SPIKES[s].n; i++)
    for (let t = 0; t < 12; t += 0.1) {
      const [u, v] = spot2({ s, i, mx, by, n: 0 }, t)
      if (Math.hypot(u - g.bx, v - g.by) < SPIKES[s].r + ELBOW) return true
    }
  return false
}

Object.assign(swing, {
  plant(g, l, h) {
    const at = worldAt(h),
      wild = this.twist === 'spikes'
    if ((!at && !wild) || g.way || l.way || --this.toSpike > 0) return
    const known = wild ? KINDS : KINDS.slice(0, at),
      own = KINDS[at - 1],
      s =
        own && this.planted !== at
          ? own
          : own && this.rand() < 0.5
            ? own
            : known[Math.floor(this.rand() * known.length)]
    const y = (g.by + l.by) / 2,
      mx = s === 'lunge' || s === 'wheel' ? (g.bx + l.bx) / 2 : 300
    if (crowds(s, mx, y, g) || crowds(s, mx, y, l)) {
      this.toSpike = 1
      return
    }
    this.planted = at
    this.toSpike = Math.round((wild ? 2 : lerp(5, 3, clamp(h / 12000, 0, 1))) + this.rand() * 3)
    for (let i = 0; i < SPIKES[s].n; i++) {
      const q = { k: 'spike', s, i, mx, by: y, r: SPIKES[s].r, n: g.n, t: 0, hitAt: -9 }
      ;[q.x, q.y] = spot2(q, 0)
      this.things.push(q)
    }
  },
  stalk(q, d) {
    q.t += d * (this.ice > 0 ? 0.35 : 1)
    ;[q.x, q.y] = spot2(q, q.t)
    if (this.hook || this.time - q.hitAt < 1) return
    const big = this.on.giant > 0
    if (dist(q, this.p) > q.r + (big ? 46 : 17)) return
    q.hitAt = this.time
    if (this.comet > 0 || big) {
      q.dead = 1
      this.smash(q)
    } else {
      burst(q.x, q.y, 14, DANGER, 420, 9)
      this.knock(q.x, true)
    }
  },
  lurking() {
    if (this.comet > 0 || this.on.giant > 0) return []
    return this.things.filter((q) => q.k === 'spike' && q.by < this.p.y + 200 && q.by > this.p.y - 900)
  },
  blocked(near, px, py, ahead) {
    const k = this.ice > 0 ? 0.35 : 1
    for (const q of near) {
      if (Math.abs(q.by - py) > 160) continue
      const [u, v] = spot2(q, q.t + ahead * k)
      if (Math.hypot(u - px, v - py) < q.r + 30) return true
    }
    return false
  },
  rail(q) {
    if (q.i) return
    x.save()
    x.strokeStyle = '#ffffff'
    x.globalAlpha *= 0.22
    x.lineWidth = 4
    x.lineCap = 'round'
    x.setLineDash([1, 13])
    x.beginPath()
    if (q.s === 'wheel') x.arc(q.mx, q.by, 74, 0, TAU)
    else if (q.s === 'lunge') {
      x.moveTo(q.mx, q.by - 105)
      x.lineTo(q.mx, q.by + 105)
    } else {
      x.moveTo(q.s === 'pace' ? 130 : 40, q.by)
      x.lineTo(q.s === 'pace' ? 470 : 560, q.by)
    }
    x.stroke()
    x.restore()
  },
})
