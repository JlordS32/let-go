const isle = () => {
  mem.isle ??= { seen: 0, own: {}, put: [] }
  return mem.isle
}

const land = () => 210 + Math.min(mem.far || 0, 20) * 4.2

const spot = (u, v) => [u * land() * 0.92, v * land() * 0.3]

const ashore = (u, v) => {
  const m = Math.hypot(u, v)
  return m > 0.9 ? [(u / m) * 0.9, (v / m) * 0.9] : [u, v]
}

let folk = []

const settlers = () => {
  const now = pickOf('wing'),
    l = wings.filter((q) => open(q) && q !== now),
    room = panel === 'isle' ? 15 : 9
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[l[i], l[j]] = [l[j], l[i]]
  }
  folk = [...(panel === 'isle' || !l.length ? [now] : []), ...l.slice(0, room)].map((q, i) => ({
    q,
    me: q === now,
    u: rnd(-0.8, 0.8),
    v: rnd(-0.35, 0.75),
    hop: 0,
    wait: rnd(0.2, 3),
    nap: i > 2 && Math.random() < 0.3 ? rnd(4, 12) : 0,
    love: 0,
    go: null,
  }))
}

const BLOOMS = 70

const bloom = (i, g = 1) => {
  const a = i * 2.39996,
    m = Math.sqrt(((i * 23) % BLOOMS) + 0.5) / Math.sqrt(BLOOMS),
    [u, v] = spot(Math.cos(a) * m * 0.93, Math.sin(a) * m * 0.93)
  if (g <= 0) return
  const k = g < 1 ? g * (1 + 0.8 * Math.sin(g * Math.PI)) : 1
  ln(2, '#35a257', u, v, u, v - 7 * k)
  const c = ['#ffffff', '#ffdf3d', '#ff8fc4', '#b9a2ff'][i % 4]
  spots(c, [u - 3 * k, v - 8 * k, 2.6 * k], [u + 3 * k, v - 8 * k, 2.6 * k], [u, v - 11 * k, 2.6 * k])
  disc(u, v - 8 * k, 1.8 * k, i % 4 === 1 ? '#ffffff' : '#ff9f1f')
}

const lawn = (n) => {
  const key = 'lawn' + land() + '/' + n
  if (lawn.key !== key) {
    delete arts[lawn.key]
    lawn.key = key
  }
  return art(
    key,
    680,
    300,
    (c) =>
      onto(c, () => {
        x.translate(340, 150)
        turf()
        for (let i = 0; i < n; i++) bloom(i)
      }),
    2,
  )
}

const roamers = (d) => {
  if (!folk.length) settlers()
  for (const b of folk) {
    b.love = Math.max(0, b.love - d)
    if (b.nap > 0) {
      b.nap -= d
      continue
    }
    if (b.go) {
      b.hop += d * 2.5
      const n = Math.hypot(b.go[0] - b.u, b.go[1] - b.v),
        s = Math.min(n, d * 0.26)
      b.face = b.go[0] - b.u
      if (n > 0.01) {
        b.u += ((b.go[0] - b.u) / n) * s
        b.v += ((b.go[1] - b.v) / n) * s
      } else if (b.hop % 1 < 0.12) {
        b.go = null
        b.hop = 0
        b.wait = rnd(0.6, 4)
        if (!b.me && Math.random() < 0.14) b.nap = rnd(5, 12)
      }
    } else if ((b.wait -= d) <= 0) b.go = ashore(rnd(-0.85, 0.85), rnd(-0.3, 0.85))
  }
}

const cheerUp = (b) => {
  b.love = 1.4
  b.nap = 0
  b.go = null
  b.hop = 0
  b.wait = 1.6
  const n = Math.floor(Math.random() * 5)
  for (const k of [0, 2, 4]) chime(step5(5 + n + k), 0.26, k * 0.045)
  buzz(12)
}

const snooze = (o) => {
  const key = 'nap' + o.id
  if (cast[key]) return cast[key]
  const c = document.createElement('canvas')
  c.width = c.height = 128
  onto(c.getContext('2d'), () => {
    x.translate(64, 66)
    x.scale(1.75, 1.75)
    doll({ wing: o, hat: hats[0] }, { lx: 0, ly: 1, nap: 1 })
  })
  return (cast[key] = c)
}

