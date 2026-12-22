const LEAD = 2.7,
  WAIT = [0.62, 0.95, 1.7, 3.1],
  HASTY = [0.42, 0.65, 1.4, 2.8]

const cue = () => {
  if (!roll || roll.i < 0) return WAIT[0]
  return (roll.got.length > 1 ? HASTY : WAIT)[roll.got[roll.i].q.rare]
}

const DUSK = { ball: ['#2a0f6b', '#7b1fa8', '#ff3f9a'], style: ['#0a1c6b', '#2b4be0', '#22d3ff'] }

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
  const [deep, mid, hot] = DUSK[booth],
    g = x.createLinearGradient(0, 0, 0, vh)
  g.addColorStop(0, '#0b0730')
  g.addColorStop(0.45, deep)
  g.addColorStop(1, mid)
  x.fillStyle = g
  x.fillRect(0, 0, cw, ch)
  x.save()
  x.translate(cw / 2, vh * 0.5)
  beams(14, 0.1, vh, '#ffffff', 0.05, idle * 0.09)
  beams(9, 0.12, vh, hot, 0.16, -idle * 0.13)
  x.restore()
  glow(x, cw / 2, vh * 0.52, vh * 0.55, hot, 1)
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
  doll(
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
      const f = x.createLinearGradient(0, 0, 0, 100)
      f.addColorStop(0, shade(RARE[r].c, 0.25))
      f.addColorStop(0.5, RARE[r].c)
      f.addColorStop(1, shade(RARE[r].d, -0.25))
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
      x.fillStyle = f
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

const PAINT = {
  ball: ['#ff8fb4', '#ff2f74', '#a80f4b', '#6b0634'],
  style: ['#8fd4ff', '#3a6bff', '#1a2fb8', '#0d1874'],
}

const slab = (px, py, w, h, r, c, down = 1) => {
  const g = down ? x.createLinearGradient(0, py, 0, py + h) : x.createLinearGradient(px, 0, px + w, 0)
  c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q))
  x.fillStyle = g
  x.beginPath()
  x.roundRect(px, py, w, h, r)
  x.fill()
}

const GILT = ['#fff3b0', '#ffc83d', '#c97a06', '#ffd766', '#a85f00']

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
    stock.top = l.filter((o) => o.q.rare === 3)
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
  el(0, 60, 86, 13, 'rgba(6,3,30,.55)')
  glow(x, 0, 60, 90, DUSK[booth][2], 0.8)
  if (busy) glow(x, 0, -74, 100 + mad * 70, hint, 0.9 + mad)
  slab(-62, 40, 124, 20, 8, GILT)
  slab(-56, -22, 112, 70, 14, A)
  slab(
    -56,
    -22,
    112,
    70,
    14,
    ['rgba(0,0,0,.35)', 'rgba(255,255,255,.18)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.4)'],
    0,
  )
  box('#ffffff55', -50, -14, 100, 4, 2)
  x.save()
  x.beginPath()
  x.arc(0, -76, 57, 0, TAU)
  const d = x.createRadialGradient(-14, -96, 6, 0, -76, 58)
  d.addColorStop(0, busy ? '#ffffff' : '#7d6bff')
  d.addColorStop(0.35, busy ? hint : '#4636b8')
  d.addColorStop(1, '#130a45')
  x.fillStyle = d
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
  slab(-37, -148.5, 74, 22, 7, ['#2a0b4f', '#120428'])
  x.save()
  x.shadowBlur = 0
  glow(x, 0, -137, 40, DUSK[booth][2], 1.3)
  text(sign, 0, -136.5, 17, '#fff6cf')
  x.restore()
  const ring = []
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (1.17 + (i * 0.66) / 12)
    if (Math.abs(a - Math.PI * 1.5) > 0.42) ring.push([Math.cos(a) * 65, -76 + Math.sin(a) * 65])
  }
  for (let i = 0; i < 9; i++) ring.push([-56 + i * 14, -24])
  bulbs(ring, busy)
  slab(-46, -6, 38, 44, 10, GILT)
  slab(-42, -2, 30, 36, 7, ['#12021f', '#3a0b4a'])
  if (busy && t > 1.6) glow(x, -27, 18, 30, hint, 1.8)
  box('#ffffff2e', -39, 1, 24, 5, 2.5)
  x.save()
  x.translate(24, 15)
  disc(0, 2, 23, 'rgba(0,0,0,.3)')
  x.beginPath()
  x.arc(0, 0, 22, 0, TAU)
  const m = x.createLinearGradient(-20, -20, 20, 20)
  GILT.forEach((c, i) => m.addColorStop(i / 4, c))
  x.fillStyle = m
  x.fill()
  disc(0, 0, 16.5, '#fff7dc')
  x.rotate(busy ? Math.min(t, 1.1) ** 2 * 11 : Math.sin(idle * 1.2) * 0.14)
  slab(-17, -5.5, 34, 11, 5.5, ['#ffe27a', '#ff9f1f', '#c55c00'])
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
    glow(x, 0, 0, r * 2.4, '#ffb81f', 1.3)
    beams(8, 0.13, r * 1.7, '#ffe27a', 0.4, idle * 0.6 * e)
    disc(0, 0, r, '#1a0c52d8')
    arcs(3 * Z, '#ffcf4d', [0, 0, r])
    arcs(1.4 * Z, '#ffffff99', [0, 0, r - 4 * Z])
    x.save()
    if (o.k === 'trail') x.drawImage(actor(o), -r * 0.95, -r * 0.95, r * 1.9, r * 1.9)
    else {
      const k = (r / 47) * (o.k === 'aura' || o.k === 'wing' ? 0.92 : 1.12)
      x.scale(k, k)
      model(o.k, o.q)
    }
    x.restore()
    x.restore()
  }
}

