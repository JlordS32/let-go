const wings = [
  { id: 'silk', name: 'White', a: '#ffffff', b: '#cfd9ff', need: [] },
  { id: 'ember', name: 'Coral', a: '#ff8f7a', b: '#ea6a5c', need: ['best', 250] },
  { id: 'indigo', name: 'Sky', a: '#8fe6ff', b: '#57c2ee', need: ['lanterns', 100] },
  { id: 'jade', name: 'Mint', a: '#9df2c0', b: '#63d29a', need: ['best', 800] },
  {
    id: 'blossom',
    name: 'Bubblegum',
    a: '#ffb8dc',
    b: '#f088bd',
    mark: 'dots',
    m: '#ffffff',
    need: ['perfects', 100],
  },
  {
    id: 'tiger',
    name: 'Tiger',
    a: '#ffb347',
    b: '#ef8d2a',
    mark: 'stripe',
    m: '#7a3a12',
    need: ['blazes', 10],
  },
  {
    id: 'moon',
    name: 'Midnight',
    a: '#454d9c',
    b: '#313774',
    mark: 'stars',
    m: '#ffdf3d',
    eye: '#ffffff',
    need: ['best', 3000],
  },
  {
    id: 'gold',
    name: 'Gold',
    a: '#ffe25c',
    b: '#f2b41c',
    mark: 'shine',
    m: '#fff8d6',
    need: ['best', 5000],
  },
  ...balls,
  ...premium,
  ...fromSets('ball'),
  ...trophies,
]

const trails = [
  { id: 'silk', name: 'White', a: '#ffffff', b: '#ffffff', need: [] },
  { id: 'sea', name: 'Aqua', a: '#4fd8ff', b: '#c9f6ff', need: ['best', 500] },
  { id: 'ember', name: 'Flame', a: '#ff7a3c', b: '#ffd27a', need: ['blazes', 3] },
  { id: 'jade', name: 'Lime', a: '#6fe08a', b: '#e0ffd0', need: ['perfects', 250] },
  { id: 'petal', name: 'Pink', a: '#ff7ab8', b: '#ffd9ec', need: ['lanterns', 300] },
  { id: 'ice', name: 'Ice', a: '#8fb8ff', b: '#ffffff', rare: 0 },
  { id: 'grape', name: 'Grape', a: '#8a4bf0', b: '#e0b8ff', rare: 0 },
  { id: 'night', name: 'Midnight', a: '#1c2060', b: '#6f8bff', rare: 0 },
  { id: 'sunset', name: 'Sunset', a: '#ff4f8b', b: '#ffc04d', rare: 0 },
  { id: 'fizz', name: 'Fizz', a: '#5cc9ff', b: '#d8f7ff', style: 'dots', rare: 1 },
  { id: 'candy', name: 'Candy stripe', a: '#ff4f7d', b: '#ff8fb0', style: 'candy', rare: 1 },
  { id: 'garden', name: 'Petals', a: '#ff93c4', b: '#ffd9ec', style: 'petal', rare: 1 },
  { id: 'tunes', name: 'Tunes', a: '#5f7bff', b: '#ffdf3d', style: 'note', rare: 1 },
  { id: 'love', name: 'Hearts', a: '#ff5f8f', b: '#ffb8d0', style: 'heart', rare: 2 },
  { id: 'stars', name: 'Stardust', a: '#6f5bff', b: '#ffe14d', style: 'star', rare: 2 },
  { id: 'pixel', name: 'Pixels', a: '#36e6f2', b: '#ff5fd0', style: 'pixel', rare: 2 },
  { id: 'volt', name: 'Lightning', a: '#3f8bff', b: '#c9f1ff', style: 'volt', rare: 2 },
  { id: 'prism', name: 'Rainbow', a: '#ff6b6b', b: '#5cc4ff', style: 'rainbow', rare: 3 },
  { id: 'cosmos', name: 'Galaxy', a: '#5a22b8', b: '#ff7ad1', style: 'spark', rare: 3 },
  { id: 'phoenix', name: 'Phoenix', a: '#ff4a1f', b: '#ffd23d', style: 'star', rare: 3 },
  ...fromSets('trail'),
]