const turf = () => {
  const r = land(),
    h = r * 0.34
  el(0, 14, r + 12, h + 8, '#e2b566')
  el(0, 6, r + 12, h + 8, '#ffe2a0')
  el(0, 4, r - 4, h - 4, '#3fa860')
  el(0, -3, r - 4, h - 5, '#6fdc7e')
  el(-r * 0.25, -h * 0.35, r * 0.5, h * 0.36, '#86ea90')
  for (let i = 0; i < 12; i++) {
    const [u, v] = spot(Math.cos(i * 2.4) * 0.7, Math.sin(i * 2.4) * 0.72 * ((i % 3) * 0.3 + 0.4))
    ln(2.4, '#4cc168', u - 4, v - 5, u - 1, v, u + 3, v - 6)
  }
}

const ground = (n, young) => {
  const r = land(),
    h = r * 0.34
  el(0, 20, r + 34, h + 22, '#ffffff66')
  el(0, 16, r + 22 + Math.sin(clock * 1.7) * 4, h + 14, '#d8f7ffb0')
  put(x, lawn(young < 1 ? n - 1 : n), 0, 0)
  if (young < 1 && n) bloom(n - 1, young)
}

const isleFlat = (o) => {
  const l = [],
    far = Math.min(mem.far || 0, keepsakes.length - 1),
    I = isle()
  keepsakes.slice(0, far + 1).forEach((q, i) => {
    const drop = o.born && i > o.born.from ? clamp((o.born.t - (i - o.born.from - 1) * 0.5) * 1.4, 0, 1) : 1
    l.push({ y: q.at[1], f: () => stand1(q, q.at, drop) })
  })
  I.put.forEach((p, i) => {
    const q = decor.find((e) => e.id === p.k)
    if (q) l.push({ y: p.v, f: () => stand1(q, [p.u, p.v], 1, o.held === i) })
  })
  for (const b of folk) l.push({ y: b.v, f: () => dweller(b) })
  l.sort((a, b) => a.y - b.y)
  return l
}

const model5 = (q) =>
  art(
    'stood' + (q.name || q.id),
    200,
    180,
    (c) =>
      onto(c, () => {
        x.translate(100, 150)
        q.draw()
      }),
    2.5,
  )

const stand1 = (q, [u, v], drop = 1, held) => {
  if (!drop) return
  const [px, py] = spot(u, v),
    e = 1 - (1 - drop) ** 2,
    s = 1 + (drop < 1 ? 0.25 * Math.sin(drop * 9) * (1 - drop) : 0)
  x.save()
  x.translate(px, py - (1 - e) * 340)
  if (held) {
    el(0, 0, 42 + Math.sin(clock * 6) * 3, 14, '#ffffff90')
    x.translate(0, -7)
  } else el(0, 1, 24, 6, 'rgba(16,70,50,.22)')
  const k = 0.9 + v * 0.12
  x.scale(k * s, k * (2 - s))
  x.lineCap = x.lineJoin = 'round'
  if (q.live) q.draw()
  else x.drawImage(model5(q), -100, -150, 200, 180)
  x.restore()
}

const dweller = (b) => {
  const [px, py] = spot(b.u, b.v),
    up = b.go
      ? Math.abs(Math.sin(b.hop * Math.PI)) * 24
      : b.love > 0
        ? Math.abs(Math.sin(b.love * 7)) * 30
        : 0,
    idleS = b.nap > 0 ? 0.05 * Math.sin(clock * 1.8 + b.u * 9) - 0.08 : 0.03 * Math.sin(clock * 3 + b.u * 9),
    s = up > 2 ? 0.06 : idleS - 0.03,
    k = 0.8 + b.v * 0.08
  el(px, py + 1, 19 * k * (1 - up / 90), 5 * k, 'rgba(16,70,50,.28)')
  x.save()
  x.translate(px, py - up)
  x.scale(k * (1 - s), k * (1 + s))
  x.translate(0, -22)
  if (b.me && !(b.nap > 0))
    hero(
      { ...pose(0, 0), lx: b.go ? b.face : Math.sin(clock), ly: 0.1, rim: 1 },
      { wing: b.q, hat: pickOf('hat') },
    )
  else x.drawImage(b.nap > 0 ? snooze(b.q) : actor({ k: 'wing', q: b.q }), -36.5, -37.7, 73, 73)
  x.restore()
  if (b.nap > 0)
    for (let i = 0; i < 2; i++) {
      const f = (clock * 0.4 + i / 2 + b.u) % 1
      if (f > 0) {
        x.globalAlpha = 1 - f
        text('z', px + 16 + f * 14, py - 44 - f * 30, 13 + f * 9, '#ffffff')
        x.globalAlpha = 1
      }
    }
  if (b.love > 0)
    for (let i = 0; i < 4; i++) {
      const f = clamp((1.4 - b.love) * 1.1 - i * 0.12, 0, 1)
      if (!f || f === 1) continue
      x.save()
      x.translate(px + Math.sin(i * 2.2) * 26, py - 50 - f * 50)
      x.globalAlpha = 1 - f
      heart(i % 2 ? '#ff5f8f' : '#ffb3cd', 8)
      x.restore()
    }
}

