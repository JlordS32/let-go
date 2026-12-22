const balls = [
  {
    id: 'melon',
    name: 'Watermelon',
    a: '#7ddc6a',
    b: '#4bb553',
    in() {
      for (const u of [-17, 0, 17])
        ln(6, '#3a9a48', u * 0.5, -26, u * 1.1 - 2, -12, u * 1.2 + 2, 2, u * 1.1 - 2, 14, u * 0.5, 26)
    },
  },
  {
    id: 'eight',
    name: 'Eight ball',
    a: '#343a5c',
    b: '#1c2038',
    eye: '#ffffff',
    in() {
      disc(0, -15.5, 7, '#ffffff')
      say(x, '8', 0, -15, 11, '#1c2038')
    },
  },
  {
    id: 'saturn',
    name: 'Saturn',
    a: '#ffd79a',
    b: '#eeb068',
    in() {
      ln(4, '#f7c27c', -26, -12, 26, -12)
      ln(5, '#f2b56c', -26, 12, 26, 12)
    },
    front() {
      x.save()
      x.rotate(-0.25)
      x.strokeStyle = '#ff8f7a'
      x.lineWidth = 5
      x.beginPath()
      x.ellipse(0, 6, 37, 10, 0, 0.15, Math.PI - 0.15)
      x.stroke()
      x.restore()
    },
    back() {
      x.save()
      x.rotate(-0.25)
      x.strokeStyle = '#e8705c'
      x.lineWidth = 5
      x.beginPath()
      x.ellipse(0, 6, 37, 10, 0, Math.PI, TAU)
      x.stroke()
      x.restore()
    },
  },
  {
    id: 'soccer',
    name: 'Football',
    a: '#ffffff',
    b: '#cfd6ea',
    in() {
      for (let i = 0; i < 5; i++) {
        const a = (i * TAU) / 5 - TAU / 4
        disc(Math.cos(a) * 21, Math.sin(a) * 21, 7.5, '#2b3052')
        ln(
          2,
          '#9aa3c4',
          Math.cos(a + 0.63) * 12,
          Math.sin(a + 0.63) * 12,
          Math.cos(a + 0.63) * 24,
          Math.sin(a + 0.63) * 24,
        )
      }
    },
  },
  {
    id: 'basket',
    name: 'Basketball',
    a: '#ff9b45',
    b: '#e8782a',
    in() {
      ln(2.6, '#8f421a', 0, -24, 0, 24)
      ln(2.6, '#8f421a', -24, 0, 24, 0)
      arcs(2.6, '#8f421a', [-29, 0, 17], [29, 0, 17])
    },
  },
  {
    id: 'tennis',
    name: 'Tennis ball',
    a: '#dcf353',
    b: '#b8d633',
    in() {
      arcs(3.4, '#ffffff', [-31, 0, 18], [31, 0, 18])
    },
  },
  {
    id: 'beach',
    name: 'Beach ball',
    a: '#ffffff',
    b: '#d5dcf0',
    in() {
      const q = ['#ff6b6b', '#ffd93d', '#4fb4ff']
      for (let i = 0; i < 6; i += 2) {
        x.fillStyle = q[i / 2]
        x.beginPath()
        x.moveTo(0, -14)
        x.arc(0, -14, 46, (i * TAU) / 6, ((i + 1) * TAU) / 6)
        x.fill()
      }
      disc(0, -14, 4.5, '#ffffff')
    },
  },
  {
    id: 'earth',
    name: 'Earth',
    a: '#58b9ff',
    b: '#2f8fe0',
    in() {
      el(-13, -13, 11, 7, '#6fd67a', -0.5)
      el(-9, 13, 6, 9, '#6fd67a', 0.3)
      el(17, -5, 7, 10, '#6fd67a', 0.3)
      el(14, 16, 7, 4, '#6fd67a')
      el(3, -21, 8, 3, '#ffffff')
    },
  },
  {
    id: 'luna',
    name: 'Full moon',
    a: '#eceef7',
    b: '#c4c9de',
    in() {
      spots('#d3d7e8', [-13, -12, 5], [12, -14, 3.5], [16, 8, 5], [-8, 14, 4], [-19, 3, 2.5], [4, 19, 3])
    },
  },
  {
    id: 'peach',
    name: 'Peach',
    a: '#ffbd9c',
    b: '#ff9680',
    in() {
      el(-16, 8, 9, 7, '#ff9f8c')
      x.strokeStyle = '#f58570'
      x.lineWidth = 2.6
      x.beginPath()
      x.moveTo(0, -24)
      x.quadraticCurveTo(-7, -17, -3, -10)
      x.stroke()
    },
    front: leaf,
  },
  {
    id: 'orange',
    name: 'Orange',
    a: '#ffb03d',
    b: '#f28c1e',
    in() {
      spots(
        '#f59a28',
        [-14, -10, 1.6],
        [13, -13, 1.6],
        [17, 4, 1.6],
        [-17, 7, 1.6],
        [-5, 16, 1.6],
        [9, 15, 1.6],
        [0, -17, 1.6],
      )
    },
    front: leaf,
  },
  {
    id: 'cookie',
    name: 'Cookie',
    a: '#ecba7c',
    b: '#cf9552',
    in() {
      spots('#6b3f22', [-13, -13, 4], [4, -18, 3], [16, -8, 4], [-18, 5, 3], [-6, 15, 4], [13, 13, 3.6])
    },
  },
  {
    id: 'donut',
    name: 'Donut',
    a: '#e8b573',
    b: '#cc9350',
    in() {
      x.fillStyle = '#ff9fd0'
      x.beginPath()
      x.moveTo(-26, -30)
      x.lineTo(26, -30)
      x.lineTo(26, 6)
      for (const u of [17, 8, -1, -10, -19]) x.quadraticCurveTo(u + 4.5, u % 2 ? 16 : 11, u, 7)
      x.lineTo(-28, 6)
      x.fill()
      ln(3, '#ffffff', -12, -15, -8, -18)
      ln(3, '#7fd8ff', 3, -19, 7, -16)
      ln(3, '#ffe14d', 14, -9, 16, -13)
      ln(3, '#9df06a', -19, -3, -17, -7)
      ln(3, '#ffffff', 18, 2, 20, -1)
    },
  },
  {
    id: 'burger',
    name: 'Burger',
    a: '#f3b866',
    b: '#e39f48',
    in() {
      x.fillStyle = '#6fd35f'
      x.fillRect(-26, 8, 52, 5)
      x.fillStyle = '#7a4526'
      x.fillRect(-26, 12, 52, 6)
      x.fillStyle = '#ffd23d'
      x.beginPath()
      x.moveTo(-14, 10)
      x.lineTo(14, 10)
      x.lineTo(3, 17)
      x.fill()
      for (const [u, v] of [
        [-10, -15],
        [0, -19],
        [10, -15],
        [16, -9],
        [-16, -9],
      ])
        el(u, v, 2.4, 1.5, '#fff3d6', u * 0.03)
    },
  },
  {
    id: 'panda',
    name: 'Panda',
    a: '#ffffff',
    b: '#d5dcf0',
    eye: '#ffffff',
    back() {
      both(() => disc(17, -18, 8, '#2b3052'))
    },
    mid(u, v) {
      both(() => {})
      el(u - 8.5, v, 7, 9, '#2b3052', 0.35)
      el(u + 8.5, v, 7, 9, '#2b3052', -0.35)
      el(u * 0.8, v + 11, 3.4, 2.4, '#2b3052')
    },
  },
  {
    id: 'cat',
    name: 'Cat',
    a: '#ffb45c',
    b: '#ee9238',
    back() {
      both(() => {
        ln(5, '#ffb45c', 8, -18, 19, -30, 21, -10)
        x.fillStyle = '#ffb45c'
        x.fill()
        x.fillStyle = '#ff9f9f'
        x.beginPath()
        x.moveTo(12, -18)
        x.lineTo(18, -26)
        x.lineTo(19, -14)
        x.fill()
      })
    },
    in() {
      for (const u of [-6, 0, 6]) ln(3.4, '#d97a24', u, -25, u * 0.8, -15)
    },
    front() {
      both(() => {
        ln(1.8, '#8a4a14', 15, 7, 29, 4)
        ln(1.8, '#8a4a14', 15, 10, 28, 12)
      })
    },
    mid(u, v) {
      el(u * 0.8, v + 9, 2.6, 2, '#e0607a')
    },
  },
  {
    id: 'frog',
    name: 'Frog',
    a: '#86e06a',
    b: '#57b84c',
    back() {
      both(() => disc(11, -17, 9.5, '#86e06a'))
    },
    mid(u, v) {
      arcs(2.4, '#2f7a36', [u * 0.8, v + 5, 9, 0.35, Math.PI - 0.35])
      spots('#ff9fae', [u - 15, v + 8, 3], [u + 15, v + 8, 3])
    },
  },
  {
    id: 'bear',
    name: 'Bear',
    a: '#c98f5e',
    b: '#a66e42',
    back() {
      both(() => {
        disc(17, -18, 8, '#c98f5e')
        disc(17, -18, 4, '#f0c69a')
      })
    },
    mid(u, v) {
      el(u * 0.8, v + 10, 8.5, 6.5, '#f3d3ae')
      el(u * 0.8, v + 7.5, 3.2, 2.3, '#4a2c18')
    },
  },
  {
    id: 'pig',
    name: 'Pig',
    a: '#ffb6cc',
    b: '#f590af',
    back() {
      both(() => {
        x.fillStyle = '#f590af'
        x.beginPath()
        x.moveTo(6, -20)
        x.lineTo(23, -28)
        x.lineTo(21, -9)
        x.fill()
      })
    },
    mid(u, v) {
      el(u * 0.8, v + 9.5, 8, 5.6, '#f590af')
      spots('#a84a68', [u * 0.8 - 3, v + 9.5, 1.6], [u * 0.8 + 3, v + 9.5, 1.6])
    },
  },
  {
    id: 'penguin',
    name: 'Penguin',
    a: '#3c4779',
    b: '#2a325c',
    in() {
      el(-7, 5, 12, 15, '#ffffff')
      el(7, 5, 12, 15, '#ffffff')
    },
    mid(u, v) {
      x.fillStyle = '#ffa62b'
      x.beginPath()
      x.moveTo(u * 0.8 - 5, v + 7)
      x.lineTo(u * 0.8 + 5, v + 7)
      x.lineTo(u * 0.8, v + 13)
      x.fill()
    },
  },
  {
    id: 'bee',
    name: 'Bee',
    a: '#ffd83d',
    b: '#efb41c',
    back() {
      both(() => {
        el(24, -10, 13, 8, '#ffffffcc', -0.5)
        ln(2.6, INK, 6, -20, 11, -31)
        disc(11, -32, 3, INK)
      })
    },
    in() {
      ln(6, '#3a3050', -28, 12, 28, 12)
      ln(6, '#3a3050', -28, -15, 28, -15)
    },
  },
  {
    id: 'lady',
    name: 'Ladybird',
    a: '#ff5f56',
    b: '#d93c3c',
    back() {
      both(() => {
        ln(2.6, '#2b2440', 6, -20, 12, -31)
        disc(12, -32, 3, '#2b2440')
      })
    },
    in() {
      disc(0, -29, 15, '#2b2440')
      spots('#2b2440', [-16, -5, 4.5], [17, -4, 4.5], [-11, 14, 5], [12, 14, 5])
    },
  },
  {
    id: 'robot',
    name: 'Robot',
    a: '#c8d2e8',
    b: '#9aa7c8',
    eye: '#35e0ff',
    back() {
      ln(3, '#8692b5', 0, -20, 0, -32)
      disc(0, -33, 4.5, '#ff6b6b')
      both(() => {
        x.fillStyle = '#8692b5'
        x.fillRect(20, -6, 8, 12)
      })
    },
    mid(u, v) {
      x.fillStyle = '#2b3052'
      x.beginPath()
      x.roundRect(u - 16, v - 9, 32, 18, 8)
      x.fill()
    },
    in() {
      for (const u of [-6, 0, 6]) ln(2, '#7c88ad', u, 15, u, 19)
    },
  },
  {
    id: 'ninja',
    name: 'Ninja',
    a: '#3b3f63',
    b: '#262a47',
    back() {
      ln(7, '#e8483f', -16, -8, -31, -14)
      ln(7, '#c93434', -16, -7, -29, -2)
    },
    mid(u, v) {
      x.save()
      x.beginPath()
      x.arc(0, 0, 23, 0, TAU)
      x.clip()
      x.fillStyle = '#ffd9b8'
      x.beginPath()
      x.roundRect(u * 0.6 - 19, v - 8, 38, 16, 8)
      x.fill()
      x.restore()
    },
    in() {
      ln(6, '#e8483f', -26, -14, 26, -14)
    },
  },
  {
    id: 'pumpkin',
    name: 'Pumpkin',
    a: '#ff9f3d',
    b: '#e67a1e',
    back() {
      ln(7, '#5c9a4a', 1, -20, 4, -30)
    },
    in() {
      x.strokeStyle = '#dd741c'
      x.lineWidth = 3
      for (const q of [7, 17]) {
        x.beginPath()
        x.ellipse(0, 0, q, 25, 0, 0, TAU)
        x.stroke()
      }
    },
  },
  {
    id: 'lava',
    name: 'Lava',
    a: '#4d3340',
    b: '#33202c',
    eye: '#ffe14d',
    in() {
      ln(4, '#ff6b2b', -26, -8, -13, -13, -8, -24)
      ln(4, '#ff6b2b', 26, 2, 17, 8, 19, 20)
      ln(4, '#ff6b2b', -22, 12, -9, 13, -4, 24)
      ln(1.6, '#ffd23d', -24, -9, -13, -13, -9, -22)
      ln(1.6, '#ffd23d', -20, 12, -9, 13, -5, 22)
      spots('#ff6b2b', [12, -15, 3])
    },
  },
  {
    id: 'bubble',
    name: 'Bubble',
    a: '#d8f7ff',
    b: '#a5e6fb',
    in() {
      arcs(3, '#ffb8e6', [0, 0, 21, 0.3, 1.5])
      arcs(3, '#fff3a8', [0, 0, 21, 1.7, 2.5])
      arcs(4, '#ffffff', [0, 0, 16, 3.4, 4.4])
    },
  },
  {
    id: 'dice',
    name: 'Bullseye',
    a: '#ff5d5d',
    b: '#dc3f4c',
    in() {
      disc(0, 0, 17.5, '#ffffff')
      disc(0, 0, 11.5, '#ff5d5d')
    },
    eye: INK,
  },
  {
    id: 'yarn',
    name: 'Ball of yarn',
    a: '#b69cff',
    b: '#8f72e8',
    in() {
      arcs(2.6, '#8f72e8', [-20, -20, 18], [-20, -20, 26], [-20, -20, 34], [24, 22, 12], [24, 22, 20])
    },
    back() {
      x.strokeStyle = '#8f72e8'
      x.lineWidth = 3
      x.beginPath()
      x.moveTo(12, 18)
      x.quadraticCurveTo(26, 30, 34, 22)
      x.stroke()
    },
  },
  {
    id: 'sun',
    name: 'Sun',
    a: '#ffdf3d',
    b: '#ffb81f',
    need: ['streak', 3],
    back() {
      for (let i = 0; i < 10; i++) {
        x.save()
        x.rotate((i * TAU) / 10 + clock * 0.6)
        x.fillStyle = '#ffc21f'
        x.beginPath()
        x.moveTo(-6, -22)
        x.lineTo(6, -22)
        x.lineTo(0, -34)
        x.fill()
        x.restore()
      }
    },
    in() {
      spots('#ff9f6b', [-15, 7, 4], [15, 7, 4])
    },
  },
  {
    id: 'galaxy',
    name: 'Galaxy',
    a: '#7a4be0',
    b: '#4a2aa8',
    eye: '#ffffff',
    need: ['streak', 7],
    in() {
      x.save()
      x.rotate(clock * 0.5)
      arcs(5, '#ff7ad1', [0, 0, 17, 0, 2])
      arcs(5, '#5fd0ff', [0, 0, 17, 3.1, 5.1])
      spots('#ffffff', [-9, -14, 1.6], [14, -7, 2], [10, 14, 1.5], [-15, 8, 2], [0, 19, 1.3])
      x.restore()
    },
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    a: '#ffffff',
    b: '#ffffff',
    need: ['streak', 30],
    in() {
      ;['#ff6b6b', '#ffa04d', '#ffe14d', '#7be07a', '#5cc4ff', '#a98bff'].forEach((q, i) => {
        x.fillStyle = q
        x.fillRect(-26, -23 + i * 7.7, 52, 8)
      })
    },
    back() {
      for (let i = 0; i < 4; i++) {
        const a = clock * 1.6 + (i * TAU) / 4
        disc(Math.cos(a) * 31, Math.sin(a) * 31, 2.6, '#ffffff')
      }
    },
  },
]

