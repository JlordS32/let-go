const DANGER = '#ff3348',
  PIT = '#1b0716'

const barb = (r) => {
  glow(x, 0, 0, r * 3.1 + 5 * Math.sin(clock * 6), DANGER, 0.9)
  x.save()
  x.rotate(clock * 0.8)
  x.lineJoin = 'round'
  x.beginPath()
  for (let i = 0; i < 20; i++) {
    const a = (i * TAU) / 20,
      m = r + (i % 2 ? 4 : 19)
    x.lineTo(Math.cos(a) * m, Math.sin(a) * m)
  }
  x.closePath()
  x.fillStyle = PIT
  x.strokeStyle = DANGER
  x.lineWidth = 9
  x.stroke()
  x.fill()
  x.restore()
}

const glare = (px, py, z, open = 1, look = 0) => {
  for (const e of [-1, 1]) {
    x.save()
    x.translate(px + e * 9 * z, py)
    x.rotate(e * 0.42)
    x.scale(z, z * open)
    x.fillStyle = '#ffffff'
    x.beginPath()
    x.arc(0, -2, 7, 0, Math.PI)
    x.closePath()
    x.fill()
    disc(look * 2.4, 1.2, 2.7, DANGER)
    x.restore()
  }
}

const peril = (y, left, wide, low, t, w, near, px) => {
  const body = tint(tint(w.sea[2], '#160a2e', 0.72), PIT, near * 0.45),
    back = tint(w.sea[2], '#160a2e', 0.4),
    end = left + wide
  const crest = (n, high, lean, speed, lift) => {
    const go = (((t * speed) % n) + n) % n
    x.beginPath()
    x.moveTo(left - n * 2, low)
    for (let u = left - n * 2 + go, i = -Math.floor((t * speed) / n); u < end + n; u += n, i++) {
      const rise =
          high * (0.72 + 0.28 * Math.sin(i * 2.4 + t * 2.2)) +
          near * 34 * Math.exp(-(((u + n / 2 - px) / 95) ** 2)),
        base = y + lift + 5 * Math.sin(u / 90 + t * 1.6)
      x.lineTo(u, base)
      x.quadraticCurveTo(u + n * 0.55, base - rise * 0.25, u + n * (0.72 + lean), base - rise)
      x.quadraticCurveTo(u + n * 0.7, base - rise * 0.3, u + n, base)
    }
    x.lineTo(end + n * 2, low)
    x.closePath()
  }
  x.save()
  x.lineJoin = 'round'
  streak(x, 300, y - 6, 520, 120 + near * 90, DANGER, 0.45 + near * 0.55)
  crest(74, 48 + near * 18, 0.16, -38, 2)
  x.fillStyle = back
  x.fill()
  crest(58, 36 + near * 20, 0.2, 64, 12)
  x.strokeStyle = DANGER + '55'
  x.lineWidth = 20
  x.stroke()
  x.strokeStyle = DANGER
  x.lineWidth = 8
  x.stroke()
  x.fillStyle = body
  x.fill()
  if (near > 0.12) {
    const k = clamp((near - 0.12) * 2.2, 0, 1),
      blink = (t * 0.31) % 1 > 0.965 ? 0.12 : 1,
      u = clamp(px, 110, 490)
    glow(x, u, y + 84, 150, DANGER, k * 0.9)
    x.globalAlpha = k
    glare(u, y + 84, 2.5 + near, blink * k, Math.sin(t * 1.3) * 0.6)
    x.globalAlpha = 1
  }
  x.restore()
}
