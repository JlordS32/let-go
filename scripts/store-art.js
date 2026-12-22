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

  const title = (c, mid, base, size) => {
    const k = size / 232
    c.font = '700 ' + size + 'px Fredoka'
    const wide = c.measureText('Let G').width
    const left = mid - (wide + 134 * k) / 2
    for (const [drop, colour] of [
      [13 * k, '#2743d1'],
      [0, '#ffffff'],
    ]) {
      c.fillStyle = colour
      c.fillText('Let G', left, base + drop)
    }
    const ball = left + wide + 70 * k
    swinger(c, [ball, base - 64 * k], [ball + 76 * k, base - 218 * k], 64 * k, 12 * k)
  }

  const poster = (w, h, base, size) => {
    const c = sheet(w, h)
    wave(c, h - 68, 11, 62, 90, '#2743d1')
    wave(c, h - 44, 9, 48, 0, '#86e8ff')
    title(c, w / 2, base, size)
    return c.canvas.toDataURL('image/jpeg', 0.95)
  }

  const icon = sheet(512, 512)
  swinger(icon, [212, 316], [366, 144], 132, 26)
  return {
    banner: poster(1024, 500, 322, 232),
    cover: poster(1260, 1000, 610, 330),
    icon: icon.canvas.toDataURL('image/png'),
  }
}

const main = async () => {
  build()
  const { browser, tab } = await open(412, 915)
  const art = await tab.evaluate(paint)
  save('banner.jpg', art.banner)
  save('cover.jpg', art.cover)
  save('icon.png', art.icon)
  await browser.close()
}

main()