for (const q of trails) q.need ??= ['pull', 1]

const hats = [
  { id: 'none', name: 'Nothing', need: [] },
  { id: 'scarf', name: 'Red scarf', need: ['runs', 10] },
  { id: 'flower', name: 'Flower', need: ['days', 3] },
  { id: 'straw', name: 'Party hat', need: ['best', 1500] },
  { id: 'fox', name: 'Crown', need: ['s', 1] },
  { id: 'shades', name: 'Sunglasses', rare: 1 },
  { id: 'bow', name: 'Bow', rare: 0 },
  { id: 'phones', name: 'Headphones', rare: 2 },
  { id: 'spin', name: 'Propeller cap', rare: 1 },
  { id: 'chef', name: 'Chef hat', rare: 0 },
  { id: 'viking', name: 'Viking helmet', rare: 1 },
  { id: 'wizard', name: 'Wizard hat', rare: 2 },
  { id: 'halo', name: 'Halo', rare: 3 },
  ...fromSets('hat'),
]

for (const q of hats) q.need ??= ['pull', 1]

{
  const put = (l, r, ids) => {
    for (const i of ids.split(' ')) l.find((q) => q.id === i).rare = r
  }
  put(wings, 0, 'silk ember indigo jade melon eight basket tennis peach orange cookie luna dice beach')
  put(wings, 1, 'blossom tiger soccer earth donut burger bear pig frog yarn pumpkin')
  put(wings, 2, 'moon panda cat penguin bee lady bubble ninja sun')
  put(wings, 3, 'gold saturn robot lava galaxy rainbow')
  for (const [i, c] of Object.entries({
    gold: '#ffb81f',
    saturn: '#ff9a5c',
    robot: '#38e1ff',
    lava: '#ff5a1f',
    galaxy: '#a85cff',
    rainbow: '#ff8fd0',
  }))
    wings.find((q) => q.id === i).aglow = c
  trophies.forEach((q, i) => (q.rare = i < 6 ? 1 : i < 14 ? 2 : 3))
  put(trails, 0, 'silk sea')
  put(trails, 1, 'ember jade petal')
  put(hats, 0, 'none scarf')
  put(hats, 1, 'flower straw')
  put(hats, 2, 'fox')
}

