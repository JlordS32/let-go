const tiles = new Map()

const glass = { k: 1.5, x: 0, y: 0 }

const sketch = (i) => {
  const had = tiles.get(i),
    q = Math.min(3, glass.k)
  if (had && (state === 'play' || Math.abs(had.q - q) < 0.01)) {
    tiles.delete(i)
    tiles.set(i, had)
    return had
  }
  const e = document.createElement('canvas'),
    w = worlds[i],
    left = []
  e.width = Math.round(W * q)
  e.height = Math.round(900 * q)
  for (const o of [-900, 0, 900]) {
    for (let k = 0; k < 6; k++)
      left.push(() => {
        x.globalAlpha = 1
        x.translate(130 + ((k * 211) % 340), 80 + k * 150 + (k % 2) * 40 + o)
        w.far(k)
      })
    for (let k = 0; k < 8; k++)
      left.push(() => {
        const r = k % 2
        x.translate(r ? W + 6 : -6, 60 + k * 112 + o)
        x.scale(r ? -1 : 1, 1)
        x.lineCap = x.lineJoin = 'round'
        x.globalAlpha = 0.86
        w.side(Math.floor(k / 2) + r)
      })
  }
  const t = { e, q, left }
  tiles.delete(i)
  if (tiles.size > 2) tiles.delete(tiles.keys().next().value)
  tiles.set(i, t)
  return t
}

const sketchOn = (i, n) => {
  const t = sketch(i),
    c = t.e.getContext('2d')
  if (t.left.length) {
    onto(c, () => {
      for (const f of t.left.splice(0, n)) {
        x.save()
        x.setTransform(t.q, 0, 0, t.q, 0, 0)
        f()
        x.restore()
      }
    })
    t.e.fresh = !t.left.length
  }
  return t.e
}

const tile = (i) => sketchOn(i, 99)

let dusk = 0

const wall = { key: '', e: null }

const baked = (i) => {
  const rest = state === 'ready' ? 0 : 1,
    t = tiles.get(i),
    s = glass.k
  if (Math.abs(dusk - rest) > 0.004) return null
  const key = [i, rest, s, flat(i)].join()
  if (wall.key === key) return wall.e
  if (!t || t.left.length || Math.abs(t.e.width - W * s) >= 1) return null
  const e = (wall.e ??= document.createElement('canvas'))
  e.width = t.e.width
  e.height = t.e.height
  const c = (wall.c ??= e.getContext('2d', { alpha: false }))
  c.globalAlpha = 1
  c.fillStyle = paintSky(c, i, H, rest)
  c.fillRect(0, 0, e.width, e.height)
  c.globalAlpha = lerp(1, 0.42, rest)
  c.drawImage(t.e, 0, 0)
  wall.key = key
  return e
}

const flat = (i) => tint(worlds[i].sky[0], worlds[i].sky[1], 0.35)

const paintSky = (c, i, h, k = 0) => {
  const q = flat(i)
  return k
    ? tint(q, tint(shade(q, -0.62), '#120a48', 0.3), k * 1.1 * clamp(1 - 0.2 / light(q), 0.12, 0.8))
    : q
}

const WATER = worlds[0]

