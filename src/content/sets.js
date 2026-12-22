const TEST_STORE = true

const zigzag = (c, k) =>
  poly(
    c,
    3 * k,
    -11 * k,
    -7 * k,
    2 * k,
    -1 * k,
    2 * k,
    -4 * k,
    12 * k,
    8 * k,
    -3 * k,
    1 * k,
    -3 * k,
    6 * k,
    -11 * k,
  )

const flare = (c, k) => {
  x.fillStyle = c
  x.beginPath()
  x.moveTo(0, -12 * k)
  x.bezierCurveTo(9 * k, -3 * k, 8 * k, 8 * k, 0, 8 * k)
  x.bezierCurveTo(-8 * k, 8 * k, -8 * k, -1 * k, 0, -12 * k)
  x.fill()
}

const gem = (c, d, k) => {
  poly(c, -8 * k, -3 * k, -4 * k, -8 * k, 4 * k, -8 * k, 8 * k, -3 * k, 0, 9 * k)
  poly(d, -3 * k, -3 * k, 3 * k, -3 * k, 0, 9 * k)
  poly('#ffffffc0', -8 * k, -3 * k, -4 * k, -8 * k, -1 * k, -8 * k, -3 * k, -3 * k)
}

const along = (ax, ay, bx, by, step, f) => {
  const m = Math.hypot(bx - ax, by - ay) || 1,
    n = Math.max(2, Math.round(m / step)),
    a = Math.atan2(by - ay, bx - ax)
  for (let i = 1; i < n; i++) {
    x.save()
    x.translate(lerp(ax, bx, i / n), lerp(ay, by, i / n))
    x.rotate(a)
    f(i, n)
    x.restore()
  }
}

