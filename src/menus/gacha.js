const LEAD = 2.7,
  WAIT = [0.62, 0.95, 1.7, 3.1, 6.2],
  HASTY = [0.42, 0.65, 1.4, 2.8, 5.6]

const cue = () => {
  if (!roll || roll.i < 0) return WAIT[0]
  return (roll.got.length > 1 ? HASTY : WAIT)[roll.got[roll.i].q.rare]
}

const DUSK = { ball: ['#3a35b8', '#312ca3', '#8f8bff'], style: ['#1c6fb5', '#1762a2', '#6fc4ff'] }

const beams = (n, wide, far, c, a, turn) => {
  x.save()
  x.rotate(turn)
  x.fillStyle = c
  x.globalAlpha *= a
  x.beginPath()
  for (let i = 0; i < n; i++) {
    const b = (i * TAU) / n
    x.moveTo(0, 0)
    x.lineTo(Math.cos(b - wide) * far, Math.sin(b - wide) * far)
    x.lineTo(Math.cos(b + wide) * far, Math.sin(b + wide) * far)
  }
  x.fill()
  x.restore()
}

const lobby = (cw, vh, ch) => {
  const [main, side, hot] = DUSK[booth]
  x.fillStyle = main
  x.fillRect(0, 0, cw, ch)
  x.save()
  x.translate(cw / 2, vh * 0.5)
  beams(10, 0.157, vh * 1.4, side, 1, idle * 0.09)
  x.restore()
  glow(x, cw / 2, vh * 0.52, vh * 0.55, hot, 0.8)
  for (let i = 0; i < 26; i++) {
    const f = (idle * (0.03 + (i % 5) * 0.012) + i * 0.137) % 1,
      u = ((i * 97) % 101) / 101,
      z = (1.5 + (i % 4)) * Z
    x.globalAlpha = Math.sin(f * Math.PI) * 0.8
    twinkle(u * cw + Math.sin(idle + i) * 12, vh * (1 - f), z * 1.7, i % 3 ? '#ffffff' : '#ffe27a')
  }
  x.globalAlpha = 1
}

const cast = {}

const actor = (o) => {
  const key = o.k + o.q.id
  if (cast[key]) return cast[key]
  const c = document.createElement('canvas')
  c.width = c.height = 128
  onto(c.getContext('2d'), () => {
    x.translate(64, 66)
    x.scale(1.75, 1.75)
    if (o.k === 'trail') {
      x.scale(0.82, 0.82)
      x.translate(10, 4)
      curl(o.q, 0, 0, 0.8, 9)
      hero({ ...pose(0, 0), lx: 0.8, ly: -0.3 }, { wing: wings[0], hat: hats[0] })
    } else model(o.k, o.q)
  })
  return (cast[key] = c)
}

const model = (k, q) =>
  k === 'voice'
    ? speaker(q)
    : doll(
        {
          wing: k === 'wing' ? q : wings[0],
          aura: k === 'aura' ? q : null,
          hat: k === 'hat' ? q : hats[0],
          rim: k === 'rim' ? q : null,
        },
        { lx: 0, ly: 0 },
      )

const orbs = {}

const capsule = (r, q, o = null) => {
  const key = r + (o ? o.k + o.q.id : '')
  if (!orbs[key]) {
    const c = document.createElement('canvas')
    c.width = c.height = 220
    onto(c.getContext('2d'), () => {
      x.translate(110, 110)
      x.fillStyle = 'rgba(255,255,255,.26)'
      x.beginPath()
      x.arc(0, 0, 100, Math.PI, 0)
      x.fill()
      if (o) x.drawImage(actor(o), -78, -92, 156, 156)
      else {
        x.fillStyle = 'rgba(255,255,255,.7)'
        x.beginPath()
        x.arc(0, 0, 100, Math.PI, 0)
        x.fill()
      }
      x.fillStyle = RARE[r].c
      x.beginPath()
      x.arc(0, 0, 100, 0, Math.PI)
      x.fill()
      box('#ffffff', -104, -9, 208, 18, 9)
      box(RARE[r].d, -20, -15, 40, 30, 12)
      disc(0, 0, 8, '#ffffff')
      arcs(4, '#ffffffb0', [0, 0, 98])
      arcs(11, '#ffffffe0', [0, 0, 78, 3.5, 4.35])
      arcs(9, '#ffffff66', [0, 0, 80, 0.5, 1.1])
    })
    orbs[key] = c
  }
  x.drawImage(orbs[key], -q * 1.1, -q * 1.1, q * 2.2, q * 2.2)
}

const PAINT = { ball: ['#ff5f8f', '#d63d70'], style: ['#3a8bff', '#1f66d6'] }

const rainbow = (px, py, w, h, r, wide = 46, speed = 60) => {
  x.save()
  x.beginPath()
  x.roundRect(px, py, w, h, r)
  x.clip()
  const n = RAINBOW.length,
    lean = h * 0.45,
    off = (clock * speed) % (wide * n)
  for (let i = -n; i * wide < w + lean + wide * n; i++) {
    const u = px + i * wide + off - lean
    poly(RAINBOW[((i % n) + n) % n], u, py + h, u + wide + 1, py + h, u + wide + 1 + lean, py, u + lean, py)
  }
  x.restore()
}