for (const q of balls) q.need ??= ['egg', 1]

const grin = () => {
  for (const e of [-1, 1]) el(e * 8, -2, 2.6, 3.8, INK)
  arcs(3, INK, [0, 3, 6, 0.4, 2.74])
}

const skins = {
  gum(q) {
    const c = ['#7be07a', '#ffd84d', '#a98bff'][q.n % 3]
    x.fillStyle = shade(c, -0.2)
    x.beginPath()
    x.roundRect(-26, -24, 52, 52, [26, 26, 10, 10])
    x.fill()
    x.fillStyle = c
    x.beginPath()
    x.roundRect(-26, -26, 52, 48, [26, 26, 10, 10])
    x.fill()
    puff('#ffffffb0', [-10, -10, 3], [4, -16, 2.4], [12, 0, 3], [-6, 8, 2.4], [-16, 2, 2])
    grin()
  },
  shroom(q) {
    toad(q.n % 2 ? '#ff5f5f' : '#ff9d3d', '#fff1dc', 1)
  },
  ball(q) {
    const c = ['#ff6b6b', '#ffd84d', '#5cc46a'][q.n % 3]
    disc(0, 2, 27, shade(c, -0.2))
    disc(0, 0, 26, c)
    arcs(6, '#ffffffd0', [0, -30, 26, 0.7, 2.44])
    grin()
  },
  cloud() {
    x.save()
    x.translate(0, -4)
    cloud('#ffd3e2', 0.62)
    x.translate(0, -4)
    cloud('#ffffff', 0.62)
    x.restore()
  },
  jelly(q) {
    const w = Math.sin(clock * 4 + q.n) * 3
    for (const u of [-12, -4, 4, 12]) ln(4, '#8a2456', u, 4, u + w, 16, u - w, 28)
    x.fillStyle = '#5c1440'
    x.beginPath()
    x.arc(0, 4, 21, Math.PI, 0)
    x.quadraticCurveTo(0, 12, -21, 4)
    x.fill()
    glare(0, -5, 1)
  },
  bee(q) {
    const f = Math.sin(clock * 50) * 0.4
    el(-4, -15, 8, 12, '#ff9aa6', -0.4 + f)
    el(7, -15, 8, 12, '#ff9aa6', 0.4 - f)
    el(0, 2, 20, 15, '#4a1024')
    ln(5, DANGER, 5, -10, 5, 14)
    ln(5, DANGER, 14, -6, 14, 10)
    glare(-8, 0, 0.8)
  },
  ghost(q) {
    x.fillStyle = '#4b1a5c'
    x.beginPath()
    x.arc(0, -4, 19, Math.PI, 0)
    x.lineTo(19, 18)
    for (let i = 0; i < 4; i++)
      x.quadraticCurveTo(14 - i * 9.5, (i % 2 ? 14 : 26) + Math.sin(clock * 5 + i) * 2, 9.5 - i * 9.5, 18)
    x.closePath()
    x.fill()
    glare(0, -4, 1)
  },
  drone(q) {
    box('#4a1024', -18, -9, 36, 21, 9)
    glare(0, 0, 0.9)
    for (const e of [-1, 1]) {
      ln(4, '#8a2440', e * 12, -8, e * 24, -14)
      el(e * 24, -16, 14, 3, '#ff9aa6', Math.sin(clock * 40) * 0.1)
    }
  },
  planet(q) {
    const c = ['#ffb46b', '#7fd0ff', '#c9a0ff', '#9fe6a8'][q.n % 4]
    x.strokeStyle = '#ffffff2c'
    x.lineWidth = 3
    for (const r of [62, 96]) {
      x.beginPath()
      x.arc(0, 0, r + Math.sin(clock * 2 + r) * 3, 0, TAU)
      x.stroke()
    }
    disc(0, 0, 30, shade(c, -0.22))
    x.save()
    x.beginPath()
    x.arc(0, 0, 30, 0, TAU)
    x.clip()
    disc(-4, -5, 29, c)
    ln(6, shade(c, 0.25), -30, -8, 30, -14)
    ln(5, shade(c, -0.15), -30, 10, 30, 4)
    x.restore()
  },
  meteor(q) {
    x.rotate(clock * q.spin)
    x.lineJoin = 'round'
    const p = []
    for (let i = 0; i < 7; i++) {
      const a = (i * TAU) / 7,
        m = q.r * (i % 2 ? 0.8 : 1.1)
      p.push(Math.cos(a) * m, Math.sin(a) * m)
    }
    x.save()
    x.scale(1.22, 1.22)
    soft(DANGER, 5, ...p)
    x.restore()
    soft('#3a2034', 5, ...p)
    puff('#5f3a50', [-5, -4, 5], [7, 5, 4])
  },
  icicle(q) {
    const r = q.r
    x.save()
    x.scale(r / 22, r / 22)
    x.lineCap = x.lineJoin = 'round'
    const shape = () => {
      x.beginPath()
      x.moveTo(-17, -25)
      x.lineTo(17, -25)
      x.lineTo(14, -4)
      x.lineTo(7, 4)
      x.lineTo(1, 36)
      x.lineTo(-6, 10)
      x.lineTo(-14, 0)
      x.closePath()
    }
    shape()
    x.strokeStyle = DANGER
    x.lineWidth = 17
    x.stroke()
    x.strokeStyle = PIT
    x.lineWidth = 7
    x.stroke()
    x.fillStyle = '#8fd4ff'
    x.fill()
    poly('#d9f3ff', -14, -22, -3, -22, 0, 26, -5, 8, -12, -2)
    poly('#5fb4f0', 9, -22, 15, -22, 12, -5, 6, 2)
    ln(9, '#ffffff', -15, -26, 15, -26)
    disc(-9, -23, 6, '#ffffff')
    disc(4, -22, 7, '#ffffff')
    x.restore()
  },
  comet(q) {
    glow(x, 0, 0, 60, '#bff6ff', 0.8)
    x.rotate(clock * q.spin)
    x.save()
    x.scale(q.r / 27, q.r / 27)
    starPath(x, 24)
    x.fillStyle = x.strokeStyle = '#d9fbff'
    x.lineWidth = 9
    x.lineJoin = 'round'
    x.stroke()
    x.fill()
    x.restore()
  },
}