const sets = [
  {
    id: 'dragon',
    name: 'Dragon',
    price: 'A$4.99',
    sky: ['#2b0a1e', '#8c1c1c', '#ff7a2e'],
    glow: '#ff7a1f',
    accent(f) {
      tone(f / 2, f / 2, 0.5, 'triangle', 0.11)
      whoosh(420, 1500, 0.2, 0.09)
    },
    sparks: ['#ff5a1f', '#ffc83d', '#ff8a2e'],
    bit(i) {
      flare(this.sparks[i % 3], 1)
      flare('#fff3b0', 0.45)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.9, '#ff4a1f70', ax, ay, bx, by)
      ln(w * 0.9, '#ffb02e', ax, ay, bx, by)
      along(ax, ay, bx, by, 17, (i) => {
        const k = 0.75 + 0.3 * Math.sin(clock * 14 + i * 2)
        x.rotate(-Math.PI / 2)
        flare(i % 2 ? '#ff5a1f' : '#ff8a2e', (w / 7) * k)
        flare('#fff0a0', (w / 15) * k)
      })
    },
    flame: [
      ['#c91f1f', 1.05, 1.05],
      ['#ff7a1f', 1, 1],
      ['#ffe27a', 1, 1],
    ],
    comet(big) {
      const f = Math.sin(clock * 20) * 0.35
      for (const e of [-1, 1]) {
        x.save()
        x.scale(1, e)
        x.rotate(0.12 + f * 0.4)
        const k = big ? 1.5 : 0.95
        x.scale(k, k)
        poly('#7a0f1c', -4, -14, -30, -92, -58, -64, -74, -74, -84, -44, -104, -46, -44, -8)
        poly('#ff5a3c', -8, -16, -32, -84, -56, -54, -70, -62, -78, -38, -92, -40, -44, -10)
        ln(3, '#ffb35c', -10, -16, -32, -84)
        ln(2.4, '#ffb35c', -14, -14, -70, -62)
        x.restore()
      }
    },
    ball: {
      id: 'dragon',
      name: 'Dragon',
      a: '#ff6a3c',
      b: '#c9261f',
      eye: '#3a0610',
      aglow: '#ff6a1f',
      back() {
        const f = Math.sin(clock * 7) * 0.22
        both(() => {
          x.save()
          x.translate(17, -4)
          x.rotate(-0.25 + f)
          poly('#7a0f1c', 0, 0, 16, -30, 48, -36, 44, -20, 52, -8, 36, -6, 34, 8, 18, 4)
          poly('#ffa03c', 4, -1, 18, -25, 43, -31, 39, -18, 45, -9, 32, -8, 30, 3, 18, 0)
          ln(2.6, '#7a0f1c', 4, -1, 39, -18)
          ln(2.6, '#7a0f1c', 4, 0, 32, -8)
          x.restore()
        })
      },
      in() {
        for (let i = 0; i < 3; i++)
          for (let j = -2; j < 3; j++)
            arcs(2, '#a8171780', [j * 11 + (i % 2) * 5.5, 13 + i * 6, 6, 0.2, 2.94])
        el(0, 18, 12, 11, '#ffd08a')
        for (const v of [13, 18]) ln(2, '#e89a4a', -9, v, 9, v)
      },
      front() {
        both(() => {
          poly('#7a0f1c', 7, -17, 14, -38, 21, -33, 19, -12)
          poly('#fff0cf', 9, -18, 15, -34, 18, -31, 17, -14)
          disc(4, 8.5, 1.5, '#7a0f1c')
        })
        poly('#ffb02e', -5, -21, 0, -33, 5, -21)
      },
    },
    trail: {
      id: 'dragon',
      name: 'Dragon fire',
      a: '#ff3c1f',
      b: '#ffc23d',
      bit: (q, i) => flare(i % 2 ? '#ff7a1f' : '#ffe27a', 1),
    },
  },
  {
    id: 'storm',
    name: 'Storm',
    price: 'A$4.99',
    sky: ['#070b2e', '#1b2f9c', '#4fb8ff'],
    glow: '#5fc8ff',
    accent(f) {
      tone(f * 4, f * 2, 0.07, 'square', 0.025)
      tone(f * 2, f * 2, 0.1, 'square', 0.022, 0.05)
    },
    sparks: ['#ffe14d', '#8fe9ff', '#ffffff'],
    bit(i) {
      zigzag(this.sparks[i % 3], 1)
    },
    rope(ax, ay, bx, by, w) {
      const m = Math.hypot(bx - ax, by - ay) || 1,
        u = -(by - ay) / m,
        v = (bx - ax) / m,
        n = Math.floor(clock * 24)
      for (const [s, wide, c] of [
        [0, w * 2.2, '#5fc8ff55'],
        [3, w * 0.9, '#8fe9ff'],
        [0, w * 0.55, '#ffffff'],
      ]) {
        const p = [ax, ay]
        for (let i = 1; i < 8; i++) {
          const o = ((((i * 7 + (n + s) * 3) % 5) - 2) * w) / 1.5
          p.push(lerp(ax, bx, i / 8) + u * o, lerp(ay, by, i / 8) + v * o)
        }
        ln(wide, c, ...p, bx, by)
      }
    },
    flame: [
      ['#2b5bff', 1.1, 0.9],
      ['#5fe3ff', 1.05, 0.85],
      ['#ffffff', 1.1, 0.8],
    ],
    comet(big) {
      const n = Math.floor(clock * 22),
        k = big ? 1.5 : 0.95
      for (let j = 0; j < (big ? 5 : 3); j++) {
        const a = Math.PI + (((j * 13 + n * 5) % 11) / 11 - 0.5) * 1.9,
          p = [0, 0]
        for (let i = 1; i < 6; i++) {
          const l = i * 27 * k,
            o = (((i * 7 + n * 3 + j * 5) % 5) - 2) * 7
          p.push(Math.cos(a) * l - Math.sin(a) * o, Math.sin(a) * l + Math.cos(a) * o)
        }
        ln(9, '#5fc8ff66', ...p)
        ln(3.4, j % 2 ? '#ffe14d' : '#ffffff', ...p)
      }
    },
    ball: {
      id: 'storm',
      name: 'Storm',
      a: '#3f58d8',
      b: '#1d2a80',
      eye: '#ffffff',
      aglow: '#5fc8ff',
      back() {
        for (let i = 0; i < 3; i++) {
          const a = clock * 1.9 + (i * TAU) / 3
          x.save()
          x.translate(Math.cos(a) * 39, Math.sin(a) * 39)
          x.rotate(Math.sin(clock * 6 + i) * 0.4)
          glow(x, 0, 0, 20, '#ffe14d', 0.8)
          zigzag('#ffe14d', 0.85)
          x.restore()
        }
      },
      in() {
        puff('#7f97f5', [-15, 19, 10], [0, 22, 12], [16, 18, 10])
        const n = Math.floor(clock * 9)
        if (n % 7 < 2) {
          x.globalAlpha = 0.45
          x.fillStyle = '#ffffff'
          x.fillRect(-30, -30, 60, 60)
          x.globalAlpha = 1
        }
      },
      front() {
        puff('#c9d6ff', [-14, -20, 8], [0, -25, 11], [14, -20, 9])
        puff('#ffffff', [-11, -23, 6], [2, -29, 8], [15, -22, 6])
      },
    },
    trail: {
      id: 'storm',
      name: 'Storm front',
      a: '#2b5bff',
      b: '#a9ecff',
      style: 'volt',
      bit: (q, i) => zigzag(i % 2 ? '#ffe14d' : '#ffffff', 0.9),
    },
  },
  {
    id: 'royal',
    name: 'Royal',
    starter: true,
    price: 'A$2.99',
    sky: ['#1e0a4d', '#6a2bd0', '#ffb84d'],
    glow: '#ffc83d',
    accent(f) {
      ;[2, 3, 4].forEach((k, i) => tone(f * k, f * k, 0.4, 'sine', 0.05, 0.05 + i * 0.05))
    },
    sparks: ['#ffc83d', '#fff0a0', '#ff5f9f'],
    bit(i) {
      if (i % 2) gem('#ff5f9f', '#ff9cc4', 0.9)
      else star5(0, 0, 0.36, '#ffc83d')
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.2, '#a86a00', ax, ay, bx, by)
      along(ax, ay, bx, by, 15, (i) => {
        if (i % 2) {
          el(0, 0, w * 1.25, w * 0.85, '#a86a00')
          el(0, 0, w * 1.05, w * 0.65, '#ffd766')
          el(0, 0, w * 0.55, w * 0.25, '#a86a00')
        } else box('#fff0a0', -w * 0.9, -w * 0.3, w * 1.8, w * 0.6, 3)
      })
    },
    flame: [
      ['#8a4bf0', 1, 1],
      ['#ffb81f', 1, 1],
      ['#fff3b0', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.9
      for (let i = 0; i < 9; i++) {
        const f = (clock * 1.7 + i / 9) % 1
        x.save()
        x.globalAlpha *= 1 - f
        x.translate(-30 - f * 190 * k, Math.sin(i * 2.4) * 44 * k * (0.5 + f))
        x.rotate(clock * 5 + i)
        if (i % 3) star5(0, 0, 0.4 * k, i % 2 ? '#ffc83d' : '#ffffff')
        else gem('#ff5f9f', '#ff9cc4', 1.1 * k)
        x.restore()
      }
    },
    ball: {
      id: 'royal',
      name: 'Royal',
      a: '#a066ff',
      b: '#6a2bd0',
      eye: '#2a0a5c',
      aglow: '#ffc83d',
      back() {
        const s = Math.sin(clock * 3) * 4
        soft('#d92f5c', 4, -17, -6, 17, -6, 30 + s, 34, 10, 30 + s * 0.4, 0, 36, -12, 30, -30 + s, 34)
        ln(7, '#ffffff', -29 + s, 34, -12, 31, 0, 36, 10, 31, 29 + s, 34)
        spots('#3b2b5c', [-20 + s, 33, 1.6], [0, 36, 1.6], [20 + s, 33, 1.6])
      },
      in() {
        disc(0, 21, 9, '#ffc83d')
        x.save()
        x.translate(0, 19)
        gem('#5fe3ff', '#c9f6ff', 0.7)
        x.restore()
      },
      front() {
        x.save()
        x.translate(0, -21)
        poly('#a86a00', -18, 5, -21, -17, -10, -8, 0, -25, 10, -8, 21, -17, 18, 5)
        poly('#ffc83d', -15, 3, -17, -11, -9, -4, 0, -19, 9, -4, 17, -11, 15, 3)
        ln(3, '#fff0a0', -13, 0, 13, 0)
        spots('#ff5f9f', [-19, -16, 3.4], [0, -23, 4], [19, -16, 3.4])
        x.translate(0, -6)
        gem('#5fe3ff', '#c9f6ff', 0.5)
        x.restore()
        const k = Math.max(0, Math.sin(clock * 2.6))
        twinkle(12, -38, 9 * k, '#ffffff')
      },
    },
    trail: {
      id: 'royal',
      name: 'Treasure',
      a: '#8a4bf0',
      b: '#ffd766',
      bit(q, i) {
        if (i % 3) star5(0, 0, 0.27, i % 2 ? '#ffc83d' : '#ffffff')
        else gem('#ff5f9f', '#ff9cc4', 0.75)
      },
    },
  },
]

for (const q of sets) {
  q.ball.need = q.trail.need = ['set', q.id]
  q.ball.rare = q.trail.rare = 3
}