const slab = (px, py, w, h, r, c) => {
  const lip = Math.min(8, h * 0.16)
  box(c[1], px, py, w, h, r)
  box(c[0], px, py, w, h - lip, r)
}

const GILT = ['#ffc83d', '#d98a00']

const bulbs = (list, fast) => {
  const s = Math.floor(idle * (fast ? 16 : 5))
  list.forEach(([u, v], i) => {
    const on = fast ? (i + s) % 2 : (i + s) % 3 === 0
    if (on) glow(x, u, v, 11, '#ffe27a', 1.6)
    disc(u, v, 2.6, on ? '#fffbe0' : '#a86a1f')
  })
}

const stock = () => {
  if (stock.booth !== booth) {
    stock.booth = booth
    const l = pool(booth).sort((a, b) => b.q.rare - a.q.rare)
    const gods = l.filter((o) => o.q.rare === 4)
    stock.top = l
      .filter((o) => o.q.rare === 3)
      .flatMap((o, i) => (i % 2 ? [o] : [gods[(i / 2) % gods.length], o]))
    stock.mix = Array.from({ length: 21 }, (_, i) => l[(i * 7) % l.length])
  }
  return stock
}

const machine = (t, busy, hint) => {
  const A = PAINT[booth],
    P = stock(),
    pow = busy ? clamp(t / 1.4, 0, 1) : 0,
    j = busy && !calm ? Math.sin(t * 58) * (0.6 + pow * 3) : 0,
    mad = busy ? clamp((t - 0.35) / 0.8, 0, 1) : 0
  x.save()
  x.translate(j, busy && !calm ? Math.cos(t * 47) * pow * 1.4 : 0)
  el(0, 60, 86, 13, 'rgba(16,18,70,.45)')
  glow(x, 0, 60, 90, DUSK[booth][2], 0.8)
  if (busy) glow(x, 0, -74, 100 + mad * 70, hint, 0.9 + mad)
  slab(-62, 40, 124, 20, 8, GILT)
  slab(-56, -22, 112, 70, 14, A)
  x.save()
  x.beginPath()
  x.arc(0, -76, 57, 0, TAU)
  x.fillStyle = busy ? hint : '#1c2060'
  x.fill()
  x.clip()
  glow(x, 0, -40, 62, busy ? hint : DUSK[booth][2], 1.2)
  P.mix.forEach((o, i) => {
    const row = Math.floor(i / 6),
      u0 = -45 + (i % 6) * 18 + (row % 2) * 9,
      v0 = -32 - row * 16 + Math.sin(idle * 1.4 + i) * 0.8,
      a = t * (7 + (i % 4)) + i * 1.7,
      q = 12 + (i % 5) * 9,
      u = lerp(u0, Math.cos(a) * q, mad),
      v = lerp(v0, -76 + Math.sin(a) * q, mad)
    x.save()
    x.translate(u, v)
    x.rotate(mad ? a : Math.sin(i * 5) * 0.5)
    capsule(o.q.rare, 10.8, o)
    x.restore()
  })
  if (mad) {
    x.save()
    x.translate(0, -76)
    beams(9, 0.09, 70, '#ffffff', mad * 0.35, t * 5)
    x.restore()
  }
  x.restore()
  arcs(5.5, '#e6d9ff', [0, -76, 57])
  arcs(1.6, '#ffffff', [0, -76, 59.5])
  arcs(7, '#ffffffb8', [0, -76, 47, 3.5, 4.35])
  arcs(5, '#ffffff66', [0, -76, 47, 4.5, 4.66])
  arcs(4, '#ffffff44', [0, -76, 48, 0.4, 1.1])
  slab(-64, -31, 128, 14, 7, GILT)
  const sign = booth === 'ball' ? 'BALLS' : 'STYLE'
  slab(-41, -152, 82, 29, 10, GILT)
  slab(-37, -148.5, 74, 22, 7, ['#1c2060', '#1c2060'])
  x.save()
  x.shadowBlur = 0
  glow(x, 0, -137, 40, DUSK[booth][2], 1.3)
  text(sign, 0, -136.5, 17, '#ffffff')
  x.restore()
  const ring = []
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (1.17 + (i * 0.66) / 12)
    if (Math.abs(a - Math.PI * 1.5) > 0.42) ring.push([Math.cos(a) * 65, -76 + Math.sin(a) * 65])
  }
  for (let i = 0; i < 9; i++) ring.push([-56 + i * 14, -24])
  bulbs(ring, busy)
  slab(-46, -6, 38, 44, 10, GILT)
  slab(-42, -2, 30, 36, 7, ['#1c2060', '#1c2060'])
  if (busy && t > 1.6) glow(x, -27, 18, 30, hint, 1.8)
  box('#ffffff2e', -39, 1, 24, 5, 2.5)
  x.save()
  x.translate(24, 15)
  disc(0, 2, 23, 'rgba(0,0,0,.3)')
  disc(0, 0, 22, GILT[0])
  disc(0, 0, 16.5, '#fff7dc')
  x.rotate(busy ? Math.min(t, 1.1) ** 2 * 11 : Math.sin(idle * 1.2) * 0.14)
  slab(-17, -5.5, 34, 11, 5.5, ['#ff9f1f', '#d97a00'])
  disc(0, 0, 6, '#fff3b0')
  x.restore()
  x.restore()
}