const auras = [
  { id: 'none', name: 'No aura', need: [], rare: 0, draw() {} },
  {
    id: 'spark',
    name: 'Sparkles',
    rare: 0,
    draw(t) {
      for (let i = 0; i < 6; i++) {
        const a = t * 0.9 + (i * TAU) / 6,
          r = 35 + Math.sin(t * 3 + i * 2) * 4,
          z = 1.4 + 1.3 * (0.5 + 0.5 * Math.sin(t * 5 + i * 1.9))
        poly(
          '#ffffff',
          Math.cos(a) * r,
          Math.sin(a) * r - z * 2.6,
          Math.cos(a) * r + z,
          Math.sin(a) * r,
          Math.cos(a) * r,
          Math.sin(a) * r + z * 2.6,
          Math.cos(a) * r - z,
          Math.sin(a) * r,
        )
      }
    },
  },
  {
    id: 'suds',
    name: 'Bubbles',
    rare: 0,
    draw(t) {
      for (let i = 0; i < 6; i++) {
        const f = (t * 0.45 + i / 6) % 1,
          u = Math.sin(i * 2.4 + t) * 24,
          v = 26 - f * 66
        x.globalAlpha *= 1
        arcs(2, 'rgba(220,248,255,' + (1 - f) + ')', [u, v, 3 + (i % 3) * 1.6])
      }
    },
  },
  {
    id: 'leaves',
    name: 'Leaves',
    rare: 0,
    draw(t) {
      for (let i = 0; i < 5; i++) {
        const a = t * 1.1 + (i * TAU) / 5
        x.save()
        x.translate(Math.cos(a) * 36, Math.sin(a) * 30)
        x.rotate(a * 2)
        el(0, 0, 6.5, 3, i % 2 ? '#7be07a' : '#3fae5a')
        x.restore()
      }
    },
  },
  {
    id: 'hearts',
    name: 'Hearts',
    rare: 1,
    draw(t) {
      for (let i = 0; i < 5; i++) {
        const f = (t * 0.5 + i / 5) % 1
        x.save()
        x.translate(Math.sin(i * 2.1 + t * 1.3) * 30, 22 - f * 62)
        x.globalAlpha *= Math.min(1, (1 - f) * 2)
        heart(i % 2 ? '#ff5f8f' : '#ff9cc0', 4.5 + (i % 2) * 1.6)
        x.restore()
      }
    },
  },
  {
    id: 'petals',
    name: 'Petals',
    rare: 1,
    draw(t) {
      for (let i = 0; i < 7; i++) {
        const a = -t * 0.8 + (i * TAU) / 7,
          r = 34 + Math.sin(t * 2 + i) * 5
        x.save()
        x.translate(Math.cos(a) * r, Math.sin(a) * r)
        x.rotate(a * 3)
        el(0, 0, 5.5, 3.2, i % 2 ? '#ffc3de' : '#ff93c4')
        x.restore()
      }
    },
  },
  {
    id: 'snow',
    name: 'Snowfall',
    rare: 1,
    draw(t) {
      for (let i = 0; i < 5; i++) {
        const a = t * 0.5 + (i * TAU) / 5
        x.save()
        x.translate(Math.cos(a) * 36, Math.sin(a) * 36)
        x.rotate(t + i)
        flake('#ffffff', 6.5)
        x.restore()
      }
    },
  },
  {
    id: 'notes',
    name: 'Music',
    rare: 1,
    draw(t) {
      for (let i = 0; i < 4; i++) {
        const f = (t * 0.42 + i / 4) % 1
        x.save()
        x.translate((i % 2 ? 1 : -1) * (20 + f * 18), 16 - f * 50)
        x.rotate(Math.sin(t * 3 + i) * 0.25)
        x.globalAlpha *= Math.min(1, (1 - f) * 2.4)
        const c = ['#ffdf3d', '#ff8fc4', '#86e8ff', '#b0f59a'][i]
        ln(2, c, 3, 0, 3, -11, 8, -8)
        el(0, 0, 3.6, 2.7, c, -0.3)
        x.restore()
      }
    },
  },
  {
    id: 'fire',
    name: 'Flames',
    rare: 2,
    draw(t) {
      for (const [n, l, c] of [
        [11, 43, '#ff5a2c'],
        [11, 36, '#ffb52e'],
      ]) {
        x.fillStyle = c
        x.beginPath()
        for (let i = 0; i < n * 2; i++) {
          const a = (i * TAU) / (n * 2) + 0.1,
            r = i % 2 ? 26 : l + Math.sin(t * 11 + i * 2.7) * 4 - Math.sin(a) * 4
          x.lineTo(Math.cos(a) * r, Math.sin(a) * r)
        }
        x.fill()
      }
    },
  },
  {
    id: 'volt',
    name: 'Lightning',
    rare: 2,
    draw(t) {
      const s = Math.floor(t * 11)
      for (let i = 0; i < 4; i++) {
        const a = (i * TAU) / 4 + s * 1.3,
          p = []
        for (let k = 0; k < 4; k++) {
          const r = 25 + k * 6,
            b = a + (((s * 7 + i * 3 + k * 5) % 5) - 2) * 0.13
          p.push(Math.cos(b) * r, Math.sin(b) * r)
        }
        ln(5, '#5fa8ff', ...p)
        ln(2, '#ffffff', ...p)
      }
    },
  },
  {
    id: 'moons',
    name: 'Little moons',
    rare: 2,
    draw(t) {
      x.save()
      x.rotate(-0.35)
      x.strokeStyle = '#ffffff50'
      x.lineWidth = 1.6
      x.beginPath()
      x.ellipse(0, 0, 42, 15, 0, 0, TAU)
      x.stroke()
      for (let i = 0; i < 3; i++) {
        const a = t * 1.6 + (i * TAU) / 3
        disc(Math.cos(a) * 42, Math.sin(a) * 15, 5, ['#ffcf5c', '#8fe6ff', '#ff9cc8'][i])
      }
      x.restore()
    },
  },
  {
    id: 'fly',
    name: 'Butterflies',
    rare: 2,
    draw(t) {
      for (let i = 0; i < 3; i++) {
        const a = t * 0.8 + (i * TAU) / 3,
          f = Math.abs(Math.sin(t * 9 + i))
        x.save()
        x.translate(Math.cos(a) * 38, Math.sin(a * 1.4) * 32)
        x.rotate(a)
        const c = ['#ffcf5c', '#86e8ff', '#ff9cc8'][i]
        both(() => {
          el(4.5 * f, -2.5, 5 * f + 0.6, 4.4, c)
          el(3.5 * f, 3, 3.6 * f + 0.5, 3.2, shade(c, -0.15))
        })
        ln(1.6, INK, 0, -4, 0, 5)
        x.restore()
      }
    },
  },
  {
    id: 'gold',
    name: 'Golden glory',
    rare: 3,
    draw(t) {
      x.save()
      x.rotate(t * 0.5)
      for (let i = 0; i < 12; i++) {
        x.rotate(TAU / 12)
        poly(
          i % 2 ? '#ffe98a' : '#ffc21f',
          -4.5,
          -20,
          4.5,
          -20,
          0,
          i % 2 ? -37 : -45 - Math.sin(t * 4 + i) * 2.5,
        )
      }
      x.restore()
      for (let i = 0; i < 4; i++) {
        const a = -t * 1.2 + (i * TAU) / 4
        x.save()
        x.translate(Math.cos(a) * 46, Math.sin(a) * 46)
        x.scale(0.17, 0.17)
        starPath(x, 27)
        x.fillStyle = '#ffffff'
        x.fill()
        x.restore()
      }
    },
  },
  {
    id: 'prism',
    name: 'Rainbow rings',
    rare: 3,
    draw(t) {
      for (let i = 0; i < 6; i++)
        arcs(3.4, band7[i], [
          0,
          0,
          27 + i * 3.3,
          t * (1.6 - i * 0.12) + i * 0.5,
          t * (1.6 - i * 0.12) + i * 0.5 + 4.4,
        ])
    },
  },
  {
    id: 'cosmos',
    name: 'Galaxy swirl',
    rare: 3,
    draw(t) {
      for (let k = 0; k < 3; k++) {
        x.save()
        x.rotate(-t * 1.1 + (k * TAU) / 3)
        const c = ['#ff7ad1', '#5fd0ff', '#b48cff'][k]
        for (let i = 0; i < 9; i++) {
          const a = i * 0.27,
            r = 25 + i * 2.7
          disc(Math.cos(a) * r, Math.sin(a) * r, 5.2 - i * 0.5, c)
        }
        x.restore()
      }
      for (let i = 0; i < 6; i++) {
        const a = t * 0.7 + (i * TAU) / 6
        disc(Math.cos(a) * (38 + (i % 2) * 8), Math.sin(a) * (38 + (i % 2) * 8), 1.7, '#ffffff')
      }
    },
  },
  ...fromSets('aura'),
]

