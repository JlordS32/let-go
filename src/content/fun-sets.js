const doubloon = (k) => {
  const w = Math.max(0.25, Math.abs(Math.cos(clock * 4)))
  x.save()
  x.scale(w, 1)
  disc(0, 0, 9 * k, '#c97a06')
  disc(0, 0, 7.6 * k, '#ffd23d')
  star5(0, -0.6 * k, 0.17 * k, '#fff3b0')
  x.restore()
}

const sweet = (c, d, k) => {
  both(() => poly(d, 6 * k, 0, 14 * k, -6 * k, 14 * k, 6 * k))
  disc(0, 0, 8 * k, c)
  arcs(2.4 * k, '#ffffff', [0, 0, 4.6 * k, 0.3, 2.2], [0, 0, 4.6 * k, 3.4, 5.3])
}

const paw = (c, k) => {
  poly(
    c,
    -7 * k,
    8 * k,
    -11 * k,
    -6 * k,
    -5 * k,
    -1 * k,
    0,
    -12 * k,
    5 * k,
    -1 * k,
    11 * k,
    -6 * k,
    7 * k,
    8 * k,
  )
}

const blade = (k) => {
  poly('#e8f0ff', -2.6 * k, -13 * k, 0, -17 * k, 2.6 * k, -13 * k, 2.6 * k, 5 * k, -2.6 * k, 5 * k)
  poly('#a9bbe6', 0, -17 * k, 2.6 * k, -13 * k, 2.6 * k, 5 * k, 0, 5 * k)
  box('#ffc83d', -7 * k, 4 * k, 14 * k, 3 * k, 1.5 * k)
  box('#8a4a1f', -1.6 * k, 7 * k, 3.2 * k, 6 * k, 1.4 * k)
}

const planetoid = (c, d, k) => {
  disc(0, 0, 7 * k, c)
  disc(-2 * k, -2 * k, 2.6 * k, '#ffffff80')
  hoop(d, 2.4 * k, 12.5 * k, 3.6 * k, -0.35, -0.25, Math.PI + 0.25)
}