const showcase = (cw, vh, z) => {
  const l = stock().top,
    r = Math.min(cw * 0.13, 52 * Z)
  if (!l.length || roll) return
  for (const e of [-1, 1]) {
    const s = idle / 2.6 + (e > 0 ? 0.5 : 0),
      f = s % 1,
      o = l[(Math.floor(s) * 2 + (e > 0 ? 1 : 0)) % l.length],
      pop = clamp(Math.min(f, 1 - f) * 9, 0, 1)
    x.save()
    x.translate(cw / 2 + e * Math.min(cw / 2 - r - 8, z * 84), vh * 0.3 + Math.sin(idle * 1.8 + e) * 7)
    x.scale(pop, pop)
    glow(x, 0, 0, r * 2.4, RARE[o.q.rare].c, 1.3)
    beams(8, 0.13, r * 1.7, o.q.rare === 4 ? '#ff9ce0' : '#ffe27a', 0.4, idle * 0.6 * e)
    disc(0, 0, r, '#1c2060')
    arcs(3 * Z, o.q.rare === 4 ? '#ff4fb8' : '#ffcf4d', [0, 0, r])
    arcs(1.4 * Z, '#ffffff99', [0, 0, r - 4 * Z])
    x.save()
    if (o.k === 'trail') x.drawImage(actor(o), -r * 0.95, -r * 0.95, r * 1.9, r * 1.9)
    else {
      const k = (r / 47) * (o.k === 'aura' || o.k === 'wing' ? 0.92 : 1.12) * (o.q.rare === 4 ? 0.72 : 1)
      x.scale(k, k)
      model(o.k, o.q)
    }
    x.restore()
    x.restore()
  }
}

const tease = (s) => {
  const top = s.i < 0 ? s.top : s.got[s.i].q.rare
  if (s.i < 0) return Math.min(top, s.t < 1.15 ? 0 : s.t < 1.6 ? 1 : s.t < 2.05 ? 2 : s.t < 2.4 ? 3 : 4)
  const f = s.t / cue()
  if (top < 2) return top
  if (top === 2) return f < 0.5 ? 1 : 2
  if (top === 4) return f < 0.13 ? 1 : f < 0.26 ? 2 : f < 0.4 ? 3 : 4
  return f < 0.24 ? 1 : f < 0.5 ? 2 : 3
}

const inward = (cw, ch, c, k) => {
  x.save()
  x.strokeStyle = c
  x.lineCap = 'round'
  x.beginPath()
  for (let i = 0; i < 34; i++) {
    const a = i * 2.399,
      f = (idle * (0.9 + (i % 5) * 0.22) * (1 + k) + i * 0.31) % 1,
      far = Math.max(cw, ch) * 0.75,
      r0 = far * (1 - f) + 60,
      r1 = r0 + 50 * (0.4 + k)
    x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0)
    x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1)
  }
  x.lineWidth = 2.4 * Z
  x.globalAlpha = 0.25 + k * 0.5
  x.stroke()
  x.restore()
}

const cracks = (R, k, c) => {
  for (let i = 0; i < 9; i++) {
    const on = clamp(k * 1.5 - i * 0.09, 0, 1)
    if (!on) continue
    const a = i * 2.4 + 0.5
    x.save()
    x.rotate(a)
    x.globalAlpha = on
    poly(c, R * 0.2, 0, R * (1 + 2.2 * on * k), -R * 0.16 * on, R * (1 + 2.2 * on * k), R * 0.16 * on)
    poly(
      '#ffffff',
      R * 0.2,
      0,
      R * (0.9 + 1.2 * on * k),
      -R * 0.06 * on,
      R * (0.9 + 1.2 * on * k),
      R * 0.06 * on,
    )
    x.restore()
  }
}

