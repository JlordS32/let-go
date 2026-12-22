const coins = (n) => '+' + n + (n === 1 ? ' star' : ' stars')

const graded = () => {
  const m = G.marks,
    n = m[0] + m[1] + m[2] + m[3],
    a = (m[0] + m[1] * 0.7 + m[2] * 0.4) / (n || 1)
  return n < 5 ? '' : a >= 0.9 ? 'S' : a >= 0.75 ? 'A' : a >= 0.55 ? 'B' : 'C'
}

const song = { end: 0, i: 0, wait: 0, hit: -9, done: false }

const playSong = (d) => {
  const L = G.lit
  if (clock - deadAt < 1 || song.done) return
  song.wait -= d
  if (song.wait > 0) return
  if (song.i < L.length) {
    const q = L[song.i++]
    song.wait = clamp(5 / L.length, 0.06, 0.2)
    song.hit = clock
    tone(q.f, q.f, 0.5, 'triangle', 0.17)
    tone(q.f * 2, q.f * 2, 0.35, 'sine', 0.05)
  } else {
    song.done = true
    song.hit = clock
    song.end = clock
    if (graded()) {
      tone(130, 45, 0.28, 'sine', 0.55)
      whoosh(900, 200, 0.12, 0.3)
      buzz(45)
      shake = calm ? 0 : 7
    }
    ;[0, 4, 7, 12].forEach((n, i) =>
      tone(262 * 2 ** (n / 12), 262 * 2 ** (n / 12), 1.4, 'triangle', 0.1, i * 0.03),
    )
  }
}

const picture = (c, h, upto, pulse) => {
  const all = G.lit,
    skip = Math.ceil(all.length / 44),
    L = all.filter((_, i) => i % skip === 0 || i === all.length - 1),
    seen = Math.ceil(upto / skip),
    o = -G.begin * 10,
    top = Math.min(o - 260, ...L.map((q) => q.y), G.top),
    a = h * 0.15,
    b = h * 0.78,
    X = (v) => clamp(300 + (v - 300) * (L.length < 4 ? 0.82 : 1.35), 50, 550),
    Y = (v) => b + ((v - o) / (o - top)) * (b - a)
  c.fillStyle = paintSky(c, G.stage)
  c.fillRect(0, 0, W, h)
  for (let i = 0; i < 30; i++) {
    c.fillStyle = 'rgba(255,255,255,.22)'
    c.beginPath()
    c.arc((i * 223) % W, (i * 137) % h, 1.6 + (i % 3) * 0.8, 0, TAU)
    c.fill()
  }
  const tr = pickOf('trail'),
    P = G.path,
    st = Math.max(1, Math.floor(P.length / 500)),
    Q = P.filter((_, i) => i % st === 0).map((q) => [X(q[0]), Y(q[1])])
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = tr.b + (L.length < 25 ? '88' : '44')
  c.lineWidth = L.length < 4 ? 5 : 3
  c.beginPath()
  if (L.length < 4)
    Q.forEach((q, i) => {
      const n = Q[i + 1] || q
      i ? c.quadraticCurveTo(q[0], q[1], (q[0] + n[0]) / 2, (q[1] + n[1]) / 2) : c.moveTo(q[0], q[1])
    })
  else L.slice(0, seen).forEach((q) => c.lineTo(X(q.x), Y(q.y)))
  c.stroke()
  const R = clamp(110 / Math.sqrt(L.length || 1), 9, 38)
  L.forEach((q, i) => {
    const on = i < seen,
      z = on && i === seen - 1 ? 1 + 0.6 * pulse : 1,
      px = X(q.x),
      py = Y(q.y)
    if (on) glow(c, px, py, R * 2.6 * z, '#fff0a0', 0.7)
    c.save()
    c.translate(px, py)
    c.scale(z, z)
    paper(c, R, q.k, on, on ? q.c : base[q.k], false)
    c.restore()
  })
  const mx = clamp(X(G.p.x), 90, W - 90),
    wy = h - 92
  onto(c, () => {
    x.save()
    x.translate(mx, wy - 6 + Math.sin(clock * 2) * 4)
    x.rotate(0.3)
    x.scale(1.5, 1.5)
    hero({ ...pose(0, 0), dead: true }, { wing: pickOf('wing'), hat: pickOf('hat') })
    x.restore()
  })
  sea(c, wy + 10, 0, W, h + 20, 0, clock, 1, worlds[G.stage])
  if (G.drowned)
    onto(c, () => {
      x.translate(W / 2, h - 34)
      box('#0c0b34', -150, -25, 300, 50, 25)
      say(x, 'Caught by the wave', 0, 2, 27, '#ffffff')
    })
}

