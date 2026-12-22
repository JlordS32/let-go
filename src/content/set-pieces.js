const ringOf = (n, r, speed, f, tall = 1) => {
  for (let i = 0; i < n; i++) {
    const a = clock * speed + (i * TAU) / n
    x.save()
    x.translate(Math.cos(a) * r, Math.sin(a) * r * tall)
    f(i, a)
    x.restore()
  }
}

const studs = (n, r, turn, f) => {
  for (let i = 0; i < n; i++) {
    x.save()
    x.rotate(turn + (i * TAU) / n)
    x.translate(0, -r)
    f(i)
    x.restore()
  }
}

const pal = (u, v, k, f) => {
  x.save()
  x.translate(u + Math.sin(clock * 1.7) * 3, v + Math.sin(clock * 3.1) * 4)
  x.rotate(Math.sin(clock * 2.3) * 0.12)
  x.scale(k, k)
  f()
  x.restore()
}

const peepers = (c = INK, wide = 4, v = 0) =>
  both(() => el(wide, v, 1.7, (clock + 1.1) % 3.1 < 0.12 ? 0.4 : 2.8, c))

const SET_PIECES = {
  dragon: {
    aura: {
      name: 'Ember storm',
      draw() {
        glow(x, 0, 0, 74, '#ff5a1f', 0.8)
        ringOf(9, 44, 1.5, (i, a) => {
          x.rotate(a + Math.PI)
          wisp(i % 2 ? '#ff5a1f' : '#ffb01f', 0.95 + 0.15 * Math.sin(clock * 9 + i))
          wisp('#fff0a0', 0.42)
        })
      },
    },
  },
  storm: {
    rim: {
      name: 'Live wire',
      a: '#5fe3ff',
      draw(r, goo) {
        halo(r * 2.8, '#3f8bff', 1.4)
        edge(r + 3, goo, 9, '#123a9c')
        edge(r + 3, goo, 5, '#5fe3ff')
        const n = Math.floor(clock * 14)
        for (let i = 0; i < 4; i++) {
          const a = i * 1.57 + n * 0.9,
            p = []
          for (let j = 0; j < 5; j++) {
            const b = a + j * 0.2,
              z = r + 4 + (j % 2 ? 9 : 1)
            p.push(Math.cos(b) * z, Math.sin(b) * z)
          }
          ln(3, '#ffffff', ...p)
        }
      },
    },
  },
  royal: {
    aura: {
      name: 'Crown jewels',
      draw() {
        glow(x, 0, 0, 76, '#ffd23d', 0.7)
        const c = ['#ff4f7d', '#3f8bff', '#2fd38a', '#b06bff']
        hoop('#ffd23d', 2.6, 50, 17, -0.3)
        orbit(8, 50, 17, -0.3, 1.1, (i) => {
          x.rotate(0.2)
          poly(c[i % 4], 0, -8, 7, -1, 0, 9, -7, -1)
          poly('#ffffffa0', 0, -8, 7, -1, 0, -1)
        })
      },
    },
  },
  frost: {
    rim: {
      name: 'Ice ring',
      a: '#bff0ff',
      draw(r, goo) {
        halo(r * 2.7, '#5fd0ff', 1.2)
        studs(14, r + 5, 0, (i) => poly(i % 2 ? '#8fdcff' : '#e8fbff', -4.5, 3, 0, i % 2 ? -7 : -12, 4.5, 3))
        edge(r + 2.5, goo, 7, '#8fdcff')
        edge(r + 1.5, goo, 3, '#ffffff')
      },
    },
  },
  spirit: {
    aura: {
      name: 'Spirit lanterns',
      draw() {
        glow(x, 0, 0, 74, '#5fd8ff', 0.7)
        ringOf(6, 46, -1, (i) => {
          x.translate(0, Math.sin(clock * 3 + i) * 3)
          glow(x, 0, 0, 20, i % 2 ? '#ff8fd0' : '#5fd8ff', 1)
          wisp(i % 2 ? '#ff8fd0' : '#5fd8ff', 1)
          wisp('#ffffff', 0.5)
        })
      },
    },
  },
  cabinet: {
    rim: {
      name: 'Neon tube',
      a: '#ff4fd0',
      draw(r, goo) {
        halo(r * 2.7, clock % 1 < 0.5 ? '#ff4fd0' : '#36e6f2', 1.3)
        edge(r + 3, goo, 9, '#1a1048')
        const n = 16,
          k = Math.floor(clock * 8)
        studs(n, r + 3, 0, (i) =>
          box(
            (i + k) % 4 === 0 ? '#ffffff' : (i + k) % 4 < 2 ? '#ff4fd0' : '#36e6f2',
            -3.4,
            -2.6,
            6.8,
            5.2,
            1.4,
          ),
        )
      },
    },
  },
  angler: {
    aura: {
      name: 'Glow shoal',
      draw() {
        glow(x, 0, 0, 74, '#2fd8c8', 0.7)
        orbit(7, 50, 26, 0.25, 1.3, (i) => {
          const c = ['#ffe14d', '#5fe3ff', '#ff8fb0'][i % 3]
          x.scale(-1, 1)
          glow(x, 0, 0, 14, c, 0.9)
          el(0, 0, 7, 4.4, c)
          poly(c, 5, 0, 12, -5 + Math.sin(clock * 12 + i) * 2, 12, 5 + Math.sin(clock * 12 + i) * 2)
          disc(-3.5, -1, 1.2, INK)
        })
      },
    },
  },
  phantom: {
    hat: {
      name: 'Little ghost',
      draw() {
        pal(-37, -28, 1, () => {
          glow(x, 0, 0, 30, '#9dffb0', 0.9)
          const s = Math.sin(clock * 6) * 2
          x.fillStyle = '#f2fff5'
          x.beginPath()
          x.moveTo(-12, 13 + s)
          x.lineTo(-12, 0)
          x.arc(0, 0, 12, Math.PI, 0)
          x.lineTo(12, 13 - s)
          x.lineTo(6, 8 + s)
          x.lineTo(0, 13 - s)
          x.lineTo(-6, 8 + s)
          x.fill()
          peepers('#24123f', 4.4, -1)
          el(0, 5.5, 2, 2.6, '#24123f')
        })
      },
    },
  },
  knight: {
    rim: {
      name: 'Forged gold',
      a: '#ffc83d',
      draw(r, goo) {
        edge(r + 3, goo, 11, '#18234a')
        edge(r + 3, goo, 7, '#ffc83d')
        edge(r + 1, goo, 2, '#fff0b0')
        studs(8, r + 3, clock * 0.6, () => {
          poly('#18234a', 0, -8, 6.5, 0, 0, 8, -6.5, 0)
          poly('#e8f0ff', 0, -5, 4, 0, 0, 5, -4, 0)
        })
      },
    },
  },
  pirate: {
    aura: {
      name: 'Sunken treasure',
      draw() {
        glow(x, 0, 0, 72, '#ffd23d', 0.6)
        orbit(8, 51, 22, -0.2, 1.2, (i) => {
          if (i % 2) doubloon(0.85)
          else {
            const c = ['#ff4f6d', '#2fd3b0'][(i / 2) % 2]
            poly(c, -7, -2, -4, -6, 4, -6, 7, -2, 0, 7)
            poly('#ffffff90', -4, -6, 4, -6, 0, -2)
          }
        })
      },
    },
  },
  dino: {
    hat: {
      name: 'Hatchling',
      draw() {
        pal(38, -28, 1, () => {
          el(0, -3, 10, 10, '#ffb04d')
          poly('#ff7a3c', -7, -11, -4, -18, -1, -12, 2, -19, 4, -12, 8, -16, 8, -9)
          el(0, 2, 6, 4, '#ffe0a8')
          peepers(INK, 4, -4)
          x.fillStyle = '#fff6e0'
          x.beginPath()
          x.moveTo(-13, 4)
          for (let i = 0; i < 6; i++) x.lineTo(-13 + (i + 0.5) * 4.3, i % 2 ? 6 : 0)
          x.lineTo(13, 4)
          x.quadraticCurveTo(13, 19, 0, 19)
          x.quadraticCurveTo(-13, 19, -13, 4)
          x.fill()
          disc(-5, 11, 2.4, '#7be07a')
          disc(4, 13, 2, '#7be07a')
          disc(6, 8, 1.5, '#7be07a')
        })
      },
    },
  },
  sugar: {
    rim: {
      name: 'Icing',
      a: '#ff9cd0',
      draw(r, goo) {
        edge(r + 3, goo, 10, '#ff6fb0')
        studs(16, r + 6, 0, () => disc(0, 0, 5, '#fff0f8'))
        edge(r + 2, goo, 6, '#fff0f8')
        const c = ['#ff4f7d', '#3fb8ff', '#ffc81f', '#4fd48a']
        studs(12, r + 4, clock * 0.5, (i) => {
          x.rotate(i * 1.3)
          box(c[i % 4], -4, -1.5, 8, 3, 1.5)
        })
      },
    },
  },
  rocketeer: {
    hat: {
      name: 'Pocket saucer',
      draw() {
        pal(-38, -30, 1, () => {
          glow(x, 0, 6, 26, '#7fffd0', 0.9)
          x.fillStyle = '#bff6ff'
          x.beginPath()
          x.arc(0, -1, 8, Math.PI, 0)
          x.fill()
          el(0, -3, 4.4, 3.8, '#5fe08a')
          both(() => disc(1.7, -3.6, 1.1, INK))
          el(0, 2, 16, 5.6, '#8b9bd6')
          el(0, 0.6, 15, 4, '#e2e9ff')
          for (let i = -1; i < 2; i++)
            disc(i * 9, 2.2, 1.9, (Math.floor(clock * 5) + i) % 3 ? '#ffb01f' : '#ff4f5f')
        })
      },
    },
  },
  helios: {
    aura: {
      name: 'Solar crown',
      draw() {
        glow(x, 0, 0, 118, '#ffb01f', 1)
        x.save()
        x.rotate(clock * 0.35)
        for (let i = 0; i < 16; i++) {
          x.rotate(TAU / 16)
          const l = i % 2 ? 62 : 74 + Math.sin(clock * 5 + i) * 4
          poly(i % 2 ? '#ff7a1f' : '#ffd23d', -5, -46, 0, -l, 5, -46)
        }
        x.restore()
        hoop('#ffe98a', 3, 45, 45, 0)
        ringOf(4, 60, -0.7, () => sunlet(0.75))
      },
    },
    rim: {
      name: 'Molten halo',
      a: '#ff7a1f',
      draw(r, goo) {
        halo(r * 3.2, '#ff7a1f', 1.7)
        edge(r + 3, goo, 11, '#7a1f00')
        spin(
          goo,
          r + 3,
          7.5,
          ['#ff4a1f', '#ffb01f', '#fff3b0', '#ffd23d', '#ff7a1f', '#fff3b0', '#ff4a1f'],
          clock * 2.6,
        )
        studs(10, r + 8, -clock, () => poly('#ffd23d', -3, 2, 0, -7, 3, 2))
      },
    },
  },
  nyx: {
    aura: {
      name: 'Night sky',
      draw() {
        glow(x, 0, 0, 118, '#7a4bff', 1)
        const at = (i) => {
          const a = clock * 0.3 + (i * TAU) / 9,
            r = i % 2 ? 66 : 54
          return [Math.cos(a) * r, Math.sin(a) * r]
        }
        const l = Array.from({ length: 10 }, (_, i) => at(i % 9))
        ln(1.8, '#c9b0ff90', ...l.flat())
        l.slice(0, 9).forEach(([u, v], i) =>
          twinkle(u, v, 7 + 3 * Math.sin(clock * 4 + i), i % 3 ? '#ffffff' : '#ff9ce8'),
        )
        ringOf(2, 60, -0.8, () => {
          x.rotate(-0.5)
          crescent('#fff0b8', 9, 0.4)
        })
      },
    },
    rim: {
      name: 'Eclipse',
      a: '#b48cff',
      draw(r, goo) {
        halo(r * 3.1, '#a46bff', 1.6)
        edge(r + 3, goo, 11, '#12063f')
        spin(
          goo,
          r + 3,
          6,
          ['#ff7ad1', '#b48cff', '#5fd0ff', '#ffffff', '#5fd0ff', '#b48cff', '#ff7ad1'],
          -clock * 2,
        )
        x.save()
        x.rotate(clock * 1.3)
        glow(x, r + 3, 0, 18, '#ffffff', 1)
        twinkle(r + 3, 0, 12, '#ffffff')
        x.restore()
      },
    },
  },
  jorm: {
    aura: {
      name: 'World tree',
      draw() {
        glow(x, 0, 0, 118, '#1fd38a', 1)
        hoop('#ffd23d', 2.4, 58, 58, 0)
        hoop('#ffd23d80', 1.4, 66, 66, 0)
        const marks = [
          [0, -7, 0, 7, 0, -1, 5, -6],
          [-4, -7, -4, 7, -4, -7, 4, 0, -4, 3],
          [-4, 7, 0, -7, 4, 7],
          [-5, -6, 5, 6],
        ]
        studs(8, 62, clock * 0.4, (i) => {
          disc(0, 0, 10, '#06281f')
          ln(2.4, i % 2 ? '#8fffc8' : '#ffe27a', ...marks[i % 4])
        })
        ringOf(6, 50, -0.9, (i, a) => {
          x.rotate(a * 2)
          el(0, 0, 6, 3, i % 2 ? '#5fe8a0' : '#1fb87a')
        })
      },
    },
    rim: {
      name: 'Serpent scales',
      a: '#15c48a',
      draw(r, goo) {
        halo(r * 3, '#1fd38a', 1.5)
        edge(r + 3, goo, 12, '#06281f')
        studs(18, r + 4, clock * 0.7, (i) => poly(i % 2 ? '#15c48a' : '#ffd23d', -4.6, 4, 0, -6, 4.6, 4))
        edge(r + 0.5, goo, 2.4, '#c9ffd0')
      },
    },
  },
}