const waiting = (s, cw, ch, f) => {
  const o = s.got[s.i],
    r = o.q.rare,
    T = cue(),
    j = clamp(s.t / T, 0, 1),
    n = tease(s),
    c = RARE[n].c,
    hush = r > 2 && j > 0.84 ? clamp((j - 0.84) / 0.07, 0, 1) : 0,
    land = clamp(s.t / 0.26, 0, 1),
    since = (r === 2 ? [0.5] : r === 3 ? [0.24, 0.5] : r === 4 ? [0.13, 0.26, 0.4] : [])
      .map((q) => s.t - q * T)
      .filter((q) => q >= 0),
    hit = since.length ? Math.exp(-9 * Math.min(...since)) : 0,
    y = (1 - land * land) * -ch * 0.7,
    quake = calm ? 0 : (j * j * (3 + r * 4) + hit * 16) * (1 - hush)
  if (r === 4 && j > 0.4) return omen(setOf(o.q.set), s.t - T * 0.4, T * 0.6, cw, ch, f)
  beams(16, 0.07, Math.max(cw, ch), c, (0.08 + j * 0.22) * (1 - hush), idle * 0.5)
  inward(cw, ch, hush ? '#ffffff' : c, j * (1 - hush))
  glow(x, 0, 0, f * (190 + j * 260 + hit * 220) * (1 - hush * 0.75), c, 1 + j)
  x.save()
  x.translate(rnd(-quake, quake), y + rnd(-quake, quake))
  const squash = land < 1 ? 0 : 0.22 * Math.exp(-9 * (s.t - 0.26)) * Math.cos(24 * (s.t - 0.26)),
    big = (1 + j * 0.22 + hit * 0.35) * (1 - hush * 0.55)
  x.scale(big * (1 + squash), big * (1 - squash))
  x.rotate(calm ? 0 : Math.sin(s.t * 34) * 0.16 * j * (1 - hush))
  cracks(f * 78, (j - 0.25) * 1.33 * (1 - hush), c)
  if (s.chest) {
    x.scale(f * 2.2, f * 2.2)
    crate(s.t, j > 0.8 ? (j - 0.8) * 2.4 : 0, o.tier ?? 2)
  } else capsule(n, f * 80)
  x.restore()
  if (hit > 0.02) {
    arcs(12 * f * hit, '#ffffff', [0, 0, f * (90 + (1 - hit) * 330)])
    arcs(22 * f * hit, c, [0, 0, f * (70 + (1 - hit) * 240)])
  }
  if (hush) {
    x.fillStyle = 'rgba(16,18,64,' + hush * 0.93 + ')'
    x.fillRect(-cw, -ch * 1.5, cw * 2, ch * 3)
    const k = 1 + 0.5 * Math.sin(s.t * 40)
    glow(x, 0, 0, f * 60 * k, '#ffd766', 2)
    twinkle(0, 0, f * 46 * k, '#ffffff')
  }
}

const bolt = (a, far, seed, c, w) => {
  const p = []
  for (let k = 0; k <= 7; k++) {
    const r = 90 + (far * k) / 7,
      b = a + (((seed * 7 + k * 13) % 9) - 4) * 0.028
    p.push(Math.cos(b) * r, Math.sin(b) * r)
  }
  ln(w, c, ...p)
  ln(w * 0.4, '#ffffff', ...p)
}

const omen = (q, t, T, cw, ch, f) => {
  const j = clamp(t / T, 0, 1),
    open9 = clamp(t / 0.35, 0, 1),
    draw = clamp((j - 0.12) / 0.6, 0, 1),
    pull9 = clamp((j - 0.84) / 0.16, 0, 1),
    k = f * 1.25 * (1 + j * 0.25) * (1 - pull9 * 0.9)
  x.globalAlpha = open9
  heavens(cw, ch * 1.4, q.night, ['#ffffff', q.sparks[0], q.sparks[1]], idle * (0.1 + j * 0.5))
  x.globalAlpha = 1
  glow(x, 0, 0, f * (200 + 260 * j) * (1 - pull9 * 0.6), q.glow, 0.7 + j)
  if (!pull9) beams(14, 0.05, Math.max(cw, ch), q.sparks[0], 0.05 + draw * 0.16, idle * 0.3)
  inward(cw, ch, q.sparks[1], j)
  x.save()
  x.scale(k, k)
  x.rotate(pull9 * 3 + Math.sin(idle * 0.7) * 0.03)
  const n = (q.omen.length - 1) * draw,
    p = []
  q.omen.forEach(([u, v], i) => {
    if (i <= n) p.push(u, v)
    else if (i - 1 < n) {
      const [a, b] = q.omen[i - 1],
        g = n - i + 1
      p.push(lerp(a, u, g), lerp(b, v, g))
    }
  })
  if (p.length > 2) {
    ln(13, q.glow + '50', ...p)
    ln(5, q.sparks[0], ...p)
    ln(2, '#ffffff', ...p)
  }
  q.omen.forEach(([u, v], i) => {
    const on = clamp((n - i) * 3 + 0.4, 0, 1),
      z = 5 + on * 13 + 9 * on * Math.max(0, 1 - (n - i) * 0.8)
    if (on) glow(x, u, v, 34, q.glow, on)
    twinkle(u, v, z, '#ffffff')
  })
  if (p.length > 1 && draw < 1) {
    glow(x, p.at(-2), p.at(-1), 50, '#ffffff', 1)
    disc(p.at(-2), p.at(-1), 6, '#ffffff')
  }
  x.restore()
  if (draw === 1 && !pull9) {
    const g = clamp((j - 0.72) / 0.12, 0, 1)
    arcs(14 * f * (1 - g), '#ffffff', [0, 0, f * (150 + g * 380)])
    arcs(26 * f * (1 - g), q.glow, [0, 0, f * (130 + g * 260)])
  }
  if (pull9) {
    glow(x, 0, 0, f * 120 * (1 - pull9 * 0.6), '#ffffff', 2)
    twinkle(0, 0, f * (70 + 50 * Math.sin(clock * 40)), '#ffffff')
  }
}

