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
    name: 'Magic hands',
    tip: 'Longer reach and a wider gold mark',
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
  light: {
    name: 'Light body',
    tip: 'You and the water both move slower',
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
  charm: {
    name: 'Lucky charm',
    tip: 'More power-ups, and boosts last longer',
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