for (const q of auras) q.need ??= ['pull', 1]

const bits = {
  dots: (q, i) => arcs(2.2, i % 2 ? q.b : '#ffffff', [0, 0, 3.2 + (i % 3) * 1.6]),
  star(q, i) {
    x.rotate(i)
    x.scale(0.24, 0.24)
    starPath(x, 27)
    x.fillStyle = i % 2 ? q.b : '#ffffff'
    x.fill()
  },
  heart(q, i) {
    x.rotate(Math.sin(i) * 0.5)
    heart(i % 2 ? q.a : q.b, 5.6)
  },
  petal(q, i) {
    x.rotate(i * 1.7)
    el(0, 0, 6.4, 3.6, i % 2 ? q.a : q.b)
  },
  pixel(q, i) {
    const z = 5 + (i % 3) * 2
    x.fillStyle = [q.a, q.b, '#ffffff'][i % 3]
    x.fillRect(-z / 2, -z / 2, z, z)
  },
  spark(q, i) {
    poly(i % 3 ? '#ffffff' : q.b, 0, -6, 1.7, -1.7, 6, 0, 1.7, 1.7, 0, 6, -1.7, 1.7, -6, 0, -1.7, -1.7)
  },
  note(q, i) {
    x.rotate(Math.sin(i) * 0.3)
    const c = i % 2 ? q.a : q.b
    ln(2, c, 3, 3, 3, -8, 8, -5)
    el(0, 3, 3.6, 2.7, c, -0.3)
  },
}