const ascend = (q, u, cw, ch, f) => {
  const far = Math.max(cw, ch),
    out = 1 - Math.exp(-2.6 * u)
  heavens(cw, ch * 1.4, q.night, ['#ffffff', q.sparks[0], q.sparks[1]], idle * 0.25)
  beams(10, 0.15, far, q.sky[1], 0.8, clock * 0.2)
  beams(14, 0.06, far, q.sparks[0], 0.4, -clock * 0.26)
  beams(20, 0.02, far, '#ffffff', 0.35, clock * 0.4)
  const w = f * (90 + 300 * Math.exp(-1.6 * u))
  x.globalAlpha = 0.3 + 0.6 * Math.exp(-1.4 * u)
  x.fillStyle = q.glow
  x.fillRect(-w, -ch * 1.2, w * 2, ch * 2.4)
  x.fillStyle = '#ffffff'
  x.fillRect(-w * 0.4, -ch * 1.2, w * 0.8, ch * 2.4)
  x.globalAlpha = 1
  glow(x, 0, 0, f * (420 + Math.sin(clock * 4) * 22), q.glow, 1.7)
  for (let i = 0; i < 9; i++) {
    const t = i < 5 ? u - i * 0.14 : (u * 0.55 + i * 0.25) % 1
    if (t <= 0 || t >= 1) continue
    arcs(f * 30 * (1 - t), i % 2 ? '#ffffff' : q.sparks[i % 3], [0, 0, f * (90 + 700 * (1 - (1 - t) ** 2))])
  }
  if (!calm && (u < 1.4 || (clock * 1.1) % 1 < 0.2)) {
    const n = Math.floor(clock * 18)
    for (let i = 0; i < 7; i++) bolt((i * TAU) / 7 + n * 0.7, far * 0.85, n + i * 3, q.sparks[i % 3], f * 12)
  }
  for (let i = 0; i < 46; i++) {
    const v = ((u * (0.16 + (i % 5) * 0.05) + i * 0.173) % 1.2) - 0.1
    x.save()
    x.translate((((i * 61) % 100) / 100 - 0.5) * cw + Math.sin(u * 2 + i) * 18, (v - 0.5) * ch)
    x.rotate(Math.sin(u * 2 + i))
    x.scale(Z * 1.7, Z * 1.7)
    q.bit(i)
    x.restore()
  }
  if (u < 3.4)
    for (let i = 0; i < 70; i++) {
      const a = i * 2.4,
        l = f * (200 + ((i * 53) % 330)) * out
      x.save()
      x.translate(Math.cos(a) * l, Math.sin(a) * l + u * u * 60 * f)
      x.rotate(a + u * 4)
      x.globalAlpha = clamp(3.4 - u, 0, 1)
      x.scale(f * 2, f * 2)
      q.bit(i)
      x.restore()
    }
  for (const e of [0, 1]) {
    const a = clock * 1.15 + e * Math.PI,
      r = f * 285
    x.save()
    x.translate(Math.cos(a) * r * 0.8, Math.sin(a) * r)
    x.rotate(Math.atan2(Math.cos(a), -Math.sin(a) * 0.8))
    x.scale(f * 0.8, f * 0.8)
    x.lineCap = x.lineJoin = 'round'
    q.comet(false)
    x.restore()
  }
}

const KIND = {
  wing: 'Ball',
  trail: 'Trail',
  aura: 'Aura',
  rim: 'Outline',
  hat: 'Extra',
  voice: 'Sound',
  stars: 'Stars',
}

