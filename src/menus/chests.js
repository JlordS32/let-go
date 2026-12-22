const LOOT = [
  { look: 0.35, least: 0, low: 20, more: 3 },
  { look: 0.6, least: 0, low: 50, more: 4 },
  { look: 0.9, least: 1, low: 120, more: 6 },
  { look: 1, least: 2 },
  { look: 1, least: 4 },
]

const rollBox = (least = 0) => {
  const u = Math.random() * 100
  return Math.max(least, u < 0.1 ? 4 : u < 3 ? 3 : u < 13 ? 2 : u < 40 ? 1 : 0)
}

const boxes = () => {
  mem.boxes = (mem.boxes || []).slice(0, mem.chests)
  while (mem.boxes.length < mem.chests) mem.boxes.push(rollBox())
  return mem.boxes
}

const addBoxes = (n, least = 0) => {
  boxes()
  for (let i = 0; i < n; i++) mem.boxes.push(rollBox(least))
  mem.chests += n
}

const CASES = [
  {
    lid: ['#b9793f', '#d69a5c'],
    body: ['#9c5f2b', '#7a4419'],
    trim: '#8a94ad',
    lock: '#c9d1e2',
    hole: '#4a5470',
  },
  {
    lid: ['#2f86e8', '#6fc0ff'],
    body: ['#1f6bcc', '#164f9c'],
    trim: '#e4edff',
    lock: '#ffffff',
    hole: '#1f6bcc',
  },
  {
    lid: ['#9a4bf0', '#c794ff'],
    body: ['#7a30d0', '#56209c'],
    trim: '#ffcf4d',
    lock: '#ffe27a',
    hole: '#56209c',
  },
  {
    lid: ['#ffc21f', '#ffe68a'],
    body: ['#f29a12', '#c96f08'],
    trim: '#fff8dc',
    lock: '#ff3f5f',
    hole: '#ffffff',
  },
  {
    lid: ['#241058', '#3d1f96'],
    body: ['#170a40', '#0c0528'],
    trim: '#ff5fc4',
    lock: '#ffffff',
    hole: '#ff3fa0',
  },
]

