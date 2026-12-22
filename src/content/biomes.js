const band7 = ['#ff6b6b', '#ffa04d', '#ffe14d', '#7be07a', '#5cc4ff', '#a98bff']

const worlds = [
  {
    at: 0,
    quest: ['perf', 3],
    name: 'Beach',
    sky: ['#2a4aec', '#5c86ff'],
    sea: ['#c8f4ff', '#86e8ff', '#35a9ef', '#e2fbff'],
    ob: {},
    side(i) {
      if (i % 2) cloud('#ffffff2e', 1.1)
      else for (const a of [-0.7, -0.25, 0.2, 0.65]) frond('#2fae8a', 118, a)
    },
    far() {
      cloud('#ffffff24', 1.2)
    },
  },
  {
    at: 900,
    quest: ['boost', 2],
    name: 'Jungle',
    tip: 'Long vines swing wide. Cracked stars break',
    law: { arm: 1.3 },
    buff: 'magnet',
    sky: ['#0d5f55', '#36a673'],
    sea: ['#d7f58a', '#9ad24c', '#3f8430', '#e8ffb0'],
    style: 'bubble',
    ob: { crack: 0.3 },
    side(i) {
      for (const a of [-0.9, -0.45, 0, 0.45, 0.9])
        frond(i % 2 ? '#0b4d3f' : '#1f8a55', i % 2 ? 130 : 112, a, 20)
      if (i % 2) {
        ln(5, '#0b4d3f', 26, 0, 34, 60, 24, 120)
        frond('#1f8a55', 30, 0.5, 9)
      }
    },
    far(i) {
      frond('#ffffff14', 130, i * 1.7, 34)
    },
  },
  {
    at: 2100,
    quest: ['clean', 12],
    name: 'Candy Land',
    tip: 'Springy sides throw you back up',
    law: { wall: 1 },
    buff: 'double',
    sky: ['#d6408f', '#ff93bd'],
    sea: ['#c98a5c', '#8f5330', '#54290f', '#dba274'],
    style: 'drip',
    ob: { bump: 'gum' },
    side(i) {
      if (i % 2) {
        ln(16, '#ffffff', -10, 60, 24, -20)
        ln(16, '#ffffff', 24, -20, 44, -44, 64, -30)
        for (let k = 0; k < 4; k++) ln(7, '#ff4f7d', -6 + k * 9, 44 - k * 21, 8 + k * 9, 48 - k * 21)
      } else {
        ln(8, '#ffffffcc', -10, 70, 30, 0)
        disc(34, -8, 40, '#ffd84d')
        arcs(8, '#ff7a4d', [34, -8, 28, 0, 4], [34, -8, 14, 2, 6])
      }
    },
    far(i) {
      i % 2 ? heart('#ffffff22', 34) : arcs(9, '#ffffff20', [0, 0, 36], [0, 0, 18])
    },
  },
  {
    at: 3750,
    quest: ['row', 3],
    name: 'Blossom Valley',
    tip: 'The stars slide from side to side',
    buff: 'feather',
    sky: ['#6a5be0', '#f09bd3'],
    sea: ['#ffdcee', '#ffb3d6', '#d76fae', '#fff0f8'],
    ob: { slide: 1 },
    side(i) {
      ln(12, '#5b3a63', -10, 20, 50, -6, 110, -30)
      ln(7, '#5b3a63', 50, -6, 80, 24)
      for (const [u, v, q] of [
        [56, -14, 20],
        [104, -32, 24],
        [82, 26, 18],
        [24, 4, 16],
      ])
        flower(u, v, q, i % 2 ? '#ffd0e6' : '#ffb0d6', '#ffdf3d')
    },
    far(i) {
      el(0, 0, 16, 8, '#ffffff30', i)
    },
  },
  {
    at: 5500,
    quest: ['perf', 8],
    name: 'Desert',
    tip: 'Sandstorms push you sideways',
    buff: 'clock',
    sky: ['#d9702c', '#f2a14a'],
    sea: ['#ffe9b5', '#f6c56d', '#bd7a34', '#fff3d0'],
    style: 'slow',
    ob: { wind: 1 },
    side(i) {
      if (i % 2) {
        soft('#8f3528', 10, -20, -50, 54, -50, 72, 60, -20, 60)
        box('#a8442f', -20, -20, 86, 16, 2)
      } else {
        box('#2f8f62', 22, -60, 30, 130, 15)
        box('#2f8f62', 52, -20, 30, 14, 7)
        box('#2f8f62', 68, -46, 14, 40, 7)
        box('#2f8f62', -6, 4, 30, 14, 7)
      }
    },
    far(i) {
      i % 3 ? el(0, 0, 90, 14, '#ffffff18') : disc(0, 0, 52, '#ffe9a030')
    },
  },
  {
    at: 7850,
    quest: ['clean', 15],
    name: 'Coral Reef',
    tip: 'Underwater, you float. Mind the jellyfish',
    law: { pull: 0.5, speed: 0.92 },
    buff: 'drain',
    sky: ['#07548f', '#25aebf'],
    sea: ['#a9fbff', '#37b6e8', '#123f94', '#d6ffff'],
    style: 'bubble',
    ob: { drift: 'jelly' },
    side(i) {
      if (i % 2)
        for (const [a, l] of [
          [-0.9, 70],
          [-0.4, 96],
          [0.1, 84],
          [0.6, 66],
        ]) {
          x.save()
          x.rotate(a)
          ln(15, '#ff7f8f', 0, 0, l, 0)
          ln(11, '#ff7f8f', l * 0.55, 0, l * 0.8, -24)
          x.restore()
        }
      else
        for (const a of [-0.8, -0.3, 0.2, 0.7])
          ln(
            11,
            '#ffb84d',
            0,
            0,
            Math.cos(a) * 50,
            Math.sin(a) * 50,
            Math.cos(a - 0.25) * 92,
            Math.sin(a - 0.25) * 92,
          )
    },
    far(i) {
      arcs(5, '#ffffff2c', [0, 0, 18 + (i % 3) * 9])
      disc(-6, -7, 5, '#ffffff2c')
    },
  },
  {
    at: 10400,
    quest: ['gift', 2],
    name: 'Honey Hive',
    tip: 'Sticky honey winds up a full swing fast',
    law: { wind: 1.9, speed: 0.94 },
    buff: 'treasure',
    sky: ['#7a3a0c', '#d07a1c'],
    sea: ['#fff0a0', '#ffc93d', '#d08400', '#fff6c8'],
    style: 'drip',
    ob: { drift: 'bee', crack: 0.15 },
    side(i) {
      for (const [u, v] of [
        [10, 0],
        [70, 0],
        [40, -52],
        [40, 52],
      ].slice(0, i % 2 ? 4 : 3)) {
        x.save()
        x.translate(u, v)
        hexa(i % 2 ? '#a8570f' : '#f0a628', 26)
        hexa(i % 2 ? '#8f460b' : '#ffc24a', 14)
        x.restore()
      }
    },
    far() {
      hexa('#ffffff1e', 42, 7)
    },
  },
  {
    at: 13100,
    quest: ['row', 4],
    name: 'Snow Peaks',
    tip: 'Everything slides faster on ice',
    law: { speed: 1.08 },
    buff: 'focus',
    sky: ['#2f62b8', '#7db4ea'],
    sea: ['#ffffff', '#dff2ff', '#86b9e8', '#ffffff'],
    style: 'puff',
    ob: { rock: 'icicle' },
    side(i) {
      x.save()
      x.translate(34, 20)
      i % 2
        ? pine('#1f4f86', '#eaf6ff', 1.15)
        : (poly('#a9cbec', 22, 62, 74, -22, 126, 62),
          poly('#ffffff', 60, 2, 74, -22, 88, 2, 78, -4, 72, 6),
          poly('#cfe6fa', -70, 62, 20, -78, 96, 62),
          poly('#ffffff', -8, -34, 20, -78, 44, -34, 31, -40, 21, -24, 8, -40),
          el(20, 66, 104, 17, '#ffffff'),
          el(74, 58, 34, 17, '#ffffff'),
          el(-14, 56, 40, 20, '#ffffff'),
          el(112, 68, 22, 12, '#ffffff'))
      x.restore()
    },
    far(i) {
      flake('#ffffff38', 22 + (i % 3) * 7)
    },
  },
  {
    at: 16650,
    quest: ['perf', 10],
    name: 'Crystal Cave',
    tip: 'Dark, with short ropes. Follow the glow',
    law: { arm: 0.78 },
    buff: 'clock',
    sky: ['#1b1550', '#5a35a8'],
    sea: ['#c8fff6', '#4fe0da', '#0f6a90', '#e0fffb'],
    ob: { dark: 1, crack: 0.12 },
    side(i) {
      const q = i % 2 ? ['#ff7ad9', '#ffb3ec'] : ['#5fe3ff', '#c0f6ff']
      for (const [a, l, w] of [
        [-0.5, 96, 17],
        [0.05, 122, 21],
        [0.6, 80, 15],
      ]) {
        x.save()
        x.rotate(a)
        poly(q[0], -10, -w, l - w, -w, l, 0, l - w, w, -10, w)
        poly(q[1], -10, -w, l - w, -w, l, 0, -10, -w * 0.2)
        x.restore()
      }
    },
    far(i) {
      poly('#ffffff1c', 0, -34, 20, 0, 0, 34, -20, 0)
    },
  },
  {
    at: 20100,
    quest: ['clean', 18],
    name: 'Mushroom Wood',
    tip: 'Mushrooms throw you up',
    buff: 'rocket',
    sky: ['#103f55', '#3f9d86'],
    sea: ['#ffe3f4', '#f3a9d6', '#a4508f', '#fff0fa'],
    style: 'puff',
    ob: { bump: 'shroom', slide: 0.7 },
    side(i) {
      x.save()
      x.translate(30, 20)
      x.rotate(0.35)
      toad(i % 2 ? '#ff5f5f' : '#ff9d3d', '#fff1dc', i % 2 ? 1.5 : 1.1)
      x.restore()
      x.save()
      x.translate(76, 56)
      x.rotate(0.5)
      toad(i % 2 ? '#ff9d3d' : '#ff5f5f', '#fff1dc', 0.7)
      x.restore()
    },
    far(i) {
      puff('#ffffff22', [0, 0, 9], [26, -18, 5], [-22, 14, 6])
    },
  },
  {
    at: 23650,
    quest: ['gift', 2],
    name: 'Volcano',
    tip: 'Heavy air, falling meteors, surging lava',
    law: { pull: 1.2, speed: 1.08 },
    buff: 'giant',
    sky: ['#41132a', '#c03c2c'],
    sea: ['#fff2a8', '#ffa02e', '#d42d0e', '#ffe56b'],
    style: 'bubble',
    ob: { rock: 'meteor', wave: 1 },
    side(i) {
      soft('#2b0f1e', 12, -20, -70, 40, -54, 84, 0, 48, 58, -20, 74)
      ln(6, '#ff7a2b', -10, -24, 22, -14, 34, 16, 60, 8)
      if (i % 2) ln(5, '#ffd23d', -10, 40, 18, 34, 30, 48)
    },
    far(i) {
      puff('#ffb03d30', [0, 0, 7], [30, -26, 4], [-18, -30, 5])
    },
  },
  {
    at: 28050,
    quest: ['row', 4],
    name: 'Haunted Night',
    tip: 'Ghosts float about, and stars fade',
    buff: 'portal',
    sky: ['#1f1748', '#6743a8'],
    sea: ['#ecffb8', '#a5ee62', '#2f8f45', '#f6ffd8'],
    style: 'bubble',
    ob: { drift: 'ghost', fade: 1 },
    side(i) {
      if (i % 2) {
        ln(15, '#120d2e', -10, 60, 30, 10, 46, -40)
        ln(8, '#120d2e', 30, 10, 74, -6, 96, -34)
        ln(7, '#120d2e', 40, -20, 20, -56)
        ln(5, '#120d2e', 74, -6, 100, 8)
      } else {
        box('#4a3a80', 10, -34, 58, 94, 28)
        ln(6, '#2f2460', 39, -14, 39, 20)
        ln(6, '#2f2460', 26, -4, 52, -4)
      }
    },
    far(i) {
      if (i === 2) disc(0, 0, 58, '#fff3b83a')
      else {
        poly('#120d2e70', 0, 4, -34, -12, -24, 8, -10, 4, 0, 14, 10, 4, 24, 8, 34, -12)
      }
    },
  },
  {
    at: 32450,
    quest: ['boost', 3],
    name: 'Big City',
    tip: 'Drones patrol, and stars ride up and down',
    buff: 'turbo',
    sky: ['#121a4c', '#4a52b8'],
    sea: ['#ffc4f6', '#ef72dc', '#6a2a9e', '#ffe0fb'],
    ob: { drift: 'drone', lift: 1 },
    side(i) {
      const w = i % 2 ? 86 : 64,
        h = i % 2 ? 170 : 120
      box(i % 2 ? '#0c1238' : '#1c2560', -20, -h / 2, w, h, 6)
      for (let a = 0; a < (i % 2 ? 3 : 2); a++)
        for (let b = 0; b < h / 34 - 1; b++)
          if ((a * 3 + b * 5 + i) % 4)
            box(
              ['#ffdf6b', '#ff9ad6', '#7fe3ff'][(a + b + i) % 3],
              2 + a * 21,
              -h / 2 + 16 + b * 32,
              12,
              16,
              2,
            )
    },
    far(i) {
      box('#ffffff10', -40, -90, 70, 190, 6)
      for (let b = 0; b < 4; b++) box('#ffffff14', -26 + (b % 2) * 28, -70 + b * 40, 14, 16, 2)
    },
  },
  {
    at: 36900,
    quest: ['clean', 20],
    name: 'Storm Clouds',
    tip: 'Get off the line before lightning hits',
    buff: 'spring',
    sky: ['#272e4d', '#6a7aa8'],
    sea: ['#dbe3fa', '#a3b0d8', '#4d5a8a', '#eef2ff'],
    style: 'puff',
    ob: { bolt: 'storm', wind: 0.6 },
    side(i) {
      x.save()
      x.translate(24, 0)
      cloud(i % 2 ? '#3a4368' : '#8592bd', 1.3)
      x.restore()
    },
    far() {
      for (let k = 0; k < 5; k++)
        ln(4, '#ffffff22', k * 22 - 44, (k % 2) * 26 - 20, k * 22 - 54, (k % 2) * 26 + 12)
    },
  },
  {
    at: 42150,
    quest: ['perf', 12],
    name: 'Toy Box',
    tip: 'Bouncy balls and sliding stars',
    buff: 'touch',
    sky: ['#1583c4', '#74c9ef'],
    sea: ['#ff6b6b', '#5cb8ff', '#3a7fd8', '#ffffff'],
    style: 'balls',
    ob: { bump: 'ball', slide: 1 },
    side(i) {
      const q = ['#ff6b6b', '#ffd84d', '#5cc46a', '#a98bff']
      for (let k = 0; k < 3; k++) {
        const w = 78 - k * 14
        box(q[(i + k) % 4], -16, 34 - k * 44, w, 40, 6)
        puff(q[(i + k) % 4], [12, 32 - k * 44, 7], [38, 32 - k * 44, k > 1 ? 0 : 7])
      }
    },
    far(i) {
      i % 2 ? box('#ffffff24', -28, -28, 56, 56, 10) : soft('#ffffff24', 8, -32, 26, 32, 26, 0, -30)
    },
  },
  {
    at: 47350,
    quest: ['gift', 3],
    name: 'Arcade',
    tip: 'Lasers light up before they fire',
    buff: 'jackpot',
    sky: ['#150c3a', '#6a219c'],
    sea: ['#c9fffb', '#36e6f2', '#0b56b0', '#ffffff'],
    style: 'step',
    ob: { bolt: 'laser', lift: 1 },
    side(i) {
      const c = ['#36e6f2', '#ff5fd0', '#ffe14d', '#7dff8a'][i % 4]
      x.save()
      x.translate(44, 0)
      if (i % 2) ln(7, c, -60, -36, 20, -36, 20, 36, -60, 36)
      else {
        const g = ['0110110', '1111111', '1011101', '1111111', '0100010']
        g.forEach((l, a) => [...l].forEach((z, b) => +z && box(c, b * 11 - 44, a * 11 - 28, 11.5, 11.5, 0)))
      }
      x.restore()
    },
    far() {
      ln(3, '#ffffff20', -22, 0, 22, 0)
      ln(3, '#ffffff20', 0, -22, 0, 22)
    },
  },
  {
    at: 52500,
    quest: ['row', 5],
    name: 'Cloud Kingdom',
    tip: 'Light as air, with gusts that push you',
    law: { pull: 0.65 },
    buff: 'feather',
    sky: ['#cf5f8b', '#ffb08c'],
    sea: ['#ffffff', '#fff0f4', '#e9a9c4', '#ffffff'],
    style: 'puff',
    ob: { bump: 'cloud', wind: 0.7 },
    side(i) {
      x.save()
      x.translate(20, 20)
      if (i % 2) {
        box('#fff3d6', 4, -110, 14, 110, 4)
        box('#fff3d6', 44, -110, 14, 110, 4)
        box('#ffcf5c', -4, -126, 70, 18, 6)
      }
      cloud('#ffe9ea90', 1.15)
      x.restore()
    },
    far() {
      cloud('#ffffff2e', 1.3)
    },
  },
  {
    at: 58050,
    quest: ['clean', 22],
    name: 'Northern Lights',
    tip: 'Shooting stars fall, and stars fade',
    buff: 'wish',
    sky: ['#08203f', '#1f7a80'],
    sea: ['#e0fff4', '#6fe6cf', '#145f7c', '#f2fffb'],
    ob: { rock: 'comet', fade: 1 },
    side(i) {
      x.save()
      x.translate(32, 20)
      pine('#0a2c44', i % 2 ? '#d8f6ff' : '', 1.2)
      x.restore()
    },
    far(i) {
      x.save()
      x.rotate(-0.35)
      for (const [k, c] of [
        [0, '#7dffb834'],
        [1, '#a98bff2c'],
      ]) {
        x.strokeStyle = c
        x.lineWidth = 30
        x.beginPath()
        x.moveTo(-150, k * 42)
        x.bezierCurveTo(-60, k * 42 - 70, 40, k * 42 + 70, 150, k * 42 - 10)
        x.stroke()
      }
      x.restore()
    },
  },
  {
    at: 63900,
    quest: ['perf', 14],
    name: 'The Moon',
    tip: 'You hardly fall. Planets bend your path',
    law: { pull: 0.45 },
    buff: 'feather',
    sky: ['#1d2130', '#6b738f'],
    sea: ['#ffffff', '#d5d8e8', '#7d829e', '#ffffff'],
    style: 'puff',
    ob: { planet: 1, rock: 'meteor' },
    side(i) {
      disc(-10, 0, 84, i % 2 ? '#a3a9c2' : '#8a90ab')
      puff(i % 2 ? '#878da8' : '#747a96', [24, -34, 13], [44, 14, 17], [6, 40, 10])
    },
    far(i) {
      i === 1
        ? (disc(0, 0, 46, '#58b9ff66'), el(-12, -8, 18, 12, '#6fd67a66', 0.4), el(16, 14, 14, 9, '#6fd67a66'))
        : puff('#ffffff50', [0, 0, 3], [34, 20, 2], [-26, 28, 2.5])
    },
  },
  {
    at: 70150,
    quest: ['row', 5],
    name: 'Rainbow Road',
    tip: 'A mix of everything so far',
    buff: 'treasure',
    sky: ['#5a5cf0', '#ff84bd'],
    sea: ['#ff8f8f', '#ffd95c', '#6fd0ff', '#ffffff'],
    style: 'rainbow',
    ob: { crack: 0.15, bump: 'gum', drift: 'bee', slide: 1 },
    side(i) {
      for (let k = 0; k < 6; k++) arcs(11, band7[k], [-14, 40, 104 - k * 11, -1.6, 0.6])
    },
    far(i) {
      i % 2
        ? heart('#ffffff2c', 28)
        : (x.save(), starPath(x, 22), (x.fillStyle = '#ffffff2c'), x.fill(), x.restore())
    },
  },
  {
    at: 76200,
    quest: ['clean', 30],
    name: 'The Never Ending Zone',
    tip: 'The galaxy. How far can you go?',
    buff: 'portal',
    sky: ['#07041f', '#4a1a8c'],
    sea: ['#ffd0ff', '#a866ff', '#1c0a4a', '#ffffff'],
    style: 'spark',
    ob: { planet: 1, rock: 'comet', drift: 'ghost', crack: 0.1 },
    side(i) {
      const q = ['#ff8f6b', '#5fd0ff', '#ffcf5c', '#c08bff'][i % 4]
      disc(10, 0, 48, shade(q, -0.25))
      disc(6, -6, 42, q)
      if (i % 2) {
        x.strokeStyle = '#ffffffb0'
        x.lineWidth = 8
        x.beginPath()
        x.ellipse(10, 0, 84, 20, -0.35, 0, TAU)
        x.stroke()
        x.save()
        x.beginPath()
        x.rect(-60, -70, 140, 68)
        x.clip()
        disc(6, -6, 42, q)
        x.restore()
      }
    },
    far(i) {
      if (i % 3 === 0) {
        for (let k = 0; k < 3; k++) {
          x.save()
          x.rotate((k * TAU) / 3)
          x.strokeStyle = ['#ff7ad14a', '#5fd0ff4a', '#ffffff3a'][k]
          x.lineWidth = 14
          x.beginPath()
          x.moveTo(8, 0)
          x.bezierCurveTo(50, 10, 70, 50, 30, 86)
          x.stroke()
          x.restore()
        }
        disc(0, 0, 14, '#fff3d880')
      } else puff('#ffffff80', [0, 0, 3], [40, -30, 2], [-50, 20, 2.4], [-20, -50, 1.8], [60, 40, 2.6])
    },
  },
]

