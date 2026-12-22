const INK = '#1c2060',
  CREAM = '#ffffff'

const onto = (c, f) => {
  const o = x
  x = c
  try {
    f()
  } finally {
    x = o
  }
}

const disc = (px, py, r, c) => {
  x.fillStyle = c
  x.beginPath()
  x.arc(px, py, Math.max(0, r), 0, TAU)
  x.fill()
}

const face = (n, w = 600) => w + ' ' + n + 'px Fredoka,sans-serif'

const text = (s, px, py, size, c) => {
  x.font = face(size, size >= 30 ? 700 : 600)
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  if (size >= 20) {
    x.fillStyle = 'rgba(28,32,96,.25)'
    x.fillText(s, px, py + size * 0.07)
  }
  x.fillStyle = c
  x.fillText(s, px, py)
}

const mix = (stops, t) => {
  const u = clamp(t, 0, 1) * (stops.length - 1),
    i = Math.min(stops.length - 2, Math.floor(u)),
    f = u - i
  return 'rgb(' + stops[i].map((v, k) => Math.round(lerp(v, stops[i + 1][k], f))) + ')'
}

const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16),
    t = k < 0 ? 0 : 255,
    m = Math.abs(k)
  return (
    '#' +
    [n >> 16, (n >> 8) & 255, n & 255]
      .map((v) =>
        Math.round(lerp(v, t, m))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

const hexMix = (a, b, t) => {
  const p = parseInt(a.slice(1), 16),
    q = parseInt(b.slice(1), 16)
  return (
    '#' +
    [16, 8, 0]
      .map((s) =>
        Math.round(lerp((p >> s) & 255, (q >> s) & 255, t))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

const tint = (a, b, k) => {
  const n = parseInt(a.slice(1), 16),
    m = parseInt(b.slice(1), 16)
  return (
    '#' +
    [16, 8, 0]
      .map((q) =>
        Math.round(lerp((n >> q) & 255, (m >> q) & 255, k))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

const light = (h) => {
  const n = parseInt(h.slice(1), 16)
  return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255
}

const ln = (w, c, ...p) => {
  x.strokeStyle = c
  x.lineWidth = w
  x.lineCap = x.lineJoin = 'round'
  x.beginPath()
  for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1])
  x.stroke()
}

const el = (u, v, a, b, c, t = 0) => {
  x.fillStyle = c
  x.beginPath()
  x.ellipse(u, v, a, b, t, 0, TAU)
  x.fill()
}

const arcs = (w, c, ...l) => {
  x.strokeStyle = c
  x.lineWidth = w
  x.lineCap = 'round'
  for (const [u, v, q, a = 0, b = TAU] of l) {
    x.beginPath()
    x.arc(u, v, q, a, b)
    x.stroke()
  }
}

const spots = (c, ...l) => {
  for (const [u, v, q] of l) disc(u, v, q, c)
}

const both = (f) => {
  for (const e of [-1, 1]) {
    x.save()
    x.scale(e, 1)
    f(e)
    x.restore()
  }
}

const leaf = () => {
  ln(4, '#7a5230', 0, -21, 2, -30)
  el(10, -28, 9, 4.5, '#5fc05a', -0.4)
}

const puff = (c, ...l) => {
  for (const [u, v, q] of l) disc(u, v, q, c)
}

const poly = (c, ...p) => {
  x.fillStyle = c
  x.beginPath()
  for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1])
  x.closePath()
  x.fill()
}

const soft = (c, w, ...p) => {
  x.strokeStyle = c
  x.lineWidth = w
  x.lineJoin = 'round'
  poly(c, ...p)
  x.stroke()
}

const box = (c, u, v, w, h, q = 6) => {
  x.fillStyle = c
  x.beginPath()
  x.roundRect(u, v, w, h, q)
  x.fill()
}

const frond = (c, l, a, w = 16) => {
  x.save()
  x.rotate(a)
  x.fillStyle = c
  x.beginPath()
  x.moveTo(0, 0)
  x.quadraticCurveTo(l * 0.5, -w * 1.5, l, 0)
  x.quadraticCurveTo(l * 0.5, w * 1.1, 0, 0)
  x.fill()
  x.restore()
}

const cloud = (c, z = 1) => {
  x.save()
  x.scale(z, z)
  x.fillStyle = c
  x.beginPath()
  for (const [u, v, q] of [
    [-46, 6, 24],
    [-14, -10, 34],
    [24, -2, 28],
    [52, 10, 20],
  ]) {
    x.moveTo(u + q, v)
    x.arc(u, v, q, 0, TAU)
  }
  x.roundRect(-68, 6, 140, 25, 12)
  x.fill()
  x.restore()
}

const hexa = (c, r, w) => {
  const p = []
  for (let i = 0; i < 6; i++) p.push(Math.cos((i * TAU) / 6) * r, Math.sin((i * TAU) / 6) * r)
  if (w) ln(w, c, ...p, p[0], p[1])
  else soft(c, 6, ...p)
}

const flower = (px, py, q, c, mid) => {
  x.fillStyle = c
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5 - TAU / 4
    x.beginPath()
    x.arc(px + Math.cos(a) * q * 0.6, py + Math.sin(a) * q * 0.6, q * 0.48, 0, TAU)
    x.fill()
  }
  disc(px, py, q * 0.28, mid)
}

const starPath = (c, r) => {
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10 - TAU / 4,
      m = i % 2 ? r * 0.56 : r
    c.lineTo(Math.cos(a) * m, Math.sin(a) * m + 2)
  }
  c.closePath()
}

const heart = (c, r) => {
  x.fillStyle = c
  x.beginPath()
  x.moveTo(0, r)
  x.bezierCurveTo(-r * 1.7, -r * 0.2, -r * 0.8, -r * 1.3, 0, -r * 0.45)
  x.bezierCurveTo(r * 0.8, -r * 1.3, r * 1.7, -r * 0.2, 0, r)
  x.fill()
}

const flake = (c, r) => {
  for (let i = 0; i < 3; i++) {
    x.save()
    x.rotate((i * TAU) / 6)
    ln(r * 0.14, c, 0, -r, 0, r)
    ln(r * 0.12, c, -r * 0.3, -r * 0.8, 0, -r * 0.5, r * 0.3, -r * 0.8)
    ln(r * 0.12, c, -r * 0.3, r * 0.8, 0, r * 0.5, r * 0.3, r * 0.8)
    x.restore()
  }
}

const pine = (a, b, z = 1) => {
  x.save()
  x.scale(z, z)
  for (const v of [0, -26, -52]) {
    soft(a, 8, -34 - v * -0.32, 20 + v, 34 + v * 0.32, 20 + v, 0, -28 + v)
    if (b) soft(b, 5, -14, -4 + v, 14, -4 + v, 0, -28 + v)
  }
  x.restore()
}

const toad = (a, b, z = 1) => {
  x.save()
  x.scale(z, z)
  box(b, -9, -4, 18, 40, 8)
  x.fillStyle = a
  x.beginPath()
  x.arc(0, 0, 34, Math.PI, 0)
  x.quadraticCurveTo(0, 12, -34, 0)
  x.fill()
  puff(b, [-15, -10, 5.5], [4, -20, 6.5], [19, -7, 4.5])
  x.restore()
}