const print = (c, h, upto, pulse, stamp, thud) => {
  const f = h - 184,
    gr = graded(),
    b = twist ? twistBest() : best(),
    left = (t, px, py, n, q, w) => {
      c.textAlign = 'left'
      c.textBaseline = 'middle'
      c.font = face(n, w)
      c.fillStyle = q
      c.fillText(t, px, py)
    }
  c.fillStyle = '#ffffff'
  c.beginPath()
  c.roundRect(0, 0, W, h, 44)
  c.fill()
  c.save()
  c.beginPath()
  c.roundRect(16, 16, W - 32, f - 16, 30)
  c.clip()
  c.translate(16, 16)
  c.scale((W - 32) / W, (W - 32) / W)
  picture(c, ((f - 16) * W) / (W - 32), upto, pulse)
  c.restore()
  left(climbed(), 36, f + 68, 124, INK, 700)
  const n = G.lit.length
  const note = G.second
      ? 'Extra chance'
      : fresh
        ? twist
          ? twist.name + ' best!'
          : 'New best!'
        : climbed() > b * 0.7
          ? b - climbed() + ' below your best'
          : (twist ? 'Best today ' : 'Best ') + b,
    gain = coins(earned() * (haul.twice ? 2 : 1))
  c.font = face(27)
  const spare = 500 - c.measureText(gain).width
  left(note, 40, f + 140, 27 * Math.min(1, spare / c.measureText(note).width), fresh ? '#3353f0' : '#5a5f96')
  c.textAlign = 'right'
  c.font = face(27)
  c.fillStyle = '#5a5f96'
  c.fillText(gain, 560, f + 140)
  if (gr && stamp) {
    c.save()
    c.translate(508, f + 66)
    c.scale(1 + thud * 1.2, 1 + thud * 1.2)
    c.globalAlpha = 1 - thud * 0.6
    badge(c, 0, 0, 48, gr)
    if (climbed() < 10000) {
      c.textAlign = 'right'
      c.font = face(23)
      c.fillStyle = '#5a5f96'
      c.fillText('Timing', -60, 2)
    }
    c.restore()
  }
}

const say = (c, t, px, py, size, color) => {
  c.font = face(size, 700)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = color
  c.fillText(t, px, py)
}

const postcard = () => {
  const e = document.createElement('canvas'),
    c = e.getContext('2d')
  e.width = 1080
  e.height = 1440
  const suit = setOn()
  c.fillStyle = '#3353f0'
  if (suit) {
    c.fillStyle = suit.sky[1]
  }
  c.fillRect(0, 0, 1080, 1440)
  c.save()
  c.translate(108, 232)
  c.scale(1.44, 1.44)
  print(c, 800, G.lit.length, 0, true, 0)
  c.restore()
  logo(c, 540, 190, 0.78, 9, { wing: wings[0], hat: hats[0] })
  if (suit) {
    c.font = face(40, 700)
    const w = c.measureText(suit.name + ' set').width + 70
    c.fillStyle = suit.glow
    c.beginPath()
    c.roundRect(540 - w / 2, 1352, w, 70, 35)
    c.fill()
    say(c, suit.name + ' set', 540, 1389, 40, INK)
  }
  return e
}
