const pose = (px, py) => ({
  x: px,
  y: py,
  vx: 0,
  vy: 0,
  squash: 0,
  t: 0,
  drag: 0,
  lx: 0,
  ly: 0,
  dead: false,
})

const body = (o, r, c, ink, lx, ly, dead) => {
  const s = clamp(Math.hypot(o.vx, o.vy) / 2600, 0, 0.24),
    a = Math.atan2(o.vy, o.vx)
  x.save()
  x.translate(o.x, o.y)
  x.rotate(a)
  x.scale(1 + s, 1 - s)
  disc(0, 0, r, c)
  x.restore()
  const m = Math.hypot(lx, ly) || 1,
    ex = (lx / m) * r * 0.28,
    ey = (ly / m) * r * 0.28
  for (const k of [-1, 1]) {
    const cx = o.x + ex + k * r * 0.36,
      cy = o.y + ey - r * 0.08
    if (dead) {
      x.strokeStyle = ink
      x.lineWidth = r * 0.14
      x.beginPath()
      x.moveTo(cx - r * 0.17, cy - r * 0.17)
      x.lineTo(cx + r * 0.17, cy + r * 0.17)
      x.moveTo(cx + r * 0.17, cy - r * 0.17)
      x.lineTo(cx - r * 0.17, cy + r * 0.17)
      x.stroke()
    } else {
      x.fillStyle = ink
      x.beginPath()
      x.ellipse(cx, cy, r * 0.15, r * 0.26, 0, 0, TAU)
      x.fill()
    }
  }
}

const GOO = 22

const idleGoo = () =>
  Array.from({ length: GOO }, (_, i) => {
    const a = (i * TAU) / GOO
    return (
      0.035 * Math.sin(2 * a + clock * 2.7) +
      0.025 * Math.sin(3 * a - clock * 3.6) +
      0.03 * Math.cos(2 * a) * Math.sin(clock * 4.1)
    )
  })

const blob = (r, goo, dy = 0) => {
  const P = goo.map((g, i) => {
    const a = (i * TAU) / GOO,
      q = r * (1 + g)
    return [Math.cos(a) * q, Math.sin(a) * q + dy]
  })
  x.beginPath()
  P.forEach((p, i) => {
    const n = P[(i + 1) % GOO],
      mx = (p[0] + n[0]) / 2,
      my = (p[1] + n[1]) / 2
    if (!i) {
      const l = P[GOO - 1]
      x.moveTo((l[0] + p[0]) / 2, (l[1] + p[1]) / 2)
    }
    x.quadraticCurveTo(p[0], p[1], mx, my)
  })
  x.closePath()
}