const HAVEN = worlds.length - 1

const worldAt = (h) => {
  let i = HAVEN
  while (worlds[i].at > h) i--
  return i
}

const stages = worlds.map((w) => [w.at, w.name])

const crest = {
  perf() {
    x.save()
    x.rotate(-0.5)
    box('#ffffff', -17, -9, 34, 18, 9)
    box('#ffdf3d', -14, -6, 28, 12, 6)
    paper(x, 5, 'plain', false, '#ffffff', false)
    x.restore()
  },
  row() {
    ln(4, '#ffdf3d', -12, 5, 0, -6, 12, 5)
    for (const [u, v] of [
      [-12, 5],
      [0, -6],
      [12, 5],
    ]) {
      x.save()
      x.translate(u, v)
      paper(x, 7, 'plain', true, '#ffdf3d', false)
      x.restore()
    }
  },
  clean() {
    x.fillStyle = '#ffffff'
    x.beginPath()
    x.moveTo(0, -17)
    x.quadraticCurveTo(8, -12, 15, -12)
    x.quadraticCurveTo(16, 8, 0, 18)
    x.quadraticCurveTo(-16, 8, -15, -12)
    x.quadraticCurveTo(-8, -12, 0, -17)
    x.fill()
    x.save()
    x.translate(0, -1)
    paper(x, 8, 'plain', true, '#ffdf3d', false)
    x.restore()
  },
  boost() {
    paper(x, 14, 'boost', true, looks.boost, false)
  },
  gift() {
    box('#ff6b8f', -13, -4, 26, 18, 3)
    box('#ff8fab', -15, -10, 30, 8, 3)
    box('#ffffff', -3, -10, 6, 24, 0)
    x.strokeStyle = '#ffffff'
    x.lineWidth = 3
    x.beginPath()
    x.ellipse(-5, -14, 5, 3.5, 0.5, 0, TAU)
    x.moveTo(10, -14)
    x.ellipse(5, -14, 5, 3.5, -0.5, 0, TAU)
    x.stroke()
  },
}

const dare = (q) =>
  ({
    perf: 'Get ' + q[1] + ' Perfects',
    row: 'Get ' + q[1] + ' Perfects in a row',
    clean: 'Grab ' + q[1] + ' stars without a hit',
    boost: 'Use ' + q[1] + ' full boosts',
    gift: 'Grab ' + q[1] + ' power-ups',
  })[q[0]]
