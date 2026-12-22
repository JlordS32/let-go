const star5 = (u, v, k, c) => {
  x.save()
  x.translate(u, v)
  x.scale(k, k)
  starPath(x, 27)
  x.fillStyle = c
  x.fill()
  x.restore()
}

const keepsakes = [
  {
    name: 'Sandcastle',
    at: [0.38, 0.62],
    draw() {
      box('#e8b765', -22, -14, 44, 15, 4)
      box('#ffd991', -22, -17, 44, 14, 4)
      for (const u of [-20, 8]) {
        box('#ffd991', u, -32, 12, 20, 3)
        poly('#ff6b8b', u + 6, -52, u + 19, -46, u + 6, -41)
        ln(2, '#ffffff', u + 6, -32, u + 6, -52)
      }
      box('#c98f45', -5, -12, 10, 12, 5)
    },
  },
  {
    name: 'Palm tree',
    at: [-0.72, -0.42],
    live: 1,
    draw() {
      const s = Math.sin(clock * 1.3) * 2
      ln(10, '#a86b3c', 0, 0, 4, -30, 10 + s * 0.5, -62)
      ln(4, '#c98a55', -1, -4, 2, -30, 8 + s * 0.5, -58)
      for (const [a, c] of [
        [-2.9, '#2fa66a'],
        [-2.3, '#45c883'],
        [-0.3, '#2fa66a'],
        [-0.9, '#45c883'],
        [-1.6, '#5fe09a'],
      ]) {
        x.save()
        x.translate(10 + s, -64)
        x.rotate(a + s * 0.02)
        el(20, 3, 23, 7.5, c, 0.2)
        x.restore()
      }
      spots('#7a4524', [6, -60, 5], [14, -59, 5])
    },
  },
  {
    name: 'Lollipops',
    at: [0.62, -0.18],
    draw() {
      for (const [u, h, c, d] of [
        [-10, 34, '#ff5f9e', '#ffd0e4'],
        [9, 48, '#38c6ff', '#d3f4ff'],
      ]) {
        ln(4, '#ffffff', u, 0, u, -h)
        disc(u, -h, 13, c)
        arcs(3.4, d, [u, -h, 8, 0.4, 4.6], [u, -h, 3, 3, 6.4])
      }
    },
  },
  {
    name: 'Blossom tree',
    at: [0.76, -0.5],
    live: 1,
    draw() {
      ln(9, '#8a5a44', 0, 0, -2, -24, 3, -44)
      ln(5, '#8a5a44', -1, -26, -14, -42)
      puff('#ff9cc8', [-16, -48, 15], [0, -60, 19], [17, -50, 16], [2, -44, 15])
      puff('#ffc6e0', [-13, -53, 9], [3, -66, 11], [18, -55, 8])
      for (let i = 0; i < 4; i++) {
        const f = (clock * 0.3 + i / 4) % 1
        el(-18 + i * 12 + Math.sin(clock + i) * 6, -44 + f * 44, 3, 1.8, '#ffb3d6', f * 6)
      }
    },
  },
  {
    name: 'Cactus',
    at: [-0.9, 0.08],
    draw() {
      ln(14, '#2fa36b', 0, 0, 0, -36)
      ln(9, '#2fa36b', 0, -14, -15, -16, -15, -29)
      ln(9, '#2fa36b', 0, -20, 15, -22, 15, -35)
      ln(3, '#63d79b', -3, -4, -3, -36)
      disc(0, -44, 5, '#ff6fa5')
    },
  },
  {
    name: 'Coral',
    at: [0.9, 0.14],
    draw() {
      ln(7, '#ff6b7d', 0, 0, 0, -20, -10, -34)
      ln(7, '#ff6b7d', 0, -14, 12, -30)
      ln(6, '#ff93a2', -8, 0, -15, -18)
      ln(6, '#ff93a2', 9, 0, 19, -14)
      spots('#ffd0d6', [-10, -35, 3], [12, -31, 3], [-15, -19, 2.6], [19, -15, 2.6])
    },
  },
  {
    name: 'Beehive',
    at: [-0.5, -0.2],
    live: 1,
    draw() {
      box('#9a6236', -17, -5, 34, 6, 2)
      for (const [v, w] of [
        [-10, 32],
        [-20, 36],
        [-30, 28],
        [-39, 16],
      ])
        box('#ffbe3b', -w / 2, v - 6, w, 11, 5.5)
      disc(0, -14, 5, '#6b3f14')
      for (let i = 0; i < 2; i++) {
        const a = clock * 2.4 + i * 3
        el(Math.cos(a) * 25, -26 + Math.sin(a * 1.6) * 11, 4, 3, '#3a2a10')
        el(Math.cos(a) * 25, -30 + Math.sin(a * 1.6) * 11, 3, 2, '#ffffffc0')
      }
    },
  },
  {
    name: 'Snowman',
    at: [0.24, -0.72],
    draw() {
      disc(0, -13, 17, '#dfeaff')
      disc(0, -15, 16, '#ffffff')
      disc(0, -38, 12, '#ffffff')
      spots(INK, [-4, -41, 1.8], [4, -41, 1.8], [0, -18, 1.8], [0, -10, 1.8])
      poly('#ff8a3d', 0, -39, 12, -36, 0, -34)
      ln(5, '#ff4f6d', -9, -28, 0, -26, 9, -28)
      box('#2a2f6b', -9, -61, 18, 13, 2)
      box('#2a2f6b', -14, -50, 28, 4, 2)
    },
  },
  {
    name: 'Crystals',
    at: [-0.26, -0.8],
    live: 1,
    draw() {
      glow(x, 0, -22, 44, '#8f7bff', 0.9 + 0.3 * Math.sin(clock * 2))
      for (const [u, h, w, a, b] of [
        [-14, 32, 9, '#8f7bff', '#c9beff'],
        [14, 36, 9, '#5fc8ff', '#c9f0ff'],
        [0, 56, 12, '#b06bff', '#e6cdff'],
      ]) {
        poly(a, u - w, 0, u - w, -h + 10, u, -h, u + w, -h + 10, u + w, 0)
        poly(b, u - w, 0, u - w, -h + 10, u, -h, u - 1, 0)
      }
    },
  },
  {
    name: 'Mushrooms',
    at: [-0.74, 0.5],
    draw() {
      for (const [u, h, w] of [
        [7, 26, 21],
        [-14, 14, 13],
      ]) {
        box('#fff0dc', u - w * 0.24, -h, w * 0.48, h, 4)
        x.fillStyle = '#ff5a52'
        x.beginPath()
        x.ellipse(u, -h + 2, w, w * 0.86, 0, Math.PI, TAU)
        x.fill()
        spots('#ffffff', [u - w * 0.4, -h - w * 0.3, w * 0.14], [u + w * 0.28, -h - w * 0.4, w * 0.17])
      }
    },
  },
  {
    name: 'Little volcano',
    at: [0, -0.9],
    live: 1,
    draw() {
      poly('#6b3d4d', -46, 0, -15, -52, 15, -52, 46, 0)
      poly('#8a5261', -46, 0, -15, -52, -3, -52, -14, 0)
      poly('#ff7a2e', -14, -52, 14, -52, 9, -36, 4, -44, 0, -26, -5, -42, -9, -38)
      for (let i = 0; i < 4; i++) {
        const f = (clock * 0.28 + i / 4) % 1
        disc(
          Math.sin(i * 2 + clock) * 7 * f,
          -56 - f * 34,
          5 + f * 10,
          'rgba(255,255,255,' + 0.5 * (1 - f) + ')',
        )
      }
    },
  },
  {
    name: 'Friendly ghost',
    at: [-0.36, 0.72],
    live: 1,
    draw() {
      const v = -26 + Math.sin(clock * 2) * 4
      el(0, 0, 13, 4, 'rgba(10,20,60,.25)')
      x.fillStyle = '#f1edff'
      x.beginPath()
      x.arc(0, v, 14, Math.PI, 0)
      for (let i = 0; i <= 6; i++) x.lineTo(14 - i * 4.67, v + (i % 2 ? 17 : 12))
      x.fill()
      spots(INK, [-5, v - 1, 2.4], [5, v - 1, 2.4])
      el(0, v + 6, 3, 2, '#ff8fb8')
    },
  },
  {
    name: 'Street lamp',
    at: [-0.94, -0.2],
    draw() {
      glow(x, 0, -58, 44, '#ffe27a', 1.2)
      ln(5, '#39407f', 0, 0, 0, -50)
      box('#39407f', -9, -5, 18, 6, 2)
      box('#fff3b0', -7, -66, 14, 16, 4)
      poly('#39407f', -11, -65, 0, -75, 11, -65)
    },
  },
  {
    name: 'Rain cloud',
    at: [0.96, -0.16],
    live: 1,
    draw() {
      const v = -46 + Math.sin(clock * 1.4) * 3
      for (let i = 0; i < 4; i++) {
        const f = (clock * 1.5 + i * 0.27) % 1
        ln(2.4, '#7fd0ff', -12 + i * 8, v + 10 + f * 30, -13 + i * 8, v + 16 + f * 30)
      }
      puff('#8c97c9', [-13, v, 11], [0, v - 7, 14], [14, v, 11], [0, v + 3, 11])
      if (clock % 2.6 < 0.22)
        poly('#ffe14d', 3, v + 8, -6, v + 24, 1, v + 23, -3, v + 38, 11, v + 18, 4, v + 19)
    },
  },
  {
    name: 'Toy blocks',
    at: [0.74, 0.46],
    draw() {
      for (const [u, v, c, s] of [
        [-19, -20, '#ff5f6d', 'A'],
        [1, -20, '#38a5ff', 'B'],
        [-9, -40, '#ffc83d', 'C'],
      ]) {
        box(shade(c, -0.2), u, v, 20, 20, 4)
        box(c, u, v - 2, 20, 19, 4)
        text(s, u + 10, v + 8, 14, '#ffffff')
      }
    },
  },
  {
    name: 'Arcade machine',
    at: [0.5, -0.56],
    live: 1,
    draw() {
      box('#3b1f8f', -16, -56, 32, 57, 5)
      box('#ff4fc8', -16, -58, 32, 11, 4)
      box('#0d0833', -12, -44, 24, 18, 3)
      const n = Math.floor(clock * 3) % 3
      for (let i = 0; i < 3; i++)
        box(['#5ff4ff', '#ffe14d', '#ff5fd0'][(i + n) % 3], -9 + i * 7, -36 + ((i + n) % 3) * 3, 4, 4, 1)
      poly('#6a3bd8', -16, -25, 16, -25, 20, -16, -20, -16)
      disc(-6, -20, 2.6, '#ff5f6d')
      disc(5, -20, 2.6, '#ffe14d')
    },
  },
  {
    name: 'Cloud pillow',
    at: [0.05, 0.86],
    draw() {
      puff('#cfe4ff', [-18, -7, 9], [0, -7, 12], [18, -7, 9])
      puff('#ffffff', [-17, -11, 9], [0, -15, 13], [17, -11, 9])
    },
  },
  {
    name: 'Igloo',
    at: [-0.52, -0.62],
    live: 1,
    draw() {
      x.fillStyle = '#e9f6ff'
      x.beginPath()
      x.arc(0, 0, 28, Math.PI, 0)
      x.fill()
      for (const v of [-9, -18])
        ln(1.6, '#a9d3ee', -Math.sqrt(784 - v * v) + 1, v, Math.sqrt(784 - v * v) - 1, v)
      for (const u of [-14, 4]) ln(1.6, '#a9d3ee', u, -18, u - 1, -9)
      box('#c4e6fa', -12, -17, 24, 18, 11)
      box('#2b4f86', -8, -13, 16, 14, 8)
      for (let i = 0; i < 3; i++) {
        x.globalAlpha = 0.35
        ln(
          7,
          ['#5fffc0', '#8f7bff', '#5fc8ff'][i],
          -24 + i * 14,
          -40 + Math.sin(clock + i) * 4,
          -8 + i * 14,
          -54 + Math.sin(clock * 1.2 + i) * 4,
        )
        x.globalAlpha = 1
      }
    },
  },
  {
    name: 'Moon rocket',
    at: [0.02, -0.4],
    live: 1,
    draw() {
      const v = -2 - Math.abs(Math.sin(clock * 1.6)) * 3
      poly('#ff9f1f', -7, v - 4, 7, v - 4, 0, v + 6 + Math.sin(clock * 20) * 3)
      poly('#ff4f6d', -20, v, -10, v - 24, 0, v - 6, 10, v - 24, 20, v)
      x.fillStyle = '#ffffff'
      x.beginPath()
      x.moveTo(0, v - 72)
      x.quadraticCurveTo(20, v - 44, 11, v - 4)
      x.lineTo(-11, v - 4)
      x.quadraticCurveTo(-20, v - 44, 0, v - 72)
      x.fill()
      x.fillStyle = '#ff4f6d'
      x.beginPath()
      x.moveTo(0, v - 72)
      x.quadraticCurveTo(9, v - 62, 12, v - 51)
      x.lineTo(-12, v - 51)
      x.quadraticCurveTo(-9, v - 62, 0, v - 72)
      x.fill()
      disc(0, v - 35, 7.5, '#2b4f86')
      disc(0, v - 35, 5, '#8fe6ff')
    },
  },
  {
    name: 'Rainbow',
    at: [0, -1.02],
    draw() {
      x.globalAlpha *= 0.75
      band7.slice(0, 6).forEach((c, i) => arcs(7.5, c, [0, 0, 176 - i * 7.5, Math.PI * 1.02, Math.PI * 1.98]))
      x.globalAlpha /= 0.75
    },
  },
  {
    name: 'Star portal',
    at: [-0.12, 0.3],
    live: 1,
    draw() {
      glow(x, 0, -34, 60, '#a85cff', 1.4)
      el(0, 0, 20, 5, 'rgba(10,20,60,.3)')
      x.save()
      x.translate(0, -34)
      x.scale(0.72, 1)
      disc(0, 0, 31, '#ffd76a')
      disc(0, 0, 26, '#170a4d')
      x.rotate(clock * 1.6)
      for (let i = 0; i < 3; i++)
        arcs(5, ['#ff5fd0', '#5fd0ff', '#b48cff'][i], [0, 0, 7 + i * 7, i * 2, i * 2 + 3.6])
      x.restore()
    },
  },
]