const trophies = [
  {
    id: 'coco',
    name: 'Coconut',
    a: '#9a6238',
    b: '#6f4122',
    in() {
      ln(2.4, '#7d4a27', -20, -12, -6, -20)
      ln(2.4, '#7d4a27', 4, -20, 18, -14)
      ln(2.4, '#7d4a27', -20, 12, -10, 18)
      ln(2.4, '#7d4a27', 8, 19, 18, 11)
      disc(0, 14, 3, '#5a3218')
    },
    front() {
      for (const a of [-2.6, -1.9, -1.2, -0.5]) {
        x.save()
        x.translate(0, -21)
        frond('#4cbf6a', 20, a, 6)
        x.restore()
      }
    },
  },
  {
    id: 'lolly',
    name: 'Lollipop',
    a: '#ff9cc8',
    b: '#e8639f',
    back() {
      ln(5, '#ffffff', 0, 20, 0, 40)
    },
    in() {
      arcs(5, '#ffffff', [0, 0, 17, 0.4, 3], [0, 0, 17, 3.6, 6])
      arcs(4, '#ff5f9f', [0, 0, 10, 1.6, 5])
    },
  },
  {
    id: 'bloom',
    name: 'Flower',
    a: '#ffe25c',
    b: '#f2b41c',
    back() {
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8 + clock * 0.3
        disc(Math.cos(a) * 24, Math.sin(a) * 24, 10, '#ffb0d6')
      }
    },
  },
  {
    id: 'cactus',
    name: 'Cactus',
    a: '#5cc47a',
    b: '#38995a',
    in() {
      for (const u of [-14, -5, 5, 14]) ln(2.4, '#3f9f60', u, -24, u * 1.2, 24)
    },
    back() {
      for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12
        ln(2.6, '#fff3c8', Math.cos(a) * 20, Math.sin(a) * 20, Math.cos(a) * 29, Math.sin(a) * 29)
      }
    },
    front() {
      flower(4, -24, 9, '#ff7ab8', '#ffdf3d')
    },
  },
  {
    id: 'puffer',
    name: 'Pufferfish',
    a: '#ffd84d',
    b: '#f0ac2a',
    back() {
      for (let i = 0; i < 10; i++) {
        x.save()
        x.rotate((i * TAU) / 10)
        poly('#f0ac2a', -5, -20, 5, -20, 0, -32)
        x.restore()
      }
    },
    in() {
      el(0, 20, 20, 10, '#fff6d6')
    },
    mid(u, v) {
      el(u * 0.8, v + 10, 4, 3, '#e8705c')
    },
  },
  {
    id: 'honey',
    name: 'Honey pot',
    a: '#ffb52e',
    b: '#d98a0c',
    in() {
      x.fillStyle = '#fff0a0'
      x.beginPath()
      x.moveTo(-26, -28)
      x.lineTo(26, -28)
      x.lineTo(26, -10)
      x.quadraticCurveTo(19, 2, 13, -9)
      x.quadraticCurveTo(4, -14, 0, -6)
      x.quadraticCurveTo(-7, 6, -13, -8)
      x.quadraticCurveTo(-20, -14, -26, -6)
      x.fill()
    },
  },
  {
    id: 'snowy',
    name: 'Snowman',
    a: '#ffffff',
    b: '#c3dcf5',
    mid(u, v) {
      poly('#ff8f3d', u - 2, v + 4, u - 2, v + 10, u + 15, v + 8)
    },
    front() {
      box('#2b3052', -17, -25, 34, 6, 3)
      box('#2b3052', -11, -42, 22, 19, 3)
      box('#ff5d5d', -11, -30, 22, 5, 0)
    },
  },
  {
    id: 'gem',
    name: 'Crystal',
    a: '#8ff0ff',
    b: '#3fb4e0',
    in() {
      poly('#d6fbff', -26, -26, 0, -26, -8, -6, -26, 2)
      poly('#62d4f2', 26, -26, 26, 10, 8, -6)
      poly('#b4f5ff', -8, -6, 8, -6, 0, 26)
      ln(1.8, '#ffffffb0', -26, 2, -8, -6, 8, -6, 26, 10)
      ln(1.8, '#ffffffb0', -8, -6, 0, 26, 8, -6)
    },
  },
  {
    id: 'toad',
    name: 'Toadstool',
    a: '#fff1dc',
    b: '#e8cfae',
    in() {
      x.fillStyle = '#ff5f5f'
      x.fillRect(-26, -28, 52, 21)
      puff('#ffffff', [-13, -14, 4.6], [3, -18, 5], [16, -12, 4])
    },
  },
  {
    id: 'fireball',
    name: 'Fireball',
    a: '#ffc23d',
    b: '#ff7a1f',
    back() {
      for (let i = 0; i < 7; i++) {
        const a = -TAU / 4 + (i - 3) * 0.42,
          l = 33 + Math.sin(clock * 9 + i * 2) * 4
        poly(
          '#ff5a2c',
          Math.cos(a - 0.25) * 18,
          Math.sin(a - 0.25) * 18,
          Math.cos(a) * l,
          Math.sin(a) * l,
          Math.cos(a + 0.25) * 18,
          Math.sin(a + 0.25) * 18,
        )
      }
    },
    in() {
      disc(0, 10, 16, '#ffe98a')
    },
  },
  {
    id: 'boo',
    name: 'Ghost',
    a: '#f4f0ff',
    b: '#cbbff0',
    back() {
      for (const u of [-14, 0, 14]) disc(u, 21 + Math.sin(clock * 5 + u) * 2, 7.5, '#cbbff0')
    },
    mid(u, v) {
      el(u * 0.8, v + 10, 3.6, 4.8, INK)
      spots('#ffb0d6', [u - 15, v + 8, 3], [u + 15, v + 8, 3])
    },
  },
  {
    id: 'taxi',
    name: 'Taxi',
    a: '#ffd02e',
    b: '#e8a90c',
    in() {
      for (let i = 0; i < 8; i++) box(i % 2 ? '#ffffff' : '#2b3052', -26 + i * 6.5, 9, 6.6, 6, 0)
      for (let i = 0; i < 8; i++) box(i % 2 ? '#2b3052' : '#ffffff', -26 + i * 6.5, 15, 6.6, 6, 0)
    },
    front() {
      box('#ffffff', -11, -31, 22, 10, 3)
      box('#ff8a3d', -7, -29, 14, 5, 2)
    },
  },
  {
    id: 'thunder',
    name: 'Thunder cloud',
    a: '#8f9ccb',
    b: '#6572a6',
    back() {
      puff('#8f9ccb', [-19, -8, 13], [19, -8, 13], [-9, -19, 13], [10, -19, 13])
      poly('#ffe14d', 2, 18, 12, 18, 5, 28, 12, 28, -4, 44, 0, 31, -6, 31)
    },
  },
  {
    id: 'marble',
    name: 'Marble',
    a: '#d8f2ff',
    b: '#9cd0ee',
    in() {
      x.save()
      x.rotate(clock * 0.4)
      for (const [k, c] of [
        [0, '#ff6b6b'],
        [1, '#3f8fe8'],
        [2, '#ffd84d'],
      ]) {
        x.rotate(TAU / 3)
        x.strokeStyle = c
        x.lineWidth = 7
        x.beginPath()
        x.moveTo(0, 0)
        x.quadraticCurveTo(14, 2, 16, 20)
        x.stroke()
      }
      x.restore()
    },
  },
  {
    id: 'pixel',
    name: 'Joystick',
    a: '#ff5fd0',
    b: '#c42fa0',
    in() {
      for (let i = 0; i < 5; i++) box('#ff9ae4', -22 + i * 11, -24 + (i % 2) * 6, 6, 6, 0)
      box('#36e6f2', -26, 14, 52, 4, 0)
    },
    front() {
      box('#ffe14d', -3, -33, 6, 10, 0)
      box('#ffe14d', -8, -37, 16, 6, 0)
    },
  },
  {
    id: 'angel',
    name: 'Angel',
    a: '#fff8ea',
    b: '#f0d9c0',
    back() {
      both(() => {
        x.save()
        x.translate(18, -2)
        for (const a of [-0.7, -0.25, 0.2]) frond('#ffffff', 26, a, 8)
        x.restore()
      })
    },
    front() {
      x.strokeStyle = '#ffcf1f'
      x.lineWidth = 4
      x.beginPath()
      x.ellipse(0, -32, 13, 4.5, 0, 0, TAU)
      x.stroke()
    },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    a: '#1f5f8f',
    b: '#123f66',
    eye: '#ffffff',
    in() {
      for (const [k, c] of [
        [-12, '#7dffb8'],
        [0, '#5fe3e0'],
        [12, '#b69cff'],
      ]) {
        x.strokeStyle = c
        x.lineWidth = 5
        x.beginPath()
        x.moveTo(-26, k - 5)
        x.bezierCurveTo(-10, k - 16 + Math.sin(clock * 1.4) * 5, 8, k + 10, 26, k - 7)
        x.stroke()
      }
    },
  },
  {
    id: 'astro',
    name: 'Astronaut',
    a: '#f2f4ff',
    b: '#bfc6e0',
    mid(u, v) {
      box('#2b3052', u - 17, v - 11, 34, 23, 11)
      box('#4a5490', u - 13, v - 8, 10, 4, 2)
    },
    eye: '#7fe3ff',
    back() {
      both(() => box('#ff8a3d', 19, -7, 8, 14, 3))
      ln(3, '#bfc6e0', 10, -20, 16, -32)
      disc(16, -33, 3.5, '#ff5a5a')
    },
  },
  {
    id: 'unicorn',
    name: 'Unicorn',
    a: '#ffffff',
    b: '#e4d6f7',
    back() {
      band7.slice(0, 5).forEach((c, i) => disc(-16 - i * 2, -16 + i * 8, 8, c))
      both(() => poly('#ffffff', 8, -20, 20, -30, 20, -12))
    },
    front() {
      poly('#ffcf3d', -5, -20, 5, -20, 1, -42)
      ln(2, '#fff3b8', -3, -26, 3, -28)
      ln(2, '#fff3b8', -2, -32, 2, -34)
    },
    mid(u, v) {
      spots('#ffb0d6', [u - 15, v + 8, 3.4], [u + 15, v + 8, 3.4])
    },
  },
  {
    id: 'hole',
    name: 'Black hole',
    a: '#1a0f38',
    b: '#0a0620',
    eye: '#ffffff',
    back() {
      x.save()
      x.rotate(-0.3)
      x.strokeStyle = '#ffb35c'
      x.lineWidth = 7
      x.beginPath()
      x.ellipse(0, 3, 38, 11, 0, Math.PI, TAU)
      x.stroke()
      x.restore()
      glow(x, 0, 0, 52, '#ff8a3d', 0.7)
    },
    front() {
      x.save()
      x.rotate(-0.3)
      x.strokeStyle = '#ffdf8a'
      x.lineWidth = 6
      x.beginPath()
      x.ellipse(0, 3, 38, 11, 0, 0.1, Math.PI - 0.1)
      x.stroke()
      x.restore()
    },
  },
]

trophies.forEach((q, i) => (q.need = ['world', i + 1]))