const party = (o, u, cw, ch, f) => {
  const r = o.q.rare,
    c = RARE[r],
    far = Math.max(cw, ch),
    out = 1 - Math.exp(-3.2 * u)
  if (r === 4) return ascend(setOf(o.q.set), u, cw, ch, f)
  beams(12, 0.13, far, c.c, 0.16 + r * 0.09, clock * 0.25)
  if (r > 0) beams(18, 0.045, far, '#ffffff', 0.08 + r * 0.05, -clock * 0.18)
  if (r > 1) {
    const w = f * (60 + 210 * Math.exp(-2.2 * u) + r * 16)
    x.globalAlpha = 0.25 + 0.5 * Math.exp(-1.7 * u)
    x.fillStyle = r > 2 ? '#ffc83d' : '#c78bff'
    x.fillRect(-w, -ch * 1.2, w * 2, ch * 2.4)
    x.fillStyle = r > 2 ? '#fff3c0' : '#f0d9ff'
    x.fillRect(-w * 0.45, -ch * 1.2, w * 0.9, ch * 2.4)
    x.globalAlpha = 1
  }
  glow(x, 0, 0, f * (330 + r * 45 + Math.sin(clock * 4) * 12), c.c, 1 + r * 0.15)
  for (let i = 0; i < 2 + r; i++) {
    const t = u - i * 0.11
    if (t > 0 && t < 0.9) {
      const k = t / 0.9
      arcs(f * 26 * (1 - k), i % 2 ? '#ffffff' : c.c, [0, 0, f * (80 + 620 * (1 - (1 - k) ** 2))])
    }
  }
  if (r === 3 && !calm && (u < 0.9 || (clock * 1.3) % 1 < 0.16)) {
    const n = Math.floor(clock * 18)
    for (let i = 0; i < 5; i++) bolt((i * TAU) / 5 + n * 0.7, far * 0.8, n + i * 3, '#ffcf4d', f * 11)
  }
  const m = 16 + r * 22
  for (let i = 0; i < m && u < 3.4; i++) {
    const a = i * 2.4,
      l = f * (190 + ((i * 53) % 260)) * out
    x.save()
    x.translate(Math.cos(a) * l, Math.sin(a) * l + u * u * 80 * f)
    x.rotate(a + u * 5)
    x.globalAlpha = clamp(3.4 - u, 0, 1)
    x.fillStyle =
      r > 2 ? ['#ffffff', '#ffd23d', '#ff9f1f', '#fff3b0'][i % 4] : ['#ffffff', c.c, '#ffdf3d'][i % 3]
    x.scale(f * 1.3, f * 1.3 * Math.cos(u * 7 + i))
    x.fillRect(-8, -5, 16, 10)
    x.restore()
  }
  if (r > 1)
    for (let i = 0; i < 14 + r * 12; i++) {
      const v = ((u * (0.22 + (i % 5) * 0.06) + i * 0.173) % 1.1) - 0.05,
        px = (((i * 61) % 100) / 100 - 0.5) * cw
      x.save()
      x.translate(px + Math.sin(u * 2 + i) * 14, (v - 0.5) * ch)
      if (r > 2 && i % 2) {
        x.scale(0.34 * Z * Math.cos(u * 4 + i), 0.34 * Z)
        starPath(x, 27)
        x.fillStyle = '#ffd23d'
        x.fill()
      } else twinkle(0, 0, (4 + (i % 3) * 3) * Z, i % 3 ? '#ffffff' : c.c)
      x.restore()
    }
}

const prize = (o, u) => {
  const r = RARE[o.q.rare],
    isNew = o.k !== 'stars' && !o.rep,
    kind = KIND[o.k],
    wide = 320,
    fancy = o.q.rare > 1
  if (fancy) {
    glow(x, 0, 0, 330, r.c, 1)
    if (o.q.rare === 4) box('#ffffff', -172, -212, 344, 424, 50)
    else box(o.q.rare > 2 ? '#ffdf3d' : '#ffffff', -169, -209, 338, 418, 46)
  }
  const myth = o.q.rare === 4
  if (myth) {
    box('#0c0b34', -164, -204, 328, 408, 42)
    rainbow(-160, -200, wide, 400, 38)
    box('#171052', -80, -193, 160, 42, 21)
    box('#171052', -148, 68, 296, 120, 24)
  } else slab(-160, -200, wide, 400, 38, [r.d, shade(r.d, -0.25)])
  text(r.name, 0, -171, 30, '#ffffff')
  x.save()
  x.beginPath()
  x.roundRect(-148, -146, 296, 206, 24)
  x.clip()
  x.fillStyle = '#1c2060'
  x.fillRect(-150, -150, 300, 214)
  x.translate(0, -43)
  beams(12, 0.12, 230, r.c, 0.35, clock * 0.4)
  glow(x, 0, 0, 170, r.c, 1)
  const pop = 1 + 0.5 * Math.exp(-7 * u) * Math.cos(15 * u)
  x.scale(pop, pop)
  if (myth) {
    const s = setOf(o.q.set)
    x.translate(0, 2 + Math.sin(clock * 2.4) * 4)
    x.scale(1.5, 1.5)
    doll({ wing: s.ball, aura: s.aura, rim: s.rim, hat: hats[0] }, { lx: 0, ly: 0 })
  } else if (o.k === 'stars') {
    x.translate(0, -6)
    pile(o.q.rare, 2.1)
  } else if (o.k === 'trail') {
    x.translate(66, 10)
    x.scale(2.5, 2.5)
    curl(o.q, -2, 0, 1.15, 11)
    hero({ ...pose(0, 0), lx: 0.8, ly: -0.3 }, { wing: wings[0], hat: hats[0] })
  } else {
    const z =
      o.k === 'aura'
        ? 1.8
        : o.q.id === 'diamond'
          ? 2.5
          : o.q.rare === 4
            ? 2
            : o.q.back
              ? 1.9
              : o.k === 'hat'
                ? 2.5
                : 2.6
    x.translate(0, o.k === 'hat' ? 26 : 4 + Math.sin(clock * 2.4) * 4)
    x.scale(z, z)
    model(o.k, o.q)
  }
  x.restore()
  x.save()
  x.beginPath()
  x.roundRect(-160, -200, wide, 400, 38)
  x.clip()
  const s = ((clock * (fancy ? 0.55 : 0.3)) % 1.7) * 760 - 460
  x.globalAlpha = fancy ? 0.42 : 0.24
  poly('#ffffff', s, -210, s + 70, -210, s - 90, 210, s - 160, 210)
  if (fancy) poly(o.q.rare > 2 ? '#8ff6ff' : '#ff9cf0', s + 84, -210, s + 108, -210, s - 52, 210, s - 76, 210)
  x.restore()
  let size = 38
  x.font = face(size, 700)
  const w = x.measureText(o.q.name).width
  if (w > 280) size *= 280 / w
  text(o.q.name, 0, o.q.rare === 4 ? 92 : 100, size, '#ffffff')
  if (o.q.rare === 4 && !o.rep) text(setOf(o.q.set).title, 0, 124, 20, '#ffe9a0')
  if (o.k === 'stars') text('Added to your stars', 0, 150, 23, '#ffffff')
  else if (o.rep) text(kind + ' you own, +' + o.back + ' stars', 0, 150, 22, '#ffffff')
  else
    text(
      o.q.rare === 4
        ? 'All ' + piecesOf(setOf(o.q.set)).length + ' pieces'
        : o.q.set
          ? kind + ' of the ' + setOf(o.q.set).name + ' set'
          : kind,
      0,
      150,
      o.q.set ? 21 : 25,
      '#ffffff',
    )
  if (isNew) {
    x.save()
    x.translate(128, -190)
    const k = clamp((u - 0.3) * 6, 0, 1) * (1 + 0.6 * Math.exp(-7 * Math.max(0, u - 0.3)))
    x.rotate(0.16 + Math.sin(clock * 5) * 0.04)
    x.scale(k, k)
    box('#0c0b3440', -50, -20, 100, 46, 23)
    box('#ffdf3d', -50, -24, 100, 46, 23)
    say(x, 'NEW', 0, 0, 27, INK)
    x.restore()
  }
}

