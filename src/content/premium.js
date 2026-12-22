const twinkle = (u, v, r, c) =>
  poly(
    c,
    u,
    v - r,
    u + r * 0.22,
    v - r * 0.22,
    u + r,
    v,
    u + r * 0.22,
    v + r * 0.22,
    u,
    v + r,
    u - r * 0.22,
    v + r * 0.22,
    u - r,
    v,
    u - r * 0.22,
    v - r * 0.22,
  )

const motes = (n, r, colors, speed = 1) => {
  for (let i = 0; i < n; i++) {
    const a = clock * speed * (i % 2 ? 1 : -0.8) + i * 2.4,
      q = r + Math.sin(clock * 2 + i * 1.7) * 6,
      z = 2 + 2.6 * (0.5 + 0.5 * Math.sin(clock * 5 + i * 2.1))
    twinkle(Math.cos(a) * q, Math.sin(a) * q, z, colors[i % colors.length])
  }
}

const premium = [
  {
    id: 'neonball',
    name: 'Neon',
    a: '#1b1450',
    b: '#0e0a30',
    eye: '#5ff4ff',
    aglow: '#ff3fd0',
    rare: 2,
    in() {
      const y = (clock * 12) % 9
      x.globalAlpha = 0.85
      for (let i = 0; i < 4; i++) ln(1.5, '#ff4fd8', -26, 4 + y + i * 9 - 9, 26, 4 + y + i * 9 - 9)
      for (let i = -3; i < 4; i++) ln(1.5, '#7a5bff', i * 4, 3, i * 13, 28)
      disc(0, -9, 12, '#ffb02e55')
      x.globalAlpha = 1
    },
    front() {
      arcs(2.6, '#5ff4ff', [0, 0, 24])
    },
  },
  {
    id: 'plasma',
    name: 'Plasma',
    a: '#5a2bff',
    b: '#2a0f9c',
    eye: '#ffffff',
    aglow: '#7a4bff',
    rare: 2,
    in() {
      for (let i = 0; i < 6; i++) {
        const a = clock * (0.7 + i * 0.13) + i * 1.1,
          p = []
        for (let k = 0; k < 5; k++) {
          const b = a + Math.sin(clock * 7 + i * 3 + k * 2) * 0.3
          p.push(Math.cos(b) * k * 6, Math.sin(b) * k * 6)
        }
        ln(4, '#ff5fe088', ...p)
        ln(1.6, '#ffe6ff', ...p)
      }
      glow(x, 0, 0, 20, '#ff9cf5', 1.4)
    },
  },
  {
    id: 'diamond',
    name: 'Diamond',
    a: '#c9f6ff',
    b: '#7fd4f5',
    eye: '#174a78',
    aglow: '#7fe6ff',
    rare: 3,
    in() {
      const t = clock * 1.4
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8 + 0.2,
          b = a + TAU / 8,
          l = 0.5 + 0.5 * Math.sin(t + i * 2.3)
        poly(
          ['#ffffff', '#a9ecff', '#e4d9ff', '#8fdcff'][i % 4] + (l > 0.5 ? 'e0' : '88'),
          Math.cos(a) * 11,
          Math.sin(a) * 11,
          Math.cos(a) * 28,
          Math.sin(a) * 28,
          Math.cos(b) * 28,
          Math.sin(b) * 28,
          Math.cos(b) * 11,
          Math.sin(b) * 11,
        )
      }
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8 + 0.2
        ln(1, '#ffffffc0', Math.cos(a) * 11, Math.sin(a) * 11, Math.cos(a) * 28, Math.sin(a) * 28)
      }
      const s = ((clock * 34) % 130) - 65
      poly('#ffffffb0', s, -30, s + 9, -30, s - 11, 30, s - 20, 30)
    },
    front() {
      const k = Math.max(0, Math.sin(clock * 2.6))
      twinkle(-13, -15, 11 * k, '#ffffff')
      twinkle(16, 9, 8 * Math.max(0, Math.sin(clock * 2.6 + 2)), '#ffffff')
    },
    back() {
      motes(5, 38, ['#ffffff', '#a9ecff', '#e4d9ff'], 0.6)
    },
  },
  {
    id: 'nova',
    name: 'Supernova',
    a: '#fff3b8',
    b: '#ff9a2e',
    eye: '#7a1c00',
    aglow: '#ff7a1f',
    rare: 3,
    back() {
      for (const [n, r, c, s] of [
        [14, 52, '#ff4a1f88', 0.5],
        [11, 44, '#ff9a2ecc', -0.8],
        [9, 36, '#ffe27a', 1.1],
      ]) {
        x.save()
        x.rotate(clock * s)
        x.fillStyle = c
        x.beginPath()
        for (let i = 0; i < n * 2; i++) {
          const a = (i * TAU) / (n * 2),
            q = i % 2 ? 22 : r + Math.sin(clock * 6 + i * 1.9) * 5
          x.lineTo(Math.cos(a) * q, Math.sin(a) * q)
        }
        x.fill()
        x.restore()
      }
    },
    in() {
      for (let i = 0; i < 5; i++) {
        const a = clock * 0.8 + i * 1.3
        glow(x, Math.cos(a) * 14, Math.sin(a * 1.3) * 14, 16, i % 2 ? '#ff5a1f' : '#ffffff', 1.4)
      }
    },
  },
  {
    id: 'celestia',
    name: 'Celestial',
    a: '#241a6b',
    b: '#0d0838',
    eye: '#ffe9a3',
    aglow: '#ffcf5c',
    rare: 3,
    back() {
      x.save()
      x.rotate(clock * 0.35)
      for (let i = 0; i < 16; i++) {
        x.rotate(TAU / 16)
        poly(
          i % 2 ? '#ffcf5c' : '#fff1bd',
          -2.2,
          -27,
          2.2,
          -27,
          0,
          i % 2 ? -39 : -50 - Math.sin(clock * 3 + i) * 3,
        )
      }
      x.restore()
      for (const e of [-1, 1])
        for (let k = 0; k < 4; k++) {
          x.save()
          x.scale(e, 1)
          x.rotate(-0.5 + k * 0.33 + Math.sin(clock * 3 + k * 0.4) * 0.1)
          x.globalAlpha *= 0.85 - k * 0.12
          el(43 - k * 4, 0, 22 - k * 3.4, 5.4 - k * 0.5, k % 2 ? '#bfe9ff' : '#ffffff')
          x.restore()
        }
    },
    in() {
      for (let i = 0; i < 4; i++) {
        const a = clock * 0.5 + i * 1.6
        glow(
          x,
          Math.cos(a) * 15,
          Math.sin(a * 1.2) * 13,
          22,
          ['#ff5fc8', '#3f8bff', '#8a4bff', '#38e1ff'][i],
          1.5,
        )
      }
      for (let i = 0; i < 12; i++)
        disc(
          ((i * 37) % 46) - 23,
          ((i * 53) % 44) - 22,
          0.8 + 0.9 * Math.max(0, Math.sin(clock * 3 + i * 1.7)),
          '#ffffff',
        )
    },
    front() {
      const t = clock * 1.3
      x.save()
      x.rotate(-0.3)
      x.strokeStyle = '#ffd76a'
      x.lineWidth = 3
      x.beginPath()
      x.ellipse(0, 4, 39, 11, 0, 0.12, Math.PI - 0.12)
      x.stroke()
      const u = Math.cos(t),
        v = Math.abs(Math.sin(t))
      twinkle(u * 39, 4 + v * 11, 8, '#ffffff')
      x.restore()
      poly('#ffd76a', -8, -21, -10, -32, -4.5, -26, 0, -36, 4.5, -26, 10, -32, 8, -21)
      disc(0, -25, 2.4, '#5ff4ff')
      motes(6, 47, ['#ffe9a3', '#ffffff', '#8fe6ff'], 0.8)
    },
  },
]

for (const q of premium) q.need = ['egg', 1]
