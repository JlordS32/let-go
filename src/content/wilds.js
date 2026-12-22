Object.assign(BUILD, {
  wall: {
    name: 'Bouncy walls',
    tip: 'The sides of the screen throw you up',
    c: '#12b7c9',
    wild: 1,
    draw() {
      ln(8, '#ffffff', -26, -28, -26, 28)
      ln(6, '#ffffff', 18, 26, -14, 6, 18, -24)
      ln(6, '#ffffff', 4, -26, 19, -26, 21, -10)
    },
  },
  hop: {
    name: 'Second jump',
    tip: 'Press with no star near to hop, once a flight',
    c: '#ff7a3c',
    wild: 1,
    draw() {
      disc(0, 2, 13, '#ffffff')
      ln(6, '#ffffff', -14, -18, 0, -31, 14, -18)
      for (const u of [-20, 0, 20]) ln(5, '#ffffff', u, 23, u, 31)
    },
  },
  glass: {
    name: 'Glass heart',
    tip: 'One heart left, but this run pays double stars',
    c: '#ff4f7d',
    wild: 1,
    draw() {
      heart('#ffffff', 27)
      ln(5, '#ff4f7d', -2, -20, 7, -7, -7, 3, 3, 20)
    },
  },
  fast: {
    name: 'Speed demon',
    tip: 'Everything is faster, and a Perfect counts twice',
    c: '#e02f5a',
    wild: 1,
    draw() {
      poly('#ffffff', 8, -32, -18, 6, -2, 6, -8, 32, 18, -8, 2, -8)
    },
  },
  spite: {
    name: 'Revenge',
    tip: 'Getting hit sets off your nitro',
    c: '#7a3cff',
    wild: 1,
    draw() {
      x.fillStyle = '#ffffff'
      x.beginPath()
      x.moveTo(0, -31)
      x.bezierCurveTo(6, -14, 23, -8, 21, 11)
      x.bezierCurveTo(19, 29, -19, 29, -21, 11)
      x.bezierCurveTo(-22, 0, -12, -4, -11, -14)
      x.bezierCurveTo(-4, -10, -2, -18, 0, -31)
      x.fill()
      disc(0, 14, 8, '#7a3cff')
      ln(4, '#7a3cff', -12, 2, -5, 5)
      ln(4, '#7a3cff', 12, 2, 5, 5)
    },
  },
  spark: {
    name: 'Chain spark',
    tip: 'A Perfect also lights the next two stars',
    c: '#d99a00',
    wild: 1,
    draw() {
      ln(5, '#ffffff', -20, 18, 0, -4, 20, -20)
      for (const [u, v, r] of [
        [-20, 18, 0.5],
        [0, -4, 0.38],
        [20, -20, 0.5],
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
})