const sea = (c, y, left, wide, low, ice, t, k = 1, w = WATER) => {
  const pal = w.sea,
    st = ice ? '' : w.style,
    end = left + wide + 12,
    slowly = st === 'slow' || st === 'drip' ? 0.45 : 1,
    wave = (u) =>
      st === 'step'
        ? Math.round((Math.sin(u / 70 / k - t * 1.4) * 12 * k) / 8) * 8
        : st === 'balls' || st === 'puff'
          ? Math.sin(u / 90 / k - t * 0.9) * 6 * k
          : Math.sin(u / 58 / k - t * 1.9 * slowly) * 8 * k +
            Math.sin((u / 58 / k) * 0.47 + t * 1.33 * slowly) * 4.8 * k
  const line = (f, to) => {
    c.beginPath()
    if (to) c.moveTo(left, low)
    for (let u = left; u <= end; u += st === 'step' ? 8 : 12) c.lineTo(u, y + f(u))
    if (to) {
      c.lineTo(end, low)
      c.closePath()
    }
  }
  const dot = (u, v, r, q) => {
    c.fillStyle = q
    c.beginPath()
    c.arc(u, v, Math.max(0, r), 0, TAU)
    c.fill()
  }
  if (ice) {
    line(() => 0, 1)
    c.fillStyle = '#d3eeff'
    c.fill()
    c.strokeStyle = '#ffffff'
    c.lineWidth = 16 * k
    line(() => 8 * k)
    c.stroke()
    return
  }
  if (st === 'puff')
    for (let i = 0, u = left; u <= end + 40 * k; u += 38 * k, i++)
      dot(u, y + 2 * k + wave(u) + Math.sin(i * 2.3) * 5 * k, (25 + ((i * 7) % 11)) * k, pal[1])
  else if (st !== 'balls' && st !== 'step') {
    c.save()
    c.globalAlpha *= 0.55
    line(
      (u) =>
        -12 * k +
        Math.sin(u / 64 / k + t * 1.5 * slowly) * 9 * k +
        Math.sin((u / 64 / k) * 0.47 - t * slowly) * 5.4 * k,
      1,
    )
    c.fillStyle = pal[0]
    c.fill()
    c.restore()
  }
  line(wave, 1)
  c.fillStyle = tint(pal[1], pal[2], 0.45)
  c.fill()
  if (st === 'rainbow') {
    c.save()
    c.clip()
    band7.forEach((q, i) => {
      c.fillStyle = q
      c.fillRect(left, y + i * 46 * k - (i ? 0 : 30 * k), end - left, low)
    })
    c.restore()
  }
  if (st === 'balls') {
    const n = Math.ceil(wide / (44 * k)) + 1
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < n; i++) {
        const u = left + (i + (r % 2) / 2) * 44 * k,
          v = y + r * 34 * k + wave(u) + Math.sin(t * 2 + i * 1.7 + r) * 3 * k,
          q = ['#ff6b6b', '#ffd84d', '#5cc46a', '#5cb8ff', '#c08bff'][(i * 3 + r * 2) % 5]
        dot(u, v + 2 * k, 23 * k, shade(q, -0.2))
        dot(u, v, 22 * k, q)
        dot(u - 7 * k, v - 8 * k, 4 * k, '#ffffffb0')
      }
    return
  }
  c.save()
  c.clip()
  c.strokeStyle = pal[3]
  c.lineWidth = 11 * k
  c.lineCap = 'round'
  if (st === 'puff') {
    for (let i = 0, u = left; u <= end + 40 * k; u += 38 * k, i++)
      dot(u, y + 8 * k + wave(u) + Math.sin(i * 2.3) * 5 * k, (20 + ((i * 7) % 11)) * k, pal[0])
    c.restore()
    return
  }
  if (st === 'step') {
    line(wave)
    c.stroke()
    c.globalAlpha = 0.25
    c.lineWidth = 2 * k
    for (let i = 1; i < 9; i++) {
      c.beginPath()
      c.moveTo(left, y + i * i * 7 * k + 20 * k)
      c.lineTo(end, y + i * i * 7 * k + 20 * k)
      c.stroke()
    }
    c.restore()
    return
  }
  line(wave)
  c.stroke()
  if (st === 'drip') {
    c.fillStyle = pal[3]
    for (let i = 0, u = left + 20 * k; u < end; u += 56 * k, i++) {
      const l = (16 + ((i * 13) % 26) + Math.sin(t * 1.2 + i) * 5) * k
      c.beginPath()
      c.roundRect(u - 9 * k, y + wave(u) - 6 * k, 18 * k, l + 12 * k, 9 * k)
      c.fill()
    }
  }
  if (st === 'bubble' || st === 'spark')
    for (let i = 0; i < 12; i++) {
      const f = (t * (0.16 + (i % 4) * 0.05) + i * 0.37) % 1,
        u = left + ((i * 173) % wide) + Math.sin(t + i) * 8 * k,
        v = y + (1 - f) * 230 * k + 18 * k
      c.globalAlpha = Math.min(1, f * 3) * (1 - f) * 1.6
      dot(u, v, (st === 'spark' ? 2.6 + (i % 3) : 4 + (i % 4) * 2.6) * k, st === 'spark' ? '#ffffff' : pal[0])
    }
  c.restore()
}