const tease = (s) => {
  const top = s.i < 0 ? s.top : s.got[s.i].q.rare
  if (s.i < 0) return Math.min(top, s.t < 1.15 ? 0 : s.t < 1.6 ? 1 : s.t < 2.05 ? 2 : 3)
  const f = s.t / cue()
  if (top < 2) return top
  if (top === 2) return f < 0.5 ? 1 : 2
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
    hush = r === 3 && j > 0.84 ? clamp((j - 0.84) / 0.07, 0, 1) : 0,
    land = clamp(s.t / 0.26, 0, 1),
    since = (r === 2 ? [0.5] : r === 3 ? [0.24, 0.5] : []).map((q) => s.t - q * T).filter((q) => q >= 0),
    hit = since.length ? Math.exp(-9 * Math.min(...since)) : 0,
    y = (1 - land * land) * -ch * 0.7,
    quake = calm ? 0 : (j * j * (3 + r * 4) + hit * 16) * (1 - hush)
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
    coffer(s.t, j > 0.8 ? (j - 0.8) * 2.4 : 0)
  } else capsule(n, f * 80)
  x.restore()
  if (hit > 0.02) {
    arcs(12 * f * hit, '#ffffff', [0, 0, f * (90 + (1 - hit) * 330)])
    arcs(22 * f * hit, c, [0, 0, f * (70 + (1 - hit) * 240)])
  }
  if (hush) {
    x.fillStyle = 'rgba(3,1,16,' + hush * 0.93 + ')'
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

const party = (o, u, cw, ch, f) => {
  const r = o.q.rare,
    c = RARE[r],
    far = Math.max(cw, ch),
    out = 1 - Math.exp(-3.2 * u)
  beams(12, 0.13, far, c.c, 0.16 + r * 0.09, clock * 0.25)
  if (r > 0) beams(18, 0.045, far, '#ffffff', 0.08 + r * 0.05, -clock * 0.18)
  if (r > 1) {
    const w = f * (60 + 210 * Math.exp(-2.2 * u) + r * 16),
      g = x.createLinearGradient(-w, 0, w, 0)
    g.addColorStop(0, c.c + '00')
    g.addColorStop(0.5, r > 2 ? '#fff3c0' : '#f0d9ff')
    g.addColorStop(1, c.c + '00')
    x.globalAlpha = 0.35 + 0.65 * Math.exp(-1.7 * u)
    x.fillStyle = g
    x.fillRect(-w, -ch * 1.2, w * 2, ch * 2.4)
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
    kind = { wing: 'Ball', trail: 'Trail', aura: 'Aura', rim: 'Outline', hat: 'Extra', stars: 'Stars' }[o.k],
    wide = 320,
    fancy = o.q.rare > 1
  if (fancy) {
    x.save()
    const g = x.createConicGradient(clock * 2.4, 0, 0),
      l = o.q.rare > 2 ? GILT : ['#ffffff', '#c78bff', '#6a2bff', '#ff8ff0', '#8a4bff']
    ;[...l, l[0]].forEach((c, i) => g.addColorStop(i / l.length, c))
    x.fillStyle = g
    x.beginPath()
    x.roundRect(-169, -209, 338, 418, 46)
    x.fill()
    x.restore()
  }
  slab(-160, -200, wide, 400, 38, [shade(r.c, 0.28), r.c, r.d, shade(r.d, -0.35)])
  text(r.name, 0, -171, 30, '#ffffff')
  x.save()
  x.beginPath()
  x.roundRect(-148, -146, 296, 206, 24)
  x.clip()
  const g = x.createRadialGradient(0, -43, 10, 0, -43, 190)
  g.addColorStop(0, shade(r.d, -0.1))
  g.addColorStop(1, '#0d0833')
  x.fillStyle = g
  x.fillRect(-150, -150, 300, 214)
  x.translate(0, -43)
  beams(12, 0.12, 230, r.c, 0.35, clock * 0.4)
  glow(x, 0, 0, 170, r.c, 1)
  const pop = 1 + 0.5 * Math.exp(-7 * u) * Math.cos(15 * u)
  x.scale(pop, pop)
  if (o.k === 'stars') {
    x.translate(0, -6)
    pile(o.q.rare, 2.1)
  } else if (o.k === 'trail') {
    x.translate(66, 10)
    x.scale(2.5, 2.5)
    curl(o.q, -2, 0, 1.15, 11)
    hero({ ...pose(0, 0), lx: 0.8, ly: -0.3 }, { wing: wings[0], hat: hats[0] })
  } else {
    const z = o.k === 'aura' ? 1.8 : o.q.id === 'diamond' ? 2.5 : o.q.back ? 1.9 : o.k === 'hat' ? 2.5 : 2.6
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
  text(o.q.name, 0, 100, size, '#ffffff')
  if (o.k === 'stars') text('Added to your stars', 0, 150, 23, '#ffffff')
  else if (o.rep) text(kind + ' you own, +' + o.back + ' stars', 0, 150, 22, '#ffffff')
  else text(kind, 0, 150, 25, '#ffffff')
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
      x.fillStyle = 'rgba(5,2,24,' + 0.72 * clamp(s.t / 0.5, 0, 1) + ')'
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
      coffer(s.t, clamp((s.t - 1.9) / 0.5, 0, 1))
    } else machine(s ? s.t : 0, !!s, hint)
    x.restore()
    x.restore()
    if (!s) showcase(cw, ch, z)
    if (s) {
      const since = [1.15, 1.6, 2.05].slice(0, s.top).filter((q) => s.t >= q),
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
  x.fillStyle = 'rgba(6,3,28,.93)'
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
  strike('boom', 1.1 + n * 0.12, 0.6, 0, 0.3)
  for (const k of [0, 2, 4]) strike('bell', step5(n * 2 + k + 3), 0.2, 0, 0.7)
  whoosh(300, 4200, 0.4, 0.22)
  buzz([30, 20, 40 + n * 20])
  return c
}

const fanfare = (r) => {
  strike('boom', [1.7, 1.4, 1, 0.8][r], [0.4, 0.55, 0.85, 1][r], 0, 0.35)
  for (const k of [0, 2, 4]) strike('mallet', step5(k + r), 0.4, 0, 0.5)
  run5(3 + r, 4 + r * 3, 0.17 + r * 0.02, 'bell', r > 2 ? 0.75 : 0.5)
  if (r > 0) whoosh(400, 6000, 0.5 + r * 0.2, 0.2 + r * 0.05)
  if (r > 1) for (const k of [0, 3, 5, 7]) strike('choir', step5(k), 0.13 + r * 0.03, 0.02, 0.7, (k - 3) / 6)
  if (r > 2) {
    strike('boom', 0.6, 0.8, 0.12, 0.5)
    for (const k of [0, 3, 5, 8]) strike('choir', step5(k + 2), 0.16, 0.95, 0.8, (3 - k) / 6)
    for (let i = 0; i < 16; i++)
      strike('bell', step5(8 + ((i * 7) % 8)), 0.07, 0.6 + i * 0.11, 0.7, Math.sin(i * 2) * 0.7)
  }
  buzz([[25], [20, 25, 50], [30, 30, 40, 30, 120], [60, 30, 60, 30, 80, 30, 260]][r])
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
      strike('mallet', step5(Math.floor(k * 9)) / 2, 0.16 + k * 0.22, 0, 0.25, s.beat % 2 ? 0.4 : -0.4)
      if (s.beat % 2) strike('boom', 1.5 + k * 0.8, 0.14 + k * 0.3, 0, 0.1)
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
      strike('boom', 0.9, 0.8, 0, 0.4)
      whoosh(5000, 200, 0.5, 0.35)
    }
    return
  }
  const T = cue(),
    r = s.got[s.i].q.rare
  if (s.t < T) {
    const n = tease(s),
      quiet = r === 3 && s.t / T > 0.84
    if (s.seen !== n && s.t > 0.2) {
      if (s.seen && n > 1) jump(n)
      s.seen = n
    }
    if (s.t > (s.knock || 0) && !quiet) {
      const j = s.t / T
      s.knock = s.t + lerp(0.2, 0.06, j)
      strike('mallet', step5(Math.floor(j * 6) + n), 0.13 + j * 0.14, 0, 0.3)
      if (r > 1) strike('boom', 1.8, 0.1 + j * 0.25, 0, 0.1)
      buzz(4 + j * 10)
    }
    if (quiet && !s.hush) {
      s.hush = 1
      strike('bell', step5(14), 0.16, 0, 1)
    }
  }
  if (s.t >= T && !s.boom) {
    s.boom = true
    s.knock = 0
    s.seen = 0
    s.hush = 0
    fanfare(r)
  }
  if (s.got.length === 1 && s.t > T + 1.3) finish()
}
