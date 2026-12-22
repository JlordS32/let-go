const GIFTS = {
  magnet: {
    name: 'Magnet',
    color: '#2f8bff',
    t: 9,
    icon() {
      x.beginPath()
      x.lineWidth = 6
      x.arc(0, -1, 8, Math.PI, 0, true)
      x.moveTo(-8, -1)
      x.lineTo(-8, -10)
      x.moveTo(8, -1)
      x.lineTo(8, -10)
      x.stroke()
    },
  },
  double: {
    name: 'Double stars',
    color: '#a86bff',
    t: 10,
    icon() {
      say(x, 'x2', 0, 1, 21, '#ffffff')
    },
  },
  feather: {
    name: 'Light as a feather',
    color: '#2fc9a2',
    t: 8,
    icon() {
      x.beginPath()
      x.moveTo(-9, 12)
      x.quadraticCurveTo(-9, -10, 11, -12)
      x.quadraticCurveTo(10, 7, -6, 7)
      x.fill()
    },
  },
  shield: {
    name: 'Extra heart',
    color: '#16b36b',
    icon() {
      heart('#ffffff', 9.5)
    },
  },
  drain: {
    name: 'Down it goes!',
    color: '#3d6cf0',
    t: 4,
    icon() {
      x.lineWidth = 5
      x.beginPath()
      x.moveTo(0, -11)
      x.lineTo(0, 9)
      x.moveTo(-8, 2)
      x.lineTo(0, 10)
      x.lineTo(8, 2)
      x.stroke()
    },
  },
  treasure: {
    name: '+10 stars',
    color: '#e0a100',
    icon() {
      say(x, '10', 0, 1, 20, '#ffffff')
    },
  },
  focus: {
    name: 'Bigger gold',
    color: '#b04dff',
    t: 9,
    icon() {
      x.lineWidth = 4
      x.beginPath()
      x.arc(0, 0, 11, 0, TAU)
      x.stroke()
      disc(0, 0, 4.5, '#ffffff')
    },
  },
  clock: {
    name: 'Slow time',
    color: '#7d87ff',
    t: 7,
    icon() {
      x.lineWidth = 4
      x.beginPath()
      x.arc(0, 0, 11, 0, TAU)
      x.moveTo(0, -6)
      x.lineTo(0, 0)
      x.lineTo(5, 3)
      x.stroke()
    },
  },
  giant: {
    name: 'Giant!',
    color: '#8a5bff',
    t: 8,
    icon() {
      disc(0, 1, 12, '#ffffff')
      for (const e of [-1, 1]) el(e * 4, 0, 1.8, 3.2, '#8a5bff')
    },
  },
  turbo: {
    name: 'Turbo',
    color: '#00a3c4',
    t: 8,
    icon() {
      x.lineWidth = 5
      for (const u of [-7, 2]) {
        x.beginPath()
        x.moveTo(u, -9)
        x.lineTo(u + 8, 0)
        x.lineTo(u, 9)
        x.stroke()
      }
    },
  },
  spring: {
    name: 'Trampoline',
    color: '#14b8a6',
    t: 9,
    icon() {
      x.lineWidth = 4
      x.beginPath()
      x.moveTo(-10, -10)
      x.lineTo(10, -10)
      x.moveTo(-8, -3)
      x.lineTo(8, 2)
      x.lineTo(-8, 6)
      x.lineTo(8, 11)
      x.stroke()
    },
  },
  touch: {
    name: 'Golden touch',
    color: '#e0a100',
    t: 7,
    icon() {
      poly('#ffffff', 0, -14, 3.6, -3.6, 14, 0, 3.6, 3.6, 0, 14, -3.6, 3.6, -14, 0, -3.6, -3.6)
    },
  },
  jackpot: {
    name: 'Jackpot',
    color: '#a23fe0',
    icon() {
      say(x, '?', 0, 1, 25, '#ffffff')
    },
  },
  wish: {
    name: 'Streak +3',
    color: '#5b6cf0',
    icon() {
      say(x, '+3', 0, 1, 20, '#ffffff')
    },
  },
  comet: {
    name: 'Comet',
    color: '#3f6bff',
    icon() {
      x.beginPath()
      x.moveTo(15, -15)
      x.lineTo(1, 9)
      x.lineTo(-9, -1)
      x.closePath()
      x.globalAlpha *= 0.65
      x.fill()
      x.globalAlpha /= 0.65
      disc(-4, 4, 8, '#ffffff')
    },
  },
  rocket: {
    name: 'Rocket!',
    color: '#1fa7ff',
    icon() {
      x.beginPath()
      x.moveTo(0, -15)
      x.quadraticCurveTo(9, -6, 6, 7)
      x.lineTo(-6, 7)
      x.quadraticCurveTo(-9, -6, 0, -15)
      x.fill()
      x.beginPath()
      x.moveTo(-4, 9)
      x.lineTo(4, 9)
      x.lineTo(0, 16)
      x.fill()
    },
  },
  portal: {
    name: 'Portal!',
    color: '#7b3ff2',
    icon() {
      x.lineWidth = 4
      x.beginPath()
      for (let i = 0; i < 30; i++) {
        const a = i * 0.42,
          r = i * 0.42
        x.lineTo(Math.cos(a) * r, Math.sin(a) * r)
      }
      x.stroke()
    },
  },
}

const boing = (q, z) => 1 + 0.35 * Math.exp(-5 * z) * Math.cos(18 * z)

for (const k in GIFTS) looks[k] = base[k] = GIFTS[k].color