sets.push(
  {
    id: 'knight',
    name: 'Knight',
    won: true,
    sky: ['#14224a', '#38589c', '#ffc83d'],
    glow: '#c9dcff',
    accent(f) {
      tone(f * 4, f * 3.96, 0.3, 'square', 0.018)
      tone(f * 5.3, f * 5.3, 0.4, 'triangle', 0.05, 0.02)
    },
    sparks: ['#ffffff', '#ffc83d', '#a9c4ff'],
    bit(i) {
      if (i % 3) twinkle(0, 0, 9, this.sparks[i % 3])
      else blade(0.75)
    },
    rope(ax, ay, bx, by, w) {
      along(ax, ay, bx, by, 13, (i) => {
        if (i % 2) hoop('#5c72a8', w * 0.55, w * 1.35, w * 0.85, 0)
        if (i % 2) hoop('#e8f0ff', w * 0.28, w * 1.35, w * 0.85, 0)
        else box('#c3d2f5', -w * 1.2, -w * 0.32, w * 2.4, w * 0.64, 3)
      })
    },
    flame: [
      ['#3f62c4', 1, 1],
      ['#a9c4ff', 1, 1],
      ['#ffffff', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.5 : 1
      for (const [i, e] of [-1, 0, 1].entries()) {
        x.save()
        x.translate(-52 * k - (i % 2 ? 36 * k : 0), e * 40 * k + Math.sin(clock * 9 + i) * 4)
        x.rotate(Math.PI / 2)
        ln(5 * k, '#ffffff50', 0, 16 * k, 0, 74 * k)
        blade(2.1 * k)
        x.restore()
      }
    },
    ball: {
      id: 'knight',
      name: 'Knight',
      a: '#c9d6f2',
      b: '#8fa3d0',
      eye: '#ffdf5c',
      aglow: '#a9c4ff',
      back() {
        const s = Math.sin(clock * 3) * 4
        soft('#c22b4a', 4, -15, -8, 15, -8, 27 + s, 36, 9, 29, 0, 38, -9, 29, -27 + s, 36)
        for (let i = 0; i < 5; i++)
          el(
            -4 - i * 5,
            -31 - Math.sin(i * 0.9) * 7 + Math.sin(clock * 4 + i) * 1.5,
            8 - i * 0.5,
            7 - i * 0.7,
            i % 2 ? '#ff5f7a' : '#e0304f',
          )
      },
      in() {
        box('#18234a', -21, -8, 42, 17, 6)
        for (let i = -3; i < 4; i++) box('#8fa3d0', i * 5.6 - 1.2, 13, 2.4, 9, 1.2)
        ln(3, '#ffffff', 0, -26, 0, -9)
      },
      front() {
        soft('#ffc83d', 2, -22, -10, 22, -10, 20, -14, -20, -14)
        both(() => disc(22, -1, 4.4, '#ffc83d'))
        x.save()
        x.translate(31, 8 + Math.sin(clock * 2.6) * 2)
        x.rotate(0.35)
        blade(1.5)
        x.restore()
        x.save()
        x.translate(-29, 13 + Math.sin(clock * 2.6 + 1) * 2)
        soft('#ffc83d', 3, -10, -12, 10, -12, 9, 4, 0, 14, -9, 4)
        poly('#c22b4a', -9, -11, 9, -11, 8, 3, 0, 12, -8, 3)
        star5(0, -1, 0.26, '#ffffff')
        x.restore()
      },
    },
    trail: {
      id: 'knight',
      name: 'Charge',
      a: '#5c7fd8',
      b: '#ffffff',
      bit: (q, i) => (i % 3 ? twinkle(0, 0, 8, i % 2 ? '#ffc83d' : '#ffffff') : blade(0.7)),
    },
  },
  {
    id: 'pirate',
    name: 'Pirate',
    won: true,
    sky: ['#06283a', '#0f6a7a', '#ffd23d'],
    glow: '#ffd23d',
    accent(f) {
      tone(f * 3, f * 3, 0.12, 'triangle', 0.06)
      tone(f * 4, f * 4, 0.25, 'triangle', 0.06, 0.07)
      thud(1.4, 0.1)
    },
    sparks: ['#ffd23d', '#ff4f5f', '#ffffff'],
    bit(i) {
      if (i % 3) doubloon(0.9)
      else gem('#ff4f5f', '#ff9ca0', 0.8)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.8, '#5a3414', ax, ay, bx, by)
      ln(w * 1.3, '#d9a566', ax, ay, bx, by)
      along(ax, ay, bx, by, 9, () => ln(w * 0.35, '#8a5626', -w * 0.5, -w * 0.6, w * 0.5, w * 0.6))
    },
    flame: [
      ['#8a1f2e', 1, 1],
      ['#ff8a2e', 1, 1],
      ['#ffe27a', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.95
      swirl((i) => (i % 3 ? doubloon(1.5 * k) : gem('#3fe0a0', '#b0ffd8', 1.3 * k)), k, 13)
    },
    ball: {
      id: 'pirate',
      name: 'Captain',
      a: '#ffd0a0',
      b: '#eaa56a',
      eye: '#3a1a10',
      aglow: '#ffb03d',
      back() {
        x.save()
        x.translate(26, -16)
        x.rotate(Math.sin(clock * 5) * 0.06)
        poly('#ff4f3d', 0, 6, 3, -14, 13, -20, 19, -10, 12, 8)
        poly('#3f8bff', 4, 6, 15, -8, 20, 2, 10, 12)
        poly('#ffd23d', 11, -14, 21, -11, 13, -7)
        disc(9, -13, 2, '#1c2060')
        x.restore()
        x.save()
        x.translate(-24, 16)
        x.rotate(-0.9)
        poly('#e8f0ff', -3, 0, -5, -26, 4, -35, 5, 0)
        ln(4, '#ffc83d', -8, 0, 9, 0)
        x.restore()
      },
      in() {
        soft('#5a2a14', 3, -26, 10, -15, 8, -6, 13, 6, 13, 15, 8, 26, 10, 18, 26, 0, 31, -18, 26)
        ln(3, '#ffffff', -6, 17, 0, 19, 6, 17)
      },
      front() {
        ln(2.6, '#1a1230', -24, -9, 24, -3)
        el(8.5, 0, 8, 8.5, '#1a1230')
        soft('#1a1230', 5, -30, -13, -19, -29, 0, -36, 19, -29, 30, -13, 0, -18)
        ln(2.6, '#ffc83d', -30, -13, 0, -18, 30, -13)
        x.save()
        x.translate(0, -26)
        disc(0, -1, 5, '#ffffff')
        box('#ffffff', -3, 2, 6, 4, 1.5)
        spots('#1a1230', [-2, -1, 1.3], [2, -1, 1.3])
        x.restore()
        arcs(2.2, '#ffc83d', [-23, 13, 4])
      },
    },
    trail: {
      id: 'pirate',
      name: 'Plunder',
      a: '#0f8a8a',
      b: '#ffe27a',
      bit: (q, i) => (i % 3 ? doubloon(0.85) : gem('#ff4f5f', '#ff9ca0', 0.8)),
    },
  },
  {
    id: 'dino',
    name: 'Dino',
    won: true,
    sky: ['#12381f', '#2f8a3f', '#ff9a3d'],
    glow: '#9dff5c',
    accent(f) {
      tone(f / 2, f / 3, 0.22, 'sawtooth', 0.04)
      thud(1.1, 0.16)
    },
    sparks: ['#8fe04a', '#ff9a3d', '#fff0a0'],
    bit(i) {
      if (i % 2) paw(this.sparks[i % 3], 0.75)
      else leafy(0.9)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.5, '#2a5a1f', ax, ay, bx, by)
      ln(w * 0.7, '#6fc03f', ax, ay, bx, by)
      along(ax, ay, bx, by, 17, (i) => {
        x.rotate(i % 2 ? 0.9 : -2.2)
        x.translate(w, 0)
        leafy(w / 9)
      })
    },
    flame: [
      ['#2f8a3f', 1, 1],
      ['#ff8a2e', 1, 1],
      ['#fff0a0', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.45 : 0.95
      for (let i = 0; i < 6; i++) {
        const u = -46 - i * 36 * k,
          v = (i % 2 ? 22 : -22) * k
        x.save()
        x.globalAlpha *= clamp(1.1 - i / 6, 0, 1)
        x.translate(u - ((clock * 150) % 36), v)
        x.rotate(-Math.PI / 2)
        paw(i % 2 ? '#ff9a3d' : '#8fe04a', 1.7 * k)
        x.restore()
      }
    },
    ball: {
      id: 'dino',
      name: 'Dino',
      a: '#7fdc4f',
      b: '#46ac35',
      eye: '#16381a',
      aglow: '#9dff5c',
      back() {
        const s = Math.sin(clock * 3) * 0.12
        x.save()
        x.translate(-18, 14)
        x.rotate(s)
        soft('#46ac35', 4, 4, -10, -16, -2, -36, -14, -28, 6, -10, 14, 6, 12)
        for (let i = 0; i < 3; i++)
          poly('#ff9a3d', -8 - i * 8, -5 - i * 3, -15 - i * 8, -17 - i * 3, -17 - i * 7, -6 - i * 3)
        x.restore()
        for (let i = 0; i < 5; i++) {
          x.save()
          x.rotate(-1.25 + i * 0.5)
          poly('#d8611f', -9, -20, 0, -40, 9, -20)
          poly('#ff9a3d', -6, -20, 0, -35, 6, -20)
          x.restore()
        }
      },
      in() {
        el(0, 22, 18, 13, '#f3f7b8')
        for (const v of [15, 20]) ln(2, '#cfd98a', -11, v, 11, v)
        spots('#46ac35', [-18, -10, 3.4], [-12, -18, 2.6], [17, -13, 3.2], [20, -4, 2.2])
      },
      front() {
        both(() => {
          disc(5, 9.5, 1.5, '#1f5a24')
          poly('#ffffff', 4, 14, 9, 14, 6.5, 19)
          el(22, 17, 6, 5, '#46ac35', 0.5)
          spots('#fff0a0', [25, 20, 1.8], [21, 22, 1.8])
        })
      },
    },
    trail: {
      id: 'dino',
      name: 'Stampede',
      a: '#3fa03a',
      b: '#d8ff9c',
      bit: (q, i) => (i % 2 ? paw('#ff9a3d', 0.75) : leafy(0.8)),
    },
  },
  {
    id: 'sugar',
    name: 'Candy',
    price: 'A$4.99',
    sky: ['#5a1450', '#ff6fb0', '#ffe9f4'],
    glow: '#ff9cd0',
    accent(f) {
      ;[2, 2.5, 3].forEach((k, i) => tone(f * k, f * k * 1.06, 0.13, 'sine', 0.06, i * 0.05))
    },
    sparks: ['#ff5f9f', '#5fd8ff', '#ffdf3d'],
    bit(i) {
      sweet(this.sparks[i % 3], ['#ffb0d0', '#c0f0ff', '#fff3b0'][i % 3], 0.75)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.7, '#ffffff', ax, ay, bx, by)
      along(ax, ay, bx, by, 11, (i) =>
        ln(w * 0.7, i % 2 ? '#ff4f7d' : '#5fd8ff', -w * 0.55, -w * 0.62, w * 0.55, w * 0.62),
      )
    },
    flame: [
      ['#ff4fa0', 1, 1],
      ['#ffb0e0', 1, 1],
      ['#ffffff', 1, 1],
    ],
    comet(big) {
      const k = big ? 1.45 : 0.95
      swirl(
        (i) =>
          sweet(['#ff5f9f', '#5fd8ff', '#ffdf3d'][i % 3], ['#ffb0d0', '#c0f0ff', '#fff3b0'][i % 3], 1.5 * k),
        k,
        12,
      )
    },
    ball: {
      id: 'sugar',
      name: 'Cupcake',
      a: '#fff0dc',
      b: '#ffcfa6',
      eye: '#6a1f3f',
      aglow: '#ff8fc8',
      back() {
        for (const e of [-1, 1]) {
          x.save()
          x.translate(e * 25, -13)
          x.rotate(e * (0.5 + Math.sin(clock * 3) * 0.06))
          ln(5, '#ffffff', 0, 14, 0, -6)
          disc(0, -13, 12, '#ff4f7d')
          x.rotate(clock * 1.2 * e)
          for (let i = 0; i < 3; i++) {
            x.rotate(TAU / 3)
            arcs(3.4, '#ffffff', [0, -5.5, 5.5, -1.5, 1.5])
          }
          x.restore()
        }
        both(() => box('#d85f9c', 0, 9, 24, 22, 7))
        for (let i = -3; i < 4; i++) ln(3, i % 2 ? '#ff9cc8' : '#ffffff', i * 6.4, 12, i * 5.2, 29)
      },
      in() {
        both(() => el(15, 9, 5, 3.2, '#ff9cb0'))
        ln(2.6, '#6a1f3f', -4, 11, 0, 14, 4, 11)
      },
      front() {
        puff('#ff8fc8', [-20, -13, 9], [20, -13, 9], [-9, -16, 10], [9, -16, 10])
        puff('#ffb8de', [-12, -23, 10], [12, -23, 10], [0, -21, 11])
        puff('#ffe0f0', [0, -32, 9], [-6, -28, 7], [6, -28, 7])
        for (const [u, v, c, a] of [
          [-17, -16, '#5fd8ff', 0.6],
          [-8, -25, '#ffdf3d', -0.5],
          [7, -17, '#5fe08a', 0.3],
          [15, -24, '#ffffff', 1],
          [1, -30, '#5f7bff', -0.8],
        ]) {
          x.save()
          x.translate(u, v)
          x.rotate(a)
          box(c, -3.4, -1.4, 6.8, 2.8, 1.4)
          x.restore()
        }
        ln(2.4, '#3f9a4a', 0, -41, 4, -49)
        disc(0, -41, 6, '#ff2f4f')
        disc(-2, -43, 1.8, '#ffffff')
      },
    },
    trail: {
      id: 'sugar',
      name: 'Sugar rush',
      a: '#ff6fb0',
      b: '#fff0f8',
      bit: (q, i) =>
        sweet(['#ff5f9f', '#5fd8ff', '#ffdf3d'][i % 3], ['#ffb0d0', '#c0f0ff', '#fff3b0'][i % 3], 0.7),
    },
  },
  {
    id: 'rocketeer',
    name: 'Rocketeer',
    price: 'A$4.99',
    sky: ['#080a2a', '#24307a', '#ff8a3d'],
    glow: '#8fb8ff',
    accent(f) {
      tone(f * 2, f * 2, 0.09, 'sine', 0.07)
      tone(f * 3, f * 3, 0.09, 'sine', 0.05, 0.1)
      whoosh(300, 900, 0.3, 0.06)
    },
    sparks: ['#ff8a3d', '#5fd0ff', '#ffdf3d'],
    bit(i) {
      if (i % 2) planetoid(this.sparks[i % 3], '#ffffff', 0.85)
      else star5(0, 0, 0.3, '#ffdf3d')
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 1.9, '#8fa3d0', ax, ay, bx, by)
      ln(w * 1.2, '#ffffff', ax, ay, bx, by)
      along(ax, ay, bx, by, 18, (i) =>
        box(i % 2 ? '#ff8a3d' : '#5f7bff', -w * 0.4, -w * 0.95, w * 0.8, w * 1.9, 2),
      )
    },
    flame: [
      ['#ff5a2e', 1.05, 0.9],
      ['#ffb03d', 1.05, 0.85],
      ['#ffffff', 1.1, 0.8],
    ],
    comet(big) {
      const k = big ? 1.4 : 0.95
      for (const e of [-1, 1]) {
        const l = (120 + Math.sin(clock * 30 + e) * 22) * k
        poly('#ff7a2e', -10, e * 26 * k - 11 * k, -l, e * 30 * k, -10, e * 26 * k + 11 * k)
        poly('#fff0a0', -10, e * 26 * k - 6 * k, -l * 0.6, e * 29 * k, -10, e * 26 * k + 6 * k)
      }
      swirl(
        (i) =>
          i % 2
            ? planetoid(['#ff8a3d', '#5fd0ff', '#b06bff'][i % 3], '#ffffff', 1.5 * k)
            : star5(0, 0, 0.5 * k, '#ffdf3d'),
        k,
        9,
      )
    },
    ball: {
      id: 'rocketeer',
      name: 'Rocketeer',
      a: '#ffffff',
      b: '#c9d3f0',
      eye: '#ffffff',
      aglow: '#7fb0ff',
      back() {
        both((e) => {
          box('#8fa3d0', 17, -14, 15, 30, 6)
          box('#ff8a3d', 17, -7, 15, 6, 2)
          const l = 13 + Math.sin(clock * 24 + e) * 4
          poly('#ff7a2e', 19, 17, 30, 17, 24.5, 19 + l)
          poly('#fff0a0', 21.5, 17, 27.5, 17, 24.5, 18 + l * 0.55)
        })
      },
      in() {
        x.fillStyle = '#16206a'
        x.beginPath()
        x.roundRect(-20, -15, 40, 28, 13)
        x.fill()
        poly('#ffffff26', -14, -15, -2, -15, -12, 13, -20, 13)
        for (let i = 0; i < 7; i++) disc(((i * 17) % 36) - 18, ((i * 11) % 22) - 12, 0.9, '#ffffff')
        arcs(2.6, '#ffb03d', [0, -1, 22, -2.6, -0.5])
        box('#5f7bff', -9, 17, 5, 4, 1.5)
        box('#ff4f5f', -2, 17, 5, 4, 1.5)
        box('#3fe08a', 5, 17, 5, 4, 1.5)
      },
      front() {
        ln(3, '#c9d3f0', 14, -20, 20, -34)
        glow(x, 20, -36, 16, '#ff5f5f', 0.6 + 0.6 * Math.sin(clock * 6))
        disc(20, -36, 4.4, '#ff4f5f')
        orbit(1, 44, 15, -0.35, 1.4, () => planetoid('#ff8a3d', '#ffe27a', 0.9))
      },
    },
    trail: {
      id: 'rocketeer',
      name: 'Lift-off',
      a: '#ff8a3d',
      b: '#fff0c0',
      bit: (q, i) =>
        i % 2
          ? planetoid(['#5fd0ff', '#b06bff'][(i >> 1) % 2], '#ffffff', 0.8)
          : star5(0, 0, 0.27, '#ffdf3d'),
    },
  },
)

const leafy = (k) => {
  x.save()
  x.scale(k, k)
  x.fillStyle = '#4fb83a'
  x.beginPath()
  x.moveTo(-9, 0)
  x.quadraticCurveTo(0, -9, 11, 0)
  x.quadraticCurveTo(0, 9, -9, 0)
  x.fill()
  ln(1.4, '#2f7a24', -7, 0, 8, 0)
  x.restore()
}
