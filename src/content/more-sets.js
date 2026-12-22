const shard = (c, d, k) => {
  poly(c, 0, -13 * k, 5 * k, -2 * k, 0, 12 * k, -5 * k, -2 * k)
  poly(d, 0, -13 * k, 5 * k, -2 * k, 0, 12 * k)
}

const wisp = (c, k) => {
  x.fillStyle = c
  x.beginPath()
  x.moveTo(3 * k, -13 * k)
  x.bezierCurveTo(1 * k, -5 * k, 9 * k, -2 * k, 7 * k, 4 * k)
  x.bezierCurveTo(5 * k, 11 * k, -7 * k, 11 * k, -7 * k, 3 * k)
  x.bezierCurveTo(-7 * k, -3 * k, -1 * k, -5 * k, 3 * k, -13 * k)
  x.fill()
}

const pixels = (rows, k, colors, u = 0, v = 0) => {
  const w = rows[0].length
  rows.forEach((r, j) =>
    [...r].forEach((q, i) => {
      if (!colors[q]) return
      x.fillStyle = colors[q]
      x.fillRect(u + (i - w / 2) * k, v + (j - rows.length / 2) * k, k + 0.3, k + 0.3)
    }),
  )
}

const INVADER = ['0100010', '0011100', '0110110', '1111111', '1011101', '1010101']

const COIN8 = ['01110', '11211', '11211', '11211', '11211', '01110']

const bubble7 = (r) => {
  disc(0, 0, r, '#bff4ff66')
  arcs(r * 0.2, '#e4fbff', [0, 0, r])
  disc(-r * 0.35, -r * 0.35, r * 0.22, '#ffffff')
}

const swirl = (list, k, n) => {
  for (let i = 0; i < n; i++) {
    const f = (clock * 1.6 + i / n) % 1
    x.save()
    x.globalAlpha *= 1 - f
    x.translate(-26 - f * 200 * k, Math.sin(i * 2.4 + f * 4) * 42 * k * (0.5 + f))
    x.rotate(i + clock * 3)
    list(i, k)
    x.restore()
  }
}

