const fs = require('fs')
const path = require('path')
const build = require('./build')
const open = require('../tests/open')

const store = path.join(__dirname, '..', 'store')
const save = (name, url) => fs.writeFileSync(path.join(store, name), Buffer.from(url.split(',')[1], 'base64'))

const paint = async () => {
  await document.fonts.load('700 40px Fredoka')
  const white = { wing: lab.wings[0], hat: lab.hats[0], rim: { draw: () => {} } }
  const round = Array(22).fill(0)

  const sheet = (w, h) => {
    const c = document.createElement('canvas').getContext('2d', { alpha: false })
    c.canvas.width = w
    c.canvas.height = h
    c.fillStyle = '#3353f0'
    c.fillRect(0, 0, w, h)
    return c
  }

  const swinger = (c, ball, star, size, rope) => {
    c.strokeStyle = '#ffdf3d'
    c.lineWidth = rope
    c.beginPath()
    c.moveTo(...ball)
    c.lineTo(...star)
    c.stroke()
    lab.onto(c, () => {
      c.save()
      c.translate(...ball)
      c.scale(size / 23, size / 23)
      lab.hero({ ...lab.pose(0, 0), goo: round, lx: 0.6, ly: -0.5 }, white)
      c.restore()
    })
    c.save()
    c.translate(...star)
    c.rotate(0.12)
    lab.paper(c, size * 0.56, 'plain', true, '#ffdf3d', false)
    c.restore()
  }

  const wave = (c, base, tall, long, shift, colour) => {
    c.fillStyle = colour
    c.beginPath()
    c.moveTo(0, c.canvas.height)
    for (let x = 0; x <= c.canvas.width; x += 4) c.lineTo(x, base + Math.sin((x + shift) / long) * tall)
    c.lineTo(c.canvas.width, c.canvas.height)
    c.fill()
  }

  const banner = sheet(1024, 500)
  wave(banner, 432, 11, 62, 90, '#2743d1')
  wave(banner, 456, 9, 48, 0, '#86e8ff')
  banner.font = '700 232px Fredoka'
  const wide = banner.measureText('Let G').width
  const left = 512 - (wide + 134) / 2
  for (const [drop, colour] of [
    [13, '#2743d1'],
    [0, '#ffffff'],
  ]) {
    banner.fillStyle = colour
    banner.fillText('Let G', left, 322 + drop)
  }
  swinger(banner, [left + wide + 70, 258], [left + wide + 146, 104], 64, 12)

  const icon = sheet(512, 512)
  swinger(icon, [212, 316], [366, 144], 132, 26)
  return { banner: banner.canvas.toDataURL('image/jpeg', 0.95), icon: icon.canvas.toDataURL('image/png') }
}

const main = async () => {
  build()
  const { browser, tab } = await open(412, 915)
  const art = await tab.evaluate(paint)
  save('banner.jpg', art.banner)
  save('icon.png', art.icon)
  await browser.close()
}

main()