const gacha = (cw, ch, low) => {
  const s = roll,
    z = Math.min((ch - 74 * Z) / 232, cw / 200, 3.4),
    hush = s ? 0.24 * ch * (s.done ? 0 : 1) : 0
  if (!s || s.i < 0) {
    const p = 1 + 0.06 * Math.exp(-6 * stand.poke) * Math.cos(22 * stand.poke),
      zoom = s ? 1 + 0.2 * clamp(s.t / LEAD, 0, 1) ** 2 : 1,
      hint = s ? RARE[tease(s)].c : '#ffffff'
    if (s) {
      x.fillStyle = 'rgba(20,22,80,' + 0.72 * clamp(s.t / 0.5, 0, 1) + ')'
      x.fillRect(0, 0, cw, low)
    }
    x.save()
    x.translate(cw / 2, ch - (s ? hush : 16 * Z) - z * 58)
    if (s && s.t > 0.7) {
      x.save()
      x.translate(0, -z * 72)
      beams(13, 0.09, ch, hint, 0.4 * clamp((s.t - 0.7) / 1.2, 0, 1), s.t * 1.7)
      inward(cw, ch, hint, clamp((s.t - 0.7) / 2, 0, 1))
      x.restore()
    }
    x.save()
    x.scale(z * p * zoom, z * (2 - p) * zoom)
    if (s?.chest) {
      x.scale(1.25, 1.25)
      crate(s.t, clamp((s.t - 1.9) / 0.5, 0, 1), s.box)
    } else machine(s ? s.t : 0, !!s, hint)
    x.restore()
    x.restore()
    if (!s) showcase(cw, ch, z)
    if (s) {
      const since = [1.15, 1.6, 2.05, 2.4].slice(0, s.top).filter((q) => s.t >= q),
        hit = since.length ? Math.exp(-8 * (s.t - since.at(-1))) : 0,
        end = clamp((s.t - LEAD + 0.22) / 0.22, 0, 1)
      if (hit > 0.02) {
        x.globalAlpha = hit * (calm ? 0.2 : 0.6)
        x.fillStyle = hint
        x.fillRect(0, 0, cw, low)
        x.globalAlpha = 1
      }
      if (end) {
        x.fillStyle = 'rgba(255,255,255,' + end * (calm ? 0.4 : 1) + ')'
        x.fillRect(0, 0, cw, low)
      }
    }
    return
  }
  const o = s.got[Math.min(s.i, s.got.length - 1)],
    T = cue(),
    head = 70 * Z,
    room = ch - head - (s.done ? 18 : 64) * Z,
    big = Math.min(room, cw * 1.08, 470 * Z),
    f = big / 430
  x.fillStyle = 'rgba(23,27,82,.96)'
  x.fillRect(0, 0, cw, low)
  x.save()
  x.translate(cw / 2, head + room / 2)
  if (s.t < T) waiting(s, cw, low, f)
  else {
    const u = s.t - T,
      r = o.q.rare,
      q = calm ? 0 : (8 + r * 9) * Math.exp(-5 * u)
    x.translate(rnd(-q, q), rnd(-q, q))
    party(o, u, cw, low, f)
    const k = clamp(u / 0.16, 0, 1),
      slam = lerp(2.6, 1, 1 - (1 - k) ** 3) + 0.13 * Math.exp(-6 * u) * Math.sin(20 * u)
    x.scale(slam * f, slam * f)
    x.rotate((1 - k) * -0.5 + Math.sin(clock * 1.3) * 0.012)
    prize(o, u)
  }
  x.restore()
  if (s.t >= T && s.t - T < 0.3) {
    x.fillStyle = 'rgba(255,255,255,' + (1 - (s.t - T) / 0.3) * (calm ? 0.3 : 1) + ')'
    x.fillRect(0, 0, cw, low)
  }
  if (s.t > T + 0.5 && !s.done)
    text(
      s.got.length > 1 ? s.i + 1 + ' of ' + s.got.length : 'Tap to go on',
      cw / 2,
      ch - 34 * Z,
      20 * Z,
      '#ffffffd0',
    )
}

