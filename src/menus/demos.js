const cyc = (t, n) => (t % n) / n

const ease = (f) => f * f * (3 - 2 * f)

const gem9 = (u, v, k, on = true, kind = 'plain') => {
  x.save()
  x.translate(u, v)
  if (on) glow(x, 0, 0, 30 * k, '#fff0a0', 0.7)
  paper(x, 27 * k, kind, on, on ? looks[kind] : base[kind], false)
  x.restore()
}

const guy = (u, v, lx = 1, ly = 0, k = 0.62, o = {}) => {
  x.save()
  x.translate(u, v)
  x.scale(k, k)
  hero({ ...pose(0, 0), lx, ly, rim: 1, ...o }, { wing: pickOf('wing'), hat: hats[0] })
  x.restore()
}

const cord = (a, b, c = '#ffdf3d', w = 4) => ln(w, c, ...a, ...b)

const puffs = (u, v, f, c, n = 8, r = 34) => {
  if (f <= 0 || f >= 1) return
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n
    disc(u + Math.cos(a) * r * f, v + Math.sin(a) * r * f, 4 * (1 - f), c)
  }
}

const tag9 = (t, u, v, size, c = '#ffdf3d') => {
  x.lineJoin = 'round'
  x.strokeStyle = '#0c0b34'
  x.lineWidth = 7
  x.font = face(size, 700)
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.strokeText(t, u, v)
  say(x, t, u, v, size, c)
}

const pool9 = (v, c = '#2a7bff') => {
  x.fillStyle = c
  x.beginPath()
  x.moveTo(-90, 60)
  for (let i = 0; i <= 12; i++) x.lineTo(-90 + i * 15, v + Math.sin(clock * 4 + i * 1.1) * 4)
  x.lineTo(90, 60)
  x.fill()
  x.strokeStyle = '#ffffff'
  x.lineWidth = 3
  x.beginPath()
  for (let i = 0; i <= 12; i++) x.lineTo(-90 + i * 15, v + Math.sin(clock * 4 + i * 1.1) * 4)
  x.stroke()
}

const swinger = (u, v, r, a, c, k) => {
  const p = [u + Math.cos(a) * r, v + Math.sin(a) * r]
  cord([u, v], p, c)
  gem9(u, v, 0.5)
  guy(...p, -Math.sin(a), Math.cos(a), k)
  return p
}

