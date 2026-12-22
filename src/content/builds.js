const BUILD = {
  rope: {
    name: 'Long rope',
    tip: 'Wider swings that throw you further',
    c: '#ff9a3d',
    draw() {
      ln(6, '#ffffff', 12, -22, -9, 12)
      disc(-12, 18, 11, '#ffffff')
      x.save()
      x.translate(14, -24)
      x.scale(0.42, 0.42)
      starPath(x, 27)
      x.fillStyle = '#ffffff'
      x.fill()
      x.restore()
    },
  },
  quick: {
    name: 'Quick swing',
    tip: 'You spin round faster, so you launch sooner',
    c: '#00a3c4',
    draw() {
      arcs(7, '#ffffff', [0, 0, 22, -0.6, 3.6])
      poly('#ffffff', 8, -14, 30, -14, 19, 4)
      disc(0, 0, 7, '#ffffff')
    },
  },
  hands: {
    name: 'Magnet hands',
    tip: 'Grab stars from further away',
    c: '#ff5d7a',
    draw() {
      x.scale(1.7, 1.7)
      x.fillStyle = x.strokeStyle = '#ffffff'
      x.lineCap = 'butt'
      GIFTS.magnet.icon()
    },
  },
  gold: {
    name: 'Gold digger',
    tip: 'Twice the water coins, but faster water',
    c: '#e0a100',
    draw() {
      disc(0, 0, 25, '#ffffff')
      disc(0, 0, 19, '#e0a100')
      x.save()
      x.scale(0.42, 0.42)
      starPath(x, 27)
      x.fillStyle = '#ffffff'
      x.fill()
      x.restore()
    },
  },
  eye: {
    name: 'Sharp eye',
    tip: 'A wider gold mark',
    c: '#a46bff',
    draw() {
      x.fillStyle = '#ffffff'
      x.beginPath()
      x.moveTo(-30, 0)
      x.quadraticCurveTo(0, -32, 30, 0)
      x.quadraticCurveTo(0, 32, -30, 0)
      x.fill()
      disc(0, 0, 11, '#a46bff')
      disc(0, 0, 5, '#ffffff')
    },
  },
  light: {
    name: 'Light body',
    tip: 'You fall more slowly',
    c: '#2fc9a2',
    draw() {
      x.save()
      x.rotate(0.6)
      el(0, -4, 11, 26, '#ffffff')
      ln(3, '#2fc9a2', 0, -20, 0, 20)
      ln(5, '#ffffff', 0, 20, 0, 31)
      x.restore()
    },
  },
  burn: {
    name: 'Long burn',
    tip: 'Your boosts last longer',
    c: '#ff5a3c',
    draw() {
      x.fillStyle = '#ffffff'
      x.beginPath()
      x.moveTo(0, -31)
      x.bezierCurveTo(6, -14, 23, -8, 21, 11)
      x.bezierCurveTo(19, 29, -19, 29, -21, 11)
      x.bezierCurveTo(-22, 0, -12, -4, -11, -14)
      x.bezierCurveTo(-4, -10, -2, -18, 0, -31)
      x.fill()
      disc(0, 14, 8, '#ff5a3c')
    },
  },
  low: {
    name: 'Low tide',
    tip: 'The water rises more slowly',
    c: '#3d8bff',
    draw() {
      for (const v of [-20, -6]) ln(6, '#ffffff', -24, v, -12, v - 6, 0, v, 12, v - 6, 24, v)
      ln(7, '#ffffff', 0, 6, 0, 26)
      ln(7, '#ffffff', -10, 17, 0, 27, 10, 17)
    },
  },
  charm: {
    name: 'Lucky charm',
    tip: 'Power-ups show up more often',
    c: '#35b45c',
    draw() {
      for (let i = 0; i < 4; i++) {
        x.save()
        x.rotate((i * TAU) / 4 + TAU / 8)
        x.translate(0, -15)
        heart('#ffffff', 13)
        x.restore()
      }
      ln(5, '#ffffff', 2, 6, 10, 30)
    },
  },
  rich: {
    name: 'Rich swings',
    tip: 'Every Perfect pays an extra star',
    c: '#ff62b0',
    draw() {
      x.save()
      x.translate(-9, 3)
      x.scale(0.72, 0.72)
      starPath(x, 27)
      x.fillStyle = x.strokeStyle = '#ffffff'
      x.lineWidth = 8
      x.lineJoin = 'round'
      x.stroke()
      x.fill()
      x.restore()
      ln(6, '#ffffff', 22, -28, 22, -10)
      ln(6, '#ffffff', 13, -19, 31, -19)
    },
  },
}
