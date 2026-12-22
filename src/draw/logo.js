const logo = (c, px, py, k, t, look) => {
  c.save()
  c.translate(px, py)
  c.scale(k, k)
  c.font = face(158, 700)
  c.textAlign = 'left'
  c.textBaseline = 'alphabetic'
  const at = [...'Let G'].map((q, i) => c.measureText('Let G'.slice(0, i)).width),
    end = c.measureText('Let G').width,
    r = 43,
    wide = end + r * 2 + 6,
    pop = (i) => {
      const u = clamp((t - i * 0.08) * 4, 0, 1)
      return u * (1 + 0.4 * Math.sin(u * Math.PI))
    }
  c.translate(-wide / 2, 0)
  for (const [dy, q] of [
    [9, 'rgba(28,32,96,.28)'],
    [0, '#ffffff'],
  ])
    [...'Let G'].forEach((l, i) => {
      const z = pop(i)
      if (z <= 0 || l === ' ') return
      c.save()
      c.translate(at[i], dy)
      c.scale(z, z)
      c.fillStyle = q
      c.fillText(l, 0, 0)
      c.restore()
    })
  const z = pop(5),
    sx = end + r + 52,
    sy = -150,
    sw = Math.sin(clock * 1.9) * 0.07
  if (z > 0) {
    c.translate(sx, sy)
    c.rotate(sw)
    const ox = end + r + 4 - sx,
      oy = -r + 3 - sy
    c.strokeStyle = '#ffdf3d'
    c.lineWidth = 8
    c.lineCap = 'round'
    c.beginPath()
    c.moveTo(0, 0)
    c.lineTo(ox * z, oy * z)
    c.stroke()
    onto(c, () => {
      x.save()
      x.translate(ox * z, oy * z)
      x.scale((r / 23) * z, (r / 23) * z)
      x.rotate(-sw)
      hero({ ...pose(0, 0), lx: 0.6, ly: -0.5 }, look)
      x.restore()
    })
    c.rotate(-sw)
    c.scale(z, z)
    paper(c, 27, 'plain', true, looks.plain, false)
  }
  c.restore()
}

const badge = (c, px, py, q, t) => {
  c.save()
  c.translate(px, py)
  const col = { S: '#ffc800', A: '#3353f0', B: '#2fc48d', C: '#9aa3d8' }[t]
  c.fillStyle = col
  c.beginPath()
  c.arc(0, 0, q, 0, TAU)
  c.fill()
  c.strokeStyle = '#ffffff'
  c.lineWidth = q * 0.1
  c.beginPath()
  c.arc(0, 0, q * 0.82, 0, TAU)
  c.stroke()
  say(c, t, 0, q * 0.06, q * 1.2, '#ffffff')
  c.restore()
}
