const edge = (r, goo, w, c) => {
  blob(r, goo)
  x.strokeStyle = c
  x.lineWidth = w
  x.stroke()
}

const spin = (goo, r, w, colors, turn) => {
  const n = colors.length - 1
  for (let i = 0; i < n; i++) {
    x.save()
    x.beginPath()
    x.moveTo(0, 0)
    x.arc(0, 0, r * 2, turn + (i * TAU) / n, turn + ((i + 1.04) * TAU) / n)
    x.closePath()
    x.clip()
    edge(r, goo, w, colors[i])
    x.restore()
  }
}

const halo = (r, c, a) => glow(x, 0, 0, r, c, a)

const rims = [
  {
    id: 'thin',
    name: 'Thin white',
    a: '#ffffff',
    need: [],
    draw(r, goo) {
      edge(r + 1, goo, 9, '#0c0b3440')
      edge(r + 1, goo, 4.5, '#ffffff')
    },
  },
  { id: 'off', name: 'No outline', a: '#8ea2e6', need: [], draw() {} },
  {
    id: 'thick',
    name: 'Thick white',
    a: '#ffffff',
    rare: 0,
    draw(r, goo) {
      edge(r + 3, goo, 17, '#0c0b3455')
      edge(r + 3, goo, 8, '#ffffff')
    },
  },
  {
    id: 'ink',
    name: 'Comic ink',
    a: '#14163f',
    rare: 0,
    draw(r, goo) {
      edge(r + 1.5, goo, 10, '#ffffff66')
      edge(r + 1, goo, 6, '#14163f')
    },
  },
  {
    id: 'mint',
    name: 'Mint',
    a: '#7dffc8',
    rare: 0,
    draw(r, goo) {
      edge(r + 1.5, goo, 10, '#0c0b3440')
      edge(r + 1.5, goo, 5.5, '#7dffc8')
    },
  },
  {
    id: 'cane',
    name: 'Candy cane',
    a: '#ff4f7d',
    rare: 1,
    draw(r, goo) {
      edge(r + 2.5, goo, 11, '#0c0b3440')
      edge(r + 2.5, goo, 7, '#ffffff')
      x.setLineDash([9, 9])
      x.lineDashOffset = -clock * 22
      x.lineCap = 'butt'
      edge(r + 2.5, goo, 7, '#ff4f7d')
      x.setLineDash([])
      x.lineCap = 'round'
    },
  },
  {
    id: 'double',
    name: 'Double ring',
    a: '#8fe6ff',
    rare: 1,
    draw(r, goo) {
      edge(r + 1, goo, 5, '#ffffff')
      edge(r + 8, goo, 6, '#0c0b3440')
      edge(r + 8, goo, 3.4, '#8fe6ff')
    },
  },
  {
    id: 'neon',
    name: 'Neon blue',
    a: '#38e1ff',
    rare: 2,
    draw(r, goo) {
      const k = 1 + 0.12 * Math.sin(clock * 5)
      halo(r * 2.7 * k, '#18b4ff', 1.5)
      edge(r + 2, goo, 11, '#18b4ff55')
      edge(r + 2, goo, 6, '#38e1ff')
      edge(r + 2, goo, 2.4, '#f2fdff')
    },
  },
  {
    id: 'rose',
    name: 'Neon pink',
    a: '#ff5fd0',
    rare: 2,
    draw(r, goo) {
      const k = 1 + 0.12 * Math.sin(clock * 5)
      halo(r * 2.7 * k, '#ff2fb4', 1.5)
      edge(r + 2, goo, 11, '#ff2fb455')
      edge(r + 2, goo, 6, '#ff5fd0')
      edge(r + 2, goo, 2.4, '#fff2fb')
    },
  },
  {
    id: 'molten',
    name: 'Liquid gold',
    a: '#ffd23d',
    rare: 3,
    draw(r, goo) {
      halo(r * 3 + Math.sin(clock * 4) * 4, '#ffb21f', 1.7)
      edge(r + 3, goo, 12, '#7a3d0066')
      spin(
        goo,
        r + 3,
        8,
        ['#c97a06', '#ffd23d', '#fffbe0', '#ffc21f', '#b86b00', '#ffe27a', '#fffbe0', '#c97a06'],
        clock * 2.2,
      )
    },
  },
  {
    id: 'prism',
    name: 'Living rainbow',
    a: '#ff6b9d',
    rare: 3,
    draw(r, goo) {
      const c = ['#ff4f6d', '#ffb02e', '#ffe94d', '#4dff9a', '#38d6ff', '#a46bff', '#ff4f6d']
      halo(r * 3, c[Math.floor(clock * 3) % 6], 1.3)
      edge(r + 3, goo, 13, '#ffffff40')
      spin(goo, r + 3, 8, c, clock * 3)
      edge(r + 6.5, goo, 1.4, '#ffffffcc')
    },
  },
  ...fromSets('rim'),
]

for (const q of rims) {
  q.need ??= ['pull', 1]
  q.rare ??= 0
}