const DEMOS = {
  rope(t) {
    const f = ease(clamp(cyc(t, 2.4) * 2.4 - 0.5, 0, 1)),
      r = 28 + f * 38
    arcs(3, '#ffffff40', [0, -34, 28, 0.2, 2.9])
    arcs(3, '#ff9a3d', [0, -34, 66, 0.2, 2.9])
    swinger(0, -34, r, 1.57 + Math.sin(t * 3) * 0.95, '#ff9a3d')
  },
  quick(t) {
    for (let i = 1; i < 7; i++) {
      const a = t * 11 - i * 0.24
      disc(
        Math.cos(a) * 38,
        Math.sin(a) * 38,
        11 - i * 1.4,
        '#38e1ff' + ['cc', 'aa', '88', '66', '44', '22'][i - 1],
      )
    }
    swinger(0, 0, 38, t * 11, '#38e1ff')
    for (const e of [-1, 1]) {
      x.save()
      x.translate(e * 66, 0)
      x.scale(e, 1)
      const m = cyc(t, 0.5) * 8
      ln(6, '#ffffff', -8 + m, -12, 4 + m, 0, -8 + m, 12)
      x.restore()
    }
  },
  hands(t) {
    const f = cyc(t, 2),
      g = clamp((f - 0.35) * 5, 0, 1)
    x.setLineDash([7, 7])
    arcs(3, '#ff5d7a', [-52, 22, 38 + ease(clamp(f * 3, 0, 1)) * 74])
    x.setLineDash([])
    if (g) cord([-52, 22], [-52 + 104 * g, 22 - 50 * g], '#ff5d7a', 5)
    gem9(52, -28, 0.7, g === 1)
    puffs(52, -28, (f - 0.55) * 3, '#ffffff')
    guy(-52, 22, 1, -0.5, 0.75)
  },
  gold(t) {
    pool9(38)
    for (const e of [-1, 1])
      for (const [i, d] of [0, 0.5].entries()) {
        const f = (cyc(t, 1.6) + d) % 1
        x.save()
        x.translate(e * 26 + i * 4 * e, 26 - Math.sin(f * Math.PI) * 60)
        x.globalAlpha = Math.min(1, (1 - f) * 4)
        doubloon(1.5)
        x.restore()
      }
    tag9('x2', 0, -6, 40)
  },
  light(t) {
    const f = cyc(t, 3.4)
    for (const [u, k] of [
      [-60, 0],
      [62, 0.5],
    ]) {
      x.save()
      x.translate(u + Math.sin(t * 1.6 + k * 6) * 10, -46 + ((f + k) % 1) * 90)
      x.rotate(0.7 + Math.sin(t * 1.6 + k * 6) * 0.4)
      el(0, 0, 6, 16, '#e6fff6')
      ln(2, '#2fc9a2', 0, -10, 0, 18)
      x.restore()
    }
    guy(Math.sin(t * 1.4) * 16, -16 + Math.sin(t * 2) * 12, Math.cos(t * 1.4), 0.3, 0.9)
    pool9(42 + Math.sin(t) * 3)
    poly('#ffffff', -10, 56, 10, 56, 0, 47)
  },
  charm(t) {
    const l = ['magnet', 'giant', 'clock', 'rocket']
    l.forEach((k, i) => {
      const f = clamp(cyc(t, 2.6) * 6 - i * 0.7, 0, 1),
        z = f * (1 + 0.4 * Math.sin(f * Math.PI))
      x.save()
      x.translate([-58, -20, 20, 58][i], [8, -22, 14, -18][i] + Math.sin(t * 3 + i) * 4)
      x.scale(z, z)
      glow(x, 0, 0, 34, '#5fe08a', 1)
      disc(0, 0, 20, '#ffffff')
      disc(0, 0, 17, '#35b45c')
      x.fillStyle = x.strokeStyle = '#ffffff'
      x.lineWidth = 4
      x.lineCap = 'butt'
      GIFTS[k].icon()
      x.restore()
    })
  },
  rich(t) {
    const f = cyc(t, 1.8),
      a = -2.6 + ease(clamp(f * 2, 0, 1)) * 2
    arcs(9, '#ffdf3d', [-24, 14, 44, -0.85, -0.3])
    swinger(-24, 14, 44, a, '#ff62b0')
    const g = clamp((f - 0.5) * 2, 0, 1)
    if (g) {
      x.save()
      x.globalAlpha = Math.min(1, (1 - g) * 4)
      gem9(66, -16 - g * 18, 0.55)
      tag9('+1', 34, -34 - g * 18, 30)
      x.restore()
    }
  },
  feast(t) {
    const m = cyc(t, 1) * 34
    for (let i = -1; i < 6; i++) gem9(-86 + i * 34 + m, 30 - (i * 34 + m) * 0.32, 0.45, true, 'gold')
    x.save()
    x.scale(1, 1)
    gem9(-34, -22, 0.95 + Math.sin(t * 4) * 0.06)
    x.restore()
    tag9('x2', 58, 34, 34)
  },
  slow(t) {
    const f = cyc(t, 2.4),
      a = -2.7 + (f < 0.25 ? f * 5.2 : f < 0.8 ? 1.3 + (f - 0.25) * 0.9 : 1.795 + (f - 0.8) * 5),
      hit = f > 0.25 && f < 0.8
    if (hit) glow(x, 0, 24, 90, '#4a7bff', 1)
    arcs(hit ? 12 : 8, '#ffdf3d', [0, 26, 56, -1.45, -0.85])
    swinger(0, 26, 56, a, '#8fb0ff')
    x.save()
    x.translate(66, 30)
    disc(0, 0, 18, '#ffffff')
    disc(0, 0, 14, '#4a7bff')
    x.rotate(t * (hit ? 0.6 : 9))
    ln(4, '#ffffff', 0, 0, 0, -10)
    x.restore()
  },
  sweep(t) {
    const f = cyc(t, 1.9),
      u = -100 + f * 200
    for (const [px, py] of [
      [-52, -26],
      [-18, 30],
      [20, -28],
      [56, 26],
    ]) {
      const g = clamp((u - px) / 24, 0, 1)
      if (g && g < 1) cord([u, 0], [px, py], '#e59cff', 3)
      gem9(px, py, 0.55 + 0.2 * Math.sin(g * Math.PI), u > px)
    }
    x.setLineDash([6, 7])
    arcs(3, '#e59cff', [u, 0, 40, t * 2, t * 2 + TAU])
    x.setLineDash([])
    guy(u, 0, 1, 0, 0.7)
  },
  echo(t) {
    const n = Math.floor(t * 2.2) % 6
    for (let i = 0; i < 5; i++) {
      const on = n > i,
        last = i === 4,
        k = n === i + 1 ? 1 + 0.3 * (1 - ((t * 2.2) % 1)) : 1
      x.save()
      x.translate(-66 + i * 30 + (last ? 8 : 0), last ? -4 : 6)
      x.scale(k, k)
      if (last && on) glow(x, 0, 0, 50, '#ffdf3d', 1.4)
      disc(0, 0, last ? 21 : 11, on ? (last ? '#ffdf3d' : '#e0752f') : '#ffffff33')
      if (last) star5(0, 0, 0.5, on ? '#ffffff' : '#ffffff66')
      x.restore()
    }
    if (n > 4) tag9('PERFECT', 0, -42, 22)
  },
  surf(t) {
    const f = cyc(t, 2.4)
    pool9(24 + Math.sin(t * 3) * 6, '#1590c9')
    x.save()
    x.translate(-30 + Math.sin(t * 1.5) * 20, 14 + Math.sin(t * 3) * 6)
    x.rotate(-0.15 + Math.sin(t * 3) * 0.12)
    el(0, 6, 38, 7, '#ffffff')
    el(0, 5, 32, 3, '#ffb01f')
    guy(0, -13, 1, 0, 0.75)
    x.restore()
    x.save()
    x.translate(58, -26)
    x.scale(1 + 0.1 * Math.sin(t * 6), 1 + 0.1 * Math.sin(t * 6))
    heart('#ff4f7d', 17)
    x.restore()
    arcs(5, '#5fe3ff', [58, -24, 27, 0, TAU * Math.min(1, f * 2)])
  },
  snow(t) {
    const f = cyc(t, 2.8),
      g = clamp(f / 0.7, 0, 1),
      u = -66 + g * 92
    ln(5, '#ffffff50', -90, 40, 90, 40)
    if (f < 0.7) {
      const r = 8 + g * 21
      disc(u, 40 - r, r, '#e8f8ff')
      arcs(3, '#9fd8f5', [u, 40 - r, r * 0.6, t * 6, t * 6 + 2])
      for (let i = 0; i < 4; i++) if (i / 4 > g - 0.1) gem9(-40 + i * 30, 22, 0.32)
      tag9(Math.round(g * 20) + '', 62, -30, 32, '#ffffff')
    } else {
      blaze(30 + (f - 0.7) * 120, 0 - (f - 0.7) * 60, -0.4, null, false, 0.55)
      guy(30 + (f - 0.7) * 120, 0 - (f - 0.7) * 60, 1, -0.4, 0.75)
    }
  },
  wall(t) {
    const f = cyc(t, 1.8),
      hit = f > 0.4 && f < 0.55
    box(hit ? '#ffffff' : '#12b7c9', 70, -60, 20, 120, 4)
    x.setLineDash([3, 9])
    ln(4, '#ffffff70', -62, 34, 56, 14, -30, -46)
    x.setLineDash([])
    const p =
      f < 0.45
        ? [lerp(-62, 56, f / 0.45), lerp(34, 14, f / 0.45)]
        : [lerp(56, -30, (f - 0.45) / 0.55), lerp(14, -46, (f - 0.45) / 0.55)]
    guy(...p, f < 0.45 ? 1 : -1, f < 0.45 ? 0 : -1, 0.72)
    puffs(60, 14, (f - 0.45) * 4, '#8ff2ff')
  },
  hop(t) {
    const f = cyc(t, 1.9),
      u = -62 + f * 124,
      v =
        f < 0.5
          ? 30 - Math.sin(f * 2 * Math.PI * 0.8) * 34
          : 10 - Math.sin((f - 0.5) * 2 * Math.PI * 0.7) * 48
    if (f > 0.5) {
      const g = (f - 0.5) * 2.4
      if (g < 1) {
        x.globalAlpha = 1 - g
        el(0, 28 + g * 10, 20 + g * 16, 6, '#ff9a5c')
        x.globalAlpha = 1
      }
      puffs(0, 24, g, '#ffd23d', 7, 30)
    }
    guy(u, v, 1, f < 0.5 ? 0.4 : -0.8, 0.75)
    const b = 1 + 0.12 * Math.sin(t * 6)
    x.save()
    x.translate(66, -34)
    x.scale(b, b)
    ln(8, '#ff7a3c', -13, 4, 0, -10, 13, 4)
    ln(8, '#ffd23d', -13, 18, 0, 4, 13, 18)
    x.restore()
  },
  glass(t) {
    for (let i = 0; i < 3; i++) {
      const f = clamp(cyc(t, 2.6) * 5 - 0.6 - i * 0.5, 0, 1)
      x.save()
      x.translate(-68 + i * 28, -4 + (i < 2 ? f * 26 : 0))
      x.globalAlpha = i < 2 ? 1 - f : 1
      heart(i < 2 ? '#ff4f7d' : '#ff8fb0', 14)
      if (i === 2) ln(3, '#ffffff', -3, -10, 3, -3, -3, 3, 3, 10)
      x.restore()
    }
    x.save()
    const b = 1 + 0.08 * Math.sin(t * 6)
    x.translate(50, -2)
    x.scale(b, b)
    gem9(-18, -4, 0.9)
    tag9('x2', 10, 20, 34)
    x.restore()
  },
  fast(t) {
    for (let i = 0; i < 9; i++) {
      const u = 100 - ((((i * 47) % 200) + t * 620) % 220)
      ln(4, i % 2 ? '#ff7a9c' : '#ffffff80', u, -50 + i * 12, u + 46, -50 + i * 12)
    }
    x.save()
    x.translate(-18, 0)
    blaze(0, 0, 0, null, false, 0.5)
    x.restore()
    guy(-14 + Math.sin(t * 30) * 1.5, 0, 1, 0, 0.85)
    tag9('x2', 58, -28, 34)
  },
  spite(t) {
    const f = cyc(t, 2)
    if (f < 0.42) {
      const g = f / 0.42
      x.save()
      x.translate(86 - g * 62, -4)
      x.rotate(t * 5)
      for (let i = 0; i < 8; i++) {
        x.rotate(TAU / 8)
        poly('#d92f45', -6, -12, 0, -24, 6, -12)
      }
      disc(0, 0, 15, '#ff4f5f')
      x.restore()
      guy(-20, 0, 1, 0, 0.75, { scared: true })
    } else {
      const g = (f - 0.42) / 0.58
      puffs(4, 0, g * 2, '#ff4f5f', 9, 44)
      blaze(-20 + g * 60, 8 - g * 34, -0.5, null, false, 0.62)
      guy(-20 + g * 60, 8 - g * 34, 1, -0.6, 0.8)
    }
  },
  spark(t) {
    const f = cyc(t, 2),
      l = [
        [-56, 26],
        [0, -4],
        [56, -30],
      ]
    guy(-78, -14, 1, 0.6, 0.6)
    l.forEach((p, i) => {
      const g = clamp(f * 5 - 0.6 - i, 0, 1)
      if (i && g > 0) {
        const a = l[i - 1]
        ln(9, '#ffb01f', ...a, a[0] + (p[0] - a[0]) * g, a[1] + (p[1] - a[1]) * g)
        ln(4, '#ffffff', ...a, a[0] + (p[0] - a[0]) * g, a[1] + (p[1] - a[1]) * g)
      }
      gem9(...p, 0.68 + 0.16 * Math.sin(clamp(f * 5 - 1 - i, 0, 1) * Math.PI), i ? g === 1 : f > 0.12)
    })
  },
}

const reels = []

const reel = (k) => {
  const c = make('canvas', null, 'demo')
  c.width = 360
  c.height = 240
  reels.push({ c, k, t: 0 })
  return c
}

const playReels = (d) => {
  for (let i = reels.length; i--; ) {
    const q = reels[i]
    if (!q.c.isConnected) {
      reels.splice(i, 1)
      continue
    }
    q.t += d
    const c = q.c.getContext('2d')
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, 360, 240)
    onto(c, () => {
      const was = clock
      clock = q.t
      x.fillStyle = shade(BUILD[q.k].c, -0.62)
      x.fillRect(0, 0, 360, 240)
      x.translate(180, 120)
      x.scale(2, 2)
      x.lineCap = x.lineJoin = 'round'
      DEMOS[q.k](q.t)
      clock = was
    })
  }
}
