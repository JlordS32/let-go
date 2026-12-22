const looks = { plain: '#ffdf3d', boost: '#ff8a3d', crumble: '#ffdf3d', freeze: '#c9f6ff', gold: '#ffd21f' }

const base = { plain: '#ffffff', boost: '#ff9a4d', crumble: '#cdd6ff', freeze: '#a8efff', gold: '#ffd21f' }

const warm = (f, k) => looks[k]

const arts = {}

const art = (key, w, h, fn, q = 3) => {
  if (arts[key]) return arts[key]
  const e = document.createElement('canvas')
  e.width = w * q
  e.height = h * q
  const c = e.getContext('2d')
  c.scale(q, q)
  c.lineCap = c.lineJoin = 'round'
  fn(c, w, h)
  e.w = w
  e.h = h
  return (arts[key] = e)
}

const put = (c, e, px, py, k = 1) => c.drawImage(e, px - (e.w * k) / 2, py - (e.h * k) / 2, e.w * k, e.h * k)

const starArt = (c, kind, on, color, near) => {
  const r = 27,
    fill = (dy, q, w) => {
      c.save()
      c.translate(0, dy)
      starPath(c, r)
      c.fillStyle = c.strokeStyle = q
      c.lineWidth = w
      c.stroke()
      c.fill()
      c.restore()
    }
  c.lineJoin = c.lineCap = 'round'
  if (near) fill(0, 'rgba(255,255,255,.35)', 27)
  if (kind === 'gold')
    for (let i = 0; i < 10; i++) {
      c.save()
      c.rotate((i * TAU) / 10)
      c.fillStyle = '#ffd21f'
      c.beginPath()
      c.moveTo(-3.5, -39)
      c.lineTo(3.5, -39)
      c.lineTo(0, i % 2 ? -46 : -51)
      c.fill()
      c.restore()
    }
  fill(3, kind === 'plain' && !on ? '#c3cfff' : shade(color, -0.17), 13)
  fill(0, color, 13)
  if (kind === 'boost') {
    c.strokeStyle = '#ffffff'
    c.lineWidth = 5.5
    for (const y of [0, 11]) {
      c.beginPath()
      c.moveTo(-9, y + 3)
      c.lineTo(0, y - 6)
      c.lineTo(9, y + 3)
      c.stroke()
    }
  }
  if (kind === 'freeze') {
    c.strokeStyle = '#3f8fe8'
    c.lineWidth = 3.2
    for (let i = 0; i < 6; i++) {
      c.save()
      c.translate(0, 2)
      c.rotate((i * TAU) / 6)
      c.beginPath()
      c.moveTo(0, 0)
      c.lineTo(0, -14)
      c.moveTo(-4, -11)
      c.lineTo(0, -7)
      c.lineTo(4, -11)
      c.stroke()
      c.restore()
    }
  }
  if (GIFTS[kind])
    onto(c, () => {
      c.save()
      c.translate(0, 2)
      c.strokeStyle = c.fillStyle = '#ffffff'
      GIFTS[kind].icon()
      c.restore()
    })
  if (kind === 'gold') {
    c.save()
    c.scale(0.45, 0.45)
    starPath(c, r)
    c.fillStyle = c.strokeStyle = '#fff8c9'
    c.lineWidth = 12
    c.stroke()
    c.fill()
    c.restore()
  }
  if (kind === 'crumble') {
    c.strokeStyle = on ? '#c98a00' : '#6c78c9'
    c.lineWidth = 3.4
    c.beginPath()
    c.moveTo(-3, -26)
    c.lineTo(3, -13)
    c.lineTo(-6, -3)
    c.lineTo(3, 7)
    c.moveTo(3, -13)
    c.lineTo(13, -8)
    c.moveTo(-6, -3)
    c.lineTo(-17, 2)
    c.moveTo(3, 7)
    c.lineTo(0, 15)
    c.stroke()
  }
}

const paper = (c, R, kind, on, color, near) => {
  const t = c.getTransform(),
    big = (R / 27) * Math.hypot(t.a, t.b),
    q = clamp(Math.ceil(big * 4) / 4, 0.25, 4),
    s = kind === 'gold' ? 110 : 90
  put(
    c,
    art(
      'l' + kind + (on ? 1 : 0) + color + (near ? 1 : 0) + q,
      s,
      s,
      (e) => {
        e.translate(s / 2, s / 2)
        starArt(e, kind, on, color, near)
      },
      q,
    ),
    0,
    0,
    R / 27,
  )
}
