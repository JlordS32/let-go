const blaze = (px, py, a, set, big, k = 1) => {
  const layers = big
    ? [
        ['#5f7bff', 330, 58],
        ['#5fe3ff', 230, 45],
        ['#ffffff', 130, 31],
      ]
    : [
        ['#ff5a3c', 150, 40],
        ['#ffdf3d', 105, 31],
        ['#fff6d0', 62, 22],
      ]
  x.save()
  x.translate(px, py)
  x.rotate(a)
  x.scale(k, k)
  layers.forEach(([c0, l0, w0], i) => {
    const m = set?.flame[i],
      c = m ? m[0] : c0,
      l = l0 * (m ? m[1] : 1),
      w = w0 * (m ? m[2] : 1)
    x.fillStyle = c
    x.beginPath()
    x.moveTo(8, -w)
    x.quadraticCurveTo(-l * 0.5, -w * 0.8, -l * (1 + 0.12 * Math.sin(clock * 40 + w0)), 0)
    x.quadraticCurveTo(-l * 0.5, w * 0.8, 8, w)
    x.arc(8, 0, w, TAU / 4, -TAU / 4, true)
    x.fill()
  })
  x.lineCap = x.lineJoin = 'round'
  set?.comet(big)
  x.restore()
}

const flourish = (px, py, n) => {
  const q = setOn()
  if (!q) return
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = rnd(140, 480)
    parts.push({
      x: px,
      y: py,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      r: rnd(0.7, 1.5),
      life: 1,
      d: rnd(1.5, 2.6),
      i,
      set: q,
    })
  }
}