const jump = (n) => {
  const c = RARE[n].c
  thud(1.1 + n * 0.12, 0.6)
  for (const k of [0, 2, 4]) chime(step5(n * 2 + k + 3), 0.2)
  whoosh(300, 4200, 0.4, 0.22)
  buzz([30, 20, 40 + n * 20])
  return c
}

const fanfare = (r) => {
  thud([1.7, 1.4, 1, 0.8, 0.6][r], [0.4, 0.55, 0.85, 1, 1.1][r])
  for (const k of [0, 2, 4]) chime(step5(k + r), 0.4)
  climb5(3 + r, 4 + r * 3, 0.17 + r * 0.02, r > 2 ? 0.75 : 0.5)
  if (r > 0) whoosh(400, 6000, 0.5 + r * 0.2, 0.2 + r * 0.05)
  if (r > 1) for (const k of [0, 3, 5, 7]) chord(step5(k), 0.13 + r * 0.03, 0.02)
  if (r > 2) {
    thud(0.6, 0.8, 0.12)
    for (const k of [0, 3, 5, 8]) chord(step5(k + 2), 0.16, 0.95)
    for (let i = 0; i < 16; i++) chime(step5(8 + ((i * 7) % 8)), 0.07, 0.6 + i * 0.11)
  }
  buzz(
    [
      [25],
      [20, 25, 50],
      [30, 30, 40, 30, 120],
      [60, 30, 60, 30, 80, 30, 260],
      [90, 30, 90, 30, 120, 30, 120, 30, 500],
    ][r],
  )
}

const rolling = (d) => {
  const s = roll
  if (!s) return
  s.t += d
  if (s.done) return
  if (s.i < 0) {
    if (s.t > s.knock) {
      const k = clamp(s.t / LEAD, 0, 1)
      s.knock += lerp(0.26, 0.065, k)
      s.beat = (s.beat || 0) + 1
      chime(step5(Math.floor(k * 9)) / 2, 0.16 + k * 0.22)
      if (s.beat % 2) thud(1.5 + k * 0.8, 0.14 + k * 0.3)
      buzz(5 + k * 12)
    }
    const n = tease(s)
    if (n > (s.seen || 0)) {
      s.seen = n
      jump(n)
    }
    if (s.t > LEAD) {
      s.i = 0
      s.t = 0
      s.seen = 0
      s.knock = 0
      thud(0.9, 0.8)
      whoosh(5000, 200, 0.5, 0.35)
    }
    return
  }
  const T = cue(),
    r = s.got[s.i].q.rare
  if (s.t < T) {
    const n = tease(s),
      quiet = r > 2 && s.t / T > 0.84
    if (s.seen !== n && s.t > 0.2) {
      if (s.seen && n > 1) jump(n)
      s.seen = n
    }
    if (s.t > (s.knock || 0) && !quiet) {
      const j = s.t / T
      s.knock = s.t + lerp(0.2, 0.06, j)
      chime(step5(Math.floor(j * 6) + n), 0.13 + j * 0.14)
      if (r > 1) thud(1.8, 0.1 + j * 0.25)
      buzz(4 + j * 10)
    }
    if (quiet && !s.hush) {
      s.hush = 1
      chime(step5(14), 0.16)
    }
  }
  if (s.t >= T && !s.boom) {
    s.boom = true
    s.knock = 0
    s.seen = 0
    s.hush = 0
    fanfare(r)
  }
  if (s.got.length === 1 && s.t > T + (r === 4 ? 3.6 : 1.3)) finish()
}