const decor = [
  {
    id: 'flowers',
    name: 'Flower bed',
    cost: 40,
    draw() {
      el(0, 0, 24, 7, '#2f9a5c')
      for (const [u, v, c] of [
        [-15, -5, '#ff6fa5'],
        [-5, -10, '#ffdf3d'],
        [6, -6, '#ffffff'],
        [16, -10, '#a98bff'],
      ])
        flower(u, v - 3, 7, c, '#ff9f1f')
    },
  },
  {
    id: 'fence',
    name: 'Fence',
    cost: 50,
    draw() {
      for (const v of [-7, -16]) box('#e6ecff', -28, v - 2, 56, 5, 2)
      for (let i = 0; i < 4; i++) box('#ffffff', -27 + i * 16, -25, 7, 26, 3)
    },
  },
  {
    id: 'rug',
    name: 'Picnic rug',
    cost: 80,
    draw() {
      poly('#ff5f6d', -30, 0, -20, -16, 30, -16, 22, 0)
      for (let i = 0; i < 4; i++)
        poly('#ffffffb0', -24 + i * 13, 0, -16 + i * 12.5, -16, -10 + i * 12.5, -16, -17 + i * 13, 0)
      box('#b87433', -8, -19, 18, 12, 3)
      arcs(2.6, '#b87433', [1, -18, 7, Math.PI, TAU])
    },
  },
  {
    id: 'bench',
    name: 'Bench',
    cost: 120,
    draw() {
      for (const u of [-20, 15]) box('#39407f', u, -12, 5, 13, 1)
      box('#c98a55', -26, -14, 52, 6, 2)
      box('#dba06a', -26, -27, 52, 5, 2)
      box('#dba06a', -26, -20, 52, 4, 2)
    },
  },
  {
    id: 'fire',
    name: 'Campfire',
    cost: 160,
    live: 1,
    draw() {
      glow(x, 0, -14, 52, '#ff9a2e', 1.3 + 0.3 * Math.sin(clock * 9))
      ln(6, '#8a5a34', -16, 0, 14, -5)
      ln(6, '#a86b3c', 16, 0, -14, -5)
      const s = Math.sin(clock * 11) * 3
      poly('#ff6b2e', -12, -4, -8, -20, -3, -14, s, -36, 5, -16, 9, -21, 12, -4)
      poly('#ffd23d', -7, -4, -3, -13, s * 0.6, -22, 4, -12, 7, -4)
    },
  },
  {
    id: 'lights',
    name: 'Party lights',
    cost: 220,
    live: 1,
    draw() {
      for (const u of [-32, 32]) ln(4, '#8a5a34', u, 0, u, -48)
      x.strokeStyle = '#39407f'
      x.lineWidth = 2
      x.beginPath()
      x.moveTo(-32, -48)
      x.quadraticCurveTo(0, -26, 32, -48)
      x.stroke()
      for (let i = 0; i < 6; i++) {
        const t = (i + 0.5) / 6,
          u = lerp(-32, 32, t),
          v = -48 + 44 * t * (1 - t),
          c = ['#ff5f8f', '#ffdf3d', '#5fd0ff'][i % 3]
        if ((i + Math.floor(clock * 3)) % 2) glow(x, u, v + 5, 15, c, 1.4)
        disc(u, v + 5, 4, c)
      }
    },
  },
  {
    id: 'pond',
    name: 'Pond',
    cost: 300,
    live: 1,
    draw() {
      el(0, 0, 38, 14, '#e8d3a0')
      el(0, 0, 33, 11, '#38b6ff')
      el(-8, -3, 14, 3, '#9fe6ff')
      const a = clock * 0.6
      el(Math.cos(a) * 16, Math.sin(a) * 5, 6, 3.6, '#ffd23d')
      disc(Math.cos(a) * 16 + 4, Math.sin(a) * 5 - 5, 3.6, '#ffd23d')
      el(18, 3, 6, 2.6, '#3fae5a')
    },
  },
  {
    id: 'tent',
    name: 'Tent',
    cost: 380,
    draw() {
      poly('#ff8a3d', -36, 0, 0, -48, 36, 0)
      poly('#ffb06b', -36, 0, 0, -48, -10, 0)
      poly('#7a2f12', -10, 0, 0, -30, 12, 0)
      ln(3, '#ffffff', 0, -48, 0, -60)
      poly('#38c6ff', 0, -60, 14, -55, 0, -50)
    },
  },
  {
    id: 'swing',
    name: 'Star swing',
    cost: 450,
    live: 1,
    draw() {
      const a = Math.sin(clock * 2) * 0.5
      ln(5, '#8a5a34', -30, 0, -20, -58, 20, -58, 30, 0)
      x.save()
      x.translate(0, -58)
      x.rotate(a)
      ln(2, '#ffffff', -7, 0, -7, 38)
      ln(2, '#ffffff', 7, 0, 7, 38)
      box('#ff5f8f', -12, 37, 24, 5, 2)
      x.restore()
      star5(0, -60, 0.3, '#ffdf3d')
    },
  },
  {
    id: 'fountain',
    name: 'Fountain',
    cost: 600,
    live: 1,
    draw() {
      el(0, -2, 34, 12, '#b9c4e8')
      el(0, -6, 29, 9, '#5fd0ff')
      box('#d5dcf5', -5, -30, 10, 25, 3)
      el(0, -30, 15, 5, '#e6ecff')
      for (let i = 0; i < 12; i++) {
        const f = (clock * 0.9 + i / 12) % 1,
          e = i % 2 ? 1 : -1
        disc(e * f * (14 + (i % 3) * 6), -34 - Math.sin(f * Math.PI) * 20 + f * 26, 2.6, '#d8f7ff')
      }
    },
  },
  {
    id: 'disco',
    name: 'Dance floor',
    cost: 800,
    live: 1,
    draw() {
      const n = Math.floor(clock * 4)
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++) {
          const y0 = -18 + j * 7,
            w = 15 + j,
            u = (i - 2) * w
          poly(
            ['#ff4fc8', '#5ff4ff', '#ffe14d', '#8f5bff'][(i * 3 + j * 5 + n) % 4],
            u + 1,
            y0 + 6,
            u + 2,
            y0,
            u + w,
            y0,
            u + w - 1,
            y0 + 6,
          )
        }
      ln(1.6, '#ffffff90', 0, -84, 0, -66)
      glow(x, 0, -58, 34, '#ffffff', 1)
      disc(0, -58, 10, '#c9d3fb')
      for (let i = 0; i < 6; i++)
        disc(-6 + (i % 3) * 6, -62 + Math.floor(i / 3) * 7, 1.9, (i + n) % 2 ? '#ffffff' : '#8f9ad6')
    },
  },
  {
    id: 'house',
    name: 'Little house',
    cost: 1000,
    draw() {
      box('#ffe9c9', -30, -36, 60, 37, 4)
      poly('#ff5f6d', -40, -33, 0, -68, 40, -33)
      poly('#ff8a95', -40, -33, 0, -68, -6, -33)
      box('#8a5a34', -8, -22, 16, 23, 7)
      for (const u of [-25, 13]) {
        box('#ffffff', u, -27, 13, 13, 3)
        box('#ffe27a', u + 2, -25, 9, 9, 2)
      }
      box('#b85a4a', 16, -66, 9, 18, 2)
    },
  },
  {
    id: 'light',
    name: 'Lighthouse',
    cost: 1400,
    live: 1,
    draw() {
      const a = Math.sin(clock * 0.9)
      x.globalAlpha *= 0.5
      poly('#fff3b0', 0, -86, a * 150, -112, a * 150, -66)
      x.globalAlpha *= 2
      poly('#ffffff', -17, 0, -11, -74, 11, -74, 17, 0)
      poly('#ff5f6d', -15.6, -18, -14, -36, 14, -36, 15.6, -18)
      poly('#ff5f6d', -12.6, -54, -11.6, -68, 11.6, -68, 12.6, -54)
      box('#39407f', -14, -78, 28, 5, 2)
      box('#ffe27a', -8, -93, 16, 16, 3)
      glow(x, 0, -85, 32, '#ffe27a', 1.5)
      poly('#ff5f6d', -12, -92, 0, -106, 12, -92)
    },
  },
  {
    id: 'statue',
    name: 'Golden star statue',
    cost: 2000,
    draw() {
      box('#c9d3fb', -22, -10, 44, 11, 3)
      box('#e6ecff', -16, -24, 32, 15, 3)
      glow(x, 0, -52, 62, '#ffc21f', 1.5)
      star5(0, -48, 1.06, '#c97a06')
      star5(0, -51, 1, '#ffc83d')
      star5(-2, -54, 0.62, '#fff3b0')
      motes2(0, -50)
    },
  },
  {
    id: 'balloon',
    name: 'Hot air balloon',
    cost: 3000,
    live: 1,
    draw() {
      const v = -46 + Math.sin(clock * 0.9) * 8
      el(0, 0, 18, 5, 'rgba(10,20,60,.25)')
      ln(1.6, '#ffffffc0', -14, v - 34, -7, v)
      ln(1.6, '#ffffffc0', 14, v - 34, 7, v)
      disc(0, v - 56, 32, '#ff5f8f')
      el(0, v - 56, 20, 32, '#ffdf3d')
      el(0, v - 56, 8, 32, '#38c6ff')
      poly('#ff5f8f', -16, v - 30, 16, v - 30, 8, v - 18, -8, v - 18)
      box('#b87433', -10, v - 2, 20, 15, 4)
    },
  },
]

const motes2 = (u, v) => {
  for (let i = 0; i < 4; i++) {
    const a = clock * 0.9 + i * 1.57
    twinkle(u + Math.cos(a) * 32, v + Math.sin(a) * 26, 3 + 2.5 * Math.sin(clock * 4 + i * 2), '#ffffff')
  }
}