sets.push(
  {
    id: 'frost',
    name: 'Frost',
    price: 'A$4.99',
    sky: ['#0c2a5e', '#1f6fc4', '#a9ecff'],
    glow: '#8fe9ff',
    accent(f) {
      tone(f * 4, f * 4, 0.5, 'sine', 0.05)
      tone(f * 6, f * 6, 0.35, 'sine', 0.03, 0.06)
    },
    sparks: ['#ffffff', '#a9ecff', '#5cc4ff'],
    bit(i) {
      if (i % 2) shard('#ffffff', '#8fdcff', 0.8)
      else flake('#e4fbff', 8)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.8, '#5cc4ff70', ax, ay, bx, by)
      ln(w * 0.8, '#ffffff', ax, ay, bx, by)
      along(ax, ay, bx, by, 14, (i) => {
        x.rotate(i % 2 ? 0 : Math.PI)
        poly(i % 3 ? '#d8f7ff' : '#8fdcff', -w * 0.6, 0, w * 0.6, 0, 0, w * (1.6 + (i % 3) * 0.5))
      })
    },
    flame: [
      ['#1f6fc4', 1, 1],
      ['#5cd0ff', 1, 1],
      ['#ffffff', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.9
      swirl((i) => (i % 2 ? shard('#ffffff', '#8fdcff', 1.6 * k) : flake('#ffffff', 13 * k)), k, 10)
    },
    ball: {
      id: 'frost',
      name: 'Frost queen',
      a: '#d3f5ff',
      b: '#7cc8f5',
      eye: '#123a78',
      aglow: '#6fdcff',
      back() {
        const f = Math.sin(clock * 5) * 0.12
        both(() => {
          x.save()
          x.translate(18, -2)
          x.rotate(f - 0.1)
          poly('#2f86d8', 0, 2, 12, -28, 34, -40, 30, -20, 50, -18, 34, -4, 42, 12, 20, 10)
          poly('#c9f3ff', 3, 0, 14, -24, 29, -33, 25, -17, 42, -15, 29, -4, 35, 8, 19, 7)
          ln(2, '#5cb4ee', 3, 0, 29, -33)
          ln(2, '#5cb4ee', 3, 0, 42, -15)
          ln(2, '#5cb4ee', 3, 2, 35, 8)
          x.restore()
        })
      },
      in() {
        poly('#ffffff70', -30, 8, -16, 16, -6, 9, 4, 18, 14, 9, 30, 14, 30, 34, -30, 34)
        poly('#ffffff', -30, 16, -18, 22, -8, 15, 3, 23, 14, 16, 30, 20, 30, 34, -30, 34)
      },
      front() {
        x.save()
        x.translate(0, -20)
        for (const [u, t, k] of [
          [-16, -0.42, 0.75],
          [16, 0.42, 0.75],
          [-8, -0.2, 1],
          [8, 0.2, 1],
          [0, 0, 1.35],
        ]) {
          x.save()
          x.translate(u, Math.abs(u) * 0.22 - 5 * k)
          x.rotate(t)
          shard('#ffffff', '#6fc4ff', k)
          x.restore()
        }
        x.restore()
        both(() => el(15, 9, 3.6, 2.4, '#ff9cc8'))
        twinkle(17, -30, 8 * Math.max(0, Math.sin(clock * 2.4)), '#ffffff')
      },
    },
    trail: {
      id: 'frost',
      name: 'Blizzard',
      a: '#3f9cf0',
      b: '#e4fbff',
      bit: (q, i) => (i % 2 ? shard('#ffffff', '#8fdcff', 0.7) : flake('#ffffff', 7)),
    },
  },
  {
    id: 'spirit',
    name: 'Spirit fox',
    price: 'A$4.99',
    sky: ['#24104a', '#7a2f9c', '#ff9cc8'],
    glow: '#6ff0ff',
    accent(f) {
      tone(f * 3, f * 3, 0.6, 'sine', 0.05)
      tone(f * 1.5, f * 1.5, 0.5, 'triangle', 0.05, 0.07)
    },
    sparks: ['#6ff0ff', '#ff8fc4', '#ffffff'],
    bit(i) {
      if (i % 2) wisp('#6ff0ff', 0.8)
      else el(0, 0, 7, 3.8, '#ff9cc8', 0.4)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.7, '#ff5f7a', ax, ay, bx, by)
      along(ax, ay, bx, by, 9, (i) => ln(w * 0.45, '#ffffff', -3, -w * 0.7, 3, w * 0.7))
    },
    flame: [
      ['#7a4bff', 1, 1],
      ['#5fe3ff', 1, 1],
      ['#ffffff', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.9
      swirl((i) => (i % 2 ? wisp('#8ff6ff', 1.7 * k) : el(0, 0, 12 * k, 6 * k, '#ff9cc8')), k, 11)
    },
    ball: {
      id: 'spirit',
      name: 'Spirit fox',
      a: '#ffffff',
      b: '#dfe4ff',
      eye: '#5a1450',
      aglow: '#6ff0ff',
      back() {
        for (let i = -2; i < 3; i++) {
          x.save()
          x.translate(0, 8)
          x.rotate(i * 0.62 + Math.sin(clock * 2.6 + i) * 0.1)
          el(0, -32, 9, 21, '#b9c4ff')
          el(0, -31, 7, 19, '#ffffff')
          el(0, -45, 5.4, 8, '#6fdcff')
          x.restore()
        }
      },
      in() {
        both(() => {
          el(18, 14, 11, 8, '#ffd3e6')
          ln(3, '#ff4f7d', 14, -13, 21, -17)
        })
        el(0, -15, 3, 5, '#ff4f7d')
      },
      front() {
        both(() => {
          poly('#dfe4ff', 5, -20, 21, -40, 25, -12)
          poly('#ff8fb8', 11, -21, 20, -33, 21, -15)
          ln(2, '#ff4f7d', 17, 7, 25, 5)
          ln(2, '#ff4f7d', 17, 10, 25, 11)
        })
        for (let i = 0; i < 2; i++) {
          const a = clock * 1.7 + i * Math.PI
          x.save()
          x.translate(Math.cos(a) * 41, Math.sin(a) * 26 - 2)
          glow(x, 0, 0, 20, '#5fe3ff', 0.8)
          wisp('#6ff0ff', 0.8)
          wisp('#ffffff', 0.4)
          x.restore()
        }
      },
    },
    trail: {
      id: 'spirit',
      name: 'Fox fire',
      a: '#8a5bff',
      b: '#a9f6ff',
      bit: (q, i) => (i % 2 ? wisp('#6ff0ff', 0.8) : el(0, 0, 6, 3.4, '#ff9cc8', i)),
    },
  },
  {
    id: 'cabinet',
    name: 'Arcade',
    won: true,
    sky: ['#0b0a2a', '#2a1a6e', '#ff4fd0'],
    glow: '#5ff4ff',
    accent(f) {
      tone(f, f, 0.06, 'square', 0.03)
      tone(f * 1.5, f * 1.5, 0.06, 'square', 0.03, 0.06)
      tone(f * 2, f * 2, 0.1, 'square', 0.03, 0.12)
    },
    sparks: ['#ffdf3d', '#5ff4ff', '#ff4fd0'],
    bit(i) {
      if (i % 3) {
        x.fillStyle = this.sparks[i % 3]
        x.fillRect(-5, -5, 10, 10)
      } else pixels(COIN8, 3.4, { 1: '#ffdf3d', 2: '#ffffff' })
    },
    rope(ax, ay, bx, by, w) {
      along(ax, ay, bx, by, 13, (i) => {
        const on = (i + Math.floor(clock * 12)) % 3
        x.fillStyle = ['#ffdf3d', '#5ff4ff', '#ff4fd0'][on]
        const z = on ? w * 1.1 : w * 1.6
        x.fillRect(-z / 2, -z / 2, z, z)
      })
    },
    flame: [
      ['#ff4fd0', 1, 1],
      ['#5ff4ff', 1, 1],
      ['#ffffff', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.9
      for (let i = 0; i < 9; i++) {
        const f = (clock * 1.5 + i / 9) % 1
        x.save()
        x.globalAlpha *= 1 - f
        x.translate(-34 - Math.floor(f * 12) * 17 * k, (((i * 5) % 7) - 3) * 13 * k)
        pixels(INVADER, 3.4 * k, { 1: this.sparks[i % 3] })
        x.restore()
      }
    },
    ball: {
      id: 'cabinet',
      name: 'Arcade',
      a: '#3a2a9c',
      b: '#241a6e',
      eye: '#5ff4ff',
      aglow: '#ff4fd0',
      back() {
        both(() => {
          box('#ff4fd0', 23, -12, 13, 24, 5)
          box('#ffffff', 26, -8, 4, 16, 2)
        })
      },
      in() {
        box('#0b0a2a', -23, -14, 46, 25, 7)
        x.fillStyle = '#ffffff14'
        for (let i = -12; i < 10; i += 4) x.fillRect(-23, i, 46, 1.6)
        pixels(INVADER, 1.9, { 1: '#ff4fd0' }, 0, 19)
      },
      front() {
        ln(4, '#c9d3fb', 0, -23, 0, -34)
        disc(0, -37 + Math.abs(Math.sin(clock * 4)) * 1.5, 6.5, '#ff3f5f')
        disc(-2, -39, 2, '#ffffff')
        both((e) => disc(16, 17, 3.4, e < 0 ? '#ffdf3d' : '#5ff4ff'))
        const n = Math.floor(clock * 3) % 4
        if (n < 2) {
          x.save()
          x.translate(27, -30 - n * 4)
          pixels(COIN8, 2.6, { 1: '#ffdf3d', 2: '#ffffff' })
          x.restore()
        }
      },
    },
    trail: {
      id: 'cabinet',
      name: 'High score',
      a: '#ff4fd0',
      b: '#5ff4ff',
      bit(q, i) {
        if (i % 3) {
          x.fillStyle = i % 2 ? '#ffdf3d' : '#ffffff'
          x.fillRect(-4, -4, 8, 8)
        } else pixels(INVADER, 1.9, { 1: '#ffdf3d' })
      },
    },
  },
  {
    id: 'angler',
    name: 'Deep sea',
    won: true,
    sky: ['#04142e', '#0b4a6e', '#2fd0c0'],
    glow: '#7dffd8',
    accent(f) {
      tone(f, f * 2.2, 0.12, 'sine', 0.09)
      tone(f * 1.5, f * 3, 0.1, 'sine', 0.06, 0.09)
    },
    sparks: ['#7dffd8', '#5fd0ff', '#fff3a0'],
    bit(i) {
      if (i % 3) bubble7(4 + (i % 3) * 2)
      else disc(0, 0, 4, '#fff3a0')
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.3, '#0f7a72', ax, ay, bx, by)
      ln(w * 0.5, '#4fe0b8', ax, ay, bx, by)
      along(ax, ay, bx, by, 15, (i) => {
        x.rotate((i % 2 ? 1 : -1) * (0.9 + Math.sin(clock * 3 + i) * 0.2))
        el(w * 1.1, 0, w * 1.1, w * 0.45, i % 2 ? '#2fb89c' : '#4fe0b8')
      })
    },
    flame: [
      ['#0f7ac4', 1, 1],
      ['#2fe0d0', 1, 1],
      ['#e4fff8', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.9
      swirl((i) => bubble7((7 + (i % 3) * 4) * k), k, 12)
    },
    ball: {
      id: 'angler',
      name: 'Anglerfish',
      a: '#22659c',
      b: '#123f73',
      eye: '#fff3a0',
      aglow: '#7dffd8',
      back() {
        const f = Math.sin(clock * 8) * 0.25
        both(() => {
          x.save()
          x.translate(23, 4)
          x.rotate(f)
          poly('#0d2f5c', 0, -9, 20, -17, 15, -3, 23, 7, 0, 10)
          poly('#2fb8c4', 2, -5, 14, -11, 10, -2, 16, 5, 2, 6)
          x.restore()
        })
      },
      in() {
        el(0, 21, 21, 11, '#0a1f42')
        for (let i = -2; i < 3; i++) poly('#ffffff', i * 7 - 3.4, 12.5, i * 7 + 3.4, 12.5, i * 7, 20)
        for (let i = -1; i < 3; i++) poly('#ffffff', i * 7 - 6.6, 29, i * 7 - 0.4, 29, i * 7 - 3.5, 22)
        spots('#4fe0d0', [-19, -11, 2], [-14, -17, 1.6], [19, -11, 2], [14, -17, 1.6])
      },
      front() {
        const s = Math.sin(clock * 2.3) * 4
        ln(6, '#0d2f5c', 0, -23, 5 + s * 0.3, -37, 19 + s, -42)
        ln(3, '#2f86b8', 0, -23, 5 + s * 0.3, -37, 19 + s, -42)
        glow(x, 24 + s, -36, 30, '#fff3a0', 0.95)
        disc(24 + s, -36, 7.5, '#ffdf5c')
        disc(22 + s, -38, 3, '#ffffff')
      },
    },
    trail: {
      id: 'angler',
      name: 'Deep current',
      a: '#1478b0',
      b: '#7dffd8',
      bit: (q, i) => bubble7(3.5 + (i % 3) * 1.6),
    },
  },
  {
    id: 'phantom',
    name: 'Phantom',
    won: true,
    sky: ['#0e0a22', '#3a2470', '#7dff9c'],
    glow: '#7dff9c',
    accent(f) {
      tone(f * 2, f * 1.9, 0.5, 'sine', 0.06)
      tone(f * 2.02, f * 1.6, 0.6, 'sine', 0.05, 0.05)
    },
    sparks: ['#7dff9c', '#c9ffd8', '#a07cff'],
    bit(i) {
      wisp(this.sparks[i % 3], 0.9)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.5, '#3a2470', ax, ay, bx, by)
      along(ax, ay, bx, by, 15, (i) => {
        if (i % 2) {
          el(0, 0, w * 1.3, w * 0.95, '#3a2470')
          el(0, 0, w * 0.75, w * 0.35, '#7dff9c')
        } else box('#a07cff', -w * 1.1, -w * 0.28, w * 2.2, w * 0.56, 3)
      })
    },
    flame: [
      ['#4a2a9c', 1, 1],
      ['#4fe07a', 1, 1],
      ['#e4ffe8', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.9
      swirl(
        (i) => {
          x.rotate(-i - clock * 3 - Math.PI / 2)
          wisp(this.sparks[i % 3], 2 * k)
        },
        k,
        10,
      )
    },
    ball: {
      id: 'phantom',
      name: 'Phantom',
      a: '#2c1f5c',
      b: '#1a1240',
      eye: '#7dff9c',
      aglow: '#7dff9c',
      back() {
        const p = [-28, -8]
        for (let i = 0; i <= 6; i++) {
          p.push(-28 + i * 9.3, (i % 2 ? 30 : 44) + Math.sin(clock * 5 + i * 1.4) * 4)
        }
        p.push(28, -8)
        soft('#6a48c8', 6, ...p)
      },
      in() {
        arcs(9, '#6a48c8', [0, 2, 26, Math.PI * 0.86, Math.PI * 2.14])
      },
      front() {
        x.save()
        x.translate(0, -3)
        poly('#6a48c8', -24, -14, 0, -36, 24, -14, 12, -21, 0, -23, -12, -21)
        x.restore()
        disc(0, 24, 5.5, '#ffdf3d')
        disc(0, 24, 2.6, '#1a1240')
        for (let i = 0; i < 3; i++) {
          const f = (clock * 0.6 + i / 3) % 1
          x.save()
          x.globalAlpha *= Math.sin(f * Math.PI)
          x.translate([-34, 35, -28][i] + Math.sin(clock * 3 + i) * 3, 16 - f * 44)
          wisp('#7dff9c', 0.7)
          x.restore()
        }
      },
    },
    trail: {
      id: 'phantom',
      name: 'Haunting',
      a: '#5a38c0',
      b: '#9cffb4',
      bit: (q, i) => wisp(i % 2 ? '#7dff9c' : '#c9ffd8', 0.8),
    },
  },
)

for (const q of sets) {
  q.ball.set = q.trail.set = q.id
  q.ball.need = q.won ? ['egg', 1] : ['set', q.id]
  q.trail.need = q.won ? ['pull', 1] : ['set', q.id]
  q.ball.rare = q.trail.rare = 3
}

const inPlay = sets.filter((q) => MONEY || q.won)