const crate = (t, lid, tier) => {
  const q = CASES[tier],
    j = lid || !t ? 0 : Math.sin(t * 46) * 2.2 * Math.min(1, t * 2),
    lift = tier === 4 ? -7 + Math.sin(clock * 2.4) * 4 : 0
  x.save()
  x.lineCap = x.lineJoin = 'round'
  el(0, 58, 70 + lift, 10, 'rgba(12,11,52,.35)')
  x.translate(j, lift)
  if (tier === 4) {
    glow(x, 0, 6, 130, '#ff3fa0', 0.9)
    hoop('#ff5fc4', 6, 92, 24, -0.16, Math.PI, TAU)
    hoop('#8ff6ff', 2.4, 102, 29, -0.16, Math.PI, TAU)
    both(() => {
      for (const [a, l] of [
        [0.1, 50],
        [-0.3, 60],
        [-0.7, 56],
      ]) {
        x.save()
        x.translate(48, 0)
        x.rotate(a + Math.sin(clock * 3 + a) * 0.08)
        plume(l + 4, 12, '#8a1f7a', '#8a1f7a')
        plume(l, 9, '#ffd0f0', '#ff5fc4')
        x.restore()
      }
    })
  }
  if (tier === 3) {
    glow(x, 0, 6, 104, '#ffc83d', 0.8)
    both(() => {
      soft('#c96f08', 5, 54, -22, 76, -36, 72, -12, 84, -4, 60, 8)
      poly('#ffd84d', 54, -20, 73, -32, 69, -12, 80, -4, 60, 5)
    })
  }
  if (tier === 2) {
    glow(x, 0, 6, 90, '#a85cff', 0.6)
    for (const [u, a, k] of [
      [-44, -0.5, 1.7],
      [44, 0.5, 1.7],
      [-56, -0.85, 1.2],
      [56, 0.85, 1.2],
    ]) {
      x.save()
      x.translate(u, -36)
      x.rotate(a)
      shard('#f0d0ff', '#c78bff', k)
      x.restore()
    }
  }
  if (lid) {
    glow(x, 0, 4, 120 * lid, tier === 4 ? '#ff9ce0' : '#fff0a0', 0.9)
    box('#2a1408', -50, -14, 100, 24, 6)
  }
  x.save()
  x.translate(0, -lid * 34)
  x.scale(1, 1 - lid * 0.35)
  x.fillStyle = q.lid[0]
  x.beginPath()
  x.roundRect(-58, -46, 116, 46, [34, 34, 6, 6])
  x.fill()
  x.fillStyle = q.lid[1]
  x.beginPath()
  x.roundRect(-46, -38, 92, 12, 6)
  x.fill()
  if (!tier) for (const v of [-24, -12]) box('#8a5526', -56, v, 112, 3, 1)
  if (tier === 3) {
    poly('#c96f08', -26, -42, -30, -66, -14, -54, 0, -74, 14, -54, 30, -66, 26, -42)
    poly('#ffe27a', -22, -44, -25, -60, -13, -50, 0, -68, 13, -50, 25, -60, 22, -44)
    spots('#ff3f5f', [0, -52, 4.5], [-15, -48, 3], [15, -48, 3])
  }
  x.restore()
  box(q.body[0], -58, 0, 116, 56, 12)
  box(q.body[1], -58, 0, 116, 9, 2)
  if (!tier) for (const v of [22, 38]) box('#7a4419', -56, v, 112, 3, 1)
  if (tier === 4)
    for (let i = 0; i < 14; i++)
      disc(
        ((i * 37) % 104) - 52,
        15 + ((i * 23) % 36),
        1.2 + Math.abs(Math.sin(clock * 3 + i)) * 1.4,
        i % 3 ? '#ffffff' : '#8ff6ff',
      )
  for (const u of [-40, 28]) {
    box(q.trim, u, 0, 12, 56, 2)
    if (!lid) box(q.trim, u, -40, 12, 40, 2)
    if (tier < 2) spots('#5a6480', [u + 6, 10, 2.4], [u + 6, 46, 2.4])
    if (tier === 2) {
      x.save()
      x.translate(u + 6, 30)
      gem('#ff5fd0', '#ffb0ec', 0.8)
      x.restore()
    }
  }
  if (tier > 2) box(q.trim, -58, 48, 116, 8, 4)
  if (tier === 4) {
    glow(x, 0, 4, 40, '#ff5fc4', 1.2)
    twinkle(0, 4, 30 + Math.sin(clock * 4) * 3, '#ffffff')
    disc(0, 4, 9, q.hole)
    hoop('#ff5fc4', 6, 92, 24, -0.16, 0.1, Math.PI - 0.1)
    hoop('#8ff6ff', 2.4, 102, 29, -0.16, 0.1, Math.PI - 0.1)
  } else {
    box(q.lock, -14, -12, 28, 32, 9)
    disc(0, 3, 6, q.hole)
    if (tier === 3) twinkle(-36, -30, 12 * Math.max(0, Math.sin(clock * 2.6)), '#ffffff')
  }
  x.restore()
}

const shots = {}

const chestPic = (tier) => {
  if (!shots[tier]) {
    const c = document.createElement('canvas')
    c.width = c.height = 132
    onto(c.getContext('2d'), () => {
      x.translate(66, tier > 2 ? 72 : 60)
      const k = [1, 1, 0.92, 0.84, 0.62][tier]
      x.scale(k, k)
      crate(0, 0, tier)
    })
    shots[tier] = '<img class="crate" alt="" src="' + c.toDataURL() + '">'
  }
  return shots[tier]
}

const topBox = () => Math.max(0, ...boxes())
