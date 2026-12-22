const orbit = (n, rx, ry, tilt, speed, f, front) => {
  x.save()
  x.rotate(tilt)
  for (let i = 0; i < n; i++) {
    const a = clock * speed + (i * TAU) / n,
      deep = Math.sin(a)
    if (front !== undefined && front !== deep > 0) continue
    x.save()
    x.translate(Math.cos(a) * rx, deep * ry)
    x.rotate(-tilt)
    const k = 1 + deep * 0.22
    x.scale(k, k)
    f(i, a)
    x.restore()
  }
  x.restore()
}

const hoop = (c, w, rx, ry, tilt, a = 0, b = TAU) => {
  x.strokeStyle = c
  x.lineWidth = w
  x.lineCap = 'round'
  x.beginPath()
  x.ellipse(0, 0, rx, ry, tilt, a, b)
  x.stroke()
}

const sunlet = (k) => {
  x.save()
  x.rotate(clock * 2)
  for (let i = 0; i < 8; i++) {
    x.rotate(TAU / 8)
    poly('#ffb01f', -2.4 * k, -6 * k, 2.4 * k, -6 * k, 0, -11.5 * k)
  }
  disc(0, 0, 6.8 * k, '#ffd83d')
  disc(0, 0, 4 * k, '#fffbe0')
  x.restore()
}

const crescent = (c, r, thin = 0.35) => {
  const a = 0.75,
    u = Math.cos(a) * r,
    v = Math.sin(a) * r,
    m = r * thin,
    d = (v * v + u * u - m * m) / (2 * (u + m)),
    q = d + m
  x.fillStyle = c
  x.beginPath()
  x.arc(0, 0, r, a, TAU - a)
  x.arc(d, 0, q, Math.atan2(-v, u - d), Math.atan2(v, u - d), true)
  x.fill()
}

const plume = (l, w, c, d) => {
  x.fillStyle = c
  x.beginPath()
  x.moveTo(0, -w)
  x.quadraticCurveTo(l * 0.55, -w * 1.7, l, -w * 0.2)
  x.quadraticCurveTo(l * 0.6, w * 1.3, 0, w)
  x.fill()
  ln(1.4, d, 3, 0, l * 0.78, -w * 0.15)
}

const COIL = 44

const coilAt = (i, turn) => {
  const f = i / COIL,
    a = turn + f * TAU * 1.12,
    r = 39 - f * 1.5
  return {
    u: Math.cos(a) * r,
    v: 11 + Math.sin(a) * 10.5 + (f - 0.3) * 13,
    deep: Math.sin(a),
    f,
  }
}

const serpent = (front) => {
  const turn = clock * 0.9
  x.save()
  x.rotate(-0.16)
  const list = []
  for (let i = 0; i <= COIL; i++) list.push({ ...coilAt(i, turn), i })
  for (const pass of [0, 1, 2])
    for (const q of list) {
      if (front !== q.deep > 0) continue
      const w = 3.2 + 5.2 * Math.sin(Math.min(1, (1 - q.f) * 2.6) * 1.57) * (q.f < 0.06 ? 0.86 : 1)
      if (pass === 0) disc(q.u, q.v, w + 2.4, '#06281f')
      if (pass === 1) disc(q.u, q.v, w, q.i % 4 < 2 ? '#15c48a' : '#0e9e78')
      if (pass === 2) {
        disc(q.u, q.v + w * 0.42, w * 0.46, '#c9ffd0')
        if (q.i % 4 === 0)
          poly('#ffd23d', q.u - 3.4, q.v - w * 0.7, q.u, q.v - w - 5.5, q.u + 3.4, q.v - w * 0.7)
      }
    }
  const h = list[0]
  if (front === h.deep > 0) {
    x.save()
    x.translate(h.u, h.v)
    x.scale(Math.sin(turn) > 0 ? 1 : -1, 1)
    const j = 2.2 + Math.sin(clock * 5) * 1.6
    ln(2.4, '#ff4f7d', 14, 2, 21, 2 + j * 0.4)
    ln(1.8, '#ff4f7d', 21, 2 + j * 0.4, 25, -1)
    ln(1.8, '#ff4f7d', 21, 2 + j * 0.4, 25, 5)
    poly('#ffd23d', -5, -7, -17, -20, 2, -9)
    poly('#ffd23d', 1, -8, -5, -22, 8, -8)
    soft('#06281f', 4, -9, -8, 6, -9, 18, -2, 17, 4, 4, 9, -9, 8)
    poly('#15c48a', -9, -8, 6, -9, 18, -2, 5, 1, -9, 1)
    poly('#0e9e78', -9, 1, 5, 1, 17, 3 + j * 0.4, 4, 9, -9, 8)
    poly('#ffffff', 11, 0, 14, 0, 12.4, 5)
    glow(x, 5, -3, 13, '#ffe14d', 1)
    el(5, -3, 3.6, 2.8, '#ffe14d')
    el(5.6, -3, 1.1, 2.6, '#06281f')
    x.restore()
  }
  x.restore()
}

