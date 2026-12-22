Object.assign(BUILD, {
  feast: {
    name: 'Wild sky',
    tip: 'More special roads, x2',
    c: '#1f9e6b',
    wild: 1,
    from: 1,
    draw() {
      for (const [u, v, r] of [
        [-14, 12, 0.8],
        [15, 8, 0.42],
        [2, -20, 0.55],
      ]) {
        x.save()
        x.translate(u, v)
        x.scale(r, r)
        starPath(x, 27)
        x.fillStyle = '#ffffff'
        x.fill()
        x.restore()
      }
    },
  },
  slow: {
    name: 'Slow hands',
    tip: 'Slow time on the gold',
    c: '#4a7bff',
    wild: 1,
    from: 2,
    draw() {
      disc(0, 0, 27, '#ffffff')
      disc(0, 0, 20, '#4a7bff')
      ln(6, '#ffffff', 0, -13, 0, 1, 10, 7)
    },
  },
  sweep: {
    name: 'Star sweeper',
    tip: 'Fly past to light stars',
    c: '#c23cff',
    wild: 1,
    from: 3,
    draw() {
      x.strokeStyle = '#ffffff'
      x.lineWidth = 5
      x.setLineDash([7, 8])
      x.beginPath()
      x.arc(0, 0, 27, 0, TAU)
      x.stroke()
      x.setLineDash([])
      disc(0, 0, 13, '#ffffff')
    },
  },
  echo: {
    name: 'Echo',
    tip: 'Every 5th is Perfect',
    c: '#e0752f',
    wild: 1,
    from: 4,
    draw() {
      for (const [u, r] of [
        [-20, 5],
        [-7, 6],
        [7, 7],
      ])
        disc(u, 0, r, '#ffffff99')
      disc(23, 0, 11, '#ffffff')
    },
  },
  surf: {
    name: 'Surfer',
    tip: 'First wave is free',
    c: '#1590c9',
    wild: 1,
    from: 5,
    draw() {
      ln(7, '#ffffff', -28, 18, -14, 10, 0, 18, 14, 10, 28, 18)
      x.save()
      x.rotate(-0.4)
      el(0, -8, 26, 8, '#ffffff')
      x.restore()
    },
  },
  snow: {
    name: 'Snowball',
    tip: '20 stars sets off nitro',
    c: '#5aa9d6',
    wild: 1,
    from: 6,
    draw() {
      disc(6, 4, 21, '#ffffff')
      disc(-21, 18, 7, '#ffffff')
      disc(-27, -4, 4, '#ffffff')
    },
  },
})