const isleDraw = (o = {}) => {
  x.lineCap = x.lineJoin = 'round'
  ground(Math.min(BLOOMS, mem.stat.runs), o.young ?? 1)
  for (const q of isleFlat(o)) q.f()
}

const isleHome = { y: 0, k: 1, born: null, sink: 0, back: 9 }

const measureHome = () => {
  const b = $('home')?.getBoundingClientRect(),
    v = view()
  if (!b || !b.height) return
  const top = (b.top - v.oy) / v.k,
    room = top - (H / 2 + 60)
  isleHome.k = clamp(room / 350, 0.5, 1)
  isleHome.y = top - (land() * 0.34 + 34) * isleHome.k
}

const isleShore = (d) => {
  if (state === 'ready' && !isleHome.y) measureHome()
  if (state === 'ready') isleHome.sink = 0
  else if (state === 'play' && isleHome.sink < 1) isleHome.sink += d * 1.6
  else return
  if (isleHome.sink >= 1 || !isleHome.y) return
  const I = isle(),
    far = Math.min(mem.far || 0, keepsakes.length - 1)
  if (far > I.seen && !isleHome.born && state === 'ready' && !panel) {
    isleHome.born = { from: I.seen, t: -0.6 }
    I.seen = far
    save()
  }
  if (isleHome.born) {
    const was = isleHome.born.t
    isleHome.born.t += d
    const n = far - isleHome.born.from
    for (let i = 0; i < n; i++) if (was < i * 0.5 + 0.7 && isleHome.born.t >= i * 0.5 + 0.7) landed()
    if (isleHome.born.t > n * 0.5 + 1.2) isleHome.born = null
  }
  if (I.runs !== mem.stat.runs && state === 'ready' && !panel) {
    if (I.runs != null) {
      isleHome.back = -0.5
      for (const b of folk) {
        b.nap = 0
        b.love = 1.4
      }
    }
    I.runs = mem.stat.runs
    save()
  }
  if (isleHome.back < 2) {
    const was = isleHome.back
    isleHome.back += d
    if (was < 0 && isleHome.back >= 0) climb5(4, 4, 0.12)
  }
  roamers(d)
  const e = isleHome.sink ** 2,
    y = isleHome.y + e * 700
  sea(
    x,
    y + 6,
    -60 - view().ox / view().k,
    W + 120 + (view().ox / view().k) * 2,
    H * 1.6 + 800,
    0,
    clock,
    1,
    worlds[0],
  )
  x.save()
  x.translate(300, y)
  x.scale(isleHome.k, isleHome.k)
  isleDraw({ born: isleHome.born, young: clamp(isleHome.back * 1.6, 0, 1) })
  x.restore()
}

const landed = () => {
  thud(1.3, 0.5)
  climb5(5, 6, 0.18)
  buzz([30, 20, 50])
}

const greet = (p) => {
  const k = isleHome.k
  let near = null,
    m = 44
  for (const b of folk) {
    const [u, v] = spot(b.u, b.v),
      d = Math.hypot(300 + u * k - p.x, isleHome.y + (v - 22) * k - p.y) / k
    if (d < m) {
      m = d
      near = b
    }
  }
  if (near) cheerUp(near)
  else show('isle')
}

const onIsle = (p) => {
  if (state !== 'ready' || !isleHome.y) return false
  const u = (p.x - 300) / (land() * isleHome.k),
    v = (p.y - isleHome.y + 14) / (land() * 0.5 * isleHome.k)
  return u * u + v * v < 1
}