const sash = (P, tr, wide, hot, strong, n0 = 0) => {
  const N = P.length
  if (N < 7) return
  const side = (w0, off = 0) => {
    const l = [],
      r = []
    for (let i = 0; i < N; i += 2) {
      const a = P[Math.max(0, i - 2)],
        b = P[Math.min(N - 1, i + 2)],
        vx = b.x - a.x,
        vy = b.y - a.y,
        m = Math.hypot(vx, vy) || 1,
        g = (i / N) ** 1.3,
        u = -vy / m,
        v = vx / m,
        o = off * wide * g,
        w = wide * g * w0
      l.push(P[i].x + u * (o + w), P[i].y + v * (o + w))
      r.unshift(P[i].x + u * (o - w), P[i].y + v * (o - w))
      if (i + 2 >= N)
        for (let j = 1; j < 8; j++) {
          const f = (j * Math.PI) / 8,
            c = w * Math.cos(f),
            t = w * Math.sin(f)
          l.push(P[i].x + u * (o + c) + v * t, P[i].y + v * (o + c) - u * t)
        }
    }
    return [...l, ...r]
  }
  const fillIt = (c, p) => {
    x.fillStyle = c
    x.beginPath()
    for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1])
    x.fill()
  }
  if (hot) {
    fillIt('#ff7a3c88', side(1))
    fillIt('#ffdf3dcc', side(0.42))
    return
  }
  if (tr.style === 'rainbow') band7.forEach((c, i) => fillIt(c + 'd8', side(0.19, (i - 2.5) * 0.36)))
  else {
    fillIt(tr.a + (strong ? '99' : '70'), side(1))
    fillIt(tr.b + (strong ? 'c8' : '90'), side(0.42))
  }
  if (tr.style === 'volt') {
    const p = []
    for (let i = 0; i < N; i += 3)
      p.push(
        P[i].x + ((((i + n0) * 7) % 5) - 2) * 3.2 * (i / N),
        P[i].y + ((((i + n0) * 11) % 5) - 2) * 3.2 * (i / N),
      )
    ln(3, '#ffffff', ...p)
  }
  if (tr.style === 'candy')
    for (let i = 0; i < N; i++)
      if ((i + n0) % 6 === 0 && i > N * 0.25) {
        const g = i / N,
          a = P[Math.max(0, i - 3)],
          b = P[Math.min(N - 1, i + 1)],
          m = Math.hypot(b.x - a.x, b.y - a.y) || 1,
          u = (-(b.y - a.y) / m) * wide * g,
          v = ((b.x - a.x) / m) * wide * g
        ln(4 * g, '#ffffff', P[i].x + u, P[i].y + v, a.x - u, a.y - v)
      }
  const f = tr.bit || bits[tr.style]
  if (f)
    for (let i = 0; i < N; i++) {
      const n = i + n0
      if (n % 5) continue
      const k = n / 5,
        g = i / N
      x.save()
      x.globalAlpha *= Math.min(1, g * 2)
      x.translate(
        P[i].x + Math.sin(k * 2.4) * wide * (1.3 - g * 0.4),
        P[i].y + Math.cos(k * 3.1) * wide * (1.3 - g * 0.4),
      )
      x.scale(0.55 + g * 0.6, 0.55 + g * 0.6)
      f(tr, k)
      x.restore()
    }
}