const hero = (o, look) => {
  const { wing: w, hat: h } = look,
    r = 23,
    t = o.t,
    eye = w.eye || INK
  const goo = o.goo || idleGoo(),
    s = clamp(o.squash, -0.6, 0.6) * 0.22,
    a = Math.atan2(o.vy, o.vx)
  x.save()
  x.translate(o.x, o.y)
  x.lineCap = x.lineJoin = 'round'
  if (h.id === 'scarf') {
    x.save()
    x.rotate(t)
    x.strokeStyle = '#d93a3a'
    x.lineWidth = 9
    x.beginPath()
    x.moveTo(-10, 17)
    x.quadraticCurveTo(-18 - t * 20, 30, -15 - t * 42 + Math.sin(clock * 8) * 3, 40 + o.drag * 12)
    x.stroke()
    x.restore()
  }
  if (w.back) {
    x.save()
    x.rotate(t * 0.6)
    w.back()
    x.restore()
  }
  x.save()
  x.rotate(a)
  x.scale(1 + s, 1 - s)
  x.rotate(-a)
  if (o.rim) {
    blob(r + 1, goo)
    x.strokeStyle = '#0c0b3440'
    x.lineWidth = 9
    x.stroke()
    x.strokeStyle = '#ffffff'
    x.lineWidth = 4.5
    x.stroke()
  }
  blob(r, goo)
  x.fillStyle = w.b
  x.fill()
  x.clip()
  blob(r, goo, -4)
  x.fillStyle = w.a
  x.fill()
  w.in?.()
  if (w.mark === 'stripe') {
    x.strokeStyle = w.m
    x.lineWidth = 4.5
    for (const u of [-9, 0, 9]) {
      x.beginPath()
      x.moveTo(u, -26)
      x.lineTo(u * 0.8, u ? -14 : -11)
      x.stroke()
    }
  }
  if (w.mark === 'dots')
    for (const [u, v, q] of [
      [-12, -13, 4],
      [2, -18, 3],
      [14, -11, 3.5],
      [-15, 10, 3],
      [13, 13, 4],
    ])
      disc(u, v, q, w.m)
  if (w.mark === 'stars')
    for (const [u, v, q] of [
      [-12, -13, 2.4],
      [3, -18, 1.8],
      [14, -9, 2.2],
      [-14, 11, 1.8],
      [11, 14, 2.2],
    ])
      disc(u, v, q, w.m)
  if (w.mark === 'shine') {
    x.strokeStyle = w.m
    x.lineWidth = 5
    x.beginPath()
    x.arc(0, -2, 16, Math.PI * 1.08, Math.PI * 1.42)
    x.stroke()
  }
  if (o.pain > 0) {
    x.fillStyle = o.pain > 0.85 ? '#ffffff' : 'rgba(255,38,80,' + Math.min(0.8, o.pain * 1.1) + ')'
    x.fillRect(-60, -60, 120, 120)
  }
  x.strokeStyle = 'rgba(255,255,255,.55)'
  x.lineWidth = 3.6
  x.beginPath()
  x.arc(0, -1, r * 0.74, 3.75, 4.35)
  x.stroke()
  x.beginPath()
  x.arc(0, -1, r * 0.74, 4.6, 4.64)
  x.stroke()
  if (h.id === 'scarf') {
    x.strokeStyle = '#ff5a4d'
    x.lineWidth = 9
    x.beginPath()
    x.moveTo(-26, 10)
    x.quadraticCurveTo(0, 24, 26, 10)
    x.stroke()
  }
  x.restore()
  const m = Math.hypot(o.lx, o.ly) || 1,
    ex = (o.lx / m) * r * 0.27,
    ey = (o.ly / m) * r * 0.27 + (o.jig || 0)
  w.mid?.(ex, ey - 1)
  for (const k of [-1, 1]) {
    const cx = ex + k * r * 0.36,
      cy = ey - r * 0.06
    if (o.dead) {
      x.strokeStyle = eye
      x.lineWidth = 3.4
      x.beginPath()
      x.moveTo(cx - 4, cy - 4)
      x.lineTo(cx + 4, cy + 4)
      x.moveTo(cx + 4, cy - 4)
      x.lineTo(cx - 4, cy + 4)
      x.stroke()
    } else {
      const blink = (clock + 0.4) % 3.4 < 0.1 ? 0.15 : 1
      x.fillStyle = eye
      x.beginPath()
      x.ellipse(cx, cy, r * 0.155 * (o.scared ? 1.2 : 1), r * 0.27 * blink * (o.scared ? 1.2 : 1), 0, 0, TAU)
      x.fill()
      if (blink === 1) disc(cx + 1.2, cy - 2.6, 1.5, w.eye && w.eye !== INK ? INK : '#ffffff')
    }
  }
  if (o.scared) {
    x.fillStyle = eye
    x.beginPath()
    x.ellipse(ex * 0.8, ey + r * 0.42, 3.2, 4.2, 0, 0, TAU)
    x.fill()
  }
  x.rotate(t)
  w.front?.()
  if (h.id === 'flower') flower(-13, -17, 11, '#ff8fc4', '#ffdf3d')
  if (h.id === 'straw') {
    x.translate(5, -19)
    x.rotate(0.18)
    x.fillStyle = '#ff5fa2'
    x.beginPath()
    x.moveTo(-12, 3)
    x.quadraticCurveTo(0, 8, 12, 3)
    x.lineTo(0, -28)
    x.closePath()
    x.fill()
    x.strokeStyle = '#ffdf3d'
    x.lineWidth = 3.4
    x.beginPath()
    x.moveTo(-8, -6)
    x.lineTo(8, -3)
    x.moveTo(-5, -15)
    x.lineTo(5, -13)
    x.stroke()
    disc(0, -28, 5, '#ffffff')
  }
  if (h.id === 'chef') {
    x.translate(0, -20)
    box('#ffffff', -13, -7, 26, 12, 3)
    puff('#ffffff', [-10, -13, 8.5], [0, -17, 10], [10, -13, 8.5])
    ln(2, '#c9d3fb', -9, -1, 9, -1)
  }
  if (h.id === 'viking') {
    both(() => {
      ln(8, '#fff3d6', 17, -14, 28, -18, 29, -30)
      ln(4, '#fff3d6', 29, -28, 28, -35)
    })
    x.fillStyle = '#a9b4d6'
    x.beginPath()
    x.arc(0, -8, 22, Math.PI, 0)
    x.fill()
    box('#7c88ad', -23, -12, 46, 7, 3)
    box('#7c88ad', -3, -30, 6, 22, 2)
  }
  if (h.id === 'wizard') {
    x.translate(0, -17)
    x.rotate(0.1)
    soft('#5a35c8', 4, -15, 0, 15, 0, 5, -34, -5, -28)
    el(0, 1, 24, 5.5, '#7a55ea')
    poly('#ffdf3d', -1, -20, 1, -15, 6, -15, 2, -12, 4, -7, -1, -10, -6, -7, -4, -12, -8, -15, -3, -15)
  }
  if (h.id === 'halo') {
    glow(x, 0, -34, 26, '#ffe97a', 0.8)
    x.strokeStyle = '#ffcf1f'
    x.lineWidth = 5
    x.beginPath()
    x.ellipse(0, -33 + Math.sin(clock * 3) * 1.5, 15, 5, 0, 0, TAU)
    x.stroke()
  }
  if (h.id === 'bow') {
    x.translate(0, -24)
    both(() => soft('#ff5f9f', 5, 3, 0, 18, -9, 18, 9))
    disc(0, 0, 5.5, '#ffb0d0')
  }
  if (h.id === 'phones') {
    x.strokeStyle = '#2b3052'
    x.lineWidth = 5
    x.beginPath()
    x.arc(0, -3, 26, Math.PI * 1.03, -0.1)
    x.stroke()
    both(() => {
      box('#ff5a5a', 19, -9, 11, 20, 5)
    })
  }
  if (h.id === 'spin') {
    x.translate(0, -14)
    const c = ['#ff6b6b', '#ffd84d', '#5cb8ff']
    c.forEach((q, i) => {
      x.fillStyle = q
      x.beginPath()
      x.moveTo(-17 + i * 11.4, 2)
      x.lineTo(0, -15)
      x.lineTo(-17 + (i + 1) * 11.4, 2)
      x.fill()
    })
    x.beginPath()
    x.fillStyle = '#ffd84d'
    x.arc(0, 2, 17, Math.PI, 0)
    x.save()
    x.clip()
    c.forEach((q, i) => {
      x.fillStyle = q
      x.fillRect(-17 + i * 11.4, -16, 11.6, 19)
    })
    x.restore()
    ln(3, '#2b3052', 0, -15, 0, -21)
    const w = Math.cos(clock * 14) * 15
    ln(5, '#5cc46a', -w, -22, w, -22)
  }
  if (h.id === 'shades') {
    x.rotate(-t)
    const u = ex,
      v = ey - 1
    ln(3, '#1c2038', u - 17, v - 3, u + 17, v - 3)
    both(() => {})
    for (const e of [-1, 1]) {
      box('#1c2038', u + e * 8.5 - 8, v - 6, 16, 12, 5)
      box('#5f7bff', u + e * 8.5 - 5, v - 3.5, 5, 3, 1.5)
    }
  }
  if (h.id === 'fox') {
    x.translate(0, -18)
    x.fillStyle = x.strokeStyle = '#ffcf1f'
    x.lineWidth = 3
    x.beginPath()
    x.moveTo(-14, 3)
    x.lineTo(-16, -14)
    x.lineTo(-7, -6)
    x.lineTo(0, -18)
    x.lineTo(7, -6)
    x.lineTo(16, -14)
    x.lineTo(14, 3)
    x.quadraticCurveTo(0, 8, -14, 3)
    x.closePath()
    x.fill()
    x.stroke()
    disc(0, -1, 3, '#ff5a7a')
    disc(-9, -1, 2, '#ffffff')
    disc(9, -1, 2, '#ffffff')
  }
  x.restore()
}