const heavens = (cw, ch, sky, stars, turn) => {
  const far = Math.hypot(cw, ch)
  x.fillStyle = sky
  x.fillRect(-cw, -ch, cw * 2, ch * 2)
  for (let i = 0; i < 90; i++) {
    const a = i * 2.399 + turn * (0.4 + (i % 3) * 0.25),
      r = Math.sqrt(((i * 0.618) % 1) + 0.01) * far * 0.62,
      z = (1.4 + (i % 4) * 0.8) * Z * (0.6 + 0.5 * Math.sin(clock * 3 + i))
    disc(Math.cos(a) * r, Math.sin(a) * r, Math.max(0.3, z), stars[i % stars.length])
  }
}

const mythics = [
  {
    id: 'helios',
    name: 'Helios',
    title: 'God of the sun',
    sky: ['#3a0a05', '#a8300c', '#ffd23d'],
    glow: '#ffb01f',
    night: '#2a0704',
    omen: [
      [0, -120],
      [36, -38],
      [118, -38],
      [54, 16],
      [76, 100],
      [0, 52],
      [-76, 100],
      [-54, 16],
      [-118, -38],
      [-36, -38],
      [0, -120],
    ],
    accent(f) {
      ;[1, 1.5, 2, 3].forEach((k, i) => tone(f * k, f * k, 0.6, 'triangle', 0.05, i * 0.035))
      whoosh(700, 3200, 0.3, 0.08)
    },
    sparks: ['#ffd23d', '#ff8a1f', '#fffbe0'],
    bit(i) {
      if (i % 3) flare(this.sparks[i % 3], 1)
      else sunlet(0.9)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 3.2, '#ff7a1f55', ax, ay, bx, by)
      ln(w * 1.5, '#ffb01f', ax, ay, bx, by)
      ln(w * 0.7, '#fffbe0', ax, ay, bx, by)
      along(ax, ay, bx, by, 24, (i, n) => {
        const f = (i / n + clock * 1.4) % 1
        x.scale(0.7 + f * 0.5, 0.7 + f * 0.5)
        sunlet(w / 9)
      })
    },
    flame: [
      ['#ff4a0f', 1.15, 1.15],
      ['#ffb01f', 1.1, 1.05],
      ['#fffbe0', 1.1, 1],
    ],
    comet(big) {
      const k = big ? 1.5 : 1
      for (let i = 0; i < 7; i++) {
        const a = Math.PI + (i - 3) * 0.24 + Math.sin(clock * 9 + i) * 0.05
        x.save()
        x.rotate(a)
        const l = (130 + 60 * Math.sin(clock * 13 + i * 2)) * k
        poly(i % 2 ? '#ffd23d' : '#ff8a1f', 20, -7 * k, l, 0, 20, 7 * k)
        x.restore()
      }
      swirl(() => sunlet(1.7 * k), k, 8)
    },
    ball: {
      id: 'helios',
      name: 'Helios',
      a: '#ffc21f',
      b: '#f08a0a',
      eye: '#6a1400',
      aglow: '#ff9a1f',
      back() {
        glow(x, 0, 0, 96, '#ffb01f', 0.9)
        x.save()
        x.rotate(clock * 0.45)
        for (let i = 0; i < 16; i++) {
          x.rotate(TAU / 16)
          const l = (i % 2 ? 44 : 53) + Math.sin(clock * 5 + i * 1.9) * 2.5
          poly(i % 2 ? '#ff7a14' : '#ffd23d', -5.6, -24, 5.6, -24, 0, -l)
        }
        x.restore()
        both(() => {
          for (const [a, l, w] of [
            [0.42, 38, 6],
            [0.06, 48, 7],
            [-0.32, 54, 7.4],
            [-0.7, 50, 6.8],
          ]) {
            x.save()
            x.translate(16, 2)
            x.rotate(a + Math.sin(clock * 3.4 + a * 2) * 0.09)
            plume(l + 3, w + 2, '#a83a00', '#a83a00')
            plume(l, w, a > -0.2 ? '#ffe27a' : '#fffbe0', '#ffb01f')
            x.restore()
          }
        })
        arcs(3, '#fffbe0', [0, 0, 33])
      },
      in() {
        el(0, 23, 24, 13, '#ff8a1f')
        for (let i = -2; i < 3; i++) flareAt(i * 10, 17 + Math.sin(clock * 6 + i * 2) * 2, 1.05, '#ff5a14')
        both(() => el(15, 8, 4.4, 3, '#ff6a2e'))
      },
      front() {
        both(() => {
          for (let i = 0; i < 4; i++) {
            const a = -0.42 - i * 0.3
            el(Math.cos(a) * 24.5, Math.sin(a) * 24.5, 6.4, 3.2, i % 2 ? '#fff3a0' : '#ffffff', a - 1)
          }
        })
        glow(x, 0, -24, 22, '#ff4f3d', 1)
        poly('#a83a00', 0, -35, 8.5, -24, 0, -13, -8.5, -24)
        poly('#ff3f2e', 0, -32, 6, -24, 0, -16, -6, -24)
        poly('#ffd0c0', 0, -32, 6, -24, 0, -24)
        orbit(3, 47, 17, -0.3, 1.5, () => {
          glow(x, 0, 0, 18, '#ffd23d', 0.9)
          sunlet(0.72)
        })
      },
    },
    trail: {
      id: 'helios',
      name: 'Chariot of fire',
      a: '#ff6a0f',
      b: '#fff0a0',
      bit: (q, i) => (i % 3 ? flare(i % 2 ? '#ffb01f' : '#ff5a14', 1.2) : sunlet(0.95)),
    },
  },
  {
    id: 'nyx',
    name: 'Nyx',
    title: 'Goddess of the night',
    sky: ['#05031a', '#2a1470', '#ff6ad0'],
    glow: '#b06bff',
    night: '#05031a',
    omen: [
      [40, -118],
      [-34, -92],
      [-82, -28],
      [-74, 48],
      [-20, 104],
      [54, 108],
      [2, 62],
      [-18, 0],
      [0, -66],
      [40, -118],
    ],
    accent(f) {
      tone(f / 2, f / 2, 0.9, 'sine', 0.1)
      tone(f * 3, f * 3.02, 0.9, 'sine', 0.04, 0.05)
      tone(f * 4.5, f * 4.5, 0.7, 'sine', 0.025, 0.13)
    },
    sparks: ['#ff6ad0', '#8f7bff', '#5fe3ff'],
    bit(i) {
      if (i % 3) twinkle(0, 0, 9, i % 2 ? '#ffffff' : this.sparks[i % 3])
      else crescent('#ffe9a8', 7)
    },
    rope(ax, ay, bx, by, w) {
      ln(w * 3, '#8f4bff55', ax, ay, bx, by)
      ln(w * 1.7, '#1a0a4a', ax, ay, bx, by)
      const m = Math.hypot(bx - ax, by - ay) || 1,
        u = -(by - ay) / m,
        v = (bx - ax) / m
      for (const [e, c] of [
        [1, '#ff6ad0'],
        [-1, '#5fe3ff'],
      ]) {
        const p = []
        for (let i = 0; i <= 26; i++) {
          const o = Math.sin((i / 26) * m * 0.075 - clock * 7) * w * 1.1 * e
          p.push(lerp(ax, bx, i / 26) + u * o, lerp(ay, by, i / 26) + v * o)
        }
        ln(w * 0.5, c, ...p)
      }
      along(ax, ay, bx, by, 21, (i) =>
        twinkle(0, 0, w * (0.8 + 0.5 * Math.sin(clock * 8 + i * 2)), '#ffffff'),
      )
    },
    flame: [
      ['#4a1fc4', 1.15, 1.15],
      ['#ff5fd0', 1.05, 1.05],
      ['#ffffff', 1.05, 0.9],
    ],
    comet(big) {
      const k = big ? 1.5 : 1
      for (let i = 0; i < 6; i++) {
        const p = []
        for (let j = 0; j < 14; j++) {
          const f = j / 13
          p.push(-20 - f * 210 * k, Math.sin(f * 5 - clock * 8 + i * 1.05) * (16 + f * 46) * k)
        }
        ln(
          (7 - i * 0.6) * k,
          ['#8f4bff', '#ff6ad0', '#5fe3ff', '#ffffff', '#b06bff', '#ff9ce0'][i] + 'b0',
          ...p,
        )
      }
      swirl((i) => (i % 3 ? twinkle(0, 0, 13 * k, '#ffffff') : crescent('#ffe9a8', 11 * k)), k, 12)
    },
    ball: {
      id: 'nyx',
      name: 'Nyx',
      a: '#1c0f52',
      b: '#0c0630',
      eye: '#ffffff',
      aglow: '#b04bff',
      back() {
        glow(x, 0, 0, 100, '#8f3bff', 0.9)
        x.save()
        x.rotate(-0.5 + Math.sin(clock * 1.1) * 0.05)
        crescent('#7a5a1c', 51, 0.54)
        crescent('#ffe9a8', 48.5, 0.6)
        crescent('#fffbe8', 45, 0.72)
        x.restore()
        for (let i = 0; i < 7; i++) {
          const a = 0.35 + i * 0.41,
            r = 38 + (i % 2) * 7 + Math.sin(clock * 2 + i) * 2
          twinkle(Math.cos(a) * r, Math.sin(a) * r, 5 + 2 * Math.sin(clock * 4 + i), '#ffffff')
        }
        hoop('#ff6ad0', 8, 47, 12.5, -0.3, Math.PI, TAU)
        hoop('#ffd0f0', 3, 47, 12.5, -0.3, Math.PI, TAU)
        hoop('#5fe3ff', 3, 54.5, 16, -0.3, Math.PI, TAU)
      },
      in() {
        x.save()
        x.rotate(-clock * 0.35)
        for (let k = 0; k < 3; k++) {
          x.rotate(TAU / 3)
          for (let i = 0; i < 9; i++) {
            const a = i * 0.3,
              r = 5 + i * 2.7
            disc(Math.cos(a) * r, Math.sin(a) * r, 5.4 - i * 0.36, ['#6a2bd0', '#a83bc8', '#3a4be0'][k])
          }
        }
        x.restore()
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4 - clock * 0.35,
            r = 8 + ((i * 7) % 17)
          disc(Math.cos(a) * r, Math.sin(a) * r, 0.8 + 0.8 * Math.abs(Math.sin(clock * 3 + i)), '#ffffff')
        }
        both(() => el(9, 1, 7.5, 10, '#0c0630'))
      },
      front() {
        hoop('#ff6ad0', 8, 47, 12.5, -0.3, 0.12, Math.PI - 0.12)
        hoop('#ffd0f0', 3, 47, 12.5, -0.3, 0.12, Math.PI - 0.12)
        hoop('#5fe3ff', 3, 54.5, 16, -0.3, 0.1, Math.PI - 0.1)
        orbit(1, 54.5, 16, -0.3, 1.3, () => {
          disc(0, 0, 6.5, '#5fe3ff')
          disc(-1.6, -1.6, 2.4, '#ffffff')
        })
        orbit(1, 47, 12.5, -0.3, -1.9, () => {
          disc(0, 0, 5, '#ffd766')
          disc(-1.2, -1.4, 1.8, '#ffffff')
        })
        x.save()
        x.translate(0, -27)
        both(() => {
          poly('#8f7bff', 4, 6, 19, 8, 18, -8, 11, 1)
          disc(18, -9, 2.8, '#ff9ce0')
        })
        glow(x, 0, -6, 24, '#ffffff', 0.9)
        poly('#c9bcff', -8, 6, 0, -17, 8, 6)
        x.save()
        x.translate(1, -4)
        x.rotate(-Math.PI / 2)
        crescent('#ffffff', 5.4)
        x.restore()
        x.restore()
        twinkle(0, -46, 9 + 3 * Math.sin(clock * 3), '#ffffff')
      },
    },
    trail: {
      id: 'nyx',
      name: 'Milky way',
      a: '#5a1fd0',
      b: '#ff8fe0',
      bit(q, i) {
        if (i % 4) twinkle(0, 0, 8, ['#ffffff', '#5fe3ff', '#ffb0ec'][i % 3])
        else crescent('#ffe9a8', 6.5)
      },
    },
  },
  {
    id: 'jorm',
    name: 'World serpent',
    title: 'It circles the whole world',
    sky: ['#021a18', '#0a5a4a', '#ffd23d'],
    glow: '#2fffb0',
    night: '#02120f',
    omen: [
      [104, 92],
      [30, 112],
      [-52, 92],
      [-60, 46],
      [10, 30],
      [66, 4],
      [54, -44],
      [-22, -50],
      [-66, -82],
      [-34, -122],
      [18, -110],
    ],
    accent(f) {
      tone(f / 2, f / 2.4, 0.5, 'sawtooth', 0.035)
      tone(f * 2, f * 2, 0.7, 'triangle', 0.06, 0.04)
      whoosh(2600, 700, 0.4, 0.09)
    },
    sparks: ['#2fffb0', '#ffd23d', '#c9ffd0'],
    bit(i) {
      if (i % 3) {
        poly('#06281f', 0, -9, 8, 0, 0, 9, -8, 0)
        poly(this.sparks[i % 3], 0, -6.5, 5.6, 0, 0, 6.5, -5.6, 0)
      } else twinkle(0, 0, 9, '#ffffff')
    },
    rope(ax, ay, bx, by, w) {
      const m = Math.hypot(bx - ax, by - ay) || 1,
        u = -(by - ay) / m,
        v = (bx - ax) / m,
        n = Math.max(6, Math.round(m / 7)),
        at = (i) => {
          const o = Math.sin(i * 0.55 - clock * 9) * w * 0.7
          return [lerp(ax, bx, i / n) + u * o, lerp(ay, by, i / n) + v * o]
        }
      ln(w * 3, '#2fffb040', ax, ay, bx, by)
      for (let i = 0; i <= n; i++) disc(...at(i), w * 1.15, '#06281f')
      for (let i = 0; i <= n; i++) disc(...at(i), w * 0.82, i % 4 < 2 ? '#15c48a' : '#ffd23d')
      for (let i = 0; i <= n; i++) disc(...at(i), w * 0.3, '#e4ffe8')
    },
    flame: [
      ['#0a7a5a', 1.15, 1.1],
      ['#2fffb0', 1.05, 1],
      ['#fffbe0', 1.05, 0.95],
    ],
    comet(big) {
      const k = big ? 1.45 : 1
      for (const e of [-1, 1])
        for (const pass of [0, 1])
          for (let i = 26; i >= 0; i--) {
            const f = i / 26,
              w = (12 - f * 9) * k,
              u = -14 - f * 230 * k,
              v = Math.sin(f * 7 - clock * 10) * (14 + 30 * f) * e * k
            disc(u, v, pass ? w : w + 3, pass ? (i % 4 < 2 ? '#15c48a' : '#ffd23d') : '#06281f')
          }
      swirl((i) => twinkle(0, 0, 12 * k, i % 2 ? '#ffffff' : '#2fffb0'), k, 8)
    },
    ball: {
      id: 'jorm',
      name: 'World serpent',
      a: '#2f7fe0',
      b: '#1a4fa8',
      eye: '#ffffff',
      aglow: '#2fffb0',
      back() {
        glow(x, 0, 0, 98, '#1fe0a0', 0.85)
        x.save()
        x.rotate(clock * 0.3)
        for (let i = 0; i < 12; i++) {
          x.rotate(TAU / 12)
          if (i % 3) box('#ffd23dc0', -1.4, -54, 2.8, 6, 1.4)
          else poly('#ffd23d', 0, -60, 4.4, -53, 0, -46, -4.4, -53)
        }
        arcs(1.6, '#ffd23d90', [0, 0, 47])
        x.restore()
        serpent(false)
      },
      in() {
        const s = (clock * 7) % 74
        for (const o of [-74, 0]) {
          x.save()
          x.translate(s + o, 0)
          puff('#3fc47a', [-22, -13, 8], [-13, -17, 7], [-17, -6, 6], [8, 13, 9], [18, 17, 8], [22, -12, 6])
          puff('#ffffffd0', [-2, -19, 4], [5, -20, 5], [11, -18, 3.4], [-24, 13, 4], [-17, 15, 5])
          x.restore()
        }
        both(() => el(9, 1, 7.4, 10, '#123f8c'))
      },
      front() {
        serpent(true)
      },
    },
    trail: {
      id: 'jorm',
      name: 'Coils of Jormungand',
      a: '#0a9a70',
      b: '#b0ffd0',
      bit(q, i) {
        if (i % 3) {
          poly('#06281f', 0, -9, 7, 0, 0, 9, -7, 0)
          poly(i % 2 ? '#ffd23d' : '#2fffb0', 0, -6, 4.6, 0, 0, 6, -4.6, 0)
        } else twinkle(0, 0, 8, '#ffffff')
      },
    },
  },
]

const flareAt = (u, v, k, c) => {
  x.save()
  x.translate(u, v)
  flare(c, k)
  x.restore()
}

for (const q of mythics) sets.push({ ...q, won: true, mythic: true })
