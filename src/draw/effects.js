const burst = (px, py, n, color, sp = 300, r = 8) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = rnd(0.2, 1) * sp
    parts.push({
      x: px,
      y: py,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      r: rnd(0.4, 1) * r,
      life: 1,
      d: rnd(1.6, 3.2),
      color,
    })
  }
}

const ring = (px, py, r, color) => pops.push({ x: px, y: py, r, color, t: 0 })

const sprites = {}

const sprite = (c) => {
  if (sprites[c]) return sprites[c]
  const e = document.createElement('canvas')
  e.width = e.height = 128
  const q = e.getContext('2d'),
    g = q.createRadialGradient(64, 64, 0, 64, 64, 64),
    n = parseInt(c.slice(1), 16),
    m = [n >> 16, (n >> 8) & 255, n & 255].join()
  for (const [t, a] of [
    [0, 0.95],
    [0.19, 0.55],
    [0.5, 0.2],
    [0.78, 0.05],
    [1, 0],
  ])
    g.addColorStop(t, 'rgba(' + m + ',' + a + ')')
  q.fillStyle = g
  q.fillRect(0, 0, 128, 128)
  return (sprites[c] = e)
}

const TRIM = 0.82

const streak = (c, px, py, w, h, color, a) => {
  if (a <= 0) return
  c.save()
  c.globalAlpha = Math.min(1, a * 0.55)
  c.drawImage(sprite(color), px - w * TRIM, py - h * TRIM, w * 2 * TRIM, h * 2 * TRIM)
  c.restore()
}

const glow = (c, px, py, r, color, a) => streak(c, px, py, r, r, color, a)
